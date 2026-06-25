export const CommandeClientProcessV1DataContract = Object.freeze({
  "schemaVersion": 1,
  "modelKey": "commande-client",
  "title": "Commande client",
  "versionNumber": 1,
  "status": "DEPLOYED",
  "deployedAt": "2026-06-25T14:03:42.077Z",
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
      "activityId": "UserTask_AnnulerCommande",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "commande"
        ]
      }
    },
    {
      "activityId": "UserTask_ConfirmerCommandePreparee",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "commande"
        ]
      }
    },
    {
      "activityId": "UserTask_ConsulterConfirmation",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 1,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_EnregistrerPreparation",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "commande"
        ]
      }
    },
    {
      "activityId": "UserTask_InformerClientAttente",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_MarquerCommandeAttenteStock",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "commande"
        ]
      }
    },
    {
      "activityId": "UserTask_NotifierAnnulationClient",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_PasserCommande",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 2,
        "inputMappingCount": 6,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "commande"
        ]
      }
    },
    {
      "activityId": "UserTask_PreparerCommande",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 3,
        "inputMappingCount": 6,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [
          "commande",
          "stock"
        ],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_ValiderCommande",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "commande"
        ]
      }
    },
    {
      "activityId": "UserTask_VerifierDisponibiliteProduits",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 3,
        "inputMappingCount": 6,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [
          "commande",
          "stock"
        ],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_VerifierInfosCommande",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 2,
        "inputMappingCount": 8,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    }
  ],
  "lineage": {
    "edges": [
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_AnnulerCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_AnnulerCommande:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_AnnulerCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireCommercial",
        "targetPath": "form.commentaireCommercial",
        "edgeId": "UserTask_AnnulerCommande:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_AnnulerCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_AnnulerCommande:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_AnnulerCommande",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_AnnulerCommande:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_AnnulerCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.motifAnnulation",
        "targetPath": "shared.commande.motifAnnulation",
        "edgeId": "UserTask_AnnulerCommande:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_AnnulerCommande",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.motifAnnulation",
        "targetPath": "shared.commande.motifAnnulation",
        "edgeId": "UserTask_AnnulerCommande:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_ConfirmerCommandePreparee:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.statut",
        "targetPath": "form.commande.statut",
        "edgeId": "UserTask_ConfirmerCommandePreparee:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.referenceColis",
        "targetPath": "form.referenceColis",
        "edgeId": "UserTask_ConfirmerCommandePreparee:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_ConfirmerCommandePreparee:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_ConfirmerCommandePreparee:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateConfirmationPreparation",
        "targetPath": "shared.commande.dateConfirmationPreparation",
        "edgeId": "UserTask_ConfirmerCommandePreparee:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ConfirmerCommandePreparee",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateConfirmationPreparation",
        "targetPath": "shared.commande.dateConfirmationPreparation",
        "edgeId": "UserTask_ConfirmerCommandePreparee:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ConsulterConfirmation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_ConsulterConfirmation:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ConsulterConfirmation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.statut",
        "targetPath": "form.commande.statut",
        "edgeId": "UserTask_ConsulterConfirmation:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ConsulterConfirmation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.referenceColis",
        "targetPath": "form.referenceColis",
        "edgeId": "UserTask_ConsulterConfirmation:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ConsulterConfirmation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateConsultationClient",
        "targetPath": "context.dateConsultationClient",
        "edgeId": "UserTask_ConsulterConfirmation:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_EnregistrerPreparation:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.referenceColis",
        "targetPath": "form.referenceColis",
        "edgeId": "UserTask_EnregistrerPreparation:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentairePreparation",
        "targetPath": "form.commentairePreparation",
        "edgeId": "UserTask_EnregistrerPreparation:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_EnregistrerPreparation:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_EnregistrerPreparation:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.datePreparation",
        "targetPath": "shared.commande.datePreparation",
        "edgeId": "UserTask_EnregistrerPreparation:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.datePreparation",
        "targetPath": "shared.commande.datePreparation",
        "edgeId": "UserTask_EnregistrerPreparation:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.referenceColis",
        "targetPath": "shared.commande.referenceColis",
        "edgeId": "UserTask_EnregistrerPreparation:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_EnregistrerPreparation",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.referenceColis",
        "targetPath": "shared.commande.referenceColis",
        "edgeId": "UserTask_EnregistrerPreparation:OUT:SHARED_DATA:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_InformerClientAttente",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_InformerClientAttente:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_InformerClientAttente",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.dateMiseEnAttente",
        "targetPath": "form.dateMiseEnAttente",
        "edgeId": "UserTask_InformerClientAttente:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_InformerClientAttente",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "edgeId": "UserTask_InformerClientAttente:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_InformerClientAttente",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient",
        "edgeId": "UserTask_InformerClientAttente:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_InformerClientAttente",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification",
        "edgeId": "UserTask_InformerClientAttente:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_MarquerCommandeAttenteStock",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_MarquerCommandeAttenteStock:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_MarquerCommandeAttenteStock",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "edgeId": "UserTask_MarquerCommandeAttenteStock:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_MarquerCommandeAttenteStock",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_MarquerCommandeAttenteStock:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_MarquerCommandeAttenteStock",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_MarquerCommandeAttenteStock:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_MarquerCommandeAttenteStock",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateMiseEnAttente",
        "targetPath": "shared.commande.dateMiseEnAttente",
        "edgeId": "UserTask_MarquerCommandeAttenteStock:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_MarquerCommandeAttenteStock",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateMiseEnAttente",
        "targetPath": "shared.commande.dateMiseEnAttente",
        "edgeId": "UserTask_MarquerCommandeAttenteStock:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_NotifierAnnulationClient",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_NotifierAnnulationClient:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_NotifierAnnulationClient",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.motifAnnulation",
        "targetPath": "form.commande.motifAnnulation",
        "edgeId": "UserTask_NotifierAnnulationClient:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_NotifierAnnulationClient",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient",
        "edgeId": "UserTask_NotifierAnnulationClient:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_NotifierAnnulationClient",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification",
        "edgeId": "UserTask_NotifierAnnulationClient:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PasserCommande",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "catalogue",
        "sourcePath": "catalogue.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_PasserCommande:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PasserCommande",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "catalogue",
        "sourcePath": "catalogue.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_PasserCommande:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PasserCommande",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "catalogue",
        "sourcePath": "catalogue.commande.adresseLivraison",
        "targetPath": "form.commande.adresseLivraison",
        "edgeId": "UserTask_PasserCommande:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PasserCommande",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_PasserCommande:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PasserCommande",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_PasserCommande:IN:1:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PasserCommande",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.commande.adresseLivraison",
        "targetPath": "form.commande.adresseLivraison",
        "edgeId": "UserTask_PasserCommande:IN:1:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PasserCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.numero",
        "targetPath": "shared.commande.numero",
        "edgeId": "UserTask_PasserCommande:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PasserCommande",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.numero",
        "targetPath": "shared.commande.numero",
        "edgeId": "UserTask_PasserCommande:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PasserCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.total",
        "targetPath": "shared.commande.total",
        "edgeId": "UserTask_PasserCommande:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PasserCommande",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.total",
        "targetPath": "shared.commande.total",
        "edgeId": "UserTask_PasserCommande:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PasserCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.dateSoumission",
        "targetPath": "shared.commande.dateSoumission",
        "edgeId": "UserTask_PasserCommande:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PasserCommande",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.dateSoumission",
        "targetPath": "shared.commande.dateSoumission",
        "edgeId": "UserTask_PasserCommande:OUT:SHARED_DATA:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PreparerCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_PreparerCommande:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PreparerCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_PreparerCommande:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PreparerCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "edgeId": "UserTask_PreparerCommande:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PreparerCommande",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_PreparerCommande:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PreparerCommande",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_PreparerCommande:IN:1:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_PreparerCommande",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "edgeId": "UserTask_PreparerCommande:IN:2:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PreparerCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.decisionPreparation",
        "targetPath": "context.decisionPreparation",
        "edgeId": "UserTask_PreparerCommande:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PreparerCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.referenceColis",
        "targetPath": "context.referenceColis",
        "edgeId": "UserTask_PreparerCommande:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_PreparerCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentairePreparation",
        "targetPath": "context.commentairePreparation",
        "edgeId": "UserTask_PreparerCommande:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ValiderCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_ValiderCommande:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ValiderCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_ValiderCommande:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_ValiderCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.total",
        "targetPath": "form.commande.total",
        "edgeId": "UserTask_ValiderCommande:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ValiderCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_ValiderCommande:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ValiderCommande",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut",
        "edgeId": "UserTask_ValiderCommande:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ValiderCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateValidationCommerciale",
        "targetPath": "shared.commande.dateValidationCommerciale",
        "edgeId": "UserTask_ValiderCommande:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_ValiderCommande",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateValidationCommerciale",
        "targetPath": "shared.commande.dateValidationCommerciale",
        "edgeId": "UserTask_ValiderCommande:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:IN:1:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:IN:2:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.stockDisponible",
        "targetPath": "context.stockDisponible",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_VerifierDisponibiliteProduits",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireStock",
        "targetPath": "context.commentaireStock",
        "edgeId": "UserTask_VerifierDisponibiliteProduits:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_VerifierInfosCommande:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_VerifierInfosCommande:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_VerifierInfosCommande:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.total",
        "targetPath": "form.commande.total",
        "edgeId": "UserTask_VerifierInfosCommande:IN:0:3"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_VerifierInfosCommande:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_VerifierInfosCommande:IN:1:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.commande.lignes",
        "targetPath": "form.commande.lignes",
        "edgeId": "UserTask_VerifierInfosCommande:IN:1:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.commande.total",
        "targetPath": "form.commande.total",
        "edgeId": "UserTask_VerifierInfosCommande:IN:1:3"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commandeRecevable",
        "targetPath": "context.commandeRecevable",
        "edgeId": "UserTask_VerifierInfosCommande:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_VerifierInfosCommande",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireCommercial",
        "targetPath": "context.commentaireCommercial",
        "edgeId": "UserTask_VerifierInfosCommande:OUT:PROCESS_INSTANCE:1"
      }
    ]
  },
  "sharedData": {
    "entities": [
      {
        "entityKey": "client",
        "displayName": "Client",
        "tableName": "shared_client",
        "fields": [
          {
            "name": "identite",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "email",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "telephone",
            "type": "STRING",
            "required": false,
            "indexed": false,
            "unique": false
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [],
        "consumedByActivities": [],
        "fieldPaths": []
      },
      {
        "entityKey": "commande",
        "displayName": "Commande",
        "tableName": "shared_commande",
        "fields": [
          {
            "name": "numero",
            "type": "STRING",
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
          },
          {
            "name": "total",
            "type": "DECIMAL",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "adresseLivraison",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [
          "UserTask_AnnulerCommande",
          "UserTask_ConfirmerCommandePreparee",
          "UserTask_EnregistrerPreparation",
          "UserTask_MarquerCommandeAttenteStock",
          "UserTask_PasserCommande",
          "UserTask_ValiderCommande"
        ],
        "consumedByActivities": [
          "UserTask_PreparerCommande",
          "UserTask_VerifierDisponibiliteProduits"
        ],
        "fieldPaths": [
          "shared.commande",
          "shared.commande.dateConfirmationPreparation",
          "shared.commande.dateMiseEnAttente",
          "shared.commande.datePreparation",
          "shared.commande.dateSoumission",
          "shared.commande.dateValidationCommerciale",
          "shared.commande.lignes",
          "shared.commande.motifAnnulation",
          "shared.commande.numero",
          "shared.commande.referenceColis",
          "shared.commande.statut",
          "shared.commande.total"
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
            "name": "prixUnitaire",
            "type": "DECIMAL",
            "required": true,
            "indexed": false,
            "unique": false
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [],
        "consumedByActivities": [],
        "fieldPaths": []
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
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [],
        "consumedByActivities": [
          "UserTask_PreparerCommande",
          "UserTask_VerifierDisponibiliteProduits"
        ],
        "fieldPaths": [
          "shared.stock",
          "shared.stock.disponibilite"
        ]
      }
    ],
    "modeledEntityKeys": [
      "client",
      "commande",
      "produit",
      "stock"
    ],
    "inferredEntityKeys": []
  },
  "warnings": [],
  "summary": {
    "activityCount": 12,
    "inputSourceCount": 18,
    "inputMappingCount": 47,
    "outputMappingCount": 26,
    "lineageEdgeCount": 87,
    "sharedDataEntityCount": 4,
    "sharedDataRelationCount": 0,
    "modeledSharedDataEntityCount": 4,
    "inferredSharedDataEntityCount": 0,
    "warningCount": 0
  }
});

export default CommandeClientProcessV1DataContract;
