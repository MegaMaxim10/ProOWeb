export const ReapprovisionnementStockProcessV1DataContract = Object.freeze({
  "schemaVersion": 1,
  "modelKey": "reapprovisionnement-stock",
  "title": "Réapprovisionnement du stock",
  "versionNumber": 1,
  "status": "DEPLOYED",
  "deployedAt": "2026-06-23T05:17:49.122Z",
  "persistence": {
    "instanceStore": "PROCESS_INSTANCE_CONTEXT",
    "sharedDataStore": "SHARED_DATA_STORE",
    "strategies": [
      "INSTANCE",
      "SHARED",
      "BOTH"
    ]
  },
  "activities": [
    {
      "activityId": "ServiceTask_Mettre_A_Jour_Stock",
      "activityType": "AUTOMATIC",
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
      "dataFootprint": {
        "inputSourceCount": 2,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [
          "produit"
        ],
        "sharedDataProducedEntities": [
          "stock"
        ]
      }
    },
    {
      "activityId": "UserTask_Cloturer_Demande_Refusee",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Cloturer_Reapprovisionnement",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 4,
        "inputMappingCount": 6,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [
          "demandereapprovisionnement",
          "produit",
          "stock"
        ],
        "sharedDataProducedEntities": [
          "demandereapprovisionnement"
        ]
      }
    },
    {
      "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 3,
        "inputMappingCount": 5,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [
          "produit",
          "stock"
        ],
        "sharedDataProducedEntities": [
          "demandereapprovisionnement"
        ]
      }
    },
    {
      "activityId": "UserTask_Enregistrer_Decision_Achat",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Enregistrer_Reception_Produits",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "demandereapprovisionnement"
        ]
      }
    },
    {
      "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 2,
        "inputMappingCount": 8,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Identifier_Produit_Stock_Faible",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 2,
        "inputMappingCount": 4,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [
          "produit",
          "stock"
        ],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Parametrer_Seuils_Stock",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 2,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [
          "produit",
          "stock"
        ],
        "sharedDataProducedEntities": [
          "stock"
        ]
      }
    },
    {
      "activityId": "UserTask_Refuser_Reapprovisionnement",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "demandereapprovisionnement"
        ]
      }
    },
    {
      "activityId": "UserTask_Valider_Reapprovisionnement",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "demandereapprovisionnement"
        ]
      }
    }
  ],
  "lineage": {
    "edges": [
      {
        "edgeType": "INPUT",
        "activityId": "ServiceTask_Mettre_A_Jour_Stock",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "ServiceTask_Mettre_A_Jour_Stock:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "ServiceTask_Mettre_A_Jour_Stock",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.quantiteRecue",
        "targetPath": "form.quantiteRecue",
        "edgeId": "ServiceTask_Mettre_A_Jour_Stock:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "ServiceTask_Mettre_A_Jour_Stock",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "ServiceTask_Mettre_A_Jour_Stock:IN:1:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "ServiceTask_Mettre_A_Jour_Stock",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.stock.quantiteDisponible",
        "targetPath": "shared.stock.quantiteDisponible",
        "edgeId": "ServiceTask_Mettre_A_Jour_Stock:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "ServiceTask_Mettre_A_Jour_Stock",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.stock.dateDernierMouvement",
        "targetPath": "shared.stock.dateDernierMouvement",
        "edgeId": "ServiceTask_Mettre_A_Jour_Stock:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Demande_Refusee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Cloturer_Demande_Refusee:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Demande_Refusee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.motifRefus",
        "targetPath": "form.demandeReappro.motifRefus",
        "edgeId": "UserTask_Cloturer_Demande_Refusee:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Demande_Refusee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateCloture",
        "targetPath": "context.dateCloture",
        "edgeId": "UserTask_Cloturer_Demande_Refusee:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Demande_Refusee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireCloture",
        "targetPath": "context.commentaireCloture",
        "edgeId": "UserTask_Cloturer_Demande_Refusee:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.demandereapprovisionnement",
        "sourcePath": "shared.demandereapprovisionnement.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:IN:2:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:IN:3:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateCloture",
        "targetPath": "shared.demandereapprovisionnement.dateCloture",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateCloture",
        "targetPath": "shared.demandereapprovisionnement.dateCloture",
        "edgeId": "UserTask_Cloturer_Reapprovisionnement:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.besoinReapprovisionnement",
        "targetPath": "form.besoinReapprovisionnement",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:IN:2:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeReappro.numero",
        "targetPath": "shared.demandereapprovisionnement.numero",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.demandeReappro.numero",
        "targetPath": "shared.demandereapprovisionnement.numero",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeReappro.quantiteDemandee",
        "targetPath": "shared.demandereapprovisionnement.quantiteDemandee",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.demandeReappro.quantiteDemandee",
        "targetPath": "shared.demandereapprovisionnement.quantiteDemandee",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeReappro.justification",
        "targetPath": "shared.demandereapprovisionnement.justification",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.demandeReappro.justification",
        "targetPath": "shared.demandereapprovisionnement.justification",
        "edgeId": "UserTask_Creer_Demande_Reapprovisionnement:OUT:SHARED_DATA:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Decision_Achat",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Enregistrer_Decision_Achat:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Decision_Achat",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.dateValidationAchats",
        "targetPath": "form.dateValidationAchats",
        "edgeId": "UserTask_Enregistrer_Decision_Achat:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision_Achat",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.decisionAchat",
        "targetPath": "context.decisionAchat",
        "edgeId": "UserTask_Enregistrer_Decision_Achat:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision_Achat",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.referenceDecisionAchat",
        "targetPath": "context.referenceDecisionAchat",
        "edgeId": "UserTask_Enregistrer_Decision_Achat:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.quantiteRecue",
        "targetPath": "shared.demandereapprovisionnement.quantiteRecue",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.quantiteRecue",
        "targetPath": "shared.demandereapprovisionnement.quantiteRecue",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateReception",
        "targetPath": "shared.demandereapprovisionnement.dateReception",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateReception",
        "targetPath": "shared.demandereapprovisionnement.dateReception",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireReception",
        "targetPath": "shared.demandereapprovisionnement.commentaireReception",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Reception_Produits",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commentaireReception",
        "targetPath": "shared.demandereapprovisionnement.commentaireReception",
        "edgeId": "UserTask_Enregistrer_Reception_Produits:OUT:SHARED_DATA:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.justification",
        "targetPath": "form.demandeReappro.justification",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:0:3"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:1:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:1:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.justification",
        "targetPath": "form.demandeReappro.justification",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:IN:1:3"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeJustifiee",
        "targetPath": "context.demandeJustifiee",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireResponsableAchats",
        "targetPath": "context.commentaireResponsableAchats",
        "edgeId": "UserTask_Examiner_Demande_Reapprovisionnement:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Identifier_Produit_Stock_Faible",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Identifier_Produit_Stock_Faible:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Identifier_Produit_Stock_Faible",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.designation",
        "targetPath": "form.produit.designation",
        "edgeId": "UserTask_Identifier_Produit_Stock_Faible:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Identifier_Produit_Stock_Faible",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "edgeId": "UserTask_Identifier_Produit_Stock_Faible:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Identifier_Produit_Stock_Faible",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.seuilAlerte",
        "targetPath": "form.stock.seuilAlerte",
        "edgeId": "UserTask_Identifier_Produit_Stock_Faible:IN:1:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Identifier_Produit_Stock_Faible",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.besoinReapprovisionnement",
        "targetPath": "context.besoinReapprovisionnement",
        "edgeId": "UserTask_Identifier_Produit_Stock_Faible:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Identifier_Produit_Stock_Faible",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireStock",
        "targetPath": "context.commentaireStock",
        "edgeId": "UserTask_Identifier_Produit_Stock_Faible:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Parametrer_Seuils_Stock",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Parametrer_Seuils_Stock:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Parametrer_Seuils_Stock",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.seuilAlerte",
        "targetPath": "form.stock.seuilAlerte",
        "edgeId": "UserTask_Parametrer_Seuils_Stock:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Parametrer_Seuils_Stock",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "edgeId": "UserTask_Parametrer_Seuils_Stock:IN:1:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Parametrer_Seuils_Stock",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.stock.seuilAlerte",
        "targetPath": "shared.stock.seuilAlerte",
        "edgeId": "UserTask_Parametrer_Seuils_Stock:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Parametrer_Seuils_Stock",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateMiseAJourSeuil",
        "targetPath": "shared.stock.dateMiseAJourSeuil",
        "edgeId": "UserTask_Parametrer_Seuils_Stock:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Refuser_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Refuser_Reapprovisionnement:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Refuser_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireResponsableAchats",
        "targetPath": "form.commentaireResponsableAchats",
        "edgeId": "UserTask_Refuser_Reapprovisionnement:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Refuser_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut",
        "edgeId": "UserTask_Refuser_Reapprovisionnement:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Refuser_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut",
        "edgeId": "UserTask_Refuser_Reapprovisionnement:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Refuser_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeReappro.motifRefus",
        "targetPath": "shared.demandereapprovisionnement.motifRefus",
        "edgeId": "UserTask_Refuser_Reapprovisionnement:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Refuser_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.demandeReappro.motifRefus",
        "targetPath": "shared.demandereapprovisionnement.motifRefus",
        "edgeId": "UserTask_Refuser_Reapprovisionnement:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Valider_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "edgeId": "UserTask_Valider_Reapprovisionnement:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Valider_Reapprovisionnement",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "edgeId": "UserTask_Valider_Reapprovisionnement:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Valider_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut",
        "edgeId": "UserTask_Valider_Reapprovisionnement:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Valider_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut",
        "edgeId": "UserTask_Valider_Reapprovisionnement:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Valider_Reapprovisionnement",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateValidationAchats",
        "targetPath": "shared.demandereapprovisionnement.dateValidationAchats",
        "edgeId": "UserTask_Valider_Reapprovisionnement:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Valider_Reapprovisionnement",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateValidationAchats",
        "targetPath": "shared.demandereapprovisionnement.dateValidationAchats",
        "edgeId": "UserTask_Valider_Reapprovisionnement:OUT:SHARED_DATA:1"
      }
    ]
  },
  "sharedData": {
    "entities": [
      {
        "entityKey": "demandereapprovisionnement",
        "displayName": "DemandeReapprovisionnement",
        "tableName": "shared_demandereapprovisionnement",
        "fields": [
          {
            "name": "numero",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "quantiteDemandee",
            "type": "DECIMAL",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "statut",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [
          "UserTask_Cloturer_Reapprovisionnement",
          "UserTask_Creer_Demande_Reapprovisionnement",
          "UserTask_Enregistrer_Reception_Produits",
          "UserTask_Refuser_Reapprovisionnement",
          "UserTask_Valider_Reapprovisionnement"
        ],
        "consumedByActivities": [
          "UserTask_Cloturer_Reapprovisionnement"
        ],
        "fieldPaths": [
          "shared.demandereapprovisionnement",
          "shared.demandereapprovisionnement.commentaireReception",
          "shared.demandereapprovisionnement.dateCloture",
          "shared.demandereapprovisionnement.dateReception",
          "shared.demandereapprovisionnement.dateValidationAchats",
          "shared.demandereapprovisionnement.justification",
          "shared.demandereapprovisionnement.motifRefus",
          "shared.demandereapprovisionnement.numero",
          "shared.demandereapprovisionnement.quantiteDemandee",
          "shared.demandereapprovisionnement.quantiteRecue",
          "shared.demandereapprovisionnement.statut"
        ]
      },
      {
        "entityKey": "produit",
        "displayName": "Produit",
        "tableName": "shared_produit",
        "fields": [
          {
            "name": "reference",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "designation",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "categorie",
            "type": "STRING",
            "required": false,
            "indexed": false,
            "unique": false
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [],
        "consumedByActivities": [
          "ServiceTask_Mettre_A_Jour_Stock",
          "UserTask_Cloturer_Reapprovisionnement",
          "UserTask_Creer_Demande_Reapprovisionnement",
          "UserTask_Identifier_Produit_Stock_Faible",
          "UserTask_Parametrer_Seuils_Stock"
        ],
        "fieldPaths": [
          "shared.produit",
          "shared.produit.designation",
          "shared.produit.reference"
        ]
      },
      {
        "entityKey": "stock",
        "displayName": "Stock",
        "tableName": "shared_stock",
        "fields": [
          {
            "name": "referenceProduit",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "quantiteDisponible",
            "type": "DECIMAL",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "seuilAlerte",
            "type": "DECIMAL",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "dateDernierMouvement",
            "type": "DATETIME",
            "required": false,
            "indexed": false,
            "unique": false
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [
          "ServiceTask_Mettre_A_Jour_Stock",
          "UserTask_Parametrer_Seuils_Stock"
        ],
        "consumedByActivities": [
          "UserTask_Cloturer_Reapprovisionnement",
          "UserTask_Creer_Demande_Reapprovisionnement",
          "UserTask_Identifier_Produit_Stock_Faible",
          "UserTask_Parametrer_Seuils_Stock"
        ],
        "fieldPaths": [
          "shared.stock",
          "shared.stock.dateDernierMouvement",
          "shared.stock.dateMiseAJourSeuil",
          "shared.stock.quantiteDisponible",
          "shared.stock.seuilAlerte"
        ]
      }
    ],
    "modeledEntityKeys": [
      "demandereapprovisionnement",
      "produit",
      "stock"
    ],
    "inferredEntityKeys": []
  },
  "warnings": [],
  "summary": {
    "activityCount": 11,
    "inputSourceCount": 20,
    "inputMappingCount": 40,
    "outputMappingCount": 24,
    "lineageEdgeCount": 76,
    "sharedDataEntityCount": 3,
    "sharedDataRelationCount": 0,
    "modeledSharedDataEntityCount": 3,
    "inferredSharedDataEntityCount": 0,
    "warningCount": 0
  }
});

export default ReapprovisionnementStockProcessV1DataContract;
