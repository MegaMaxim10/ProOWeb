export const ReapprovisionnementStockProcessV1RuntimeContract = Object.freeze({
  "schemaVersion": 1,
  "modelKey": "reapprovisionnement-stock",
  "title": "Réapprovisionnement du stock",
  "description": "Processus de détection, validation et clôture d'un besoin de réapprovisionnement dans l'organisation e-commerce.",
  "versionNumber": 1,
  "status": "DEPLOYED",
  "deployedAt": "2026-06-23T05:17:49.122Z",
  "start": {
    "startableByRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK"
    ],
    "startActivities": [
      "UserTask_Identifier_Produit_Stock_Faible",
      "UserTask_Parametrer_Seuils_Stock"
    ],
    "configuredStartActivities": [
      "UserTask_Identifier_Produit_Stock_Faible",
      "UserTask_Parametrer_Seuils_Stock"
    ],
    "inferredStartActivities": [
      "UserTask_Identifier_Produit_Stock_Faible",
      "UserTask_Parametrer_Seuils_Stock"
    ],
    "allowAutoStartWhenNoManualEntry": true
  },
  "monitors": {
    "monitorRoles": [
      "ADMINISTRATEUR",
      "RESPONSABLE_ACHATS"
    ]
  },
  "activities": [
    {
      "activityId": "ServiceTask_Mettre_A_Jour_Stock",
      "activityType": "AUTOMATIC",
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
          "RESPONSABLE_ACHATS"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": {
        "handlerRef": "handlers.updateStockAfterReception",
        "taskTypeKey": "core.data.transform",
        "triggerMode": "IMMEDIATE",
        "deferredDelayMinutes": null,
        "configuration": {
          "mode": "MERGE",
          "fromPath": "context.payload",
          "toPath": "shared.stock.quantiteDisponible"
        }
      },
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
                "from": "context.quantiteRecue",
                "to": "form.quantiteRecue"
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
        "storage": "SHARED",
        "mappings": [
          {
            "from": "form.stock.quantiteDisponible",
            "to": "shared.stock.quantiteDisponible"
          },
          {
            "from": "form.stock.dateDernierMouvement",
            "to": "shared.stock.dateDernierMouvement"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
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
      "activityId": "UserTask_Cloturer_Demande_Refusee",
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
          "RESPONSABLE_ACHATS"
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
                "from": "context.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "context.demandeReappro.motifRefus",
                "to": "form.demandeReappro.motifRefus"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.dateCloture",
            "to": "context.dateCloture"
          },
          {
            "from": "form.commentaireCloture",
            "to": "context.commentaireCloture"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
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
      "activityId": "UserTask_Cloturer_Reapprovisionnement",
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
          "RESPONSABLE_ACHATS"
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
                "from": "context.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "context.produit.reference",
                "to": "form.produit.reference"
              },
              {
                "from": "context.stock.quantiteDisponible",
                "to": "form.stock.quantiteDisponible"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.demandereapprovisionnement",
            "mappings": [
              {
                "from": "shared.demandereapprovisionnement.numero",
                "to": "form.demandeReappro.numero"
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
            "sourceRef": "shared.stock",
            "mappings": [
              {
                "from": "shared.stock.quantiteDisponible",
                "to": "form.stock.quantiteDisponible"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.demandeReappro.statut",
            "to": "shared.demandereapprovisionnement.statut"
          },
          {
            "from": "form.dateCloture",
            "to": "shared.demandereapprovisionnement.dateCloture"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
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
      "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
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
          "RESPONSABLE_ACHATS"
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
                "from": "context.stock.quantiteDisponible",
                "to": "form.stock.quantiteDisponible"
              },
              {
                "from": "context.besoinReapprovisionnement",
                "to": "form.besoinReapprovisionnement"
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
            "sourceRef": "shared.stock",
            "mappings": [
              {
                "from": "shared.stock.quantiteDisponible",
                "to": "form.stock.quantiteDisponible"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.demandeReappro.numero",
            "to": "shared.demandereapprovisionnement.numero"
          },
          {
            "from": "form.demandeReappro.quantiteDemandee",
            "to": "shared.demandereapprovisionnement.quantiteDemandee"
          },
          {
            "from": "form.demandeReappro.justification",
            "to": "shared.demandereapprovisionnement.justification"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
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
      "activityId": "UserTask_Enregistrer_Decision_Achat",
      "activityType": "MANUAL",
      "candidateRoles": [
        "RESPONSABLE_ACHATS"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "RESPONSABLE_ACHATS"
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
                "from": "context.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "context.dateValidationAchats",
                "to": "form.dateValidationAchats"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.decisionAchat",
            "to": "context.decisionAchat"
          },
          {
            "from": "form.referenceDecisionAchat",
            "to": "context.referenceDecisionAchat"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ]
      },
      "lane": {
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "roleCode": "RESPONSABLE_ACHATS",
        "displayName": "Responsable achats"
      }
    },
    {
      "activityId": "UserTask_Enregistrer_Reception_Produits",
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
          "RESPONSABLE_ACHATS"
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
                "from": "context.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "context.produit.reference",
                "to": "form.produit.reference"
              },
              {
                "from": "context.demandeReappro.quantiteDemandee",
                "to": "form.demandeReappro.quantiteDemandee"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.quantiteRecue",
            "to": "shared.demandereapprovisionnement.quantiteRecue"
          },
          {
            "from": "form.dateReception",
            "to": "shared.demandereapprovisionnement.dateReception"
          },
          {
            "from": "form.commentaireReception",
            "to": "shared.demandereapprovisionnement.commentaireReception"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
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
      "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
      "activityType": "MANUAL",
      "candidateRoles": [
        "RESPONSABLE_ACHATS"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "RESPONSABLE_ACHATS"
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
                "from": "context.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "context.produit.reference",
                "to": "form.produit.reference"
              },
              {
                "from": "context.demandeReappro.quantiteDemandee",
                "to": "form.demandeReappro.quantiteDemandee"
              },
              {
                "from": "context.demandeReappro.justification",
                "to": "form.demandeReappro.justification"
              }
            ]
          },
          {
            "sourceType": "PREVIOUS_ACTIVITY",
            "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
            "mappings": [
              {
                "from": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "UserTask_Creer_Demande_Reapprovisionnement.produit.reference",
                "to": "form.produit.reference"
              },
              {
                "from": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.quantiteDemandee",
                "to": "form.demandeReappro.quantiteDemandee"
              },
              {
                "from": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.justification",
                "to": "form.demandeReappro.justification"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.demandeJustifiee",
            "to": "context.demandeJustifiee"
          },
          {
            "from": "form.commentaireResponsableAchats",
            "to": "context.commentaireResponsableAchats"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ]
      },
      "lane": {
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "roleCode": "RESPONSABLE_ACHATS",
        "displayName": "Responsable achats"
      }
    },
    {
      "activityId": "UserTask_Identifier_Produit_Stock_Faible",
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
          "RESPONSABLE_ACHATS"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.produit",
            "mappings": [
              {
                "from": "shared.produit.reference",
                "to": "form.produit.reference"
              },
              {
                "from": "shared.produit.designation",
                "to": "form.produit.designation"
              }
            ]
          },
          {
            "sourceType": "SHARED_DATA",
            "sourceRef": "shared.stock",
            "mappings": [
              {
                "from": "shared.stock.quantiteDisponible",
                "to": "form.stock.quantiteDisponible"
              },
              {
                "from": "shared.stock.seuilAlerte",
                "to": "form.stock.seuilAlerte"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "INSTANCE",
        "mappings": [
          {
            "from": "form.besoinReapprovisionnement",
            "to": "context.besoinReapprovisionnement"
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
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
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
      "activityId": "UserTask_Parametrer_Seuils_Stock",
      "activityType": "MANUAL",
      "candidateRoles": [
        "ADMINISTRATEUR"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "RESPONSABLE_ACHATS"
        ],
        "maxAssignees": 1
      },
      "automaticExecution": null,
      "input": {
        "sources": [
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
            "sourceRef": "shared.stock",
            "mappings": [
              {
                "from": "shared.stock.seuilAlerte",
                "to": "form.stock.seuilAlerte"
              },
              {
                "from": "shared.stock.quantiteDisponible",
                "to": "form.stock.quantiteDisponible"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "SHARED",
        "mappings": [
          {
            "from": "form.stock.seuilAlerte",
            "to": "shared.stock.seuilAlerte"
          },
          {
            "from": "form.dateMiseAJourSeuil",
            "to": "shared.stock.dateMiseAJourSeuil"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ]
      },
      "lane": {
        "laneId": "Lane_Administrateur",
        "laneName": "Administrateur",
        "roleCode": "ADMINISTRATEUR",
        "displayName": "Administrateur"
      }
    },
    {
      "activityId": "UserTask_Refuser_Reapprovisionnement",
      "activityType": "MANUAL",
      "candidateRoles": [
        "RESPONSABLE_ACHATS"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "RESPONSABLE_ACHATS"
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
                "from": "context.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "context.commentaireResponsableAchats",
                "to": "form.commentaireResponsableAchats"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.demandeReappro.statut",
            "to": "shared.demandereapprovisionnement.statut"
          },
          {
            "from": "form.demandeReappro.motifRefus",
            "to": "shared.demandereapprovisionnement.motifRefus"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ]
      },
      "lane": {
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "roleCode": "RESPONSABLE_ACHATS",
        "displayName": "Responsable achats"
      }
    },
    {
      "activityId": "UserTask_Valider_Reapprovisionnement",
      "activityType": "MANUAL",
      "candidateRoles": [
        "RESPONSABLE_ACHATS"
      ],
      "assignment": {
        "mode": "AUTOMATIC",
        "strategy": "ROLE_QUEUE",
        "allowPreviouslyAssignedAssignee": true,
        "manualAssignerRoles": [
          "ADMINISTRATEUR",
          "ADMINISTRATOR",
          "RESPONSABLE_ACHATS"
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
                "from": "context.demandeReappro.numero",
                "to": "form.demandeReappro.numero"
              },
              {
                "from": "context.demandeReappro.quantiteDemandee",
                "to": "form.demandeReappro.quantiteDemandee"
              }
            ]
          }
        ]
      },
      "output": {
        "storage": "BOTH",
        "mappings": [
          {
            "from": "form.demandeReappro.statut",
            "to": "shared.demandereapprovisionnement.statut"
          },
          {
            "from": "form.dateValidationAchats",
            "to": "shared.demandereapprovisionnement.dateValidationAchats"
          }
        ]
      },
      "visibility": {
        "activityViewerRoles": [
          "ADMINISTRATEUR",
          "RESPONSABLE_ACHATS"
        ],
        "dataViewerRoles": [
          "ADMINISTRATEUR",
          "GESTIONNAIRE_STOCK",
          "RESPONSABLE_ACHATS"
        ]
      },
      "lane": {
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "roleCode": "RESPONSABLE_ACHATS",
        "displayName": "Responsable achats"
      }
    }
  ],
  "roles": {
    "laneRoles": [
      {
        "roleCode": "ADMINISTRATEUR",
        "displayName": "Administrateur",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Administrateur"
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
        "roleCode": "RESPONSABLE_ACHATS",
        "displayName": "Responsable achats",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Responsable_Achats"
        ]
      }
    ],
    "lanes": [
      {
        "laneId": "Lane_Administrateur",
        "laneName": "Administrateur",
        "roleCode": "ADMINISTRATEUR",
        "displayName": "Administrateur",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "EndEvent_Admin_Optionnel",
          "StartEvent_Admin_Optionnel",
          "UserTask_Parametrer_Seuils_Stock"
        ]
      },
      {
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "roleCode": "GESTIONNAIRE_DE_STOCK",
        "displayName": "Gestionnaire de stock",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "EndEvent_Demande_Refusee",
          "EndEvent_Reapprovisionnement_Cloture",
          "ServiceTask_Mettre_A_Jour_Stock",
          "StartEvent_Reapprovisionnement",
          "UserTask_Cloturer_Demande_Refusee",
          "UserTask_Cloturer_Reapprovisionnement",
          "UserTask_Creer_Demande_Reapprovisionnement",
          "UserTask_Enregistrer_Reception_Produits",
          "UserTask_Identifier_Produit_Stock_Faible"
        ]
      },
      {
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "roleCode": "RESPONSABLE_ACHATS",
        "displayName": "Responsable achats",
        "source": "BPMN_LANE",
        "flowNodeRefs": [
          "Gateway_Demande_Justifiee",
          "UserTask_Enregistrer_Decision_Achat",
          "UserTask_Examiner_Demande_Reapprovisionnement",
          "UserTask_Refuser_Reapprovisionnement",
          "UserTask_Valider_Reapprovisionnement"
        ]
      }
    ],
    "applicationRoles": [
      {
        "roleCode": "ADMINISTRATEUR",
        "displayName": "Administrateur",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Administrateur"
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
        "roleCode": "RESPONSABLE_ACHATS",
        "displayName": "Responsable achats",
        "source": "BPMN_LANE",
        "laneIds": [
          "Lane_Responsable_Achats"
        ]
      }
    ]
  },
  "flow": {
    "nodes": [
      {
        "nodeId": "EndEvent_Admin_Optionnel",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Fin optionnel",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Administrateur",
        "laneName": "Administrateur",
        "laneRoleCode": "ADMINISTRATEUR",
        "laneRoleDisplayName": "Administrateur"
      },
      {
        "nodeId": "EndEvent_Demande_Refusee",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Fin",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "EndEvent_Reapprovisionnement_Cloture",
        "nodeType": "END_EVENT",
        "elementType": "endEvent",
        "nodeName": "Fin",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "Gateway_Demande_Justifiee",
        "nodeType": "EXCLUSIVE_GATEWAY",
        "elementType": "exclusiveGateway",
        "nodeName": "Demande justifiée ?",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "laneRoleCode": "RESPONSABLE_ACHATS",
        "laneRoleDisplayName": "Responsable achats"
      },
      {
        "nodeId": "ServiceTask_Mettre_A_Jour_Stock",
        "nodeType": "SERVICE_TASK",
        "elementType": "serviceTask",
        "nodeName": "Mettre à jour le stock",
        "executable": true,
        "activityId": "ServiceTask_Mettre_A_Jour_Stock",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "StartEvent_Admin_Optionnel",
        "nodeType": "START_EVENT",
        "elementType": "startEvent",
        "nodeName": "Début optionnel",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Administrateur",
        "laneName": "Administrateur",
        "laneRoleCode": "ADMINISTRATEUR",
        "laneRoleDisplayName": "Administrateur"
      },
      {
        "nodeId": "StartEvent_Reapprovisionnement",
        "nodeType": "START_EVENT",
        "elementType": "startEvent",
        "nodeName": "Début",
        "executable": false,
        "activityId": null,
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_Cloturer_Demande_Refusee",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Clôturer la demande refusée",
        "executable": true,
        "activityId": "UserTask_Cloturer_Demande_Refusee",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_Cloturer_Reapprovisionnement",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Clôturer le réapprovisionnement",
        "executable": true,
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_Creer_Demande_Reapprovisionnement",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Créer une demande de réapprovisionnement",
        "executable": true,
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_Enregistrer_Decision_Achat",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Enregistrer la décision d'achat",
        "executable": true,
        "activityId": "UserTask_Enregistrer_Decision_Achat",
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "laneRoleCode": "RESPONSABLE_ACHATS",
        "laneRoleDisplayName": "Responsable achats"
      },
      {
        "nodeId": "UserTask_Enregistrer_Reception_Produits",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Enregistrer la réception des produits",
        "executable": true,
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Examiner la demande de réapprovisionnement",
        "executable": true,
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "laneRoleCode": "RESPONSABLE_ACHATS",
        "laneRoleDisplayName": "Responsable achats"
      },
      {
        "nodeId": "UserTask_Identifier_Produit_Stock_Faible",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Identifier un produit en stock faible",
        "executable": true,
        "activityId": "UserTask_Identifier_Produit_Stock_Faible",
        "laneId": "Lane_Gestionnaire_Stock",
        "laneName": "Gestionnaire de stock",
        "laneRoleCode": "GESTIONNAIRE_DE_STOCK",
        "laneRoleDisplayName": "Gestionnaire de stock"
      },
      {
        "nodeId": "UserTask_Parametrer_Seuils_Stock",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Paramétrer les seuils de stock",
        "executable": true,
        "activityId": "UserTask_Parametrer_Seuils_Stock",
        "laneId": "Lane_Administrateur",
        "laneName": "Administrateur",
        "laneRoleCode": "ADMINISTRATEUR",
        "laneRoleDisplayName": "Administrateur"
      },
      {
        "nodeId": "UserTask_Refuser_Reapprovisionnement",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Refuser le réapprovisionnement",
        "executable": true,
        "activityId": "UserTask_Refuser_Reapprovisionnement",
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "laneRoleCode": "RESPONSABLE_ACHATS",
        "laneRoleDisplayName": "Responsable achats"
      },
      {
        "nodeId": "UserTask_Valider_Reapprovisionnement",
        "nodeType": "USER_TASK",
        "elementType": "userTask",
        "nodeName": "Valider le réapprovisionnement",
        "executable": true,
        "activityId": "UserTask_Valider_Reapprovisionnement",
        "laneId": "Lane_Responsable_Achats",
        "laneName": "Responsable achats",
        "laneRoleCode": "RESPONSABLE_ACHATS",
        "laneRoleDisplayName": "Responsable achats"
      }
    ],
    "transitions": [
      {
        "sequenceFlowId": "Flow_Gateway_To_Refuser",
        "sourceNodeId": "Gateway_Demande_Justifiee",
        "targetNodeId": "UserTask_Refuser_Reapprovisionnement",
        "conditionLabel": "Non",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Refuser_Reapprovisionnement"
      },
      {
        "sequenceFlowId": "Flow_Gateway_To_Valider",
        "sourceNodeId": "Gateway_Demande_Justifiee",
        "targetNodeId": "UserTask_Valider_Reapprovisionnement",
        "conditionLabel": "Oui",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Valider_Reapprovisionnement"
      },
      {
        "sequenceFlowId": "Flow_Maj_Stock_To_Cloturer_Reappro",
        "sourceNodeId": "ServiceTask_Mettre_A_Jour_Stock",
        "targetNodeId": "UserTask_Cloturer_Reapprovisionnement",
        "conditionLabel": "",
        "sourceActivityId": "ServiceTask_Mettre_A_Jour_Stock",
        "targetActivityId": "UserTask_Cloturer_Reapprovisionnement"
      },
      {
        "sequenceFlowId": "Flow_Admin_Start_To_Parametrer",
        "sourceNodeId": "StartEvent_Admin_Optionnel",
        "targetNodeId": "UserTask_Parametrer_Seuils_Stock",
        "conditionLabel": "",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Parametrer_Seuils_Stock"
      },
      {
        "sequenceFlowId": "Flow_Start_To_Identifier",
        "sourceNodeId": "StartEvent_Reapprovisionnement",
        "targetNodeId": "UserTask_Identifier_Produit_Stock_Faible",
        "conditionLabel": "",
        "sourceActivityId": null,
        "targetActivityId": "UserTask_Identifier_Produit_Stock_Faible"
      },
      {
        "sequenceFlowId": "Flow_Cloturer_Refusee_To_End",
        "sourceNodeId": "UserTask_Cloturer_Demande_Refusee",
        "targetNodeId": "EndEvent_Demande_Refusee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Cloturer_Demande_Refusee",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_Cloturer_Reappro_To_End",
        "sourceNodeId": "UserTask_Cloturer_Reapprovisionnement",
        "targetNodeId": "EndEvent_Reapprovisionnement_Cloture",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Cloturer_Reapprovisionnement",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_Creer_Demande_To_Examiner",
        "sourceNodeId": "UserTask_Creer_Demande_Reapprovisionnement",
        "targetNodeId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "targetActivityId": "UserTask_Examiner_Demande_Reapprovisionnement"
      },
      {
        "sequenceFlowId": "Flow_Enregistrer_Decision_To_Reception",
        "sourceNodeId": "UserTask_Enregistrer_Decision_Achat",
        "targetNodeId": "UserTask_Enregistrer_Reception_Produits",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Enregistrer_Decision_Achat",
        "targetActivityId": "UserTask_Enregistrer_Reception_Produits"
      },
      {
        "sequenceFlowId": "Flow_Reception_To_Maj_Stock",
        "sourceNodeId": "UserTask_Enregistrer_Reception_Produits",
        "targetNodeId": "ServiceTask_Mettre_A_Jour_Stock",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Enregistrer_Reception_Produits",
        "targetActivityId": "ServiceTask_Mettre_A_Jour_Stock"
      },
      {
        "sequenceFlowId": "Flow_Examiner_To_Gateway",
        "sourceNodeId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "targetNodeId": "Gateway_Demande_Justifiee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_Identifier_To_Creer_Demande",
        "sourceNodeId": "UserTask_Identifier_Produit_Stock_Faible",
        "targetNodeId": "UserTask_Creer_Demande_Reapprovisionnement",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Identifier_Produit_Stock_Faible",
        "targetActivityId": "UserTask_Creer_Demande_Reapprovisionnement"
      },
      {
        "sequenceFlowId": "Flow_Admin_Parametrer_To_End",
        "sourceNodeId": "UserTask_Parametrer_Seuils_Stock",
        "targetNodeId": "EndEvent_Admin_Optionnel",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Parametrer_Seuils_Stock",
        "targetActivityId": null
      },
      {
        "sequenceFlowId": "Flow_Refuser_To_Cloturer_Refusee",
        "sourceNodeId": "UserTask_Refuser_Reapprovisionnement",
        "targetNodeId": "UserTask_Cloturer_Demande_Refusee",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Refuser_Reapprovisionnement",
        "targetActivityId": "UserTask_Cloturer_Demande_Refusee"
      },
      {
        "sequenceFlowId": "Flow_Valider_To_Enregistrer_Decision",
        "sourceNodeId": "UserTask_Valider_Reapprovisionnement",
        "targetNodeId": "UserTask_Enregistrer_Decision_Achat",
        "conditionLabel": "",
        "sourceActivityId": "UserTask_Valider_Reapprovisionnement",
        "targetActivityId": "UserTask_Enregistrer_Decision_Achat"
      }
    ],
    "activityTransitions": [
      {
        "sourceActivityId": "ServiceTask_Mettre_A_Jour_Stock",
        "targetActivityId": "UserTask_Cloturer_Reapprovisionnement"
      },
      {
        "sourceActivityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "targetActivityId": "UserTask_Examiner_Demande_Reapprovisionnement"
      },
      {
        "sourceActivityId": "UserTask_Enregistrer_Decision_Achat",
        "targetActivityId": "UserTask_Enregistrer_Reception_Produits"
      },
      {
        "sourceActivityId": "UserTask_Enregistrer_Reception_Produits",
        "targetActivityId": "ServiceTask_Mettre_A_Jour_Stock"
      },
      {
        "sourceActivityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "targetActivityId": "UserTask_Refuser_Reapprovisionnement"
      },
      {
        "sourceActivityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "targetActivityId": "UserTask_Valider_Reapprovisionnement"
      },
      {
        "sourceActivityId": "UserTask_Identifier_Produit_Stock_Faible",
        "targetActivityId": "UserTask_Creer_Demande_Reapprovisionnement"
      },
      {
        "sourceActivityId": "UserTask_Refuser_Reapprovisionnement",
        "targetActivityId": "UserTask_Cloturer_Demande_Refusee"
      },
      {
        "sourceActivityId": "UserTask_Valider_Reapprovisionnement",
        "targetActivityId": "UserTask_Enregistrer_Decision_Achat"
      }
    ],
    "outgoingByActivity": {
      "ServiceTask_Mettre_A_Jour_Stock": [
        "UserTask_Cloturer_Reapprovisionnement"
      ],
      "UserTask_Cloturer_Demande_Refusee": [],
      "UserTask_Cloturer_Reapprovisionnement": [],
      "UserTask_Creer_Demande_Reapprovisionnement": [
        "UserTask_Examiner_Demande_Reapprovisionnement"
      ],
      "UserTask_Enregistrer_Decision_Achat": [
        "UserTask_Enregistrer_Reception_Produits"
      ],
      "UserTask_Enregistrer_Reception_Produits": [
        "ServiceTask_Mettre_A_Jour_Stock"
      ],
      "UserTask_Examiner_Demande_Reapprovisionnement": [
        "UserTask_Refuser_Reapprovisionnement",
        "UserTask_Valider_Reapprovisionnement"
      ],
      "UserTask_Identifier_Produit_Stock_Faible": [
        "UserTask_Creer_Demande_Reapprovisionnement"
      ],
      "UserTask_Parametrer_Seuils_Stock": [],
      "UserTask_Refuser_Reapprovisionnement": [
        "UserTask_Cloturer_Demande_Refusee"
      ],
      "UserTask_Valider_Reapprovisionnement": [
        "UserTask_Enregistrer_Decision_Achat"
      ]
    },
    "incomingByActivity": {
      "ServiceTask_Mettre_A_Jour_Stock": 1,
      "UserTask_Cloturer_Demande_Refusee": 1,
      "UserTask_Cloturer_Reapprovisionnement": 1,
      "UserTask_Creer_Demande_Reapprovisionnement": 1,
      "UserTask_Enregistrer_Decision_Achat": 1,
      "UserTask_Enregistrer_Reception_Produits": 1,
      "UserTask_Examiner_Demande_Reapprovisionnement": 1,
      "UserTask_Identifier_Produit_Stock_Faible": 0,
      "UserTask_Parametrer_Seuils_Stock": 0,
      "UserTask_Refuser_Reapprovisionnement": 1,
      "UserTask_Valider_Reapprovisionnement": 1
    },
    "outgoingByNode": {
      "EndEvent_Admin_Optionnel": [],
      "EndEvent_Demande_Refusee": [],
      "EndEvent_Reapprovisionnement_Cloture": [],
      "Gateway_Demande_Justifiee": [
        "UserTask_Refuser_Reapprovisionnement",
        "UserTask_Valider_Reapprovisionnement"
      ],
      "ServiceTask_Mettre_A_Jour_Stock": [
        "UserTask_Cloturer_Reapprovisionnement"
      ],
      "StartEvent_Admin_Optionnel": [
        "UserTask_Parametrer_Seuils_Stock"
      ],
      "StartEvent_Reapprovisionnement": [
        "UserTask_Identifier_Produit_Stock_Faible"
      ],
      "UserTask_Cloturer_Demande_Refusee": [
        "EndEvent_Demande_Refusee"
      ],
      "UserTask_Cloturer_Reapprovisionnement": [
        "EndEvent_Reapprovisionnement_Cloture"
      ],
      "UserTask_Creer_Demande_Reapprovisionnement": [
        "UserTask_Examiner_Demande_Reapprovisionnement"
      ],
      "UserTask_Enregistrer_Decision_Achat": [
        "UserTask_Enregistrer_Reception_Produits"
      ],
      "UserTask_Enregistrer_Reception_Produits": [
        "ServiceTask_Mettre_A_Jour_Stock"
      ],
      "UserTask_Examiner_Demande_Reapprovisionnement": [
        "Gateway_Demande_Justifiee"
      ],
      "UserTask_Identifier_Produit_Stock_Faible": [
        "UserTask_Creer_Demande_Reapprovisionnement"
      ],
      "UserTask_Parametrer_Seuils_Stock": [
        "EndEvent_Admin_Optionnel"
      ],
      "UserTask_Refuser_Reapprovisionnement": [
        "UserTask_Cloturer_Demande_Refusee"
      ],
      "UserTask_Valider_Reapprovisionnement": [
        "UserTask_Enregistrer_Decision_Achat"
      ]
    },
    "incomingByNode": {
      "EndEvent_Admin_Optionnel": 1,
      "EndEvent_Demande_Refusee": 1,
      "EndEvent_Reapprovisionnement_Cloture": 1,
      "Gateway_Demande_Justifiee": 1,
      "ServiceTask_Mettre_A_Jour_Stock": 1,
      "StartEvent_Admin_Optionnel": 0,
      "StartEvent_Reapprovisionnement": 0,
      "UserTask_Cloturer_Demande_Refusee": 1,
      "UserTask_Cloturer_Reapprovisionnement": 1,
      "UserTask_Creer_Demande_Reapprovisionnement": 1,
      "UserTask_Enregistrer_Decision_Achat": 1,
      "UserTask_Enregistrer_Reception_Produits": 1,
      "UserTask_Examiner_Demande_Reapprovisionnement": 1,
      "UserTask_Identifier_Produit_Stock_Faible": 1,
      "UserTask_Parametrer_Seuils_Stock": 1,
      "UserTask_Refuser_Reapprovisionnement": 1,
      "UserTask_Valider_Reapprovisionnement": 1
    }
  },
  "summary": {
    "activityCount": 11,
    "manualActivityCount": 10,
    "automaticActivityCount": 1,
    "flowNodeCount": 17,
    "controlNodeCount": 6,
    "gatewayCount": 1,
    "transitionCount": 15,
    "activityTransitionCount": 9,
    "startActivityCount": 2,
    "manualActivityIds": [
      "UserTask_Cloturer_Demande_Refusee",
      "UserTask_Cloturer_Reapprovisionnement",
      "UserTask_Creer_Demande_Reapprovisionnement",
      "UserTask_Enregistrer_Decision_Achat",
      "UserTask_Enregistrer_Reception_Produits",
      "UserTask_Examiner_Demande_Reapprovisionnement",
      "UserTask_Identifier_Produit_Stock_Faible",
      "UserTask_Parametrer_Seuils_Stock",
      "UserTask_Refuser_Reapprovisionnement",
      "UserTask_Valider_Reapprovisionnement"
    ],
    "automaticActivityIds": [
      "ServiceTask_Mettre_A_Jour_Stock"
    ],
    "startableRoleCount": 2,
    "monitorRoleCount": 2,
    "laneRoleCount": 3
  }
});

export default ReapprovisionnementStockProcessV1RuntimeContract;
