export const CommandeClientProcessV1Descriptor = Object.freeze({
  modelKey: "commande-client",
  title: "Commande client",
  description: "Processus de traitement d'une commande client dans l'organisation e-commerce.",
  versionNumber: 1,
  status: "DEPLOYED",
  deployedAt: "2026-06-23T05:17:48.677Z",
  startableByRoles: ["CLIENT"],
  monitorRoles: ["ADMINISTRATEUR","SERVICE_COMMERCIAL"],
  runtimeSummary: {"activityCount":12,"manualActivityCount":12,"automaticActivityCount":0,"flowNodeCount":18,"controlNodeCount":6,"gatewayCount":2,"transitionCount":17,"activityTransitionCount":11,"startActivityCount":1,"manualActivityIds":["UserTask_AnnulerCommande","UserTask_ConfirmerCommandePreparee","UserTask_ConsulterConfirmation","UserTask_EnregistrerPreparation","UserTask_InformerClientAttente","UserTask_MarquerCommandeAttenteStock","UserTask_NotifierAnnulationClient","UserTask_PasserCommande","UserTask_PreparerCommande","UserTask_ValiderCommande","UserTask_VerifierDisponibiliteProduits","UserTask_VerifierInfosCommande"],"automaticActivityIds":[],"startableRoleCount":1,"monitorRoleCount":2,"laneRoleCount":3},
  runtimeContractPath: "processes/commande-client/v1.runtime.json",
  dataSummary: {"activityCount":12,"inputSourceCount":18,"inputMappingCount":47,"outputMappingCount":26,"lineageEdgeCount":87,"sharedDataEntityCount":4,"sharedDataRelationCount":0,"modeledSharedDataEntityCount":4,"inferredSharedDataEntityCount":0,"warningCount":0},
  dataContractPath: "processes/commande-client/v1.data.json",
  sharedDataEntities: ["client","commande","produit","stock"],
});

export default CommandeClientProcessV1Descriptor;
