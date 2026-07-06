const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const processRoot = path.join(
  projectRoot,
  "src/backend/springboot/prooweb-application/src/main/resources/processes",
);
const outputFile = path.join(
  projectRoot,
  "src/frontend/web/react/cypress/fixtures/generated-bpmn-coverage.json",
);

function decisionVariable(nodeId) {
  const raw = String(nodeId || "").replace(/^Gateway_/, "");
  const parts = raw.split(/_+/).filter(Boolean);
  return parts
    .map((part, index) => (index === 0
      ? part.charAt(0).toLowerCase() + part.slice(1)
      : part.charAt(0).toUpperCase() + part.slice(1)))
    .join("");
}

function enumerateScenarios(contract) {
  const nodes = new Map((contract.flow?.nodes || []).map((node) => [node.nodeId, node]));
  const outgoing = new Map();
  for (const transition of contract.flow?.transitions || []) {
    const rows = outgoing.get(transition.sourceNodeId) || [];
    rows.push(transition);
    outgoing.set(transition.sourceNodeId, rows);
  }

  const startActivities = contract.start?.allowedStartActivities || contract.start?.startActivities || [];
  const startNodes = [...nodes.values()]
    .filter((node) => node.nodeType === "START_EVENT")
    .map((node) => node.nodeId);
  const scenarios = [];

  function visit(nodeId, transitionIds, nodeIds, decisions) {
    const node = nodes.get(nodeId);
    const nextNodeIds = [...nodeIds, nodeId];
    if (node?.nodeType === "END_EVENT") {
      scenarios.push({ transitionIds, nodeIds: nextNodeIds, gatewayDecisions: decisions });
      return;
    }

    const candidates = outgoing.get(nodeId) || [];
    for (const transition of candidates) {
      if (transitionIds.filter((id) => id === transition.sequenceFlowId).length >= 2) {
        continue;
      }
      const nextDecisions = { ...decisions };
      const label = String(transition.conditionLabel || "").trim().toLowerCase();
      if (node?.nodeType?.endsWith("GATEWAY") && (label === "oui" || label === "non")) {
        const variable = decisionVariable(node.nodeId);
        nextDecisions[variable] = [...(nextDecisions[variable] || []), label === "oui"];
      }
      visit(
        transition.targetNodeId,
        [...transitionIds, transition.sequenceFlowId],
        nextNodeIds,
        nextDecisions,
      );
    }
  }

  for (const nodeId of (startNodes.length > 0 ? startNodes : startActivities)) {
    visit(nodeId, [], [], {});
  }

  const activities = new Map((contract.activities || []).map((activity) => [activity.activityId, activity]));
  return scenarios.map((scenario, index) => {
    const manualSteps = scenario.nodeIds.flatMap((nodeId, nodeIndex) => {
      const activity = activities.get(nodeId);
      if (!activity || activity.activityType === "AUTOMATIC") {
        return [];
      }
      const nextNode = nodes.get(scenario.nodeIds[nodeIndex + 1]);
      const selectedTransition = (contract.flow?.transitions || []).find(
        (transition) => transition.sequenceFlowId === scenario.transitionIds[nodeIndex + 1],
      );
      const decision = nextNode?.nodeType?.endsWith("GATEWAY") && selectedTransition
        ? {
            variable: decisionVariable(nextNode.nodeId),
            value: String(selectedTransition.conditionLabel || "").trim().toLowerCase() === "oui",
          }
        : null;
      return [{ activityId: nodeId, decision }];
    });
    return ({
    scenarioId: `${contract.modelKey}-v${contract.versionNumber}-${index + 1}`,
    modelKey: contract.modelKey,
    versionNumber: contract.versionNumber,
    startActivityId: scenario.nodeIds.find((nodeId) => activities.has(nodeId)) || "",
    activityIds: scenario.nodeIds.filter((nodeId) => activities.has(nodeId)),
    manualActivityIds: scenario.nodeIds.filter(
      (nodeId) => activities.get(nodeId)?.activityType !== "AUTOMATIC" && activities.has(nodeId),
    ),
    manualSteps,
    transitionIds: scenario.transitionIds,
    gatewayDecisions: scenario.gatewayDecisions,
    terminalNodeId: scenario.nodeIds.at(-1),
    });
  });
}

