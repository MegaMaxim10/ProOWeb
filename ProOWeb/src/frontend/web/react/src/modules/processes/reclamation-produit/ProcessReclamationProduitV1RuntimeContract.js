export const ReclamationProduitProcessV1RuntimeContract = Object.freeze({
  "schemaVersion": 1,
  "modelKey": "reclamation-produit",
  "title": "Réclamation de produit",
  "description": "Processus de qualification, analyse, décision et clôture d'une réclamation de produit dans l'organisation e-commerce.",
  "versionNumber": 1,
  "status": "DEPLOYED",
  "deployedAt": "2026-06-25T14:03:42.809Z",
  "start": {
    "startableByRoles": [
      "CLIENT"
    ],
    "startActivities": [
      "UserTask_Deposer_Reclamation_Produit"
    ],
    "configuredStartActivities": [
      "UserTask_Deposer_Reclamation_Produit"
    ],
    "inferredStartActivities": [
      "UserTask_Deposer_Reclamation_Produit"
    ],
    "allowAutoStartWhenNoManualEntry": true
  },
  "monitors": {
    "monitorRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ]
  },
  "activities": [
    {
      "activityId": "UserTask_Analyser_Motif_Reclamation",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.categorieReclamation",
                "to": "form.categorieReclamation"
              },
              {
                "from": "context.produit.reference",
                "to": "form.produit.reference"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.verificationStockNecessaire",
            "to": "context.verificationStockNecessaire"
          },
          {
            "from": "form.validationCommercialeNecessaire",
            "to": "context.validationCommercialeNecessaire"
          },
          {
            "from": "form.analyseServiceClient",
            "to": "context.analyseServiceClient"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Cloturer_Reclamation",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.decision.type",
                "to": "form.decision.type"
              },
              {
                "from": "context.notificationClient",
                "to": "form.notificationClient"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.reclamation.statut",
            "to": "shared.reclamation.statut"
          },
          {
            "from": "form.dateCloture",
            "to": "shared.reclamation.dateCloture"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Consulter_Reponse",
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
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.decision.type",
                "to": "form.decision.type"
              },
              {
                "from": "context.decision.commentaire",
                "to": "form.decision.commentaire"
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
          "SERVICE_CLIENT"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT"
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
      "activityId": "UserTask_Deposer_Reclamation_Produit",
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
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "BACKEND_SERVICE",
            "sourceRef": "client-profile",
            "mappings": [
              {
                "from": "client-profile.client.identite",
                "to": "form.client.identite"
              },
              {
                "from": "client-profile.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "client-profile.produit.reference",
                "to": "form.produit.reference"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.client",
            "mappings": [
              {
                "from": "shared.client.identite",
                "to": "form.client.identite"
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
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.produit",
            "mappings": [
              {
                "from": "shared.produit.reference",
                "to": "form.produit.reference"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.reclamation.numero",
            "to": "shared.reclamation.numero"
          },
          {
            "from": "form.reclamation.motif",
            "to": "shared.reclamation.motif"
          },
          {
            "from": "form.reclamation.description",
            "to": "shared.reclamation.description"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT"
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
      "activityId": "UserTask_Enregistrer_Decision",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.solutionProposee",
                "to": "form.solutionProposee"
              },
              {
                "from": "context.solutionAcceptee",
                "to": "form.solutionAcceptee"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.decision.type",
            "to": "shared.reclamation.decision.type"
          },
          {
            "from": "form.decision.commentaire",
            "to": "shared.reclamation.decision.commentaire"
          },
          {
            "from": "form.reclamation.statut",
            "to": "shared.reclamation.statut"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Examiner_Solution_Proposee",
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
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.solutionProposee",
                "to": "form.solutionProposee"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.solutionAcceptee",
            "to": "context.solutionAcceptee"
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
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Commercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial"
      }
    },
    {
      "activityId": "UserTask_Notifier_Client_Decision",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.decision.type",
                "to": "form.decision.type"
              },
              {
                "from": "context.decision.commentaire",
                "to": "form.decision.commentaire"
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
          "SERVICE_CLIENT"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Notifier_Client_Rejet",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.reclamation.motifRejet",
                "to": "form.reclamation.motifRejet"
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
          "SERVICE_CLIENT"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Proposer_Solution",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.analyseServiceClient",
                "to": "form.analyseServiceClient"
              },
              {
                "from": "context.resultatVerificationProduit",
                "to": "form.resultatVerificationProduit"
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
            "from": "form.solutionProposee",
            "to": "context.solutionProposee"
          },
          {
            "from": "form.validationCommercialeNecessaire",
            "to": "context.validationCommercialeNecessaire"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Qualifier_Reclamation",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.reclamation.motif",
                "to": "form.reclamation.motif"
              },
              {
                "from": "context.reclamation.description",
                "to": "form.reclamation.description"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.categorieReclamation",
            "to": "context.categorieReclamation"
          },
          {
            "from": "form.commentaireQualification",
            "to": "context.commentaireQualification"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Rejeter_Reclamation",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.reclamation.numero",
                "to": "form.reclamation.numero"
              },
              {
                "from": "context.commentaireVerificationCommande",
                "to": "form.commentaireVerificationCommande"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.reclamation.statut",
            "to": "shared.reclamation.statut"
          },
          {
            "from": "form.reclamation.motifRejet",
            "to": "shared.reclamation.motifRejet"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_CLIENT"
        ],
        "dataViewerRoles": [
          "CLIENT",
          "SERVICE_CLIENT"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Renseigner_Resultat_Verification",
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
          "SERVICE_CLIENT",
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
                "from": "context.resultatVerificationProduit",
                "to": "form.resultatVerificationProduit"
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
            "from": "form.verificationProduitValidee",
            "to": "context.verificationProduitValidee"
          },
          {
            "from": "form.dateVerificationProduit",
            "to": "context.dateVerificationProduit"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "SERVICE_CLIENT"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "SERVICE_CLIENT"
        ]
      },
      "lane": {
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock"
      }
    },
    {
      "activityId": "UserTask_Reviser_Solution",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.solutionProposee",
                "to": "form.solutionProposee"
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
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.solutionProposee",
            "to": "context.solutionProposee"
          },
          {
            "from": "form.commentaireRevision",
            "to": "context.commentaireRevision"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Verifier_Commande_Concernee",
      "activityType": "MANUAL",
      "candidateRoles": [
        "SERVICE_CLIENT"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "SERVICE_CLIENT",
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
                "from": "context.produit.reference",
                "to": "form.produit.reference"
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
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.client",
            "mappings": [
              {
                "from": "shared.client.identite",
                "to": "form.client.identite"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.produit",
            "mappings": [
              {
                "from": "shared.produit.reference",
                "to": "form.produit.reference"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.reclamationRecevable",
            "to": "context.reclamationRecevable"
          },
          {
            "from": "form.commentaireVerificationCommande",
            "to": "context.commentaireVerificationCommande"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ],
        "dataViewerRoles": [
          "SERVICE_CLIENT",
          "SERVICE_COMMERCIAL"
        ]
      },
      "lane": {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client"
      }
    },
    {
      "activityId": "UserTask_Verifier_Reference_Etat_Produit",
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
          "SERVICE_CLIENT",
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
                "from": "context.produit.reference",
                "to": "form.produit.reference"
              },
              {
                "from": "context.commande.numero",
                "to": "form.commande.numero"
              },
              {
                "from": "context.reclamation.motif",
                "to": "form.reclamation.motif"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.produit",
            "mappings": [
              {
                "from": "shared.produit.reference",
                "to": "form.produit.reference"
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
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.reclamation",
            "mappings": [
              {
                "from": "shared.reclamation.motif",
                "to": "form.reclamation.motif"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.resultatVerificationProduit",
            "to": "context.resultatVerificationProduit"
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
          "SERVICE_CLIENT"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "SERVICE_CLIENT"
        ]
      },
      "lane": {
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock"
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
          "Lane_Gestionnaire_Stock"
        ]
      },
      {
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Service_Client"
        ]
      },
      {
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Service_Commercial"
        ]
      }
    ],
    "lanes": [
      {
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "UserTask_Renseigner_Resultat_Verification",
          "UserTask_Verifier_Reference_Etat_Produit"
        ]
      },
      {
        "laneId": "Lane_Service_Commercial",
        "laneName": "Service commercial",
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "Gateway_Solution_Acceptee",
          "UserTask_Examiner_Solution_Proposee"
        ]
      },
      {
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "EndEvent_Reclamation_Rejetee",
          "Gateway_Reclamation_Recevable",
          "Gateway_Validation_Commerciale_Necessaire",
          "Gateway_Verification_Stock_Necessaire",
          "UserTask_Analyser_Motif_Reclamation",
          "UserTask_Cloturer_Reclamation",
          "UserTask_Enregistrer_Decision",
          "UserTask_Notifier_Client_Decision",
          "UserTask_Notifier_Client_Rejet",
          "UserTask_Proposer_Solution",
          "UserTask_Qualifier_Reclamation",
          "UserTask_Rejeter_Reclamation",
          "UserTask_Reviser_Solution",
          "UserTask_Verifier_Commande_Concernee"
        ]
      },
      {
        "laneId": "Lane_Client",
        "laneName": "Client",
        "roleCode": "CLIENT",
        "displayName": "Client",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "EndEvent_Reclamation_Cloturee",
          "StartEvent_Debut_Reclamation",
          "UserTask_Consulter_Reponse",
          "UserTask_Deposer_Reclamation_Produit"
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
          "Lane_Gestionnaire_Stock"
        ]
      },
      {
        "roleCode": "SERVICE_CLIENT",
        "displayName": "Service client",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Service_Client"
        ]
      },
      {
        "roleCode": "SERVICE_COMMERCIAL",
        "displayName": "Service commercial",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Service_Commercial"
        ]
      }
    ]
  },
  "flow": {
    "nodes": [
      {
        "nodeId": "EndEvent_Reclamation_Cloturee",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Fin",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Client",
        "laneName": "Client",
        "laneRoleCode": "CLIENT",
        "laneRoleDisplayName": "Client"
      },
      {
        "nodeId": "EndEvent_Reclamation_Rejetee",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Fin",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "Gateway_Reclamation_Recevable",
        "nodeType": "EXCLUSIVE_GATEWAY",
        "elementType": "exclusiveGateway",
        "nodeName": "Réclamation recevable ?",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "Gateway_Solution_Acceptee",
        "nodeType": "EXCLUSIVE_GATEWAY",
        "elementType": "exclusiveGateway",
        "nodeName": "Solution acceptée ?",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Service_Commercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "Gateway_Validation_Commerciale_Necessaire",
        "nodeType": "EXCLUSIVE_GATEWAY",
        "elementType": "exclusiveGateway",
        "nodeName": "Validation commerciale nécessaire ?",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "Gateway_Verification_Stock_Necessaire",
        "nodeType": "EXCLUSIVE_GATEWAY",
        "elementType": "exclusiveGateway",
        "nodeName": "Vérification stock nécessaire ?",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "StartEvent_Debut_Reclamation",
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
        "nodeId": "UserTask_Analyser_Motif_Reclamation",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Analyser le motif de réclamation",
        "executable": true,
        "activityId": "UserTask_Analyser_Motif_Reclamation",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Cloturer_Reclamation",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Clôturer la réclamation",
        "executable": true,
        "activityId": "UserTask_Cloturer_Reclamation",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Consulter_Reponse",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Consulter la réponse",
        "executable": true,
        "activityId": "UserTask_Consulter_Reponse",
        "laneId": "Lane_Client",
        "laneName": "Client",
        "laneRoleCode": "CLIENT",
        "laneRoleDisplayName": "Client"
      },
      {
        "nodeId": "UserTask_Deposer_Reclamation_Produit",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Déposer une réclamation produit",
        "executable": true,
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "laneId": "Lane_Client",
        "laneName": "Client",
        "laneRoleCode": "CLIENT",
        "laneRoleDisplayName": "Client"
      },
      {
        "nodeId": "UserTask_Enregistrer_Decision",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Enregistrer la décision",
        "executable": true,
        "activityId": "UserTask_Enregistrer_Decision",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Examiner_Solution_Proposee",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Examiner la solution proposée",
        "executable": true,
        "activityId": "UserTask_Examiner_Solution_Proposee",
        "laneId": "Lane_Service_Commercial",
        "laneName": "Service commercial",
        "laneRoleCode": "SERVICE_COMMERCIAL",
        "laneRoleDisplayName": "Service commercial"
      },
      {
        "nodeId": "UserTask_Notifier_Client_Decision",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Notifier le client",
        "executable": true,
        "activityId": "UserTask_Notifier_Client_Decision",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Notifier_Client_Rejet",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Notifier le client du rejet",
        "executable": true,
        "activityId": "UserTask_Notifier_Client_Rejet",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Proposer_Solution",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Proposer une solution",
        "executable": true,
        "activityId": "UserTask_Proposer_Solution",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Qualifier_Reclamation",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Qualifier la réclamation",
        "executable": true,
        "activityId": "UserTask_Qualifier_Reclamation",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Rejeter_Reclamation",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Rejeter la réclamation",
        "executable": true,
        "activityId": "UserTask_Rejeter_Reclamation",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Renseigner_Resultat_Verification",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Renseigner le résultat de vérification",
        "executable": true,
        "activityId": "UserTask_Renseigner_Resultat_Verification",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_Reviser_Solution",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Réviser la solution",
        "executable": true,
        "activityId": "UserTask_Reviser_Solution",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Verifier_Commande_Concernee",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Vérifier la commande concernée",
        "executable": true,
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "laneId": "Lane_Service_Client",
        "laneName": "Service client",
        "laneRoleCode": "SERVICE_CLIENT",
        "laneRoleDisplayName": "Service client"
      },
      {
        "nodeId": "UserTask_Verifier_Reference_Etat_Produit",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Vérifier la référence et l&#39;état du produit",
        "executable": true,
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      }
    ],
    "transitions": [
      {
        "sequenceFlowId": "Flow_008_Oui",
        "sourceNodeId": "Gateway_Reclamation_Recevable",
        "targetNodeId": "UserTask_Analyser_Motif_Reclamation",
        "conditionLabel": "Oui",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Analyser_Motif_Reclamation"
      },
      {
        "sequenceFlowId": "Flow_005_Non",
        "sourceNodeId": "Gateway_Reclamation_Recevable",
        "targetNodeId": "UserTask_Rejeter_Reclamation",
        "conditionLabel": "Non",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Rejeter_Reclamation"
      },
      {
        "sequenceFlowId": "Flow_019_Oui",
        "sourceNodeId": "Gateway_Solution_Acceptee",
        "targetNodeId": "UserTask_Enregistrer_Decision",
        "conditionLabel": "Oui",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Enregistrer_Decision"
      },
      {
        "sequenceFlowId": "Flow_017_Non",
        "sourceNodeId": "Gateway_Solution_Acceptee",
        "targetNodeId": "UserTask_Reviser_Solution",
        "conditionLabel": "Non",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Reviser_Solution"
      },
      {
        "sequenceFlowId": "Flow_020_Non",
        "sourceNodeId": "Gateway_Validation_Commerciale_Necessaire",
        "targetNodeId": "UserTask_Enregistrer_Decision",
        "conditionLabel": "Non",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Enregistrer_Decision"
      },
      {
        "sequenceFlowId": "Flow_015_Oui",
        "sourceNodeId": "Gateway_Validation_Commerciale_Necessaire",
        "targetNodeId": "UserTask_Examiner_Solution_Proposee",
        "conditionLabel": "Oui",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Examiner_Solution_Proposee"
      },
      {
        "sequenceFlowId": "Flow_013_Non",
        "sourceNodeId": "Gateway_Verification_Stock_Necessaire",
        "targetNodeId": "UserTask_Proposer_Solution",
        "conditionLabel": "Non",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Proposer_Solution"
      },
      {
        "sequenceFlowId": "Flow_010_Oui",
        "sourceNodeId": "Gateway_Verification_Stock_Necessaire",
        "targetNodeId": "UserTask_Verifier_Reference_Etat_Produit",
        "conditionLabel": "Oui",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Verifier_Reference_Etat_Produit"
      },
      {
        "sequenceFlowId": "Flow_001",
        "sourceNodeId": "StartEvent_Debut_Reclamation",
        "targetNodeId": "UserTask_Deposer_Reclamation_Produit",
        "conditionLabel": "",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Deposer_Reclamation_Produit"
      },
      {
        "sequenceFlowId": "Flow_009",
        "sourceNodeId": "UserTask_Analyser_Motif_Reclamation",
        "targetNodeId": "Gateway_Verification_Stock_Necessaire",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Analyser_Motif_Reclamation",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_023",
        "sourceNodeId": "UserTask_Cloturer_Reclamation",
        "targetNodeId": "UserTask_Consulter_Reponse",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Cloturer_Reclamation",
        "targetActivityId": "UserTask_Consulter_Reponse"
      },
      {
        "sequenceFlowId": "Flow_024",
        "sourceNodeId": "UserTask_Consulter_Reponse",
        "targetNodeId": "EndEvent_Reclamation_Cloturee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Consulter_Reponse",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_002",
        "sourceNodeId": "UserTask_Deposer_Reclamation_Produit",
        "targetNodeId": "UserTask_Qualifier_Reclamation",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Deposer_Reclamation_Produit",
        "targetActivityId": "UserTask_Qualifier_Reclamation"
      },
      {
        "sequenceFlowId": "Flow_021",
        "sourceNodeId": "UserTask_Enregistrer_Decision",
        "targetNodeId": "UserTask_Notifier_Client_Decision",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Enregistrer_Decision",
        "targetActivityId": "UserTask_Notifier_Client_Decision"
      },
      {
        "sequenceFlowId": "Flow_016",
        "sourceNodeId": "UserTask_Examiner_Solution_Proposee",
        "targetNodeId": "Gateway_Solution_Acceptee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Examiner_Solution_Proposee",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_022",
        "sourceNodeId": "UserTask_Notifier_Client_Decision",
        "targetNodeId": "UserTask_Cloturer_Reclamation",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Notifier_Client_Decision",
        "targetActivityId": "UserTask_Cloturer_Reclamation"
      },
      {
        "sequenceFlowId": "Flow_007",
        "sourceNodeId": "UserTask_Notifier_Client_Rejet",
        "targetNodeId": "EndEvent_Reclamation_Rejetee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Notifier_Client_Rejet",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_014",
        "sourceNodeId": "UserTask_Proposer_Solution",
        "targetNodeId": "Gateway_Validation_Commerciale_Necessaire",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Proposer_Solution",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_003",
        "sourceNodeId": "UserTask_Qualifier_Reclamation",
        "targetNodeId": "UserTask_Verifier_Commande_Concernee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Qualifier_Reclamation",
        "targetActivityId": "UserTask_Verifier_Commande_Concernee"
      },
      {
        "sequenceFlowId": "Flow_006",
        "sourceNodeId": "UserTask_Rejeter_Reclamation",
        "targetNodeId": "UserTask_Notifier_Client_Rejet",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Rejeter_Reclamation",
        "targetActivityId": "UserTask_Notifier_Client_Rejet"
      },
      {
        "sequenceFlowId": "Flow_012",
        "sourceNodeId": "UserTask_Renseigner_Resultat_Verification",
        "targetNodeId": "UserTask_Proposer_Solution",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Renseigner_Resultat_Verification",
        "targetActivityId": "UserTask_Proposer_Solution"
      },
      {
        "sequenceFlowId": "Flow_018",
        "sourceNodeId": "UserTask_Reviser_Solution",
        "targetNodeId": "UserTask_Proposer_Solution",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Reviser_Solution",
        "targetActivityId": "UserTask_Proposer_Solution"
      },
      {
        "sequenceFlowId": "Flow_004",
        "sourceNodeId": "UserTask_Verifier_Commande_Concernee",
        "targetNodeId": "Gateway_Reclamation_Recevable",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Verifier_Commande_Concernee",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_011",
        "sourceNodeId": "UserTask_Verifier_Reference_Etat_Produit",
        "targetNodeId": "UserTask_Renseigner_Resultat_Verification",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Verifier_Reference_Etat_Produit",
        "targetActivityId": "UserTask_Renseigner_Resultat_Verification"
      }
    ],
    "activityTransitions": [
      {
        "sourceActivityId": "UserTask_Analyser_Motif_Reclamation",
        "targetActivityId": "UserTask_Proposer_Solution"
      },
      {
        "sourceActivityId": "UserTask_Analyser_Motif_Reclamation",
        "targetActivityId": "UserTask_Verifier_Reference_Etat_Produit"
      },
      {
        "sourceActivityId": "UserTask_Cloturer_Reclamation",
        "targetActivityId": "UserTask_Consulter_Reponse"
      },
      {
        "sourceActivityId": "UserTask_Deposer_Reclamation_Produit",
        "targetActivityId": "UserTask_Qualifier_Reclamation"
      },
      {
        "sourceActivityId": "UserTask_Enregistrer_Decision",
        "targetActivityId": "UserTask_Notifier_Client_Decision"
      },
      {
        "sourceActivityId": "UserTask_Examiner_Solution_Proposee",
        "targetActivityId": "UserTask_Enregistrer_Decision"
      },
      {
        "sourceActivityId": "UserTask_Examiner_Solution_Proposee",
        "targetActivityId": "UserTask_Reviser_Solution"
      },
      {
        "sourceActivityId": "UserTask_Notifier_Client_Decision",
        "targetActivityId": "UserTask_Cloturer_Reclamation"
      },
      {
        "sourceActivityId": "UserTask_Proposer_Solution",
        "targetActivityId": "UserTask_Enregistrer_Decision"
      },
      {
        "sourceActivityId": "UserTask_Proposer_Solution",
        "targetActivityId": "UserTask_Examiner_Solution_Proposee"
      },
      {
        "sourceActivityId": "UserTask_Qualifier_Reclamation",
        "targetActivityId": "UserTask_Verifier_Commande_Concernee"
      },
      {
        "sourceActivityId": "UserTask_Rejeter_Reclamation",
        "targetActivityId": "UserTask_Notifier_Client_Rejet"
      },
      {
        "sourceActivityId": "UserTask_Renseigner_Resultat_Verification",
        "targetActivityId": "UserTask_Proposer_Solution"
      },
      {
        "sourceActivityId": "UserTask_Reviser_Solution",
        "targetActivityId": "UserTask_Proposer_Solution"
      },
      {
        "sourceActivityId": "UserTask_Verifier_Commande_Concernee",
        "targetActivityId": "UserTask_Analyser_Motif_Reclamation"
      },
      {
        "sourceActivityId": "UserTask_Verifier_Commande_Concernee",
        "targetActivityId": "UserTask_Rejeter_Reclamation"
      },
      {
        "sourceActivityId": "UserTask_Verifier_Reference_Etat_Produit",
        "targetActivityId": "UserTask_Renseigner_Resultat_Verification"
      }
    ],
    "outgoingByActivity": {
      "UserTask_Analyser_Motif_Reclamation": [
        "UserTask_Proposer_Solution",
        "UserTask_Verifier_Reference_Etat_Produit"
      ],
      "UserTask_Cloturer_Reclamation": [
        "UserTask_Consulter_Reponse"
      ],
      "UserTask_Consulter_Reponse": [],
      "UserTask_Deposer_Reclamation_Produit": [
        "UserTask_Qualifier_Reclamation"
      ],
      "UserTask_Enregistrer_Decision": [
        "UserTask_Notifier_Client_Decision"
      ],
      "UserTask_Examiner_Solution_Proposee": [
        "UserTask_Enregistrer_Decision",
        "UserTask_Reviser_Solution"
      ],
      "UserTask_Notifier_Client_Decision": [
        "UserTask_Cloturer_Reclamation"
      ],
      "UserTask_Notifier_Client_Rejet": [],
      "UserTask_Proposer_Solution": [
        "UserTask_Enregistrer_Decision",
        "UserTask_Examiner_Solution_Proposee"
      ],
      "UserTask_Qualifier_Reclamation": [
        "UserTask_Verifier_Commande_Concernee"
      ],
      "UserTask_Rejeter_Reclamation": [
        "UserTask_Notifier_Client_Rejet"
      ],
      "UserTask_Renseigner_Resultat_Verification": [
        "UserTask_Proposer_Solution"
      ],
      "UserTask_Reviser_Solution": [
        "UserTask_Proposer_Solution"
      ],
      "UserTask_Verifier_Commande_Concernee": [
        "UserTask_Analyser_Motif_Reclamation",
        "UserTask_Rejeter_Reclamation"
      ],
      "UserTask_Verifier_Reference_Etat_Produit": [
        "UserTask_Renseigner_Resultat_Verification"
      ]
    },
    "incomingByActivity": {
      "UserTask_Analyser_Motif_Reclamation": 1,
      "UserTask_Cloturer_Reclamation": 1,
      "UserTask_Consulter_Reponse": 1,
      "UserTask_Deposer_Reclamation_Produit": 0,
      "UserTask_Enregistrer_Decision": 2,
      "UserTask_Examiner_Solution_Proposee": 1,
      "UserTask_Notifier_Client_Decision": 1,
      "UserTask_Notifier_Client_Rejet": 1,
      "UserTask_Proposer_Solution": 3,
      "UserTask_Qualifier_Reclamation": 1,
      "UserTask_Rejeter_Reclamation": 1,
      "UserTask_Renseigner_Resultat_Verification": 1,
      "UserTask_Reviser_Solution": 1,
      "UserTask_Verifier_Commande_Concernee": 1,
      "UserTask_Verifier_Reference_Etat_Produit": 1
    },
    "outgoingByNode": {
      "EndEvent_Reclamation_Cloturee": [],
      "EndEvent_Reclamation_Rejetee": [],
      "Gateway_Reclamation_Recevable": [
        "UserTask_Analyser_Motif_Reclamation",
        "UserTask_Rejeter_Reclamation"
      ],
      "Gateway_Solution_Acceptee": [
        "UserTask_Enregistrer_Decision",
        "UserTask_Reviser_Solution"
      ],
      "Gateway_Validation_Commerciale_Necessaire": [
        "UserTask_Enregistrer_Decision",
        "UserTask_Examiner_Solution_Proposee"
      ],
      "Gateway_Verification_Stock_Necessaire": [
        "UserTask_Proposer_Solution",
        "UserTask_Verifier_Reference_Etat_Produit"
      ],
      "StartEvent_Debut_Reclamation": [
        "UserTask_Deposer_Reclamation_Produit"
      ],
      "UserTask_Analyser_Motif_Reclamation": [
        "Gateway_Verification_Stock_Necessaire"
      ],
      "UserTask_Cloturer_Reclamation": [
        "UserTask_Consulter_Reponse"
      ],
      "UserTask_Consulter_Reponse": [
        "EndEvent_Reclamation_Cloturee"
      ],
      "UserTask_Deposer_Reclamation_Produit": [
        "UserTask_Qualifier_Reclamation"
      ],
      "UserTask_Enregistrer_Decision": [
        "UserTask_Notifier_Client_Decision"
      ],
      "UserTask_Examiner_Solution_Proposee": [
        "Gateway_Solution_Acceptee"
      ],
      "UserTask_Notifier_Client_Decision": [
        "UserTask_Cloturer_Reclamation"
      ],
      "UserTask_Notifier_Client_Rejet": [
        "EndEvent_Reclamation_Rejetee"
      ],
      "UserTask_Proposer_Solution": [
        "Gateway_Validation_Commerciale_Necessaire"
      ],
      "UserTask_Qualifier_Reclamation": [
        "UserTask_Verifier_Commande_Concernee"
      ],
      "UserTask_Rejeter_Reclamation": [
        "UserTask_Notifier_Client_Rejet"
      ],
      "UserTask_Renseigner_Resultat_Verification": [
        "UserTask_Proposer_Solution"
      ],
      "UserTask_Reviser_Solution": [
        "UserTask_Proposer_Solution"
      ],
      "UserTask_Verifier_Commande_Concernee": [
        "Gateway_Reclamation_Recevable"
      ],
      "UserTask_Verifier_Reference_Etat_Produit": [
        "UserTask_Renseigner_Resultat_Verification"
      ]
    },
    "incomingByNode": {
      "EndEvent_Reclamation_Cloturee": 1,
      "EndEvent_Reclamation_Rejetee": 1,
      "Gateway_Reclamation_Recevable": 1,
      "Gateway_Solution_Acceptee": 1,
      "Gateway_Validation_Commerciale_Necessaire": 1,
      "Gateway_Verification_Stock_Necessaire": 1,
      "StartEvent_Debut_Reclamation": 0,
      "UserTask_Analyser_Motif_Reclamation": 1,
      "UserTask_Cloturer_Reclamation": 1,
      "UserTask_Consulter_Reponse": 1,
      "UserTask_Deposer_Reclamation_Produit": 1,
      "UserTask_Enregistrer_Decision": 2,
      "UserTask_Examiner_Solution_Proposee": 1,
      "UserTask_Notifier_Client_Decision": 1,
      "UserTask_Notifier_Client_Rejet": 1,
      "UserTask_Proposer_Solution": 3,
      "UserTask_Qualifier_Reclamation": 1,
      "UserTask_Rejeter_Reclamation": 1,
      "UserTask_Renseigner_Resultat_Verification": 1,
      "UserTask_Reviser_Solution": 1,
      "UserTask_Verifier_Commande_Concernee": 1,
      "UserTask_Verifier_Reference_Etat_Produit": 1
    }
  },
  "summary": {
    "activityCount": 15,
    "manualActivityCount": 15,
    "automaticActivityCount": 0,
    "flowNodeCount": 22,
    "controlNodeCount": 7,
    "gatewayCount": 4,
    "transitionCount": 24,
    "activityTransitionCount": 17,
    "startActivityCount": 1,
    "manualActivityIds": [
      "UserTask_Analyser_Motif_Reclamation",
      "UserTask_Cloturer_Reclamation",
      "UserTask_Consulter_Reponse",
      "UserTask_Deposer_Reclamation_Produit",
      "UserTask_Enregistrer_Decision",
      "UserTask_Examiner_Solution_Proposee",
      "UserTask_Notifier_Client_Decision",
      "UserTask_Notifier_Client_Rejet",
      "UserTask_Proposer_Solution",
      "UserTask_Qualifier_Reclamation",
      "UserTask_Rejeter_Reclamation",
      "UserTask_Renseigner_Resultat_Verification",
      "UserTask_Reviser_Solution",
      "UserTask_Verifier_Commande_Concernee",
      "UserTask_Verifier_Reference_Etat_Produit"
    ],
    "automaticActivityIds": [],
    "startableRoleCount": 1,
    "monitorRoleCount": 3,
    "laneRoleCount": 4
  }
});

export default ReclamationProduitProcessV1RuntimeContract;
