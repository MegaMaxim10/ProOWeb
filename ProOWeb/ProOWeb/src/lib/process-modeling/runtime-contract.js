function normalizeString(value) {
  return String(value || "").trim();
}

function extractTagAttribute(tagSource, attributeName) {
  const pattern = new RegExp(`${attributeName}\\s*=\\s*(?:"([^"]+)"|'([^']+)')`, "i");
  const match = String(tagSource || "").match(pattern);
  if (!match) {
    return "";
  }

  return match[1] || match[2] || "";
}

function toUniqueSortedStrings(values, fallback = []) {
  const source = Array.isArray(values) ? values : fallback;
  const normalized = [];
  const seen = new Set();

  for (const entry of source) {
    const value = normalizeString(entry);
    if (!value || seen.has(value)) {
      continue;
    }
    seen.add(value);
    normalized.push(value);
  }

  normalized.sort((left, right) => left.localeCompare(right));
  return normalized;
}

function toPositiveInteger(value, fallback = 1) {
  const parsed = Number.parseInt(String(value || ""), 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return parsed;
}

function normalizeMappings(rawMappings) {
  const source = Array.isArray(rawMappings) ? rawMappings : [];
  const normalized = [];

  for (const entry of source) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      continue;
    }

    const from = normalizeString(entry.from);
    const to = normalizeString(entry.to);
    if (!from || !to) {
      continue;
    }

    normalized.push({ from, to });
  }

  return normalized;
}

function normalizeInputSources(rawSources) {
  const source = Array.isArray(rawSources) ? rawSources : [];
  const normalized = [];

  for (const entry of source) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      continue;
    }

    normalized.push({
      sourceType: normalizeString(entry.sourceType || "PROCESS_CONTEXT").toUpperCase(),
      sourceRef: normalizeString(entry.sourceRef),
      mappings: normalizeMappings(entry.mappings),
    });
  }

  return normalized;
}

function normalizeJsonObject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  return JSON.parse(JSON.stringify(value));
}

function decodeXmlEntities(value) {
  return String(value || "")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function normalizeRoleCode(value, fallback = "PROCESS_ACTOR") {
  const normalized = normalizeString(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const candidate = normalized || fallback;
  const prefixed = /^[A-Z]/.test(candidate) ? candidate : `R_${candidate}`;
  const sized = prefixed.length === 1 ? `${prefixed}_ROLE` : prefixed;
  return sized.slice(0, 64);
}

const BPMN_EXECUTABLE_NODE_TYPES = new Set([
  "businessRuleTask",
  "callActivity",
  "manualTask",
  "receiveTask",
  "scriptTask",
  "sendTask",
  "serviceTask",
  "task",
  "userTask",
]);

const BPMN_CONTROL_NODE_TYPES = new Set([
  "boundaryEvent",
  "complexGateway",
  "endEvent",
  "eventBasedGateway",
  "exclusiveGateway",
  "inclusiveGateway",
  "intermediateCatchEvent",
  "intermediateThrowEvent",
  "parallelGateway",
  "startEvent",
]);

const BPMN_FLOW_NODE_TYPES = new Set([
  ...BPMN_EXECUTABLE_NODE_TYPES,
  ...BPMN_CONTROL_NODE_TYPES,
]);

function toNodeType(elementType) {
  return normalizeString(elementType)
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .toUpperCase();
}

function extractBpmnLanes(bpmnXml) {
  const xml = String(bpmnXml || "");
  const lanes = [];
  const roleByNodeId = new Map();
  const pattern = /<(?:[A-Za-z0-9_-]+:)?lane\b([^>]*)>([\s\S]*?)<\/(?:[A-Za-z0-9_-]+:)?lane>/g;
  let match = pattern.exec(xml);
  while (match) {
    const tagSource = match[1] || "";
    const body = match[2] || "";
    const laneId = decodeXmlEntities(extractTagAttribute(tagSource, "id"));
    const laneName = decodeXmlEntities(extractTagAttribute(tagSource, "name") || laneId);
    const roleCode = normalizeRoleCode(laneName || laneId);
    const role = {
      laneId,
      laneName,
      roleCode,
      displayName: laneName || roleCode,
      source: "BPMN_LANE",
    };
    const flowNodeRefs = [];
    const refPattern = /<(?:[A-Za-z0-9_-]+:)?flowNodeRef\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_-]+:)?flowNodeRef>/g;
    let refMatch = refPattern.exec(body);
    while (refMatch) {
      const nodeId = decodeXmlEntities(normalizeString(refMatch[1]));
      if (nodeId) {
        flowNodeRefs.push(nodeId);
        roleByNodeId.set(nodeId, role);
      }
      refMatch = refPattern.exec(body);
    }

    lanes.push({
      ...role,
      flowNodeRefs: toUniqueSortedStrings(flowNodeRefs),
    });
    match = pattern.exec(xml);
  }

  const laneRoles = [];
  const seenRoleCodes = new Set();
  for (const lane of lanes) {
    if (seenRoleCodes.has(lane.roleCode)) {
      continue;
    }
    seenRoleCodes.add(lane.roleCode);
    laneRoles.push({
      roleCode: lane.roleCode,
      displayName: lane.displayName,
      source: lane.source,
      laneIds: lanes
        .filter((entry) => entry.roleCode === lane.roleCode)
        .map((entry) => entry.laneId)
        .filter(Boolean),
    });
  }
  laneRoles.sort((left, right) => left.roleCode.localeCompare(right.roleCode));

  return { lanes, laneRoles, roleByNodeId };
}

