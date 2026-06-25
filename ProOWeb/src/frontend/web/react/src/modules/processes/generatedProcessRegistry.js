export const generatedProcessRegistry = Object.freeze([
  {
    "modelKey": "commande-client",
    "title": "Commande client",
    "description": "Processus de traitement d'une commande client dans l'organisation e-commerce.",
    "versionNumber": 1,
    "status": "DEPLOYED",
    "deployedAt": "2026-06-23T05:17:48.677Z",
    "bpmnResourcePath": "processes/commande-client/v1.bpmn",
    "metadataResourcePath": "processes/commande-client/v1.json",
    "runtimeContractResourcePath": "processes/commande-client/v1.runtime.json",
    "startableByRoles": [
      "CLIENT"
    ],
    "monitorRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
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
    "runtimeSummary": {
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
    },
    "dataContractResourcePath": "processes/commande-client/v1.data.json",
    "dataSummary": {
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
    },
    "sharedDataEntities": [
      "client",
      "commande",
      "produit",
      "stock"
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "title": "Réapprovisionnement du stock",
    "description": "Processus de détection, validation et clôture d'un besoin de réapprovisionnement dans l'organisation e-commerce.",
    "versionNumber": 1,
    "status": "DEPLOYED",
    "deployedAt": "2026-06-23T05:17:49.122Z",
    "bpmnResourcePath": "processes/reapprovisionnement-stock/v1.bpmn",
    "metadataResourcePath": "processes/reapprovisionnement-stock/v1.json",
    "runtimeContractResourcePath": "processes/reapprovisionnement-stock/v1.runtime.json",
    "startableByRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK"
    ],
    "monitorRoles": [
      "ADMINISTRATEUR",
      "RESPONSABLE_ACHATS"
    ],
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
    "runtimeSummary": {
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
    },
    "dataContractResourcePath": "processes/reapprovisionnement-stock/v1.data.json",
    "dataSummary": {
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
    },
    "sharedDataEntities": [
      "demandereapprovisionnement",
      "produit",
      "stock"
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "title": "Réclamation de produit",
    "description": "Processus de qualification, analyse, décision et clôture d'une réclamation de produit dans l'organisation e-commerce.",
    "versionNumber": 1,
    "status": "DEPLOYED",
    "deployedAt": "2026-06-23T05:17:49.439Z",
    "bpmnResourcePath": "processes/reclamation-produit/v1.bpmn",
    "metadataResourcePath": "processes/reclamation-produit/v1.json",
    "runtimeContractResourcePath": "processes/reclamation-produit/v1.runtime.json",
    "startableByRoles": [
      "CLIENT"
    ],
    "monitorRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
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
    "runtimeSummary": {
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
    },
    "dataContractResourcePath": "processes/reclamation-produit/v1.data.json",
    "dataSummary": {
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
    },
    "sharedDataEntities": [
      "client",
      "commande",
      "produit",
      "reclamation"
    ]
  }
]);

export function findGeneratedProcessDescriptor(modelKey) {
  return generatedProcessRegistry.find((entry) => entry.modelKey === String(modelKey || "")) || null;
}

export function findStartableProcessesByRole(roleCode) {
  const normalizedRole = String(roleCode || "").trim();
  return generatedProcessRegistry.filter((entry) => entry.startableByRoles.includes(normalizedRole));
}
