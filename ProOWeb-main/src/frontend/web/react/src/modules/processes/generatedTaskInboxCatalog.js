export const generatedManualTaskCatalog = Object.freeze([
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_0eyqa8r",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "assignmentMode": "AUTOMATIC",
    "assignmentStrategy": "ROLE_QUEUE",
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ]
  },
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_0kkn08m",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "assignmentMode": "AUTOMATIC",
    "assignmentStrategy": "ROLE_QUEUE",
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ]
  },
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_0y1usv5",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "assignmentMode": "AUTOMATIC",
    "assignmentStrategy": "ROLE_QUEUE",
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ]
  },
  {
    "modelKey": "demande_cong-s",
    "versionNumber": 1,
    "activityId": "Activity_1x4uxrz",
    "candidateRoles": [
      "PROCESS_USER"
    ],
    "assignmentMode": "AUTOMATIC",
    "assignmentStrategy": "ROLE_QUEUE",
    "activityViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ],
    "dataViewerRoles": [
      "ADMINISTRATOR",
      "PROCESS_MONITOR",
      "PROCESS_USER"
    ]
  }
]);

export function listManualTasksByRole(roleCode) {
  const normalizedRole = String(roleCode || "").trim();
  return generatedManualTaskCatalog.filter((entry) => entry.candidateRoles.includes(normalizedRole));
}
