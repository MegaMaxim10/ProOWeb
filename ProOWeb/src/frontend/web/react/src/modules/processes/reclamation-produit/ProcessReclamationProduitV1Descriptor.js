export const ReclamationProduitProcessV1Descriptor = Object.freeze({
  modelKey: "reclamation-produit",
  title: "Réclamation de produit",
  description: "Processus de qualification, analyse, décision et clôture d'une réclamation de produit dans l'organisation e-commerce.",
  versionNumber: 1,
  status: "DEPLOYED",
  deployedAt: "2026-06-25T14:03:42.809Z",
  startableByRoles: ["CLIENT"],
  monitorRoles: ["ADMINISTRATEUR","SERVICE_CLIENT","SERVICE_COMMERCIAL"],
  runtimeSummary: {"activityCount":15,"manualActivityCount":15,"automaticActivityCount":0,"flowNodeCount":22,"controlNodeCount":7,"gatewayCount":4,"transitionCount":24,"activityTransitionCount":17,"startActivityCount":1,"manualActivityIds":["UserTask_Analyser_Motif_Reclamation","UserTask_Cloturer_Reclamation","UserTask_Consulter_Reponse","UserTask_Deposer_Reclamation_Produit","UserTask_Enregistrer_Decision","UserTask_Examiner_Solution_Proposee","UserTask_Notifier_Client_Decision","UserTask_Notifier_Client_Rejet","UserTask_Proposer_Solution","UserTask_Qualifier_Reclamation","UserTask_Rejeter_Reclamation","UserTask_Renseigner_Resultat_Verification","UserTask_Reviser_Solution","UserTask_Verifier_Commande_Concernee","UserTask_Verifier_Reference_Etat_Produit"],"automaticActivityIds":[],"startableRoleCount":1,"monitorRoleCount":3,"laneRoleCount":4},
  runtimeContractPath: "processes/reclamation-produit/v1.runtime.json",
  dataSummary: {"activityCount":15,"inputSourceCount":24,"inputMappingCount":49,"outputMappingCount":32,"lineageEdgeCount":91,"sharedDataEntityCount":4,"sharedDataRelationCount":0,"modeledSharedDataEntityCount":4,"inferredSharedDataEntityCount":0,"warningCount":0},
  dataContractPath: "processes/reclamation-produit/v1.data.json",
  sharedDataEntities: ["client","commande","produit","reclamation"],
});

export default ReclamationProduitProcessV1Descriptor;
