export const ReclamationProduitProcessV1DataContract = Object.freeze({
  "schemaVersion": 1,
  "modelKey": "reclamation-produit",
  "title": "Réclamation de produit",
  "versionNumber": 1,
  "status": "DEPLOYED",
  "deployedAt": "2026-06-25T14:03:42.809Z",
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
      "activityId": "UserTask_Analyser_Motif_Reclamation",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Cloturer_Reclamation",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "reclamation"
        ]
      }
    },
    {
      "activityId": "UserTask_Consulter_Reponse",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 1,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Deposer_Reclamation_Produit",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 4,
        "inputMappingCount": 6,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [
          "client",
          "commande",
          "produit"
        ],
        "sharedDataProducedEntities": [
          "reclamation"
        ]
      }
    },
    {
      "activityId": "UserTask_Enregistrer_Decision",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 3,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "reclamation"
        ]
      }
    },
    {
      "activityId": "UserTask_Examiner_Solution_Proposee",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Notifier_Client_Decision",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Notifier_Client_Rejet",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Proposer_Solution",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Qualifier_Reclamation",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 3,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Rejeter_Reclamation",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": [
          "reclamation"
        ]
      }
    },
    {
      "activityId": "UserTask_Renseigner_Resultat_Verification",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Reviser_Solution",
      "activityType": "MANUAL",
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
      "dataFootprint": {
        "inputSourceCount": 1,
        "inputMappingCount": 2,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Verifier_Commande_Concernee",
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
      "dataFootprint": {
        "inputSourceCount": 4,
        "inputMappingCount": 6,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [
          "client",
          "commande",
          "produit"
        ],
        "sharedDataProducedEntities": []
      }
    },
    {
      "activityId": "UserTask_Verifier_Reference_Etat_Produit",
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
      "dataFootprint": {
        "inputSourceCount": 4,
        "inputMappingCount": 6,
        "outputMappingCount": 2,
        "sharedDataConsumedEntities": [
          "commande",
          "produit",
          "reclamation"
        ],
        "sharedDataProducedEntities": []
      }
    }
  ],
  "lineage": {
    "edges": [
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Analyser_Motif_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Analyser_Motif_Reclamation:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Analyser_Motif_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.categorieReclamation",
        "targetPath": "form.categorieReclamation",
        "edgeId": "UserTask_Analyser_Motif_Reclamation:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Analyser_Motif_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Analyser_Motif_Reclamation:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Analyser_Motif_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.verificationStockNecessaire",
        "targetPath": "context.verificationStockNecessaire",
        "edgeId": "UserTask_Analyser_Motif_Reclamation:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Analyser_Motif_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.validationCommercialeNecessaire",
        "targetPath": "context.validationCommercialeNecessaire",
        "edgeId": "UserTask_Analyser_Motif_Reclamation:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Analyser_Motif_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.analyseServiceClient",
        "targetPath": "context.analyseServiceClient",
        "edgeId": "UserTask_Analyser_Motif_Reclamation:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Cloturer_Reclamation:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.type",
        "targetPath": "form.decision.type",
        "edgeId": "UserTask_Cloturer_Reclamation:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Cloturer_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.notificationClient",
        "targetPath": "form.notificationClient",
        "edgeId": "UserTask_Cloturer_Reclamation:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut",
        "edgeId": "UserTask_Cloturer_Reclamation:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reclamation",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut",
        "edgeId": "UserTask_Cloturer_Reclamation:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateCloture",
        "targetPath": "shared.reclamation.dateCloture",
        "edgeId": "UserTask_Cloturer_Reclamation:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Cloturer_Reclamation",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.dateCloture",
        "targetPath": "shared.reclamation.dateCloture",
        "edgeId": "UserTask_Cloturer_Reclamation:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Consulter_Reponse",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Consulter_Reponse:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Consulter_Reponse",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.type",
        "targetPath": "form.decision.type",
        "edgeId": "UserTask_Consulter_Reponse:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Consulter_Reponse",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.commentaire",
        "targetPath": "form.decision.commentaire",
        "edgeId": "UserTask_Consulter_Reponse:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Consulter_Reponse",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateConsultationClient",
        "targetPath": "context.dateConsultationClient",
        "edgeId": "UserTask_Consulter_Reponse:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.client",
        "sourcePath": "shared.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:IN:2:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:IN:3:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamation.numero",
        "targetPath": "shared.reclamation.numero",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.reclamation.numero",
        "targetPath": "shared.reclamation.numero",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamation.motif",
        "targetPath": "shared.reclamation.motif",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.reclamation.motif",
        "targetPath": "shared.reclamation.motif",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamation.description",
        "targetPath": "shared.reclamation.description",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Deposer_Reclamation_Produit",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.reclamation.description",
        "targetPath": "shared.reclamation.description",
        "edgeId": "UserTask_Deposer_Reclamation_Produit:OUT:SHARED_DATA:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Enregistrer_Decision:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionProposee",
        "targetPath": "form.solutionProposee",
        "edgeId": "UserTask_Enregistrer_Decision:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionAcceptee",
        "targetPath": "form.solutionAcceptee",
        "edgeId": "UserTask_Enregistrer_Decision:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.decision.type",
        "targetPath": "shared.reclamation.decision.type",
        "edgeId": "UserTask_Enregistrer_Decision:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.decision.type",
        "targetPath": "shared.reclamation.decision.type",
        "edgeId": "UserTask_Enregistrer_Decision:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.decision.commentaire",
        "targetPath": "shared.reclamation.decision.commentaire",
        "edgeId": "UserTask_Enregistrer_Decision:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.decision.commentaire",
        "targetPath": "shared.reclamation.decision.commentaire",
        "edgeId": "UserTask_Enregistrer_Decision:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut",
        "edgeId": "UserTask_Enregistrer_Decision:OUT:PROCESS_INSTANCE:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Enregistrer_Decision",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut",
        "edgeId": "UserTask_Enregistrer_Decision:OUT:SHARED_DATA:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Solution_Proposee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Examiner_Solution_Proposee:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Examiner_Solution_Proposee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionProposee",
        "targetPath": "form.solutionProposee",
        "edgeId": "UserTask_Examiner_Solution_Proposee:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Examiner_Solution_Proposee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.solutionAcceptee",
        "targetPath": "context.solutionAcceptee",
        "edgeId": "UserTask_Examiner_Solution_Proposee:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Examiner_Solution_Proposee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireCommercial",
        "targetPath": "context.commentaireCommercial",
        "edgeId": "UserTask_Examiner_Solution_Proposee:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Notifier_Client_Decision",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Notifier_Client_Decision:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Notifier_Client_Decision",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.type",
        "targetPath": "form.decision.type",
        "edgeId": "UserTask_Notifier_Client_Decision:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Notifier_Client_Decision",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.commentaire",
        "targetPath": "form.decision.commentaire",
        "edgeId": "UserTask_Notifier_Client_Decision:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Notifier_Client_Decision",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient",
        "edgeId": "UserTask_Notifier_Client_Decision:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Notifier_Client_Decision",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification",
        "edgeId": "UserTask_Notifier_Client_Decision:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Notifier_Client_Rejet",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Notifier_Client_Rejet:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Notifier_Client_Rejet",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.motifRejet",
        "targetPath": "form.reclamation.motifRejet",
        "edgeId": "UserTask_Notifier_Client_Rejet:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Notifier_Client_Rejet",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient",
        "edgeId": "UserTask_Notifier_Client_Rejet:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Notifier_Client_Rejet",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification",
        "edgeId": "UserTask_Notifier_Client_Rejet:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Proposer_Solution",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.analyseServiceClient",
        "targetPath": "form.analyseServiceClient",
        "edgeId": "UserTask_Proposer_Solution:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Proposer_Solution",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.resultatVerificationProduit",
        "targetPath": "form.resultatVerificationProduit",
        "edgeId": "UserTask_Proposer_Solution:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Proposer_Solution",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "edgeId": "UserTask_Proposer_Solution:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Proposer_Solution",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.solutionProposee",
        "targetPath": "context.solutionProposee",
        "edgeId": "UserTask_Proposer_Solution:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Proposer_Solution",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.validationCommercialeNecessaire",
        "targetPath": "context.validationCommercialeNecessaire",
        "edgeId": "UserTask_Proposer_Solution:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Qualifier_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Qualifier_Reclamation:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Qualifier_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.motif",
        "targetPath": "form.reclamation.motif",
        "edgeId": "UserTask_Qualifier_Reclamation:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Qualifier_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.description",
        "targetPath": "form.reclamation.description",
        "edgeId": "UserTask_Qualifier_Reclamation:IN:0:2"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Qualifier_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.categorieReclamation",
        "targetPath": "context.categorieReclamation",
        "edgeId": "UserTask_Qualifier_Reclamation:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Qualifier_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireQualification",
        "targetPath": "context.commentaireQualification",
        "edgeId": "UserTask_Qualifier_Reclamation:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Rejeter_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "edgeId": "UserTask_Rejeter_Reclamation:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Rejeter_Reclamation",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireVerificationCommande",
        "targetPath": "form.commentaireVerificationCommande",
        "edgeId": "UserTask_Rejeter_Reclamation:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Rejeter_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut",
        "edgeId": "UserTask_Rejeter_Reclamation:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Rejeter_Reclamation",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut",
        "edgeId": "UserTask_Rejeter_Reclamation:OUT:SHARED_DATA:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Rejeter_Reclamation",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamation.motifRejet",
        "targetPath": "shared.reclamation.motifRejet",
        "edgeId": "UserTask_Rejeter_Reclamation:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Rejeter_Reclamation",
        "storageTarget": "SHARED_DATA",
        "sourcePath": "form.reclamation.motifRejet",
        "targetPath": "shared.reclamation.motifRejet",
        "edgeId": "UserTask_Rejeter_Reclamation:OUT:SHARED_DATA:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Renseigner_Resultat_Verification",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.resultatVerificationProduit",
        "targetPath": "form.resultatVerificationProduit",
        "edgeId": "UserTask_Renseigner_Resultat_Verification:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Renseigner_Resultat_Verification",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "edgeId": "UserTask_Renseigner_Resultat_Verification:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Renseigner_Resultat_Verification",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.verificationProduitValidee",
        "targetPath": "context.verificationProduitValidee",
        "edgeId": "UserTask_Renseigner_Resultat_Verification:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Renseigner_Resultat_Verification",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.dateVerificationProduit",
        "targetPath": "context.dateVerificationProduit",
        "edgeId": "UserTask_Renseigner_Resultat_Verification:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Reviser_Solution",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionProposee",
        "targetPath": "form.solutionProposee",
        "edgeId": "UserTask_Reviser_Solution:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Reviser_Solution",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireCommercial",
        "targetPath": "form.commentaireCommercial",
        "edgeId": "UserTask_Reviser_Solution:IN:0:1"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Reviser_Solution",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.solutionProposee",
        "targetPath": "context.solutionProposee",
        "edgeId": "UserTask_Reviser_Solution:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Reviser_Solution",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireRevision",
        "targetPath": "context.commentaireRevision",
        "edgeId": "UserTask_Reviser_Solution:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_Verifier_Commande_Concernee:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_Verifier_Commande_Concernee:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Verifier_Commande_Concernee:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_Verifier_Commande_Concernee:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.client",
        "sourcePath": "shared.client.identite",
        "targetPath": "form.client.identite",
        "edgeId": "UserTask_Verifier_Commande_Concernee:IN:2:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Verifier_Commande_Concernee:IN:3:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.reclamationRecevable",
        "targetPath": "context.reclamationRecevable",
        "edgeId": "UserTask_Verifier_Commande_Concernee:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Verifier_Commande_Concernee",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireVerificationCommande",
        "targetPath": "context.commentaireVerificationCommande",
        "edgeId": "UserTask_Verifier_Commande_Concernee:OUT:PROCESS_INSTANCE:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:IN:0:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:IN:0:1"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.motif",
        "targetPath": "form.reclamation.motif",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:IN:0:2"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:IN:1:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:IN:2:0"
      },
      {
        "edgeType": "INPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.reclamation",
        "sourcePath": "shared.reclamation.motif",
        "targetPath": "form.reclamation.motif",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:IN:3:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.resultatVerificationProduit",
        "targetPath": "context.resultatVerificationProduit",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:OUT:PROCESS_INSTANCE:0"
      },
      {
        "edgeType": "OUTPUT",
        "activityId": "UserTask_Verifier_Reference_Etat_Produit",
        "storageTarget": "PROCESS_INSTANCE",
        "sourcePath": "form.commentaireStock",
        "targetPath": "context.commentaireStock",
        "edgeId": "UserTask_Verifier_Reference_Etat_Produit:OUT:PROCESS_INSTANCE:1"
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
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [],
        "consumedByActivities": [
          "UserTask_Deposer_Reclamation_Produit",
          "UserTask_Verifier_Commande_Concernee"
        ],
        "fieldPaths": [
          "shared.client",
          "shared.client.identite"
        ]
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
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [],
        "consumedByActivities": [
          "UserTask_Deposer_Reclamation_Produit",
          "UserTask_Verifier_Commande_Concernee",
          "UserTask_Verifier_Reference_Etat_Produit"
        ],
        "fieldPaths": [
          "shared.commande",
          "shared.commande.numero"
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
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [],
        "consumedByActivities": [
          "UserTask_Deposer_Reclamation_Produit",
          "UserTask_Verifier_Commande_Concernee",
          "UserTask_Verifier_Reference_Etat_Produit"
        ],
        "fieldPaths": [
          "shared.produit",
          "shared.produit.reference"
        ]
      },
      {
        "entityKey": "reclamation",
        "displayName": "Reclamation",
        "tableName": "shared_reclamation",
        "fields": [
          {
            "name": "numero",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "motif",
            "type": "STRING",
            "required": true,
            "indexed": false,
            "unique": false
          },
          {
            "name": "description",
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
          }
        ],
        "relations": [],
        "modeled": true,
        "producedByActivities": [
          "UserTask_Cloturer_Reclamation",
          "UserTask_Deposer_Reclamation_Produit",
          "UserTask_Enregistrer_Decision",
          "UserTask_Rejeter_Reclamation"
        ],
        "consumedByActivities": [
          "UserTask_Verifier_Reference_Etat_Produit"
        ],
        "fieldPaths": [
          "shared.reclamation",
          "shared.reclamation.dateCloture",
          "shared.reclamation.decision.commentaire",
          "shared.reclamation.decision.type",
          "shared.reclamation.description",
          "shared.reclamation.motif",
          "shared.reclamation.motifRejet",
          "shared.reclamation.numero",
          "shared.reclamation.statut"
        ]
      }
    ],
    "modeledEntityKeys": [
      "client",
      "commande",
      "produit",
      "reclamation"
    ],
    "inferredEntityKeys": []
  },
  "warnings": [],
  "summary": {
    "activityCount": 15,
    "inputSourceCount": 24,
    "inputMappingCount": 49,
    "outputMappingCount": 32,
    "lineageEdgeCount": 91,
    "sharedDataEntityCount": 4,
    "sharedDataRelationCount": 0,
    "modeledSharedDataEntityCount": 4,
    "inferredSharedDataEntityCount": 0,
    "warningCount": 0
  }
});

export default ReclamationProduitProcessV1DataContract;
