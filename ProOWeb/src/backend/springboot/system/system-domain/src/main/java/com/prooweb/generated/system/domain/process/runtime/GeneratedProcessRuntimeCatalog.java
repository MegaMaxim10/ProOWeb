package com.prooweb.generated.system.domain.process.runtime;

import java.util.List;
import java.util.Optional;
import java.util.Map;

public final class GeneratedProcessRuntimeCatalog {
  private GeneratedProcessRuntimeCatalog() {
  }

  public record FieldMappingDescriptor(
      String from,
      String to) {
  }

  public record InputSourceDescriptor(
      String sourceType,
      String sourceRef,
      List<FieldMappingDescriptor> mappings) {
  }

  public record ActivityDescriptor(
      String activityId,
      String activityType,
      List<String> candidateRoles,
      String assignmentMode,
      String assignmentStrategy,
      boolean allowPreviouslyAssignedAssignee,
      List<String> manualAssignerRoles,
      int maxAssignees,
      String automaticHandlerRef,
      String automaticTaskTypeKey,
      Map<String, Object> automaticConfiguration,
      List<String> activityViewerRoles,
      List<String> dataViewerRoles,
      List<InputSourceDescriptor> inputSources,
      String outputStorage,
      List<FieldMappingDescriptor> outputMappings,
      String laneRoleCode,
      String laneName) {
  }

  public record FlowNodeDescriptor(
      String nodeId,
      String nodeType,
      String elementType,
      String nodeName,
      boolean executable,
      String laneRoleCode,
      String laneName) {
  }

  public record TransitionDescriptor(
      String sourceNodeId,
      String targetNodeId,
      String conditionLabel) {
  }

  public record RoleDescriptor(
      String roleCode,
      String displayName,
      String source) {
  }

  public record SharedFieldDescriptor(
      String name,
      String type,
      boolean required,
      boolean indexed,
      boolean unique) {
  }

  public record SharedRelationDescriptor(
      String name,
      String type,
      String targetEntityKey,
      String mappedBy,
      String joinColumn,
      String joinTable,
      String inverseJoinColumn,
      boolean required) {
  }

  public record SharedEntityDescriptor(
      String entityKey,
      String displayName,
      String tableName,
      boolean modeled,
      List<SharedFieldDescriptor> fields,
      List<SharedRelationDescriptor> relations) {
  }

  public record ProcessDescriptor(
      String modelKey,
      int versionNumber,
      List<String> startableByRoles,
      List<String> startActivities,
      List<ActivityDescriptor> activities,
      List<FlowNodeDescriptor> flowNodes,
      List<TransitionDescriptor> transitions,
      List<RoleDescriptor> applicationRoles,
      List<SharedEntityDescriptor> sharedEntities) {
  }