function applyLaneRoleToActivity(activity, laneRole) {
  if (!laneRole) {
    return activity;
  }

  return {
    ...activity,
    candidateRoles: [laneRole.roleCode],
    lane: {
      laneId: laneRole.laneId,
      laneName: laneRole.laneName,
      roleCode: laneRole.roleCode,
      displayName: laneRole.displayName,
    },
  };
}

function extractBpmnFlowNodes(bpmnXml, activityIds, laneContext) {
  const xml = String(bpmnXml || "");
  const activitySet = new Set(activityIds || []);
  const nodesById = new Map();
  const nodeTypeAlternation = Array.from(BPMN_FLOW_NODE_TYPES).join("|");
  const pattern = new RegExp(`<(?:[A-Za-z0-9_-]+:)?(${nodeTypeAlternation})\\b[^>]*>`, "g");
  let match = pattern.exec(xml);
  while (match) {
    const tagSource = match[0] || "";
    const elementType = match[1];
    const nodeId = decodeXmlEntities(extractTagAttribute(tagSource, "id"));
    if (!nodeId || nodesById.has(nodeId)) {
      match = pattern.exec(xml);
      continue;
    }
    const laneRole = laneContext?.roleByNodeId?.get(nodeId) || null;
    nodesById.set(nodeId, {
      nodeId,
      nodeType: toNodeType(elementType),
      elementType,
      nodeName: decodeXmlEntities(extractTagAttribute(tagSource, "name")),
      executable: activitySet.has(nodeId) || BPMN_EXECUTABLE_NODE_TYPES.has(elementType),
      activityId: activitySet.has(nodeId) ? nodeId : null,
      laneId: laneRole?.laneId || null,
      laneName: laneRole?.laneName || null,
      laneRoleCode: laneRole?.roleCode || null,
      laneRoleDisplayName: laneRole?.displayName || null,
    });
    match = pattern.exec(xml);
  }

  for (const activityId of activityIds || []) {
    if (!nodesById.has(activityId)) {
      const laneRole = laneContext?.roleByNodeId?.get(activityId) || null;
      nodesById.set(activityId, {
        nodeId: activityId,
        nodeType: "ACTIVITY",
        elementType: "activity",
        nodeName: "",
        executable: true,
        activityId,
        laneId: laneRole?.laneId || null,
        laneName: laneRole?.laneName || null,
        laneRoleCode: laneRole?.roleCode || null,
        laneRoleDisplayName: laneRole?.displayName || null,
      });
    }
  }

  return Array.from(nodesById.values())
    .sort((left, right) => left.nodeId.localeCompare(right.nodeId));
}

