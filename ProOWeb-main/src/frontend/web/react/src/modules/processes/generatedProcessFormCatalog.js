export const generatedProcessFormCatalog = Object.freeze([
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_0eyqa8r",
    "activityType": "MANUAL",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [],
    "outputFields": []
  },
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_0kkn08m",
    "activityType": "MANUAL",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [],
    "outputFields": []
  },
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_0y1usv5",
    "activityType": "MANUAL",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [],
    "outputFields": []
  },
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_1x4uxrz",
    "activityType": "MANUAL",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [],
    "outputFields": []
  }
]);

export function listProcessFormDefinitions(modelKey, versionNumber) {
  const normalizedModelKey = String(modelKey || "").trim();
  const normalizedVersion = Number.parseInt(String(versionNumber || ""), 10);
  return generatedProcessFormCatalog.filter(
    (entry) => entry.modelKey === normalizedModelKey && entry.versionNumber === normalizedVersion,
  );
}

export function findProcessActivityFormDefinition(modelKey, versionNumber, activityId) {
  const normalizedActivityId = String(activityId || "").trim();
  return listProcessFormDefinitions(modelKey, versionNumber).find(
    (entry) => entry.activityId === normalizedActivityId,
  ) || null;
}
