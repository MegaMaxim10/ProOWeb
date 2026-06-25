const fs = require("node:fs");
const path = require("node:path");

const catalog = require("../ProOWeb/src/lib/process-modeling/catalog");
const deployment = require("../ProOWeb/src/lib/process-modeling/deployment");
const promotion = require("../ProOWeb/src/lib/process-modeling/promotion-pipeline");
const workspace = require("../ProOWeb/src/lib/workspace");
const automatic = require("../ProOWeb/src/lib/process-modeling/automatic-task-catalog");
const specApi = require("../ProOWeb/src/lib/process-modeling/spec-v1");

const CASE_STUDY_ROOT = "C:\\Users\\Yuri Roosevelt NK\\3D Objects\\memoire\\my_thesis\\my_thesis\\My-Thesis\\Chap4";

const SOURCES = [
  {
    modelKey: "commande-client",
    title: "Commande client",
    bpmnPath: path.join(CASE_STUDY_ROOT, "Processus", "Commande_Client.bpmn"),
    specPath: path.join(CASE_STUDY_ROOT, "Specs", "commande-client.spec-v1.json"),
  },
  {
    modelKey: "reapprovisionnement-stock",
    title: "Reapprovisionnement du stock",
    bpmnPath: path.join(CASE_STUDY_ROOT, "Processus", "Reapprovisionnement_Du_Stock.bpmn"),
    specPath: path.join(CASE_STUDY_ROOT, "Specs", "reapprovisionnement-stock.spec-v1.json"),
  },
  {
    modelKey: "reclamation-produit",
    title: "Reclamation de produit",
    bpmnPath: path.join(CASE_STUDY_ROOT, "Processus", "Reclamation_De_Produit.bpmn"),
    specPath: path.join(CASE_STUDY_ROOT, "Specs", "reclamation-produit.spec-v1.json"),
  },
];

function normalizeEntityKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function normalizeRole(value) {
  return String(value || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeFieldName(value) {
  const normalized = String(value || "").trim().replace(/[^a-zA-Z0-9_]+/g, "_");
  if (!normalized) {
    return "value";
  }
  return /^[a-zA-Z]/.test(normalized) ? normalized : `f_${normalized}`;
}

function mapFieldType(type) {
  const value = String(type || "").trim().toLowerCase();
  if (["number", "decimal", "float", "double"].includes(value)) {
    return "DECIMAL";
  }
  if (["integer", "int"].includes(value)) {
    return "INTEGER";
  }
  if (value === "long") {
    return "LONG";
  }
  if (["boolean", "bool"].includes(value)) {
    return "BOOLEAN";
  }
  if (value === "date") {
    return "DATE";
  }
  if (["datetime", "timestamp"].includes(value)) {
    return "DATETIME";
  }
  if (["json", "object"].includes(value)) {
    return "JSON";
  }
  if (value === "text") {
    return "TEXT";
  }
  if (value === "uuid") {
    return "UUID";
  }
  return "STRING";
}

function segmentOf(fieldPath) {
  const clean = String(fieldPath || "").trim().replace(/^\.+/, "");
  const index = clean.search(/[.:/]/);
  return index < 0 ? clean : clean.slice(0, index);
}

function restOf(fieldPath) {
  const clean = String(fieldPath || "").trim().replace(/^\.+/, "");
  const index = clean.search(/[.:/]/);
  const rest = index < 0 ? "value" : clean.slice(index + 1);
  return rest.replace(/[^a-zA-Z0-9_.-]+/g, "_") || "value";
}

function buildEntityAliasMap(entities) {
  const alias = new Map();
  for (const entity of entities) {
    alias.set(entity.entityKey, entity.entityKey);
    alias.set(normalizeEntityKey(entity.displayName), entity.entityKey);
    const compact = String(entity.entityKey).replace(/[^a-z0-9]/g, "");
    if (compact) {
      alias.set(compact, entity.entityKey);
    }
  }
  return alias;
}

function resolveEntityForField(fieldPath, entityAlias, entities) {
  const first = normalizeEntityKey(segmentOf(fieldPath));
  const compactFirst = first.replace(/[^a-z0-9]/g, "");
  if (entityAlias.has(first)) {
    return entityAlias.get(first);
  }
  if (entityAlias.has(compactFirst)) {
    return entityAlias.get(compactFirst);
  }
  for (const entity of entities) {
    const compactEntity = entity.entityKey.replace(/[^a-z0-9]/g, "");
    if (compactFirst && (compactEntity.startsWith(compactFirst) || compactFirst.startsWith(compactEntity))) {
      return entity.entityKey;
    }
  }
  return "";
}

function toSafePathSegment(value) {
  return String(value || "value").replace(/[^a-zA-Z0-9_.-]+/g, "_") || "value";
}

function toSharedTarget(fieldPath, activitySource, entityAlias, entities) {
  const directEntity = resolveEntityForField(fieldPath, entityAlias, entities);
  if (directEntity) {
    return `shared.${directEntity}.${restOf(fieldPath)}`;
  }

  const candidateFields = [
    ...(Array.isArray(activitySource?.output?.fields) ? activitySource.output.fields : []),
    ...(Array.isArray(activitySource?.input?.fields) ? activitySource.input.fields : []),
  ];
  for (const candidate of candidateFields) {
    const entity = resolveEntityForField(candidate, entityAlias, entities);
    if (entity) {
      return `shared.${entity}.${toSafePathSegment(fieldPath)}`;
    }
  }

  const fallback = entities[0]?.entityKey || "process-data";
  return `shared.${fallback}.${toSafePathSegment(fieldPath)}`;
}

function mapStorage(value) {
  const normalized = String(value || "").trim().toUpperCase();
  if (normalized === "PROCESS_CONTEXT" || normalized === "INSTANCE") {
    return "INSTANCE";
  }
  if (normalized === "SHARED_DATA" || normalized === "SHARED") {
    return "SHARED";
  }
  if (normalized === "BOTH") {
    return "BOTH";
  }
  return "INSTANCE";
}

function sourceTypeFor(label) {
  const value = String(label || "").trim().toUpperCase();
  if (value === "PROCESS_CONTEXT") {
    return { sourceType: "PROCESS_CONTEXT", sourceRef: "context" };
  }
  if (value === "PREVIOUS_ACTIVITY") {
    return { sourceType: "PREVIOUS_ACTIVITY", sourceRef: "" };
  }
  if (value === "SHARED_DATA") {
    return { sourceType: "SHARED_DATA", sourceRef: "" };
  }
  if (value === "BACKEND_SERVICE" || value === "EXTERNAL_SERVICE") {
    return { sourceType: value, sourceRef: value.toLowerCase().replace(/_/g, "-") };
  }
  if (value === "CATALOGUE" || value === "CATALOG") {
    return { sourceType: "BACKEND_SERVICE", sourceRef: "catalogue" };
  }
  if (value === "CLIENT_PROFILE") {
    return { sourceType: "BACKEND_SERVICE", sourceRef: "client-profile" };
  }
  return {
    sourceType: "PROCESS_CONTEXT",
    sourceRef: String(label || "context").toLowerCase().replace(/[^a-z0-9._-]+/g, "-") || "context",
  };
}

function extractTagAttribute(tagSource, attributeName) {
  const pattern = new RegExp(`${attributeName}\\s*=\\s*(?:"([^"]+)"|'([^']+)')`, "i");
  const match = String(tagSource || "").match(pattern);
  if (!match) {
    return "";
  }
  return match[1] || match[2] || "";
}

function extractSequenceFlows(bpmnXml) {
  const xml = String(bpmnXml || "");
  const flows = [];
  const pattern = /<(?:[A-Za-z0-9_-]+:)?sequenceFlow\b[^>]*>/g;
  let match = pattern.exec(xml);
  while (match) {
    const tag = match[0];
    const sourceRef = extractTagAttribute(tag, "sourceRef");
    const targetRef = extractTagAttribute(tag, "targetRef");
    if (sourceRef && targetRef) {
      flows.push({ sourceRef, targetRef });
    }
    match = pattern.exec(xml);
  }
  return flows;
}

function buildPreviousActivityMap(bpmnXml, activityIds) {
  const activitySet = new Set(activityIds);
  const previousByActivity = {};
  for (const flow of extractSequenceFlows(bpmnXml)) {
    if (activitySet.has(flow.sourceRef) && activitySet.has(flow.targetRef) && !previousByActivity[flow.targetRef]) {
      previousByActivity[flow.targetRef] = flow.sourceRef;
    }
  }
  return previousByActivity;
}

function buildInputSources(rawInput, entityAlias, entities, currentActivityId, previousByActivity) {
  const labels = Array.isArray(rawInput?.sources) ? rawInput.sources : [];
  const fields = Array.isArray(rawInput?.fields) ? rawInput.fields : [];
  const inputSources = [];

  for (const label of labels) {
    const base = sourceTypeFor(label);
    if (base.sourceType === "SHARED_DATA") {
      const grouped = new Map();
      for (const field of fields) {
        const entity = resolveEntityForField(field, entityAlias, entities);
        if (!entity) {
          continue;
        }
        if (!grouped.has(entity)) {
          grouped.set(entity, []);
        }
        grouped.get(entity).push({
          from: `shared.${entity}.${restOf(field)}`,
          to: `form.${toSafePathSegment(field)}`,
        });
      }
      if (grouped.size === 0) {
        inputSources.push({
          sourceType: "SHARED_DATA",
          sourceRef: `shared.${entities[0]?.entityKey || "process-data"}`,
          mappings: [],
        });
      } else {
        for (const [entity, mappings] of grouped.entries()) {
          inputSources.push({
            sourceType: "SHARED_DATA",
            sourceRef: `shared.${entity}`,
            mappings,
          });
        }
      }
      continue;
    }

    inputSources.push({
      sourceType: base.sourceType,
      sourceRef: base.sourceType === "PREVIOUS_ACTIVITY"
        ? previousByActivity[currentActivityId] || ""
        : base.sourceRef,
      mappings: fields.map((field) => ({
        from: `${base.sourceType === "PREVIOUS_ACTIVITY"
          ? previousByActivity[currentActivityId] || "previous"
          : base.sourceRef || base.sourceType.toLowerCase()}.${toSafePathSegment(field)}`,
        to: `form.${toSafePathSegment(field)}`,
      })),
    });
  }

  return inputSources;
}

function transformSpecification(raw, bpmnXml) {
  const entities = (Array.isArray(raw?.sharedData?.entities) ? raw.sharedData.entities : [])
    .map((entity) => ({
      entityKey: normalizeEntityKey(entity.entityKey || entity.key || entity.name),
      displayName: String(entity.displayName || entity.name || entity.entityKey || "").trim(),
      fields: (Array.isArray(entity.fields) ? entity.fields : []).map((field) => ({
        name: normalizeFieldName(field.name),
        type: mapFieldType(field.type),
        required: Boolean(field.required),
        indexed: Boolean(field.indexed),
        unique: Boolean(field.unique),
      })),
      relations: [],
    }))
    .filter((entity) => entity.entityKey);
  const entityAlias = buildEntityAliasMap(entities);
  const monitorRoles = (raw?.monitoring?.supervisorRoles || ["PROCESS_MONITOR"])
    .map(normalizeRole)
    .filter(Boolean);
  const activities = {};
  const previousByActivity = buildPreviousActivityMap(bpmnXml, Object.keys(raw?.activities || {}));

  for (const [bpmnActivityId, rawActivity] of Object.entries(raw?.activities || {})) {
    const candidateRoles = (rawActivity?.assignment?.candidateRoles || rawActivity?.candidateRoles || ["PROCESS_USER"])
      .map(normalizeRole)
      .filter(Boolean);
    const activityType = String(rawActivity?.activityType || "MANUAL").trim().toUpperCase() === "AUTOMATIC"
      ? "AUTOMATIC"
      : "MANUAL";
    const storage = mapStorage(rawActivity?.output?.storage);
    const outputFields = Array.isArray(rawActivity?.output?.fields) ? rawActivity.output.fields : [];

    activities[bpmnActivityId] = {
      activityType,
      candidateRoles: activityType === "MANUAL" ? (candidateRoles.length ? candidateRoles : ["PROCESS_USER"]) : [],
      assignment: {
        mode: "AUTOMATIC",
        strategy: "ROLE_QUEUE",
        allowPreviouslyAssignedAssignee: true,
        manualAssignerRoles: Array.from(new Set([...monitorRoles, "ADMINISTRATEUR", "ADMINISTRATOR"].filter(Boolean))),
        maxAssignees: 1,
      },
      automaticExecution: activityType === "AUTOMATIC"
        ? {
            handlerRef: `handlers.${String(rawActivity?.handler?.name || rawActivity?.activityId || bpmnActivityId).replace(/[^a-zA-Z0-9_]+/g, "")}`,
            taskTypeKey: "core.data.transform",
            triggerMode: "IMMEDIATE",
            deferredDelayMinutes: null,
            configuration: {
              mode: "MERGE",
              fromPath: "context.payload",
              toPath: outputFields[0]
                ? toSharedTarget(outputFields[0], rawActivity, entityAlias, entities)
                : "context.result",
            },
          }
        : null,
      input: {
        sources: buildInputSources(
          rawActivity?.input || {},
          entityAlias,
          entities,
          bpmnActivityId,
          previousByActivity,
        ),
      },
      output: {
        storage,
        mappings: outputFields.map((field) => ({
          from: `form.${toSafePathSegment(field)}`,
          to: storage === "SHARED" || storage === "BOTH"
            ? toSharedTarget(field, rawActivity, entityAlias, entities)
            : `context.${toSafePathSegment(field)}`,
        })),
      },
      visibility: {
        activityViewerRoles: (rawActivity?.visibility?.activityViewerRoles || candidateRoles || ["PROCESS_USER"])
          .map(normalizeRole)
          .filter(Boolean),
        dataViewerRoles: (rawActivity?.visibility?.dataViewerRoles || rawActivity?.visibility?.activityViewerRoles || candidateRoles || ["PROCESS_USER"])
          .map(normalizeRole)
          .filter(Boolean),
      },
    };
  }

  return {
    schemaVersion: 1,
    start: {
      startableByRoles: (raw?.start?.allowedRoles || raw?.start?.startableByRoles || ["PROCESS_USER"])
        .map(normalizeRole)
        .filter(Boolean),
      startActivities: Array.isArray(raw?.start?.startActivities) ? raw.start.startActivities : [],
      allowAutoStartWhenNoManualEntry: true,
    },
    monitors: {
      monitorRoles,
    },
    sharedData: {
      entities,
    },
    activities,
  };
}

function importOne(rootDir, workspaceConfig, automaticTaskTypesByKey, source) {
  const bpmnXml = fs.readFileSync(source.bpmnPath, "utf8");
  const rawSpec = JSON.parse(fs.readFileSync(source.specPath, "utf8"));
  const transformedSpec = transformSpecification(rawSpec, bpmnXml);
  const validationBefore = specApi.validateProcessSpecificationV1(transformedSpec, {
    bpmnXml,
    strict: true,
    automaticTaskTypesByKey,
  });

  if (!validationBefore.valid) {
    return {
      modelKey: source.modelKey,
      phase: "validation-before-create",
      errors: validationBefore.errors,
      warnings: validationBefore.warnings,
    };
  }

  const existing = catalog.loadProcessModel(rootDir, source.modelKey);
  let versionNumber = 1;
  let action = "created";

  if (existing) {
    const versionResult = catalog.createProcessModelVersion(
      rootDir,
      source.modelKey,
      {
        bpmnXml,
        specification: transformedSpec,
        summary: `Cas d'etude importe depuis ${path.basename(source.bpmnPath)}`,
      },
      {
        maxVersionsPerModel: workspaceConfig?.backendOptions?.processModeling?.maxVersionsPerModel || 50,
        validationOptions: { automaticTaskTypesByKey },
      },
    );
    versionNumber = versionResult.version.versionNumber;
    action = "version-created";
  } else {
    catalog.createProcessModel(
      rootDir,
      {
        modelKey: source.modelKey,
        title: rawSpec.name || source.title,
        description: rawSpec.description || "",
        bpmnXml,
        specification: transformedSpec,
        summary: `Cas d'etude importe depuis ${path.basename(source.bpmnPath)}`,
      },
      { validationOptions: { automaticTaskTypesByKey } },
    );
  }

  catalog.transitionProcessModelVersion(rootDir, source.modelKey, versionNumber, "VALIDATED");

  const simulation = promotion.simulateProcessModelVersion({
    rootDir,
    modelKey: source.modelKey,
    versionNumber,
    options: { strictWarnings: false, maxTimelineSteps: 120 },
  });

  const deployed = deployment.deployProcessModelVersion({
    rootDir,
    workspaceConfig,
    modelKey: source.modelKey,
    versionNumber,
  });

  return {
    modelKey: source.modelKey,
    action,
    versionNumber,
    status: deployed.version.status,
    simulationOutcome: simulation.outcome,
    validation: simulation.validation,
    runtimeSummary: deployed.deployment.runtimeSummary,
    dataSummary: deployed.deployment.dataSummary,
    deploymentSummary: deployed.deployment.report.summary,
    generatedFileCount: deployed.deployment.generatedFiles.length,
    startableByRoles: deployed.deployment.startableByRoles,
    monitorRoles: deployed.deployment.monitorRoles,
    sharedDataEntities: deployed.deployment.sharedDataEntities,
    automaticTaskTypesUsed: deployed.deployment.automaticTaskTypesUsed,
  };
}

function main() {
  const rootDir = process.cwd();
  const workspaceConfig = workspace.readWorkspaceConfig(rootDir);
  if (!workspaceConfig) {
    throw new Error("Workspace ProOWeb non initialise: .prooweb/workspace.json introuvable.");
  }

  const automaticTaskCatalog = automatic.readAutomaticTaskCatalog(rootDir, { includeSources: false });
  const automaticTaskTypesByKey = automatic.buildAutomaticTaskTypeLookup(automaticTaskCatalog);
  const results = SOURCES.map((source) => importOne(rootDir, workspaceConfig, automaticTaskTypesByKey, source));
  console.log(JSON.stringify(results, null, 2));

  const failed = results.some((entry) => entry.errors && entry.errors.length > 0);
  if (failed) {
    process.exitCode = 1;
  }
}

main();