function extractSequenceFlows(bpmnXml) {
  const xml = String(bpmnXml || "");
  const flows = [];
  const pattern = /<(?:[A-Za-z0-9_-]+:)?sequenceFlow\b[^>]*>/g;
  let match = pattern.exec(xml);
  while (match) {
    const sourceTag = match[0];
    const sequenceFlowId = decodeXmlEntities(extractTagAttribute(sourceTag, "id"));
    const sourceRef = extractTagAttribute(sourceTag, "sourceRef");
    const targetRef = extractTagAttribute(sourceTag, "targetRef");
    if (sourceRef && targetRef) {
      flows.push({
        sequenceFlowId,
        sourceRef: decodeXmlEntities(sourceRef),
        targetRef: decodeXmlEntities(targetRef),
        name: decodeXmlEntities(extractTagAttribute(sourceTag, "name")),
      });
    }
    match = pattern.exec(xml);
  }

  return flows;
}

function buildRuntimeFlow({ bpmnXml, activityIds, configuredStartActivities, laneContext }) {
  const activitySet = new Set(activityIds);
  const nodes = extractBpmnFlowNodes(bpmnXml, activityIds, laneContext);
  const nodesById = new Map(nodes.map((entry) => [entry.nodeId, entry]));
  const sequenceFlows = extractSequenceFlows(bpmnXml);
  const transitions = [];
  const activityTransitions = [];
  const seenTransitions = new Set();
  const seenActivityTransitions = new Set();
  const outgoingByActivity = {};
  const incomingByActivity = {};
  const outgoingByNode = {};
  const incomingByNode = {};

  for (const activityId of activityIds) {
    outgoingByActivity[activityId] = [];
    incomingByActivity[activityId] = 0;
  }

  for (const node of nodes) {
    outgoingByNode[node.nodeId] = [];
    incomingByNode[node.nodeId] = 0;
  }

  for (const flow of sequenceFlows) {
    if (!outgoingByNode[flow.sourceRef]) {
      outgoingByNode[flow.sourceRef] = [];
    }
    outgoingByNode[flow.sourceRef].push(flow.targetRef);
    incomingByNode[flow.targetRef] = (incomingByNode[flow.targetRef] || 0) + 1;

    const edgeKey = `${flow.sourceRef}=>${flow.targetRef}`;
    if (!seenTransitions.has(edgeKey)) {
      seenTransitions.add(edgeKey);
      transitions.push({
        sequenceFlowId: flow.sequenceFlowId,
        sourceNodeId: flow.sourceRef,
        targetNodeId: flow.targetRef,
        conditionLabel: flow.name,
        sourceActivityId: activitySet.has(flow.sourceRef) ? flow.sourceRef : null,
        targetActivityId: activitySet.has(flow.targetRef) ? flow.targetRef : null,
      });
    }
  }

  function findNextActivities(nodeId, visited = new Set()) {
    const normalizedNodeId = normalizeString(nodeId);
    if (!normalizedNodeId || visited.has(normalizedNodeId)) {
      return [];
    }
    if (activitySet.has(normalizedNodeId)) {
      return [normalizedNodeId];
    }

    visited.add(normalizedNodeId);
    const nextNodeIds = outgoingByNode[normalizedNodeId] || [];
    const nextActivities = [];
    for (const nextNodeId of nextNodeIds) {
      nextActivities.push(...findNextActivities(nextNodeId, new Set(visited)));
    }
    return toUniqueSortedStrings(nextActivities);
  }

  for (const sourceActivityId of activityIds) {
    const directTargets = outgoingByNode[sourceActivityId] || [];
    for (const directTarget of directTargets) {
      const targetActivities = findNextActivities(directTarget);
      for (const targetActivityId of targetActivities) {
        if (!activitySet.has(targetActivityId) || targetActivityId === sourceActivityId) {
          continue;
        }

        const edgeKey = `${sourceActivityId}=>${targetActivityId}`;
        if (seenActivityTransitions.has(edgeKey)) {
          continue;
        }
        seenActivityTransitions.add(edgeKey);

        activityTransitions.push({
          sourceActivityId,
          targetActivityId,
        });
        outgoingByActivity[sourceActivityId].push(targetActivityId);
        incomingByActivity[targetActivityId] += 1;
      }
    }
  }

  if (activityTransitions.length === 0) {
    for (const flow of sequenceFlows) {
      if (!activitySet.has(flow.sourceRef) || !activitySet.has(flow.targetRef)) {
        continue;
      }

      const edgeKey = `${flow.sourceRef}=>${flow.targetRef}`;
      if (seenActivityTransitions.has(edgeKey)) {
        continue;
      }
      seenActivityTransitions.add(edgeKey);

      activityTransitions.push({
        sourceActivityId: flow.sourceRef,
        targetActivityId: flow.targetRef,
      });
      outgoingByActivity[flow.sourceRef].push(flow.targetRef);
      incomingByActivity[flow.targetRef] += 1;
    }
  }

  for (const flow of sequenceFlows) {
    if (activitySet.has(flow.sourceRef)) {
      continue;
    }
    for (const targetActivityId of findNextActivities(flow.targetRef)) {
      if (incomingByActivity[targetActivityId] === 0) {
        incomingByActivity[targetActivityId] = 0;
      }
    }
  }

  transitions.sort((left, right) => {
    const sourceCompare = left.sourceNodeId.localeCompare(right.sourceNodeId);
    if (sourceCompare !== 0) {
      return sourceCompare;
    }
    return left.targetNodeId.localeCompare(right.targetNodeId);
  });
  activityTransitions.sort((left, right) => {
    const sourceCompare = left.sourceActivityId.localeCompare(right.sourceActivityId);
    if (sourceCompare !== 0) {
      return sourceCompare;
    }
    return left.targetActivityId.localeCompare(right.targetActivityId);
  });

  for (const activityId of activityIds) {
    outgoingByActivity[activityId] = toUniqueSortedStrings(outgoingByActivity[activityId]);
  }
  for (const nodeId of Object.keys(outgoingByNode)) {
    outgoingByNode[nodeId] = toUniqueSortedStrings(outgoingByNode[nodeId]);
  }

  const explicitStartActivities = toUniqueSortedStrings(configuredStartActivities)
    .filter((activityId) => activitySet.has(activityId));
  let inferredStartActivities = activityIds
    .filter((activityId) => incomingByActivity[activityId] === 0)
    .sort((left, right) => left.localeCompare(right));
  if (inferredStartActivities.length === 0) {
    const startNodeIds = nodes
      .filter((node) => node.elementType === "startEvent")
      .map((node) => node.nodeId);
    inferredStartActivities = toUniqueSortedStrings(
      startNodeIds.flatMap((nodeId) => findNextActivities(nodeId)),
    );
  }
  const effectiveStartActivities = explicitStartActivities.length > 0
    ? explicitStartActivities
    : inferredStartActivities;

  return {
    nodes,
    transitions,
    activityTransitions,
    outgoingByActivity,
    incomingByActivity,
    outgoingByNode,
    incomingByNode,
    configuredStartActivities: explicitStartActivities,
    inferredStartActivities,
    effectiveStartActivities,
  };
}

