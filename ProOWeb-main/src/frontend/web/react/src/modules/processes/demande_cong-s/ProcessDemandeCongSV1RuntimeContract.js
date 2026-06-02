export const DemandeCongSProcessV1RuntimeContract = Object.freeze({
  "schemaVersion": 1,
  "modelKey": "demande_cong-s",
  "title": "Congés",
  "description": "",
  "versionNumber": 1,
  "status": "DEPLOYED",
  "deployedAt": "2026-05-27T15:15:54.129Z",
  "start": {
    "startableByRoles": [
      "PROCESS_USER"
    ],
    "startActivities": [
      "Activity_0eyqa8r",
      "Activity_0kkn08m"
    ],
    "configuredStartActivities": [],
    "inferredStartActivities": [
      "Activity_0eyqa8r",
      "Activity_0kkn08m"
    ],
    "allowAutoStartWhenNoManualEntry": true
  },
  "monitors": {
    "monitorRoles": [
      "PROCESS_MONITOR"
    ]
  },
  "activities": [
    {
      "activityId": "Activity_0eyqa8r",
      "activityType": "MANUAL",
      "candidateRoles": [
        "PROCESS_USER"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATOR",
          "PROCESS_MONITOR"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": []
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": []
      },
      "visibility": {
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
    },
    {
      "activityId": "Activity_0kkn08m",
      "activityType": "MANUAL",
      "candidateRoles": [
        "PROCESS_USER"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATOR",
          "PROCESS_MONITOR"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": []
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": []
      },
      "visibility": {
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
    },
    {
      "activityId": "Activity_0y1usv5",
      "activityType": "MANUAL",
      "candidateRoles": [
        "PROCESS_USER"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATOR",
          "PROCESS_MONITOR"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": []
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": []
      },
      "visibility": {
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
    },
    {
      "activityId": "Activity_15j7h1q",
      "activityType": "AUTOMATIC",
      "candidateRoles": [
        "PROCESS_USER"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "SINGLE_MATCH_ONLY",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATOR",
          "PROCESS_MONITOR"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": {
        "handlerRef": "handlers.activity15j7h1q",
        "taskTypeKey": "core.echo",
        "triggerMode": "MANUAL_TRIGGER",
        "deferredDelayMinutes": null,
        "configuration": {}
      },
      "input": {
        "sources": []
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": []
      },
      "visibility": {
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
    },
    {
      "activityId": "Activity_1x4uxrz",
      "activityType": "MANUAL",
      "candidateRoles": [
        "PROCESS_USER"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATOR",
          "PROCESS_MONITOR"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": []
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": []
      },
      "visibility": {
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
    }
  ],
  "flow": {
    "transitions": [
      {
        "sourceActivityId": "Activity_0eyqa8r",
        "targetActivityId": "Activity_15j7h1q"
      },
      {
        "sourceActivityId": "Activity_0kkn08m",
        "targetActivityId": "Activity_1x4uxrz"
      },
      {
        "sourceActivityId": "Activity_15j7h1q",
        "targetActivityId": "Activity_0y1usv5"
      }
    ],
    "outgoingByActivity": {
      "Activity_0eyqa8r": [
        "Activity_15j7h1q"
      ],
      "Activity_0kkn08m": [
        "Activity_1x4uxrz"
      ],
      "Activity_0y1usv5": [],
      "Activity_15j7h1q": [
        "Activity_0y1usv5"
      ],
      "Activity_1x4uxrz": []
    },
    "incomingByActivity": {
      "Activity_0eyqa8r": 0,
      "Activity_0kkn08m": 0,
      "Activity_0y1usv5": 1,
      "Activity_15j7h1q": 1,
      "Activity_1x4uxrz": 1
    }
  },
  "summary": {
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
  }
});

export default DemandeCongSProcessV1RuntimeContract;
