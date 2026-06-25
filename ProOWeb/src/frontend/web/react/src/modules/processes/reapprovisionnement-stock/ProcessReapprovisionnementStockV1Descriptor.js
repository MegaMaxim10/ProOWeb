export const ReapprovisionnementStockProcessV1Descriptor = Object.freeze({
  modelKey: "reapprovisionnement-stock",
  title: "Réapprovisionnement du stock",
  description: "Processus de détection, validation et clôture d'un besoin de réapprovisionnement dans l'organisation e-commerce.",
  versionNumber: 1,
  status: "DEPLOYED",
  deployedAt: "2026-06-25T14:03:42.469Z",
  startableByRoles: ["ADMINISTRATEUR","GESTIONNAIRE_STOCK"],
  monitorRoles: ["ADMINISTRATEUR","RESPONSABLE_ACHATS"],
  runtimeSummary: {"activityCount":11,"manualActivityCount":10,"automaticActivityCount":1,"flowNodeCount":17,"controlNodeCount":6,"gatewayCount":1,"transitionCount":15,"activityTransitionCount":9,"startActivityCount":2,"manualActivityIds":["UserTask_Cloturer_Demande_Refusee","UserTask_Cloturer_Reapprovisionnement","UserTask_Creer_Demande_Reapprovisionnement","UserTask_Enregistrer_Decision_Achat","UserTask_Enregistrer_Reception_Produits","UserTask_Examiner_Demande_Reapprovisionnement","UserTask_Identifier_Produit_Stock_Faible","UserTask_Parametrer_Seuils_Stock","UserTask_Refuser_Reapprovisionnement","UserTask_Valider_Reapprovisionnement"],"automaticActivityIds":["ServiceTask_Mettre_A_Jour_Stock"],"startableRoleCount":2,"monitorRoleCount":2,"laneRoleCount":3},
  runtimeContractPath: "processes/reapprovisionnement-stock/v1.runtime.json",
  dataSummary: {"activityCount":11,"inputSourceCount":20,"inputMappingCount":40,"outputMappingCount":24,"lineageEdgeCount":76,"sharedDataEntityCount":3,"sharedDataRelationCount":0,"modeledSharedDataEntityCount":3,"inferredSharedDataEntityCount":0,"warningCount":0},
  dataContractPath: "processes/reapprovisionnement-stock/v1.data.json",
  sharedDataEntities: ["demandereapprovisionnement","produit","stock"],
});

export default ReapprovisionnementStockProcessV1Descriptor;