function normalizeActivityContract(activityId, rawActivity = {}) {
  const source = rawActivity && typeof rawActivity === "object" && !Array.isArray(rawActivity)
    ? rawActivity
    : {};
  const activityType = normalizeString(source.activityType || "MANUAL").toUpperCase();

  const assignmentSource = source.assignment && typeof source.assignment === "object" && !Array.isArray(source.assignment)
    ? source.assignment
    : {};
  const automaticSource =
    source.automaticExecution && typeof source.automaticExecution === "object" && !Array.isArray(source.automaticExecution)
      ? source.automaticExecution
      : null;
  const inputSource = source.input && typeof source.input === "object" && !Array.isArray(source.input)
    ? source.input
    : {};
  const outputSource = source.output && typeof source.output === "object" && !Array.isArray(source.output)
    ? source.output
    : {};
  const visibilitySource = source.visibility && typeof source.visibility === "object" && !Array.isArray(source.visibility)
    ? source.visibility
    : {};

  return {
    activityId,
    activityType,
    candidateRoles: toUniqueSortedStrings(source.candidateRoles),
    assignment: {
      mode: normalizeString(assignmentSource.mode || "AUTOMATIC").toUpperCase(),
      strategy: normalizeString(assignmentSource.strategy || "ROLE_QUEUE").toUpperCase(),
      allowPreviouslyAssignedAssignee: Boolean(assignmentSource.allowPreviouslyAssignedAssignee),
      manualAssignerRoles: toUniqueSortedStrings(assignmentSource.manualAssignerRoles),
      maxAssignees: toPositiveInteger(assignmentSource.maxAssignees, 1),
    },
    automaticExecution: activityType === "AUTOMATIC"
      ? {
          handlerRef: normalizeString(automaticSource?.handlerRef),
          taskTypeKey: normalizeString(automaticSource?.taskTypeKey || "core.echo").toLowerCase(),
          triggerMode: normalizeString(automaticSource?.triggerMode || "MANUAL_TRIGGER").toUpperCase(),
          deferredDelayMinutes:
            automaticSource?.deferredDelayMinutes == null
              ? null
              : toPositiveInteger(automaticSource.deferredDelayMinutes, 1),
          configuration: normalizeJsonObject(automaticSource?.configuration),
        }
      : null,
    input: {
      sources: normalizeInputSources(inputSource.sources),
    },
    output: {
      storage: normalizeString(outputSource.storage || "INSTANCE").toUpperCase(),
      mappings: normalizeMappings(outputSource.mappings),
    },
    visibility: {
      activityViewerRoles: toUniqueSortedStrings(visibilitySource.activityViewerRoles),
      dataViewerRoles: toUniqueSortedStrings(visibilitySource.dataViewerRoles),
    },
  };
}