  public static List<ProcessDescriptor> deployedProcesses() {
    return List.of(
      new ProcessDescriptor(
        "commande-client",
        1,
        List.of("CLIENT"),
        List.of("UserTask_PasserCommande"),
        List.of(
        new ActivityDescriptor("UserTask_AnnulerCommande", "MANUAL", List.of("SERVICE_COMMERCIAL"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_COMMERCIAL"), List.of("ADMINISTRATEUR", "CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.commentaireCommercial", "form.commentaireCommercial")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.commande.statut", "shared.commande.statut"),
          new FieldMappingDescriptor("form.commande.motifAnnulation", "shared.commande.motifAnnulation")
        ), "SERVICE_COMMERCIAL", "Service commercial"),
        new ActivityDescriptor("UserTask_ConfirmerCommandePreparee", "MANUAL", List.of("SERVICE_COMMERCIAL"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_COMMERCIAL"), List.of("CLIENT", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.commande.statut", "form.commande.statut"),
            new FieldMappingDescriptor("context.referenceColis", "form.referenceColis")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.commande.statut", "shared.commande.statut"),
          new FieldMappingDescriptor("form.dateConfirmationPreparation", "shared.commande.dateConfirmationPreparation")
        ), "SERVICE_COMMERCIAL", "Service commercial"),
        new ActivityDescriptor("UserTask_ConsulterConfirmation", "MANUAL", List.of("CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("CLIENT", "SERVICE_COMMERCIAL"), List.of("CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.commande.statut", "form.commande.statut"),
            new FieldMappingDescriptor("context.referenceColis", "form.referenceColis")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.dateConsultationClient", "context.dateConsultationClient")
        ), "CLIENT", "Client"),
        new ActivityDescriptor("UserTask_EnregistrerPreparation", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of("CLIENT", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.referenceColis", "form.referenceColis"),
            new FieldMappingDescriptor("context.commentairePreparation", "form.commentairePreparation")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.commande.statut", "shared.commande.statut"),
          new FieldMappingDescriptor("form.datePreparation", "shared.commande.datePreparation"),
          new FieldMappingDescriptor("form.referenceColis", "shared.commande.referenceColis")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_InformerClientAttente", "MANUAL", List.of("SERVICE_COMMERCIAL"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_COMMERCIAL"), List.of("CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.dateMiseEnAttente", "form.dateMiseEnAttente"),
            new FieldMappingDescriptor("context.commentaireStock", "form.commentaireStock")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.notificationClient", "context.notificationClient"),
          new FieldMappingDescriptor("form.dateNotification", "context.dateNotification")
        ), "SERVICE_COMMERCIAL", "Service commercial"),
        new ActivityDescriptor("UserTask_MarquerCommandeAttenteStock", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of("CLIENT", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.commentaireStock", "form.commentaireStock")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.commande.statut", "shared.commande.statut"),
          new FieldMappingDescriptor("form.dateMiseEnAttente", "shared.commande.dateMiseEnAttente")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_NotifierAnnulationClient", "MANUAL", List.of("SERVICE_COMMERCIAL"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_COMMERCIAL"), List.of("CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.commande.motifAnnulation", "form.commande.motifAnnulation")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.notificationClient", "context.notificationClient"),
          new FieldMappingDescriptor("form.dateNotification", "context.dateNotification")
        ), "SERVICE_COMMERCIAL", "Service commercial"),
        new ActivityDescriptor("UserTask_PasserCommande", "MANUAL", List.of("CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("CLIENT", "SERVICE_COMMERCIAL"), List.of("CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("BACKEND_SERVICE", "catalogue", List.of(
            new FieldMappingDescriptor("catalogue.client.identite", "form.client.identite"),
            new FieldMappingDescriptor("catalogue.commande.lignes", "form.commande.lignes"),
            new FieldMappingDescriptor("catalogue.commande.adresseLivraison", "form.commande.adresseLivraison")
          )),
          new InputSourceDescriptor("BACKEND_SERVICE", "client-profile", List.of(
            new FieldMappingDescriptor("client-profile.client.identite", "form.client.identite"),
            new FieldMappingDescriptor("client-profile.commande.lignes", "form.commande.lignes"),
            new FieldMappingDescriptor("client-profile.commande.adresseLivraison", "form.commande.adresseLivraison")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.commande.numero", "shared.commande.numero"),
          new FieldMappingDescriptor("form.commande.total", "shared.commande.total"),
          new FieldMappingDescriptor("form.commande.statut", "shared.commande.statut"),
          new FieldMappingDescriptor("form.commande.adresseLivraison", "shared.commande.adresseLivraison"),
          new FieldMappingDescriptor("form.commande.dateSoumission", "shared.commande.dateSoumission")
        ), "CLIENT", "Client"),
        new ActivityDescriptor("UserTask_PreparerCommande", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of("GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.commande.lignes", "form.commande.lignes"),
            new FieldMappingDescriptor("context.stock.disponibilite", "form.stock.disponibilite")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.commande", List.of(
            new FieldMappingDescriptor("shared.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("shared.commande.lignes", "form.commande.lignes")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.stock", List.of(
            new FieldMappingDescriptor("shared.stock.disponibilite", "form.stock.disponibilite")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.decisionPreparation", "context.decisionPreparation"),
          new FieldMappingDescriptor("form.referenceColis", "context.referenceColis"),
          new FieldMappingDescriptor("form.commentairePreparation", "context.commentairePreparation")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_ValiderCommande", "MANUAL", List.of("SERVICE_COMMERCIAL"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_COMMERCIAL"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.client.identite", "form.client.identite"),
            new FieldMappingDescriptor("context.commande.total", "form.commande.total")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.commande.statut", "shared.commande.statut"),
          new FieldMappingDescriptor("form.dateValidationCommerciale", "shared.commande.dateValidationCommerciale")
        ), "SERVICE_COMMERCIAL", "Service commercial"),
        new ActivityDescriptor("UserTask_VerifierDisponibiliteProduits", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.commande.lignes", "form.commande.lignes"),
            new FieldMappingDescriptor("context.stock.disponibilite", "form.stock.disponibilite")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.commande", List.of(
            new FieldMappingDescriptor("shared.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("shared.commande.lignes", "form.commande.lignes")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.stock", List.of(
            new FieldMappingDescriptor("shared.stock.disponibilite", "form.stock.disponibilite")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.stockDisponible", "context.stockDisponible"),
          new FieldMappingDescriptor("form.commentaireStock", "context.commentaireStock")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_VerifierInfosCommande", "MANUAL", List.of("SERVICE_COMMERCIAL"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_COMMERCIAL"), List.of("ADMINISTRATEUR", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.client.identite", "form.client.identite"),
            new FieldMappingDescriptor("context.commande.lignes", "form.commande.lignes"),
            new FieldMappingDescriptor("context.commande.total", "form.commande.total")
          )),
          new InputSourceDescriptor("PREVIOUS_ACTIVITY", "UserTask_PasserCommande", List.of(
            new FieldMappingDescriptor("UserTask_PasserCommande.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("UserTask_PasserCommande.client.identite", "form.client.identite"),
            new FieldMappingDescriptor("UserTask_PasserCommande.commande.lignes", "form.commande.lignes"),
            new FieldMappingDescriptor("UserTask_PasserCommande.commande.total", "form.commande.total")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.commandeRecevable", "context.commandeRecevable"),
          new FieldMappingDescriptor("form.commentaireCommercial", "context.commentaireCommercial")
        ), "SERVICE_COMMERCIAL", "Service commercial")
      ),
        List.of(
        new FlowNodeDescriptor("EndEvent_CommandeAnnulee", "END_EVENT", "endEvent", "Commande annulée", false, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("EndEvent_CommandeConfirmee", "END_EVENT", "endEvent", "Commande confirmée", false, "CLIENT", "Client"),
        new FlowNodeDescriptor("EndEvent_CommandeEnAttente", "END_EVENT", "endEvent", "Client informé de l’attente", false, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("Gateway_CommandeRecevable", "EXCLUSIVE_GATEWAY", "exclusiveGateway", "Commande recevable ?", false, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("Gateway_StockDisponible", "EXCLUSIVE_GATEWAY", "exclusiveGateway", "Stock disponible ?", false, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("StartEvent_Debut", "START_EVENT", "startEvent", "Début", false, "CLIENT", "Client"),
        new FlowNodeDescriptor("UserTask_AnnulerCommande", "USER_TASK", "userTask", "Annuler la commande\n(User Task)", true, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("UserTask_ConfirmerCommandePreparee", "USER_TASK", "userTask", "Confirmer la commande préparée\n(User Task)", true, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("UserTask_ConsulterConfirmation", "USER_TASK", "userTask", "Consulter la confirmation\n(User Task)", true, "CLIENT", "Client"),
        new FlowNodeDescriptor("UserTask_EnregistrerPreparation", "USER_TASK", "userTask", "Enregistrer la préparation\n(User Task)", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_InformerClientAttente", "USER_TASK", "userTask", "Informer le client de l'attente\n(User Task)", true, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("UserTask_MarquerCommandeAttenteStock", "USER_TASK", "userTask", "Marquer la commande en attente de stock\n(User Task)", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_NotifierAnnulationClient", "USER_TASK", "userTask", "Notifier l'annulation au client\n(User Task)", true, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("UserTask_PasserCommande", "USER_TASK", "userTask", "Passer la commande\n(User Task)", true, "CLIENT", "Client"),
        new FlowNodeDescriptor("UserTask_PreparerCommande", "USER_TASK", "userTask", "Préparer la commande\n(User Task)", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_ValiderCommande", "USER_TASK", "userTask", "Valider la commande\n(User Task)", true, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("UserTask_VerifierDisponibiliteProduits", "USER_TASK", "userTask", "Vérifier la disponibilité des produits\n(User Task)", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_VerifierInfosCommande", "USER_TASK", "userTask", "Vérifier les informations de la commande\n(User Task)", true, "SERVICE_COMMERCIAL", "Service commercial")
      ),
        List.of(
        new TransitionDescriptor("Gateway_CommandeRecevable", "UserTask_AnnulerCommande", "Non"),
        new TransitionDescriptor("Gateway_CommandeRecevable", "UserTask_ValiderCommande", "Oui"),
        new TransitionDescriptor("Gateway_StockDisponible", "UserTask_MarquerCommandeAttenteStock", "Non"),
        new TransitionDescriptor("Gateway_StockDisponible", "UserTask_PreparerCommande", "Oui"),
        new TransitionDescriptor("StartEvent_Debut", "UserTask_PasserCommande", ""),
        new TransitionDescriptor("UserTask_AnnulerCommande", "UserTask_NotifierAnnulationClient", ""),
        new TransitionDescriptor("UserTask_ConfirmerCommandePreparee", "UserTask_ConsulterConfirmation", ""),
        new TransitionDescriptor("UserTask_ConsulterConfirmation", "EndEvent_CommandeConfirmee", ""),
        new TransitionDescriptor("UserTask_EnregistrerPreparation", "UserTask_ConfirmerCommandePreparee", ""),
        new TransitionDescriptor("UserTask_InformerClientAttente", "EndEvent_CommandeEnAttente", ""),
        new TransitionDescriptor("UserTask_MarquerCommandeAttenteStock", "UserTask_InformerClientAttente", ""),
        new TransitionDescriptor("UserTask_NotifierAnnulationClient", "EndEvent_CommandeAnnulee", ""),
        new TransitionDescriptor("UserTask_PasserCommande", "UserTask_VerifierInfosCommande", ""),
        new TransitionDescriptor("UserTask_PreparerCommande", "UserTask_EnregistrerPreparation", ""),
        new TransitionDescriptor("UserTask_ValiderCommande", "UserTask_VerifierDisponibiliteProduits", ""),
        new TransitionDescriptor("UserTask_VerifierDisponibiliteProduits", "Gateway_StockDisponible", ""),
        new TransitionDescriptor("UserTask_VerifierInfosCommande", "Gateway_CommandeRecevable", "")
      ),
        List.of(
        new RoleDescriptor("CLIENT", "Client", "BPMN_LANE"),
        new RoleDescriptor("GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock", "BPMN_LANE"),
        new RoleDescriptor("SERVICE_COMMERCIAL", "Service commercial", "BPMN_LANE")
      ),
        List.of(
        new SharedEntityDescriptor("client", "Client", "shared_client", true, List.of(
            new SharedFieldDescriptor("identite", "STRING", true, false, false),
            new SharedFieldDescriptor("email", "STRING", true, false, false),
            new SharedFieldDescriptor("telephone", "STRING", false, false, false)
          ), List.of()),
        new SharedEntityDescriptor("commande", "Commande", "shared_commande", true, List.of(
            new SharedFieldDescriptor("numero", "STRING", true, false, false),
            new SharedFieldDescriptor("statut", "STRING", true, false, false),
            new SharedFieldDescriptor("total", "DECIMAL", true, false, false),
            new SharedFieldDescriptor("adresseLivraison", "STRING", true, false, false)
          ), List.of()),
        new SharedEntityDescriptor("produit", "Produit", "shared_produit", true, List.of(
            new SharedFieldDescriptor("reference", "STRING", true, false, false),
            new SharedFieldDescriptor("designation", "STRING", true, false, false),
            new SharedFieldDescriptor("prixUnitaire", "DECIMAL", true, false, false)
          ), List.of()),
        new SharedEntityDescriptor("stock", "Stock", "shared_stock", true, List.of(
            new SharedFieldDescriptor("referenceProduit", "STRING", true, false, false),
            new SharedFieldDescriptor("quantiteDisponible", "DECIMAL", true, false, false),
            new SharedFieldDescriptor("seuilAlerte", "DECIMAL", true, false, false)
          ), List.of())
      )
      ),
      new ProcessDescriptor(
        "reapprovisionnement-stock",
        1,
        List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK"),
        List.of("UserTask_Identifier_Produit_Stock_Faible", "UserTask_Parametrer_Seuils_Stock"),
        List.of(
        new ActivityDescriptor("ServiceTask_Mettre_A_Jour_Stock", "AUTOMATIC", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "handlers.updateStockAfterReception", "core.data.transform", Map.ofEntries(Map.entry("mode", "MERGE"), Map.entry("fromPath", "context.payload"), Map.entry("toPath", "shared.stock.quantiteDisponible")), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("context.quantiteRecue", "form.quantiteRecue")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference")
          ))
        ), "SHARED", List.of(
          new FieldMappingDescriptor("form.stock.quantiteDisponible", "shared.stock.quantiteDisponible"),
          new FieldMappingDescriptor("form.stock.dateDernierMouvement", "shared.stock.dateDernierMouvement")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_Cloturer_Demande_Refusee", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of("GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("context.demandeReappro.motifRefus", "form.demandeReappro.motifRefus")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.dateCloture", "context.dateCloture"),
          new FieldMappingDescriptor("form.commentaireCloture", "context.commentaireCloture")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_Cloturer_Reapprovisionnement", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("context.stock.quantiteDisponible", "form.stock.quantiteDisponible")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.demandereapprovisionnement", List.of(
            new FieldMappingDescriptor("shared.demandereapprovisionnement.numero", "form.demandeReappro.numero")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.stock", List.of(
            new FieldMappingDescriptor("shared.stock.quantiteDisponible", "form.stock.quantiteDisponible")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.demandeReappro.statut", "shared.demandereapprovisionnement.statut"),
          new FieldMappingDescriptor("form.dateCloture", "shared.demandereapprovisionnement.dateCloture")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_Creer_Demande_Reapprovisionnement", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of("GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("context.stock.quantiteDisponible", "form.stock.quantiteDisponible"),
            new FieldMappingDescriptor("context.besoinReapprovisionnement", "form.besoinReapprovisionnement")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.stock", List.of(
            new FieldMappingDescriptor("shared.stock.quantiteDisponible", "form.stock.quantiteDisponible")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.demandeReappro.numero", "shared.demandereapprovisionnement.numero"),
          new FieldMappingDescriptor("form.demandeReappro.quantiteDemandee", "shared.demandereapprovisionnement.quantiteDemandee"),
          new FieldMappingDescriptor("form.demandeReappro.justification", "shared.demandereapprovisionnement.justification")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_Enregistrer_Decision_Achat", "MANUAL", List.of("RESPONSABLE_ACHATS"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "RESPONSABLE_ACHATS"), List.of("GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("context.dateValidationAchats", "form.dateValidationAchats")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.decisionAchat", "context.decisionAchat"),
          new FieldMappingDescriptor("form.referenceDecisionAchat", "context.referenceDecisionAchat")
        ), "RESPONSABLE_ACHATS", "Responsable achats"),
        new ActivityDescriptor("UserTask_Enregistrer_Reception_Produits", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of("GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("context.demandeReappro.quantiteDemandee", "form.demandeReappro.quantiteDemandee")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.quantiteRecue", "shared.demandereapprovisionnement.quantiteRecue"),
          new FieldMappingDescriptor("form.dateReception", "shared.demandereapprovisionnement.dateReception"),
          new FieldMappingDescriptor("form.commentaireReception", "shared.demandereapprovisionnement.commentaireReception")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_Examiner_Demande_Reapprovisionnement", "MANUAL", List.of("RESPONSABLE_ACHATS"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "RESPONSABLE_ACHATS"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("context.demandeReappro.quantiteDemandee", "form.demandeReappro.quantiteDemandee"),
            new FieldMappingDescriptor("context.demandeReappro.justification", "form.demandeReappro.justification")
          )),
          new InputSourceDescriptor("PREVIOUS_ACTIVITY", "UserTask_Creer_Demande_Reapprovisionnement", List.of(
            new FieldMappingDescriptor("UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("UserTask_Creer_Demande_Reapprovisionnement.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.quantiteDemandee", "form.demandeReappro.quantiteDemandee"),
            new FieldMappingDescriptor("UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.justification", "form.demandeReappro.justification")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.demandeJustifiee", "context.demandeJustifiee"),
          new FieldMappingDescriptor("form.commentaireResponsableAchats", "context.commentaireResponsableAchats")
        ), "RESPONSABLE_ACHATS", "Responsable achats"),
        new ActivityDescriptor("UserTask_Identifier_Produit_Stock_Faible", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("shared.produit.designation", "form.produit.designation")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.stock", List.of(
            new FieldMappingDescriptor("shared.stock.quantiteDisponible", "form.stock.quantiteDisponible"),
            new FieldMappingDescriptor("shared.stock.seuilAlerte", "form.stock.seuilAlerte")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.besoinReapprovisionnement", "context.besoinReapprovisionnement"),
          new FieldMappingDescriptor("form.commentaireStock", "context.commentaireStock")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_Parametrer_Seuils_Stock", "MANUAL", List.of("ADMINISTRATEUR"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.stock", List.of(
            new FieldMappingDescriptor("shared.stock.seuilAlerte", "form.stock.seuilAlerte"),
            new FieldMappingDescriptor("shared.stock.quantiteDisponible", "form.stock.quantiteDisponible")
          ))
        ), "SHARED", List.of(
          new FieldMappingDescriptor("form.stock.seuilAlerte", "shared.stock.seuilAlerte"),
          new FieldMappingDescriptor("form.dateMiseAJourSeuil", "shared.stock.dateMiseAJourSeuil")
        ), "ADMINISTRATEUR", "Administrateur"),
        new ActivityDescriptor("UserTask_Refuser_Reapprovisionnement", "MANUAL", List.of("RESPONSABLE_ACHATS"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "RESPONSABLE_ACHATS"), List.of("GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("context.commentaireResponsableAchats", "form.commentaireResponsableAchats")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.demandeReappro.statut", "shared.demandereapprovisionnement.statut"),
          new FieldMappingDescriptor("form.demandeReappro.motifRefus", "shared.demandereapprovisionnement.motifRefus")
        ), "RESPONSABLE_ACHATS", "Responsable achats"),
        new ActivityDescriptor("UserTask_Valider_Reapprovisionnement", "MANUAL", List.of("RESPONSABLE_ACHATS"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "RESPONSABLE_ACHATS"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "RESPONSABLE_ACHATS"), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "RESPONSABLE_ACHATS"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.demandeReappro.numero", "form.demandeReappro.numero"),
            new FieldMappingDescriptor("context.demandeReappro.quantiteDemandee", "form.demandeReappro.quantiteDemandee")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.demandeReappro.statut", "shared.demandereapprovisionnement.statut"),
          new FieldMappingDescriptor("form.dateValidationAchats", "shared.demandereapprovisionnement.dateValidationAchats")
        ), "RESPONSABLE_ACHATS", "Responsable achats")
      ),
        List.of(
        new FlowNodeDescriptor("EndEvent_Admin_Optionnel", "END_EVENT", "endEvent", "Fin optionnel", false, "ADMINISTRATEUR", "Administrateur"),
        new FlowNodeDescriptor("EndEvent_Demande_Refusee", "END_EVENT", "endEvent", "Fin", false, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("EndEvent_Reapprovisionnement_Cloture", "END_EVENT", "endEvent", "Fin", false, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("Gateway_Demande_Justifiee", "EXCLUSIVE_GATEWAY", "exclusiveGateway", "Demande justifiée ?", false, "RESPONSABLE_ACHATS", "Responsable achats"),
        new FlowNodeDescriptor("ServiceTask_Mettre_A_Jour_Stock", "SERVICE_TASK", "serviceTask", "Mettre à jour le stock", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("StartEvent_Admin_Optionnel", "START_EVENT", "startEvent", "Début optionnel", false, "ADMINISTRATEUR", "Administrateur"),
        new FlowNodeDescriptor("StartEvent_Reapprovisionnement", "START_EVENT", "startEvent", "Début", false, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_Cloturer_Demande_Refusee", "USER_TASK", "userTask", "Clôturer la demande refusée", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_Cloturer_Reapprovisionnement", "USER_TASK", "userTask", "Clôturer le réapprovisionnement", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_Creer_Demande_Reapprovisionnement", "USER_TASK", "userTask", "Créer une demande de réapprovisionnement", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_Enregistrer_Decision_Achat", "USER_TASK", "userTask", "Enregistrer la décision d'achat", true, "RESPONSABLE_ACHATS", "Responsable achats"),
        new FlowNodeDescriptor("UserTask_Enregistrer_Reception_Produits", "USER_TASK", "userTask", "Enregistrer la réception des produits", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_Examiner_Demande_Reapprovisionnement", "USER_TASK", "userTask", "Examiner la demande de réapprovisionnement", true, "RESPONSABLE_ACHATS", "Responsable achats"),
        new FlowNodeDescriptor("UserTask_Identifier_Produit_Stock_Faible", "USER_TASK", "userTask", "Identifier un produit en stock faible", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_Parametrer_Seuils_Stock", "USER_TASK", "userTask", "Paramétrer les seuils de stock", true, "ADMINISTRATEUR", "Administrateur"),
        new FlowNodeDescriptor("UserTask_Refuser_Reapprovisionnement", "USER_TASK", "userTask", "Refuser le réapprovisionnement", true, "RESPONSABLE_ACHATS", "Responsable achats"),
        new FlowNodeDescriptor("UserTask_Valider_Reapprovisionnement", "USER_TASK", "userTask", "Valider le réapprovisionnement", true, "RESPONSABLE_ACHATS", "Responsable achats")
      ),
        List.of(
        new TransitionDescriptor("Gateway_Demande_Justifiee", "UserTask_Refuser_Reapprovisionnement", "Non"),
        new TransitionDescriptor("Gateway_Demande_Justifiee", "UserTask_Valider_Reapprovisionnement", "Oui"),
        new TransitionDescriptor("ServiceTask_Mettre_A_Jour_Stock", "UserTask_Cloturer_Reapprovisionnement", ""),
        new TransitionDescriptor("StartEvent_Admin_Optionnel", "UserTask_Parametrer_Seuils_Stock", ""),
        new TransitionDescriptor("StartEvent_Reapprovisionnement", "UserTask_Identifier_Produit_Stock_Faible", ""),
        new TransitionDescriptor("UserTask_Cloturer_Demande_Refusee", "EndEvent_Demande_Refusee", ""),
        new TransitionDescriptor("UserTask_Cloturer_Reapprovisionnement", "EndEvent_Reapprovisionnement_Cloture", ""),
        new TransitionDescriptor("UserTask_Creer_Demande_Reapprovisionnement", "UserTask_Examiner_Demande_Reapprovisionnement", ""),
        new TransitionDescriptor("UserTask_Enregistrer_Decision_Achat", "UserTask_Enregistrer_Reception_Produits", ""),
        new TransitionDescriptor("UserTask_Enregistrer_Reception_Produits", "ServiceTask_Mettre_A_Jour_Stock", ""),
        new TransitionDescriptor("UserTask_Examiner_Demande_Reapprovisionnement", "Gateway_Demande_Justifiee", ""),
        new TransitionDescriptor("UserTask_Identifier_Produit_Stock_Faible", "UserTask_Creer_Demande_Reapprovisionnement", ""),
        new TransitionDescriptor("UserTask_Parametrer_Seuils_Stock", "EndEvent_Admin_Optionnel", ""),
        new TransitionDescriptor("UserTask_Refuser_Reapprovisionnement", "UserTask_Cloturer_Demande_Refusee", ""),
        new TransitionDescriptor("UserTask_Valider_Reapprovisionnement", "UserTask_Enregistrer_Decision_Achat", "")
      ),
        List.of(
        new RoleDescriptor("ADMINISTRATEUR", "Administrateur", "BPMN_LANE"),
        new RoleDescriptor("GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock", "BPMN_LANE"),
        new RoleDescriptor("RESPONSABLE_ACHATS", "Responsable achats", "BPMN_LANE")
      ),
        List.of(
        new SharedEntityDescriptor("demandereapprovisionnement", "DemandeReapprovisionnement", "shared_demandereapprovisionnement", true, List.of(
            new SharedFieldDescriptor("numero", "STRING", true, false, false),
            new SharedFieldDescriptor("quantiteDemandee", "DECIMAL", true, false, false),
            new SharedFieldDescriptor("statut", "STRING", true, false, false)
          ), List.of()),
        new SharedEntityDescriptor("produit", "Produit", "shared_produit", true, List.of(
            new SharedFieldDescriptor("reference", "STRING", true, false, false),
            new SharedFieldDescriptor("designation", "STRING", true, false, false),
            new SharedFieldDescriptor("categorie", "STRING", false, false, false)
          ), List.of()),
        new SharedEntityDescriptor("stock", "Stock", "shared_stock", true, List.of(
            new SharedFieldDescriptor("referenceProduit", "STRING", true, false, false),
            new SharedFieldDescriptor("quantiteDisponible", "DECIMAL", true, false, false),
            new SharedFieldDescriptor("seuilAlerte", "DECIMAL", true, false, false),
            new SharedFieldDescriptor("dateDernierMouvement", "DATETIME", false, false, false)
          ), List.of())
      )
      ),
      new ProcessDescriptor(
        "reclamation-produit",
        1,
        List.of("CLIENT"),
        List.of("UserTask_Deposer_Reclamation_Produit"),
        List.of(
        new ActivityDescriptor("UserTask_Analyser_Motif_Reclamation", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("GESTIONNAIRE_STOCK", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("GESTIONNAIRE_STOCK", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.categorieReclamation", "form.categorieReclamation"),
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.verificationStockNecessaire", "context.verificationStockNecessaire"),
          new FieldMappingDescriptor("form.validationCommercialeNecessaire", "context.validationCommercialeNecessaire"),
          new FieldMappingDescriptor("form.analyseServiceClient", "context.analyseServiceClient")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Cloturer_Reclamation", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("CLIENT", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.decision.type", "form.decision.type"),
            new FieldMappingDescriptor("context.notificationClient", "form.notificationClient")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.reclamation.statut", "shared.reclamation.statut"),
          new FieldMappingDescriptor("form.dateCloture", "shared.reclamation.dateCloture")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Consulter_Reponse", "MANUAL", List.of("CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("CLIENT", "SERVICE_CLIENT"), List.of("CLIENT", "SERVICE_CLIENT"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.decision.type", "form.decision.type"),
            new FieldMappingDescriptor("context.decision.commentaire", "form.decision.commentaire")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.dateConsultationClient", "context.dateConsultationClient")
        ), "CLIENT", "Client"),
        new ActivityDescriptor("UserTask_Deposer_Reclamation_Produit", "MANUAL", List.of("CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("CLIENT", "SERVICE_CLIENT"), List.of("CLIENT", "SERVICE_CLIENT"), List.of(
          new InputSourceDescriptor("BACKEND_SERVICE", "client-profile", List.of(
            new FieldMappingDescriptor("client-profile.client.identite", "form.client.identite"),
            new FieldMappingDescriptor("client-profile.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("client-profile.produit.reference", "form.produit.reference")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.client", List.of(
            new FieldMappingDescriptor("shared.client.identite", "form.client.identite")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.commande", List.of(
            new FieldMappingDescriptor("shared.commande.numero", "form.commande.numero")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.reclamation.numero", "shared.reclamation.numero"),
          new FieldMappingDescriptor("form.reclamation.motif", "shared.reclamation.motif"),
          new FieldMappingDescriptor("form.reclamation.description", "shared.reclamation.description")
        ), "CLIENT", "Client"),
        new ActivityDescriptor("UserTask_Enregistrer_Decision", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("CLIENT", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.solutionProposee", "form.solutionProposee"),
            new FieldMappingDescriptor("context.solutionAcceptee", "form.solutionAcceptee")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.decision.type", "shared.reclamation.decision.type"),
          new FieldMappingDescriptor("form.decision.commentaire", "shared.reclamation.decision.commentaire"),
          new FieldMappingDescriptor("form.reclamation.statut", "shared.reclamation.statut")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Examiner_Solution_Proposee", "MANUAL", List.of("SERVICE_COMMERCIAL"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.solutionProposee", "form.solutionProposee")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.solutionAcceptee", "context.solutionAcceptee"),
          new FieldMappingDescriptor("form.commentaireCommercial", "context.commentaireCommercial")
        ), "SERVICE_COMMERCIAL", "Service commercial"),
        new ActivityDescriptor("UserTask_Notifier_Client_Decision", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("SERVICE_CLIENT"), List.of("CLIENT", "SERVICE_CLIENT"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.decision.type", "form.decision.type"),
            new FieldMappingDescriptor("context.decision.commentaire", "form.decision.commentaire")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.notificationClient", "context.notificationClient"),
          new FieldMappingDescriptor("form.dateNotification", "context.dateNotification")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Notifier_Client_Rejet", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("SERVICE_CLIENT"), List.of("CLIENT", "SERVICE_CLIENT"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.reclamation.motifRejet", "form.reclamation.motifRejet")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.notificationClient", "context.notificationClient"),
          new FieldMappingDescriptor("form.dateNotification", "context.dateNotification")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Proposer_Solution", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.analyseServiceClient", "form.analyseServiceClient"),
            new FieldMappingDescriptor("context.resultatVerificationProduit", "form.resultatVerificationProduit"),
            new FieldMappingDescriptor("context.commentaireStock", "form.commentaireStock")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.solutionProposee", "context.solutionProposee"),
          new FieldMappingDescriptor("form.validationCommercialeNecessaire", "context.validationCommercialeNecessaire")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Qualifier_Reclamation", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("ADMINISTRATEUR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.reclamation.motif", "form.reclamation.motif"),
            new FieldMappingDescriptor("context.reclamation.description", "form.reclamation.description")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.categorieReclamation", "context.categorieReclamation"),
          new FieldMappingDescriptor("form.commentaireQualification", "context.commentaireQualification")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Rejeter_Reclamation", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_CLIENT"), List.of("CLIENT", "SERVICE_CLIENT"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.reclamation.numero", "form.reclamation.numero"),
            new FieldMappingDescriptor("context.commentaireVerificationCommande", "form.commentaireVerificationCommande")
          ))
        ), "BOTH", List.of(
          new FieldMappingDescriptor("form.reclamation.statut", "shared.reclamation.statut"),
          new FieldMappingDescriptor("form.reclamation.motifRejet", "shared.reclamation.motifRejet")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Renseigner_Resultat_Verification", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("GESTIONNAIRE_STOCK", "SERVICE_CLIENT"), List.of("GESTIONNAIRE_STOCK", "SERVICE_CLIENT"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.resultatVerificationProduit", "form.resultatVerificationProduit"),
            new FieldMappingDescriptor("context.commentaireStock", "form.commentaireStock")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.verificationProduitValidee", "context.verificationProduitValidee"),
          new FieldMappingDescriptor("form.dateVerificationProduit", "context.dateVerificationProduit")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new ActivityDescriptor("UserTask_Reviser_Solution", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.solutionProposee", "form.solutionProposee"),
            new FieldMappingDescriptor("context.commentaireCommercial", "form.commentaireCommercial")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.solutionProposee", "context.solutionProposee"),
          new FieldMappingDescriptor("form.commentaireRevision", "context.commentaireRevision")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Verifier_Commande_Concernee", "MANUAL", List.of("SERVICE_CLIENT"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of("SERVICE_CLIENT", "SERVICE_COMMERCIAL"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.client.identite", "form.client.identite"),
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.commande", List.of(
            new FieldMappingDescriptor("shared.commande.numero", "form.commande.numero")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.client", List.of(
            new FieldMappingDescriptor("shared.client.identite", "form.client.identite")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.reclamationRecevable", "context.reclamationRecevable"),
          new FieldMappingDescriptor("form.commentaireVerificationCommande", "context.commentaireVerificationCommande")
        ), "SERVICE_CLIENT", "Service client"),
        new ActivityDescriptor("UserTask_Verifier_Reference_Etat_Produit", "MANUAL", List.of("GESTIONNAIRE_DE_STOCK"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATEUR", "ADMINISTRATOR", "SERVICE_CLIENT", "SERVICE_COMMERCIAL"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATEUR", "GESTIONNAIRE_STOCK", "SERVICE_CLIENT"), List.of("GESTIONNAIRE_STOCK", "SERVICE_CLIENT"), List.of(
          new InputSourceDescriptor("PROCESS_CONTEXT", "context", List.of(
            new FieldMappingDescriptor("context.produit.reference", "form.produit.reference"),
            new FieldMappingDescriptor("context.commande.numero", "form.commande.numero"),
            new FieldMappingDescriptor("context.reclamation.motif", "form.reclamation.motif")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.produit", List.of(
            new FieldMappingDescriptor("shared.produit.reference", "form.produit.reference")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.commande", List.of(
            new FieldMappingDescriptor("shared.commande.numero", "form.commande.numero")
          )),
          new InputSourceDescriptor("SHARED_DATA", "shared.reclamation", List.of(
            new FieldMappingDescriptor("shared.reclamation.motif", "form.reclamation.motif")
          ))
        ), "INSTANCE", List.of(
          new FieldMappingDescriptor("form.resultatVerificationProduit", "context.resultatVerificationProduit"),
          new FieldMappingDescriptor("form.commentaireStock", "context.commentaireStock")
        ), "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock")
      ),
        List.of(
        new FlowNodeDescriptor("EndEvent_Reclamation_Cloturee", "END_EVENT", "endEvent", "Fin", false, "CLIENT", "Client"),
        new FlowNodeDescriptor("EndEvent_Reclamation_Rejetee", "END_EVENT", "endEvent", "Fin", false, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("Gateway_Reclamation_Recevable", "EXCLUSIVE_GATEWAY", "exclusiveGateway", "Réclamation recevable ?", false, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("Gateway_Solution_Acceptee", "EXCLUSIVE_GATEWAY", "exclusiveGateway", "Solution acceptée ?", false, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("Gateway_Validation_Commerciale_Necessaire", "EXCLUSIVE_GATEWAY", "exclusiveGateway", "Validation commerciale nécessaire ?", false, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("Gateway_Verification_Stock_Necessaire", "EXCLUSIVE_GATEWAY", "exclusiveGateway", "Vérification stock nécessaire ?", false, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("StartEvent_Debut_Reclamation", "START_EVENT", "startEvent", "Début", false, "CLIENT", "Client"),
        new FlowNodeDescriptor("UserTask_Analyser_Motif_Reclamation", "USER_TASK", "userTask", "Analyser le motif de réclamation", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Cloturer_Reclamation", "USER_TASK", "userTask", "Clôturer la réclamation", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Consulter_Reponse", "USER_TASK", "userTask", "Consulter la réponse", true, "CLIENT", "Client"),
        new FlowNodeDescriptor("UserTask_Deposer_Reclamation_Produit", "USER_TASK", "userTask", "Déposer une réclamation produit", true, "CLIENT", "Client"),
        new FlowNodeDescriptor("UserTask_Enregistrer_Decision", "USER_TASK", "userTask", "Enregistrer la décision", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Examiner_Solution_Proposee", "USER_TASK", "userTask", "Examiner la solution proposée", true, "SERVICE_COMMERCIAL", "Service commercial"),
        new FlowNodeDescriptor("UserTask_Notifier_Client_Decision", "USER_TASK", "userTask", "Notifier le client", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Notifier_Client_Rejet", "USER_TASK", "userTask", "Notifier le client du rejet", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Proposer_Solution", "USER_TASK", "userTask", "Proposer une solution", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Qualifier_Reclamation", "USER_TASK", "userTask", "Qualifier la réclamation", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Rejeter_Reclamation", "USER_TASK", "userTask", "Rejeter la réclamation", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Renseigner_Resultat_Verification", "USER_TASK", "userTask", "Renseigner le résultat de vérification", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock"),
        new FlowNodeDescriptor("UserTask_Reviser_Solution", "USER_TASK", "userTask", "Réviser la solution", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Verifier_Commande_Concernee", "USER_TASK", "userTask", "Vérifier la commande concernée", true, "SERVICE_CLIENT", "Service client"),
        new FlowNodeDescriptor("UserTask_Verifier_Reference_Etat_Produit", "USER_TASK", "userTask", "Vérifier la référence et l&#39;état du produit", true, "GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock")
      ),
        List.of(
        new TransitionDescriptor("Gateway_Reclamation_Recevable", "UserTask_Analyser_Motif_Reclamation", "Oui"),
        new TransitionDescriptor("Gateway_Reclamation_Recevable", "UserTask_Rejeter_Reclamation", "Non"),
        new TransitionDescriptor("Gateway_Solution_Acceptee", "UserTask_Enregistrer_Decision", "Oui"),
        new TransitionDescriptor("Gateway_Solution_Acceptee", "UserTask_Reviser_Solution", "Non"),
        new TransitionDescriptor("Gateway_Validation_Commerciale_Necessaire", "UserTask_Enregistrer_Decision", "Non"),
        new TransitionDescriptor("Gateway_Validation_Commerciale_Necessaire", "UserTask_Examiner_Solution_Proposee", "Oui"),
        new TransitionDescriptor("Gateway_Verification_Stock_Necessaire", "UserTask_Proposer_Solution", "Non"),
        new TransitionDescriptor("Gateway_Verification_Stock_Necessaire", "UserTask_Verifier_Reference_Etat_Produit", "Oui"),
        new TransitionDescriptor("StartEvent_Debut_Reclamation", "UserTask_Deposer_Reclamation_Produit", ""),
        new TransitionDescriptor("UserTask_Analyser_Motif_Reclamation", "Gateway_Verification_Stock_Necessaire", ""),
        new TransitionDescriptor("UserTask_Cloturer_Reclamation", "UserTask_Consulter_Reponse", ""),
        new TransitionDescriptor("UserTask_Consulter_Reponse", "EndEvent_Reclamation_Cloturee", ""),
        new TransitionDescriptor("UserTask_Deposer_Reclamation_Produit", "UserTask_Qualifier_Reclamation", ""),
        new TransitionDescriptor("UserTask_Enregistrer_Decision", "UserTask_Notifier_Client_Decision", ""),
        new TransitionDescriptor("UserTask_Examiner_Solution_Proposee", "Gateway_Solution_Acceptee", ""),
        new TransitionDescriptor("UserTask_Notifier_Client_Decision", "UserTask_Cloturer_Reclamation", ""),
        new TransitionDescriptor("UserTask_Notifier_Client_Rejet", "EndEvent_Reclamation_Rejetee", ""),
        new TransitionDescriptor("UserTask_Proposer_Solution", "Gateway_Validation_Commerciale_Necessaire", ""),
        new TransitionDescriptor("UserTask_Qualifier_Reclamation", "UserTask_Verifier_Commande_Concernee", ""),
        new TransitionDescriptor("UserTask_Rejeter_Reclamation", "UserTask_Notifier_Client_Rejet", ""),
        new TransitionDescriptor("UserTask_Renseigner_Resultat_Verification", "UserTask_Proposer_Solution", ""),
        new TransitionDescriptor("UserTask_Reviser_Solution", "UserTask_Proposer_Solution", ""),
        new TransitionDescriptor("UserTask_Verifier_Commande_Concernee", "Gateway_Reclamation_Recevable", ""),
        new TransitionDescriptor("UserTask_Verifier_Reference_Etat_Produit", "UserTask_Renseigner_Resultat_Verification", "")
      ),
        List.of(
        new RoleDescriptor("CLIENT", "Client", "BPMN_LANE"),
        new RoleDescriptor("GESTIONNAIRE_DE_STOCK", "Gestionnaire de stock", "BPMN_LANE"),
        new RoleDescriptor("SERVICE_CLIENT", "Service client", "BPMN_LANE"),
        new RoleDescriptor("SERVICE_COMMERCIAL", "Service commercial", "BPMN_LANE")
      ),
        List.of(
        new SharedEntityDescriptor("client", "Client", "shared_client", true, List.of(
            new SharedFieldDescriptor("identite", "STRING", true, false, false),
            new SharedFieldDescriptor("email", "STRING", true, false, false)
          ), List.of()),
        new SharedEntityDescriptor("commande", "Commande", "shared_commande", true, List.of(
            new SharedFieldDescriptor("numero", "STRING", true, false, false),
            new SharedFieldDescriptor("statut", "STRING", true, false, false)
          ), List.of()),
        new SharedEntityDescriptor("produit", "Produit", "shared_produit", true, List.of(
            new SharedFieldDescriptor("reference", "STRING", true, false, false),
            new SharedFieldDescriptor("designation", "STRING", true, false, false)
          ), List.of()),
        new SharedEntityDescriptor("reclamation", "Reclamation", "shared_reclamation", true, List.of(
            new SharedFieldDescriptor("numero", "STRING", true, false, false),
            new SharedFieldDescriptor("motif", "STRING", true, false, false),
            new SharedFieldDescriptor("description", "STRING", true, false, false),
            new SharedFieldDescriptor("statut", "STRING", true, false, false)
          ), List.of())
      )
      )
    );
  }

  public static Optional<ProcessDescriptor> find(String modelKey, int versionNumber) {
    return deployedProcesses().stream()
      .filter((entry) -> entry.modelKey().equals(modelKey) && entry.versionNumber() == versionNumber)
      .findFirst();
  }
}
