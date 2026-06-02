export const generatedProcessRegistry = Object.freeze([
  {
    "modelKey": "conges",
    "title": "Demandes",
    "description": "",
    "versionNumber": 1,
    "status": "DEPLOYED",
    "deployedAt": "2026-05-27T14:13:16.290Z",
    "bpmnResourcePath": "processes/conges/v1.bpmn",
    "metadataResourcePath": "processes/conges/v1.json",
    "runtimeContractResourcePath": "processes/conges/v1.runtime.json",
    "startableByRoles": [],
    "monitorRoles": [
      "PROCESS_MONITOR"
    ],
    "runtimeSummary": {
      "activityCount": 0,
      "manualActivityCount": 0,
      "automaticActivityCount": 0,
      "transitionCount": 0,
      "startActivityCount": 0,
      "manualActivityIds": [],
      "automaticActivityIds": [],
      "startableRoleCount": 0,
      "monitorRoleCount": 1
    },
    "dataContractResourcePath": "processes/conges/v1.data.json",
    "dataSummary": {
      "activityCount": 0,
      "inputSourceCount": 0,
      "inputMappingCount": 0,
      "outputMappingCount": 0,
      "lineageEdgeCount": 0,
      "sharedDataEntityCount": 0,
      "sharedDataRelationCount": 0,
      "modeledSharedDataEntityCount": 0,
      "inferredSharedDataEntityCount": 0,
      "warningCount": 0
    },
    "sharedDataEntities": []
  },
  {
    "modelKey": "demande_cong-s",
    "title": "Congés",
    "description": "",
    "versionNumber": 1,
    "status": "DEPLOYED",
    "deployedAt": "2026-05-27T15:15:54.129Z",
    "bpmnResourcePath": "processes/demande_cong-s/v1.bpmn",
    "metadataResourcePath": "processes/demande_cong-s/v1.json",
    "runtimeContractResourcePath": "processes/demande_cong-s/v1.runtime.json",
    "startableByRoles": [
      "PROCESS_USER"
    ],
    "monitorRoles": [
      "PROCESS_MONITOR"
    ],
    "runtimeSummary": {
      "activityCount": 5,
      "manualActivityCount": 4,
      "automaticActivityCount": 1,
      "transitionCount": 3,
      "startActivityCount": 2,
      "manualActivityIds": [
        "Activity_0eyqa8r",
        "Activity_0kkn08m",
        "Activity_0y1usv5",
        "Activity_1x4uxrz"
      ],
      "automaticActivityIds": [
        "Activity_15j7h1q"
      ],
      "startableRoleCount": 1,
      "monitorRoleCount": 1
    },
    "dataContractResourcePath": "processes/demande_cong-s/v1.data.json",
    "dataSummary": {
      "activityCount": 5,
      "inputSourceCount": 0,
      "inputMappingCount": 0,
      "outputMappingCount": 0,
      "lineageEdgeCount": 0,
      "sharedDataEntityCount": 0,
      "sharedDataRelationCount": 0,
      "modeledSharedDataEntityCount": 0,
      "inferredSharedDataEntityCount": 0,
      "warningCount": 0
    },
    "sharedDataEntities": []
  }
]);

export function findGeneratedProcessDescriptor(modelKey) {
  return generatedProcessRegistry.find((entry) => entry.modelKey === String(modelKey || "")) || null;
}

export function findStartableProcessesByRole(roleCode) {
  const normalizedRole = String(roleCode || "").trim();
  return generatedProcessRegistry.filter((entry) => entry.startableByRoles.includes(normalizedRole));
}