function buildRuntimeSummary(contract) {
  const activities = Array.isArray(contract.activities) ? contract.activities : [];
  const manualActivities = activities.filter((entry) => entry.activityType === "MANUAL");
  const automaticActivities = activities.filter((entry) => entry.activityType === "AUTOMATIC");
  const flowNodes = Array.isArray(contract.flow?.nodes) ? contract.flow.nodes : [];
  const controlNodes = flowNodes.filter((entry) => !entry.executable);
  const gateways = flowNodes.filter((entry) => String(entry.elementType || "").toLowerCase().includes("gateway"));
  const transitions = Array.isArray(contract.flow?.transitions) ? contract.flow.transitions : [];
  const activityTransitions = Array.isArray(contract.flow?.activityTransitions)
    ? contract.flow.activityTransitions
    : [];
  const startActivities = Array.isArray(contract.start?.startActivities) ? contract.start.startActivities : [];

  return {
    activityCount: activities.length,
    manualActivityCount: manualActivities.length,
    automaticActivityCount: automaticActivities.length,
    flowNodeCount: flowNodes.length,
    controlNodeCount: controlNodes.length,
    gatewayCount: gateways.length,
    transitionCount: transitions.length,
    activityTransitionCount: activityTransitions.length,
    startActivityCount: startActivities.length,
    manualActivityIds: manualActivities.map((entry) => entry.activityId),
    automaticActivityIds: automaticActivities.map((entry) => entry.activityId),
    startableRoleCount: Array.isArray(contract.start?.startableByRoles)
      ? contract.start.startableByRoles.length
      : 0,
    monitorRoleCount: Array.isArray(contract.monitors?.monitorRoles)
      ? contract.monitors.monitorRoles.length
      : 0,
    laneRoleCount: Array.isArray(contract.roles?.laneRoles)
      ? contract.roles.laneRoles.length
      : 0,
  };
}