function buildProcessCoverage(contract) {
  const scenarios = enumerateScenarios(contract);
  const transitionIds = (contract.flow?.transitions || []).map((row) => row.sequenceFlowId);
  const coveredTransitionIds = new Set(scenarios.flatMap((row) => row.transitionIds));
  const gateways = (contract.flow?.nodes || []).filter((node) => node.nodeType?.endsWith("GATEWAY"));
  const activities = contract.activities || [];

  const result = {
    modelKey: contract.modelKey,
    versionNumber: contract.versionNumber,
    startableByRoles: contract.start?.startableByRoles || [],
    monitorRoles: contract.monitors?.monitorRoles || [],
    scenarios,
    transitions: (contract.flow?.transitions || []).map((transition) => ({
      ...transition,
      coveredBy: scenarios.filter((scenario) => scenario.transitionIds.includes(transition.sequenceFlowId))
        .map((scenario) => scenario.scenarioId),
    })),
    gateways: gateways.map((gateway) => ({
      nodeId: gateway.nodeId,
      decisionVariable: decisionVariable(gateway.nodeId),
      branches: (contract.flow?.transitions || [])
        .filter((transition) => transition.sourceNodeId === gateway.nodeId)
        .map((transition) => ({
          sequenceFlowId: transition.sequenceFlowId,
          conditionLabel: transition.conditionLabel,
          targetNodeId: transition.targetNodeId,
        })),
    })),
    roles: activities.map((activity) => ({
      activityId: activity.activityId,
      candidateRoles: activity.candidateRoles || [],
      activityViewerRoles: activity.visibility?.activityViewerRoles || [],
      dataViewerRoles: activity.visibility?.dataViewerRoles || [],
      deniedRole: "UNAUTHORIZED_BPMN_TEST",
    })),
    forms: activities
      .filter((activity) => activity.activityType !== "AUTOMATIC")
      .map((activity) => ({
        activityId: activity.activityId,
        inputFields: (activity.input?.sources || []).flatMap((source) =>
          (source.mappings || []).map((mapping) => mapping.to).filter(Boolean)),
        outputFields: (activity.output?.mappings || []).map((mapping) => mapping.from).filter(Boolean),
      })),
    summary: {
      scenarioCount: scenarios.length,
      transitionCount: transitionIds.length,
      coveredTransitionCount: coveredTransitionIds.size,
      gatewayCount: gateways.length,
      activityCount: activities.length,
      formCount: activities.filter((activity) => activity.activityType !== "AUTOMATIC").length,
      alternativeScenarioCount: Math.max(0, scenarios.length - 1),
    },
  };

  const missingTransitions = transitionIds.filter((id) => !coveredTransitionIds.has(id));
  if (missingTransitions.length > 0) {
    throw new Error(`${contract.modelKey}: uncovered BPMN transitions: ${missingTransitions.join(", ")}`);
  }
  for (const gateway of result.gateways) {
    if (gateway.branches.length < 2) {
      throw new Error(`${contract.modelKey}: gateway ${gateway.nodeId} has fewer than two branches`);
    }
  }
  return result;
}

const runtimeFiles = fs.readdirSync(processRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap((entry) => fs.readdirSync(path.join(processRoot, entry.name))
    .filter((name) => /^v\d+\.runtime\.json$/.test(name))
    .map((name) => path.join(processRoot, entry.name, name)));

const processes = runtimeFiles
  .map((file) => JSON.parse(fs.readFileSync(file, "utf8")))
  .map(buildProcessCoverage)
  .sort((left, right) => left.modelKey.localeCompare(right.modelKey));

const payload = {
  schemaVersion: 1,
  generatedFrom: "deployed runtime contracts",
  processes,
  summary: {
    processCount: processes.length,
    scenarioCount: processes.reduce((sum, row) => sum + row.summary.scenarioCount, 0),
    transitionCount: processes.reduce((sum, row) => sum + row.summary.transitionCount, 0),
    gatewayCount: processes.reduce((sum, row) => sum + row.summary.gatewayCount, 0),
    activityCount: processes.reduce((sum, row) => sum + row.summary.activityCount, 0),
    formCount: processes.reduce((sum, row) => sum + row.summary.formCount, 0),
  },
};

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
console.log(`Generated ${path.relative(projectRoot, outputFile)} with ${payload.summary.scenarioCount} scenarios.`);
