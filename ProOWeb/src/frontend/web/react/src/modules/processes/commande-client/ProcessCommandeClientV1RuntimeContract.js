export const CommandeClientProcessV1RuntimeContract = Object.freeze({
  "schemaVersion": 1,
  "modelKey": "commande-client",
  "title": "Commande client",
  "description": "Processus de traitement d'une commande client dans l'organisation e-commerce.",
  "versionNumber": 1,
  "status": "DEPLOYED",
  "deployedAt": "2026-06-23T05:17:48.677Z",
  "start": {
    "startableByRoles": [
      "CLIENT"
    ],
    "startActivities": [
      "UserTask_PasserCommande"
    ],
    "configuredStartActivities": [
      "UserTask_PasserCommande"
    ],
    "inferredStartActivities": [
      "UserTask_PasserCommande"
    ],
    "allowAutoStartWhenNoManualEntry": true
  },
  "monitors": {
    "monitorRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ]
  },
  "activities": [
    {
      "activityId": "UserTask_AnnulerCommande",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_COMMERCIAL"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.commentaireCommercial",
                "to": "form.commentaireCommercial"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.commande.statut",
            "to": "shared.commande.statut"
          },
          {
            "from": "form.commande.motifAnnulation",
            "to": "shared.commande.motifAnnulation"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial"
      }
    },
    {
      "activityId": "UserTask_ConfirmerCommandePreparee",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_COMMERCIAL"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.commande.statut",
                "to": "form.commande.statut"
              },
              {
                "from": "context.referenceColis",
                "to": "form.referenceColis"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.commande.statut",
            "to": "shared.commande.statut"
          },
          {
            "from": "form.dateConfirmationPreparation",
            "to": "shared.commande.dateConfirmationPreparation"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial"
      }
    },
    {
      "activityId": "UserTask_ConsulterConfirmation",
      "activityType": "MANUAL",
      "candidateRoles": [
        "CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.commande.statut",
                "to": "form.commande.statut"
              },
              {
                "from": "context.referenceColis",
                "to": "form.referenceColis"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.dateConsultationClient",
            "to": "context.dateConsultationClient"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Client",
        "laneName": "Client",
        "roleCode": "CLIENT",
        "displayName": "Client"
      }
    },
    {
      "activityId": "UserTask_EnregistrerPreparation",
      "activityType": "MANUAL",
      "candidateRoles": [
        "GESTIONNAIRE_DE_STOCK"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.referenceColis",
                "to": "form.referenceColis"
              },
              {
                "from": "context.commentairePreparation",
                "to": "form.commentairePreparation"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.commande.statut",
            "to": "shared.commande.statut"
          },
          {
            "from": "form.datePreparation",
            "to": "shared.commande.datePreparation"
          },
          {
            "from": "form.referenceColis",
            "to": "shared.commande.referenceColis"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock"
      }
    },
    {
      "activityId": "UserTask_InformerClientAttente",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_COMMERCIAL"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.dateMiseEnAttente",
                "to": "form.dateMiseEnAttente"
              },
              {
                "from": "context.commentaireStock",
                "to": "form.commentaireStock"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.notificationClient",
            "to": "context.notificationClient"
          },
          {
            "from": "form.dateNotification",
            "to": "context.dateNotification"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial"
      }
    },
    {
      "activityId": "UserTask_MarquerCommandeAttenteStock",
      "activityType": "MANUAL",
      "candidateRoles": [
        "GESTIONNAIRE_DE_STOCK"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.commentaireStock",
                "to": "form.commentaireStock"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.commande.statut",
            "to": "shared.commande.statut"
          },
          {
            "from": "form.dateMiseEnAttente",
            "to": "shared.commande.dateMiseEnAttente"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock"
      }
    },
    {
      "activityId": "UserTask_NotifierAnnulationClient",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_COMMERCIAL"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.commande.motifAnnulation",
                "to": "form.commande.motifAnnulation"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.notificationClient",
            "to": "context.notificationClient"
          },
          {
            "from": "form.dateNotification",
            "to": "context.dateNotification"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial"
      }
    },
    {
      "activityId": "UserTask_PasserCommande",
      "activityType": "MANUAL",
      "candidateRoles": [
        "CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "BACKEND_SERVICE",
            "sourceRef": "catalogue",
            "mappings": [
              {
                "from": "catalogue.client.identite",
                "to": "form.client.identite"
              },
              {
                "from": "catalogue.commande.lignes",
                "to": "form.commande.lignes"
              },
              {
                "from": "catalogue.commande.adresseLivraison",
                "to": "form.commande.adresseLivraison"
              }
            ]
          },
          {
            "sourceType": "BACKEND_SERVICE",
            "sourceRef": "client-profile",
            "mappings": [
              {
                "from": "client-profile.client.identite",
                "to": "form.client.identite"
              },
              {
                "from": "client-profile.commande.lignes",
                "to": "form.commande.lignes"
              },
              {
                "from": "client-profile.commande.adresseLivraison",
                "to": "form.commande.adresseLivraison"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.commande.numero",
            "to": "shared.commande.numero"
          },
          {
            "from": "form.commande.total",
            "to": "shared.commande.total"
          },
          {
            "from": "form.commande.dateSoumission",
            "to": "shared.commande.dateSoumission"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Client",
        "laneName": "Client",
        "roleCode": "CLIENT",
        "displayName": "Client"
      }
    },
    {
      "activityId": "UserTask_PreparerCommande",
      "activityType": "MANUAL",
      "candidateRoles": [
        "GESTIONNAIRE_DE_STOCK"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.commande.lignes",
                "to": "form.commande.lignes"
              },
              {
                "from": "context.stock.disponibilite",
                "to": "form.stock.disponibilite"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.commande",
            "mappings": [
              {
                "from": "shared.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "shared.commande.lignes",
                "to": "form.commande.lignes"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.stock",
            "mappings": [
              {
                "from": "shared.stock.disponibilite",
                "to": "form.stock.disponibilite"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.decisionPreparation",
            "to": "context.decisionPreparation"
          },
          {
            "from": "form.referenceColis",
            "to": "context.referenceColis"
          },
          {
            "from": "form.commentairePreparation",
            "to": "context.commentairePreparation"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock"
      }
    },
    {
      "activityId": "UserTask_ValiderCommande",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_COMMERCIAL"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.client.identite",
                "to": "form.client.identite"
              },
              {
                "from": "context.commande.total",
                "to": "form.commande.total"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.commande.statut",
            "to": "shared.commande.statut"
          },
          {
            "from": "form.dateValidationCommerciale",
            "to": "shared.commande.dateValidationCommerciale"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial"
      }
    },
    {
      "activityId": "UserTask_VerifierDisponibiliteProduits",
      "activityType": "MANUAL",
      "candidateRoles": [
        "GESTIONNAIRE_DE_STOCK"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.commande.lignes",
                "to": "form.commande.lignes"
              },
              {
                "from": "context.stock.disponibilite",
                "to": "form.stock.disponibilite"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.commande",
            "mappings": [
              {
                "from": "shared.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "shared.commande.lignes",
                "to": "form.commande.lignes"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.stock",
            "mappings": [
              {
                "from": "shared.stock.disponibilite",
                "to": "form.stock.disponibilite"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.stockDisponible",
            "to": "context.stockDisponible"
          },
          {
            "from": "form.commentaireStock",
            "to": "context.commentaireStock"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock"
      }
    },
    {
      "activityId": "UserTask_VerifierInfosCommande",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_COMMERCIAL"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "PROCESS_CONTEXT",
            "sourceRef": "context",
            "mappings": [
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.client.identite",
                "to": "form.client.identite"
              },
              {
                "from": "context.commande.lignes",
                "to": "form.commande.lignes"
              },
              {
                "from": "context.commande.total",
                "to": "form.commande.total"
              }
            ]
          },
          {
            "sourceType": "PREVIOUS_ACTIVITY",
            "sourceRef": "UserTask_PasserCommande",
            "mappings": [
              {
                "from": "UserTask_PasserCommande.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "UserTask_PasserCommande.client.identite",
                "to": "form.client.identite"
              },
              {
                "from": "UserTask_PasserCommande.commande.lignes",
                "to": "form.commande.lignes"
              },
              {
                "from": "UserTask_PasserCommande.commande.total",
                "to": "form.commande.total"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.commandeRecevable",
            "to": "context.commandeRecevable"
          },
          {
            "from": "form.commentaireCommercial",
            "to": "context.commentaireCommercial"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial"
      }
    }
  ],
  "roles": {
    "laneRoles": [
      {
        "roleCode": "CLIENT",
        "displayName": "Client",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Client"
        ]
      },
      {
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_GestionnaireStock"
        ]
      },
      {
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_ServiceCommercial"
        ]
      }
    ],
    "lanes": [
      {
        "laneId": "Lane_Client",
        "laneName": "Client",
        "roleCode": "CLIENT",
        "displayName": "Client",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "EndEvent_CommandeConfirmee",
          "StartEvent_Debut",
          "UserTask_ConsulterConfirmation",
          "UserTask_PasserCommande"
        ]
      },
      {
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "EndEvent_CommandeAnnulee",
          "EndEvent_CommandeEnAttente",
          "Gateway_CommandeRecevable",
          "UserTask_AnnulerCommande",
          "UserTask_ConfirmerCommandePreparee",
          "UserTask_InformerClientAttente",
          "UserTask_NotifierAnnulationClient",
          "UserTask_ValiderCommande",
          "UserTask_VerifierInfosCommande"
        ]
      },
      {
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "Gateway_StockDisponible",
          "UserTask_EnregistrerPreparation",
          "UserTask_MarquerCommandeAttenteStock",
          "UserTask_PreparerCommande",
          "UserTask_VerifierDisponibiliteProduits"
        ]
      }
    ],
    "applicationRoles": [
      {
        "roleCode": "CLIENT",
        "displayName": "Client",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Client"
        ]
      },
      {
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_GestionnaireStock"
        ]
      },
      {
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_ServiceCommercial"
        ]
      }
    ]
  },
  "flow": {
    "nodes": [
      {
        "nodeId": "EndEvent_CommandeAnnulee",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Commande annulée",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "EndEvent_CommandeConfirmee",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Commande confirmée",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Client",
        "laneName": "Client",
        "laneRoleCode": "CLIENT",
        "laneRoleDisplayName": "Client"
      },
      {
        "nodeId": "EndEvent_CommandeEnAttente",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Client informé de l’attente",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "Gateway_CommandeRecevable",
        "nodeType": "EXCLUSIVE_GATEWAY",
        "elementType": "exclusiveGateway",
        "nodeName": "Commande recevable ?",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "Gateway_StockDisponible",
        "nodeType": "EXCLUSIVE_GATEWAY",
        "elementType": "exclusiveGateway",
        "nodeName": "Stock disponible ?",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "StartEvent_Debut",
        "nodeType": "START_EVENT",
        "elementType": "startEvent",
        "nodeName": "Début",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Client",
        "laneName": "Client",
        "laneRoleCode": "CLIENT",
        "laneRoleDisplayName": "Client"
      },
      {
        "nodeId": "UserTask_AnnulerCommande",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Annuler la commande\n(User Task)",
        "executable": true,
        "activityId": "UserTask_AnnulerCommande",
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "UserTask_ConfirmerCommandePreparee",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Confirmer la commande préparée\n(User Task)",
        "executable": true,
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "UserTask_ConsulterConfirmation",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Consulter la confirmation\n(User Task)",
        "executable": true,
        "activityId": "UserTask_ConsulterConfirmation",
        "laneId": "Lane_Client",
        "laneName": "Client",
        "laneRoleCode": "CLIENT",
        "laneRoleDisplayName": "Client"
      },
      {
        "nodeId": "UserTask_EnregistrerPreparation",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Enregistrer la préparation\n(User Task)",
        "executable": true,
        "activityId": "UserTask_EnregistrerPreparation",
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_InformerClientAttente",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Informer le client de l'attente\n(User Task)",
        "executable": true,
        "activityId": "UserTask_InformerClientAttente",
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "UserTask_MarquerCommandeAttenteStock",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Marquer la commande en attente de stock\n(User Task)",
        "executable": true,
        "activityId": "UserTask_MarquerCommandeAttenteStock",
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_NotifierAnnulationClient",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Notifier l'annulation au client\n(User Task)",
        "executable": true,
        "activityId": "UserTask_NotifierAnnulationClient",
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "UserTask_PasserCommande",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Passer la commande\n(User Task)",
        "executable": true,
        "activityId": "UserTask_PasserCommande",
        "laneId": "Lane_Client",
        "laneName": "Client",
        "laneRoleCode": "CLIENT",
        "laneRoleDisplayName": "Client"
      },
      {
        "nodeId": "UserTask_PreparerCommande",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Préparer la commande\n(User Task)",
        "executable": true,
        "activityId": "UserTask_PreparerCommande",
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_ValiderCommande",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Valider la commande\n(User Task)",
        "executable": true,
        "activityId": "UserTask_ValiderCommande",
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "UserTask_VerifierDisponibiliteProduits",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Vérifier la disponibilité des produits\n(User Task)",
        "executable": true,
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "laneId": "Lane_GestionnaireStock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_VerifierInfosCommande",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Vérifier les informations de la commande\n(User Task)",
        "executable": true,
        "activityId": "UserTask_VerifierInfosCommande",
        "laneId": "Lane_ServiceCommercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      }
    ],
    "transitions": [
      {
        "sequenceFlowId": "Flow_04_Non",
        "sourceNodeId": "Gateway_CommandeRecevable",
        "targetNodeId": "UserTask_AnnulerCommande",
        "conditionLabel": "Non",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_AnnulerCommande"
      },
      {
        "sequenceFlowId": "Flow_07_Oui",
        "sourceNodeId": "Gateway_CommandeRecevable",
        "targetNodeId": "UserTask_ValiderCommande",
        "conditionLabel": "Oui",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_ValiderCommande"
      },
      {
        "sequenceFlowId": "Flow_10_Non",
        "sourceNodeId": "Gateway_StockDisponible",
        "targetNodeId": "UserTask_MarquerCommandeAttenteStock",
        "conditionLabel": "Non",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_MarquerCommandeAttenteStock"
      },
      {
        "sequenceFlowId": "Flow_13_Oui",
        "sourceNodeId": "Gateway_StockDisponible",
        "targetNodeId": "UserTask_PreparerCommande",
        "conditionLabel": "Oui",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_PreparerCommande"
      },
      {
        "sequenceFlowId": "Flow_01",
        "sourceNodeId": "StartEvent_Debut",
        "targetNodeId": "UserTask_PasserCommande",
        "conditionLabel": "",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_PasserCommande"
      },
      {
        "sequenceFlowId": "Flow_05",
        "sourceNodeId": "UserTask_AnnulerCommande",
        "targetNodeId": "UserTask_NotifierAnnulationClient",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_AnnulerCommande",
        "targetActivityId": "UserTask_NotifierAnnulationClient"
      },
      {
        "sequenceFlowId": "Flow_16",
        "sourceNodeId": "UserTask_ConfirmerCommandePreparee",
        "targetNodeId": "UserTask_ConsulterConfirmation",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_ConfirmerCommandePreparee",
        "targetActivityId": "UserTask_ConsulterConfirmation"
      },
      {
        "sequenceFlowId": "Flow_17",
        "sourceNodeId": "UserTask_ConsulterConfirmation",
        "targetNodeId": "EndEvent_CommandeConfirmee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_ConsulterConfirmation",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_15",
        "sourceNodeId": "UserTask_EnregistrerPreparation",
        "targetNodeId": "UserTask_ConfirmerCommandePreparee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_EnregistrerPreparation",
        "targetActivityId": "UserTask_ConfirmerCommandePreparee"
      },
      {
        "sequenceFlowId": "Flow_12",
        "sourceNodeId": "UserTask_InformerClientAttente",
        "targetNodeId": "EndEvent_CommandeEnAttente",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_InformerClientAttente",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_11",
        "sourceNodeId": "UserTask_MarquerCommandeAttenteStock",
        "targetNodeId": "UserTask_InformerClientAttente",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_MarquerCommandeAttenteStock",
        "targetActivityId": "UserTask_InformerClientAttente"
      },
      {
        "sequenceFlowId": "Flow_06",
        "sourceNodeId": "UserTask_NotifierAnnulationClient",
        "targetNodeId": "EndEvent_CommandeAnnulee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_NotifierAnnulationClient",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_02",
        "sourceNodeId": "UserTask_PasserCommande",
        "targetNodeId": "UserTask_VerifierInfosCommande",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_PasserCommande",
        "targetActivityId": "UserTask_VerifierInfosCommande"
      },
      {
        "sequenceFlowId": "Flow_14",
        "sourceNodeId": "UserTask_PreparerCommande",
        "targetNodeId": "UserTask_EnregistrerPreparation",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_PreparerCommande",
        "targetActivityId": "UserTask_EnregistrerPreparation"
      },
      {
        "sequenceFlowId": "Flow_08",
        "sourceNodeId": "UserTask_ValiderCommande",
        "targetNodeId": "UserTask_VerifierDisponibiliteProduits",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_ValiderCommande",
        "targetActivityId": "UserTask_VerifierDisponibiliteProduits"
      },
      {
        "sequenceFlowId": "Flow_09",
        "sourceNodeId": "UserTask_VerifierDisponibiliteProduits",
        "targetNodeId": "Gateway_StockDisponible",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_VerifierDisponibiliteProduits",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_03",
        "sourceNodeId": "UserTask_VerifierInfosCommande",
        "targetNodeId": "Gateway_CommandeRecevable",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_VerifierInfosCommande",
        "targetActivityId": null
      }
    ],
    "activityTransitions": [
      {
        "sourceActivityId": "UserTask_AnnulerCommande",
        "targetActivityId": "UserTask_NotifierAnnulationClient"
      },
      {
        "sourceActivityId": "UserTask_ConfirmerCommandePreparee",
        "targetActivityId": "UserTask_ConsulterConfirmation"
      },
      {
        "sourceActivityId": "UserTask_EnregistrerPreparation",
        "targetActivityId": "UserTask_ConfirmerCommandePreparee"
      },
      {
        "sourceActivityId": "UserTask_MarquerCommandeAttenteStock",
        "targetActivityId": "UserTask_InformerClientAttente"
      },
      {
        "sourceActivityId": "UserTask_PasserCommande",
        "targetActivityId": "UserTask_VerifierInfosCommande"
      },
      {
        "sourceActivityId": "UserTask_PreparerCommande",
        "targetActivityId": "UserTask_EnregistrerPreparation"
      },
      {
        "sourceActivityId": "UserTask_ValiderCommande",
        "targetActivityId": "UserTask_VerifierDisponibiliteProduits"
      },
      {
        "sourceActivityId": "UserTask_VerifierDisponibiliteProduits",
        "targetActivityId": "UserTask_MarquerCommandeAttenteStock"
      },
      {
        "sourceActivityId": "UserTask_VerifierDisponibiliteProduits",
        "targetActivityId": "UserTask_PreparerCommande"
      },
      {
        "sourceActivityId": "UserTask_VerifierInfosCommande",
        "targetActivityId": "UserTask_AnnulerCommande"
      },
      {
        "sourceActivityId": "UserTask_VerifierInfosCommande",
        "targetActivityId": "UserTask_ValiderCommande"
      }
    ],
    "outgoingByActivity": {
      "UserTask_AnnulerCommande": [
        "UserTask_NotifierAnnulationClient"
      ],
      "UserTask_ConfirmerCommandePreparee": [
        "UserTask_ConsulterConfirmation"
      ],
      "UserTask_ConsulterConfirmation": [],
      "UserTask_EnregistrerPreparation": [
        "UserTask_ConfirmerCommandePreparee"
      ],
      "UserTask_InformerClientAttente": [],
      "UserTask_MarquerCommandeAttenteStock": [
        "UserTask_InformerClientAttente"
      ],
      "UserTask_NotifierAnnulationClient": [],
      "UserTask_PasserCommande": [
        "UserTask_VerifierInfosCommande"
      ],
      "UserTask_PreparerCommande": [
        "UserTask_EnregistrerPreparation"
      ],
      "UserTask_ValiderCommande": [
        "UserTask_VerifierDisponibiliteProduits"
      ],
      "UserTask_VerifierDisponibiliteProduits": [
        "UserTask_MarquerCommandeAttenteStock",
        "UserTask_PreparerCommande"
      ],
      "UserTask_VerifierInfosCommande": [
        "UserTask_AnnulerCommande",
        "UserTask_ValiderCommande"
      ]
    },
    "incomingByActivity": {
      "UserTask_AnnulerCommande": 1,
      "UserTask_ConfirmerCommandePreparee": 1,
      "UserTask_ConsulterConfirmation": 1,
      "UserTask_EnregistrerPreparation": 1,
      "UserTask_InformerClientAttente": 1,
      "UserTask_MarquerCommandeAttenteStock": 1,
      "UserTask_NotifierAnnulationClient": 1,
      "UserTask_PasserCommande": 0,
      "UserTask_PreparerCommande": 1,
      "UserTask_ValiderCommande": 1,
      "UserTask_VerifierDisponibiliteProduits": 1,
      "UserTask_VerifierInfosCommande": 1
    },
    "outgoingByNode": {
      "EndEvent_CommandeAnnulee": [],
      "EndEvent_CommandeConfirmee": [],
      "EndEvent_CommandeEnAttente": [],
      "Gateway_CommandeRecevable": [
        "UserTask_AnnulerCommande",
        "UserTask_ValiderCommande"
      ],
      "Gateway_StockDisponible": [
        "UserTask_MarquerCommandeAttenteStock",
        "UserTask_PreparerCommande"
      ],
      "StartEvent_Debut": [
        "UserTask_PasserCommande"
      ],
      "UserTask_AnnulerCommande": [
        "UserTask_NotifierAnnulationClient"
      ],
      "UserTask_ConfirmerCommandePreparee": [
        "UserTask_ConsulterConfirmation"
      ],
      "UserTask_ConsulterConfirmation": [
        "EndEvent_CommandeConfirmee"
      ],
      "UserTask_EnregistrerPreparation": [
        "UserTask_ConfirmerCommandePreparee"
      ],
      "UserTask_InformerClientAttente": [
        "EndEvent_CommandeEnAttente"
      ],
      "UserTask_MarquerCommandeAttenteStock": [
        "UserTask_InformerClientAttente"
      ],
      "UserTask_NotifierAnnulationClient": [
        "EndEvent_CommandeAnnulee"
      ],
      "UserTask_PasserCommande": [
        "UserTask_VerifierInfosCommande"
      ],
      "UserTask_PreparerCommande": [
        "UserTask_EnregistrerPreparation"
      ],
      "UserTask_ValiderCommande": [
        "UserTask_VerifierDisponibiliteProduits"
      ],
      "UserTask_VerifierDisponibiliteProduits": [
        "Gateway_StockDisponible"
      ],
      "UserTask_VerifierInfosCommande": [
        "Gateway_CommandeRecevable"
      ]
    },
    "incomingByNode": {
      "EndEvent_CommandeAnnulee": 1,
      "EndEvent_CommandeConfirmee": 1,
      "EndEvent_CommandeEnAttente": 1,
      "Gateway_CommandeRecevable": 1,
      "Gateway_StockDisponible": 1,
      "StartEvent_Debut": 0,
      "UserTask_AnnulerCommande": 1,
      "UserTask_ConfirmerCommandePreparee": 1,
      "UserTask_ConsulterConfirmation": 1,
      "UserTask_EnregistrerPreparation": 1,
      "UserTask_InformerClientAttente": 1,
      "UserTask_MarquerCommandeAttenteStock": 1,
      "UserTask_NotifierAnnulationClient": 1,
      "UserTask_PasserCommande": 1,
      "UserTask_PreparerCommande": 1,
      "UserTask_ValiderCommande": 1,
      "UserTask_VerifierDisponibiliteProduits": 1,
      "UserTask_VerifierInfosCommande": 1
    }
  },
  "summary": {
    "activityCount": 12,
    "manualActivityCount": 12,
    "automaticActivityCount": 0,
    "flowNodeCount": 18,
    "controlNodeCount": 6,
    "gatewayCount": 2,
    "transitionCount": 17,
    "activityTransitionCount": 11,
    "startActivityCount": 1,
    "manualActivityIds": [
      "UserTask_AnnulerCommande",
      "UserTask_ConfirmerCommandePreparee",
      "UserTask_ConsulterConfirmation",
      "UserTask_EnregistrerPreparation",
      "UserTask_InformerClientAttente",
      "UserTask_MarquerCommandeAttenteStock",
      "UserTask_NotifierAnnulationClient",
      "UserTask_PasserCommande",
      "UserTask_PreparerCommande",
      "UserTask_ValiderCommande",
      "UserTask_VerifierDisponibiliteProduits",
      "UserTask_VerifierInfosCommande"
    ],
    "automaticActivityIds": [],
    "startableRoleCount": 1,
    "monitorRoleCount": 2,
    "laneRoleCount": 3
  }
});

export default CommandeClientProcessV1RuntimeContract;