function buildRuntimeContract({ model, version }) {
  const specification = version?.specification && typeof version.specification === "object" && !Array.isArray(version.specification)
    ? version.specification
    : {};
  const startSource = specification.start && typeof specification.start === "object" && !Array.isArray(specification.start)
    ? specification.start
    : {};
  const monitorSource = specification.monitors && typeof specification.monitors === "object" && !Array.isArray(specification.monitors)
    ? specification.monitors
    : {};
  const rawActivities = specification.activities && typeof specification.activities === "object" && !Array.isArray(specification.activities)
    ? specification.activities
    : {};

  const laneContext = extractBpmnLanes(version?.bpmnXml || "");
  const activityIds = Object.keys(rawActivities).sort((left, right) => left.localeCompare(right));
  const activities = activityIds.map((activityId) =>
    applyLaneRoleToActivity(
      normalizeActivityContract(activityId, rawActivities[activityId]),
      laneContext.roleByNodeId.get(activityId),
    ));
  const flow = buildRuntimeFlow({
    bpmnXml: version?.bpmnXml || "",
    activityIds,
    configuredStartActivities: startSource.startActivities,
    laneContext,
  });

  const startableByRoles = flow.effectiveStartActivities.length > 0
    ? toUniqueSortedStrings(startSource.startableByRoles)
    : [];

  const contract = {
    schemaVersion: 1,
    modelKey: model.modelKey,
    title: model.title,
    description: model.description || "",
    versionNumber: version.versionNumber,
    status: version.status,
    deployedAt: version.deployedAt || null,
    start: {
      startableByRoles,
      startActivities: flow.effectiveStartActivities,
      configuredStartActivities: flow.configuredStartActivities,
      inferredStartActivities: flow.inferredStartActivities,
      allowAutoStartWhenNoManualEntry: Boolean(startSource.allowAutoStartWhenNoManualEntry),
    },
    monitors: {
      monitorRoles: toUniqueSortedStrings(monitorSource.monitorRoles),
    },
    activities,
    roles: {
      laneRoles: laneContext.laneRoles,
      lanes: laneContext.lanes,
      applicationRoles: laneContext.laneRoles,
    },
    flow: {
      nodes: flow.nodes,
      transitions: flow.transitions,
      activityTransitions: flow.activityTransitions,
      outgoingByActivity: flow.outgoingByActivity,
      incomingByActivity: flow.incomingByActivity,
      outgoingByNode: flow.outgoingByNode,
      incomingByNode: flow.incomingByNode,
    },
  };

  contract.summary = buildRuntimeSummary(contract);
  return contract;
}

function buildRuntimeCatalogEntry({ model, version, contract }) {
  return {
    modelKey: model.modelKey,
    title: model.title,
    description: model.description || "",
    versionNumber: version.versionNumber,
    status: version.status,
    deployedAt: version.deployedAt || null,
    bpmnResourcePath: `processes/${model.modelKey}/v${version.versionNumber}.bpmn`,
    metadataResourcePath: `processes/${model.modelKey}/v${version.versionNumber}.json`,
    runtimeContractResourcePath: `processes/${model.modelKey}/v${version.versionNumber}.runtime.json`,
    startableByRoles: contract.start.startableByRoles,
    monitorRoles: contract.monitors.monitorRoles,
    laneRoles: contract.roles?.laneRoles || [],
    summary: contract.summary,
  };
}

module.exports = {
  buildRuntimeContract,
  buildRuntimeCatalogEntry,
  buildRuntimeSummary,
};
