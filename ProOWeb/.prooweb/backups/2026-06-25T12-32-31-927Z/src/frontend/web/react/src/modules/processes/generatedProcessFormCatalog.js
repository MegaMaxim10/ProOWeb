export const generatedProcessFormCatalog = Object.freeze([
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_AnnulerCommande",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_COMMERCIAL"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireCommercial",
        "targetPath": "form.commentaireCommercial",
        "label": "form.commentaireCommercial"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut"
      },
      {
        "sourcePath": "form.commande.motifAnnulation",
        "targetPath": "shared.commande.motifAnnulation"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_ConfirmerCommandePreparee",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_COMMERCIAL"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.statut",
        "targetPath": "form.commande.statut",
        "label": "form.commande.statut"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.referenceColis",
        "targetPath": "form.referenceColis",
        "label": "form.referenceColis"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut"
      },
      {
        "sourcePath": "form.dateConfirmationPreparation",
        "targetPath": "shared.commande.dateConfirmationPreparation"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_ConsulterConfirmation",
    "activityType": "MANUAL",
    "candidateRoles": [
      "CLIENT"
    ],
    "activityViewerRoles": [
      "CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.statut",
        "targetPath": "form.commande.statut",
        "label": "form.commande.statut"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.referenceColis",
        "targetPath": "form.referenceColis",
        "label": "form.referenceColis"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.dateConsultationClient",
        "targetPath": "context.dateConsultationClient"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_EnregistrerPreparation",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.referenceColis",
        "targetPath": "form.referenceColis",
        "label": "form.referenceColis"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentairePreparation",
        "targetPath": "form.commentairePreparation",
        "label": "form.commentairePreparation"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut"
      },
      {
        "sourcePath": "form.datePreparation",
        "targetPath": "shared.commande.datePreparation"
      },
      {
        "sourcePath": "form.referenceColis",
        "targetPath": "shared.commande.referenceColis"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_InformerClientAttente",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_COMMERCIAL"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.dateMiseEnAttente",
        "targetPath": "form.dateMiseEnAttente",
        "label": "form.dateMiseEnAttente"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "label": "form.commentaireStock"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient"
      },
      {
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_MarquerCommandeAttenteStock",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "label": "form.commentaireStock"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut"
      },
      {
        "sourcePath": "form.dateMiseEnAttente",
        "targetPath": "shared.commande.dateMiseEnAttente"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_NotifierAnnulationClient",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_COMMERCIAL"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.motifAnnulation",
        "targetPath": "form.commande.motifAnnulation",
        "label": "form.commande.motifAnnulation"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient"
      },
      {
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_PasserCommande",
    "activityType": "MANUAL",
    "candidateRoles": [
      "CLIENT"
    ],
    "activityViewerRoles": [
      "CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "catalogue",
        "sourcePath": "catalogue.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "catalogue",
        "sourcePath": "catalogue.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "catalogue",
        "sourcePath": "catalogue.commande.adresseLivraison",
        "targetPath": "form.commande.adresseLivraison",
        "label": "form.commande.adresseLivraison"
      },
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.commande.adresseLivraison",
        "targetPath": "form.commande.adresseLivraison",
        "label": "form.commande.adresseLivraison"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.commande.numero",
        "targetPath": "shared.commande.numero"
      },
      {
        "sourcePath": "form.commande.total",
        "targetPath": "shared.commande.total"
      },
      {
        "sourcePath": "form.commande.dateSoumission",
        "targetPath": "shared.commande.dateSoumission"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_PreparerCommande",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "label": "form.stock.disponibilite"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "label": "form.stock.disponibilite"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.decisionPreparation",
        "targetPath": "context.decisionPreparation"
      },
      {
        "sourcePath": "form.referenceColis",
        "targetPath": "context.referenceColis"
      },
      {
        "sourcePath": "form.commentairePreparation",
        "targetPath": "context.commentairePreparation"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_ValiderCommande",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_COMMERCIAL"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.total",
        "targetPath": "form.commande.total",
        "label": "form.commande.total"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.commande.statut",
        "targetPath": "shared.commande.statut"
      },
      {
        "sourcePath": "form.dateValidationCommerciale",
        "targetPath": "shared.commande.dateValidationCommerciale"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_VerifierDisponibiliteProduits",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "label": "form.stock.disponibilite"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.disponibilite",
        "targetPath": "form.stock.disponibilite",
        "label": "form.stock.disponibilite"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.stockDisponible",
        "targetPath": "context.stockDisponible"
      },
      {
        "sourcePath": "form.commentaireStock",
        "targetPath": "context.commentaireStock"
      }
    ]
  },
  {
    "modelKey": "commande-client",
    "versionNumber": 1,
    "activityId": "UserTask_VerifierInfosCommande",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_COMMERCIAL"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.total",
        "targetPath": "form.commande.total",
        "label": "form.commande.total"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.commande.lignes",
        "targetPath": "form.commande.lignes",
        "label": "form.commande.lignes"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_PasserCommande",
        "sourcePath": "UserTask_PasserCommande.commande.total",
        "targetPath": "form.commande.total",
        "label": "form.commande.total"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.commandeRecevable",
        "targetPath": "context.commandeRecevable"
      },
      {
        "sourcePath": "form.commentaireCommercial",
        "targetPath": "context.commentaireCommercial"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Cloturer_Demande_Refusee",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.motifRefus",
        "targetPath": "form.demandeReappro.motifRefus",
        "label": "form.demandeReappro.motifRefus"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.dateCloture",
        "targetPath": "context.dateCloture"
      },
      {
        "sourcePath": "form.commentaireCloture",
        "targetPath": "context.commentaireCloture"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Cloturer_Reapprovisionnement",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "label": "form.stock.quantiteDisponible"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.demandereapprovisionnement",
        "sourcePath": "shared.demandereapprovisionnement.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "label": "form.stock.quantiteDisponible"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut"
      },
      {
        "sourcePath": "form.dateCloture",
        "targetPath": "shared.demandereapprovisionnement.dateCloture"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Creer_Demande_Reapprovisionnement",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "label": "form.stock.quantiteDisponible"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.besoinReapprovisionnement",
        "targetPath": "form.besoinReapprovisionnement",
        "label": "form.besoinReapprovisionnement"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "label": "form.stock.quantiteDisponible"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.demandeReappro.numero",
        "targetPath": "shared.demandereapprovisionnement.numero"
      },
      {
        "sourcePath": "form.demandeReappro.quantiteDemandee",
        "targetPath": "shared.demandereapprovisionnement.quantiteDemandee"
      },
      {
        "sourcePath": "form.demandeReappro.justification",
        "targetPath": "shared.demandereapprovisionnement.justification"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Enregistrer_Decision_Achat",
    "activityType": "MANUAL",
    "candidateRoles": [
      "RESPONSABLE_ACHATS"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.dateValidationAchats",
        "targetPath": "form.dateValidationAchats",
        "label": "form.dateValidationAchats"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.decisionAchat",
        "targetPath": "context.decisionAchat"
      },
      {
        "sourcePath": "form.referenceDecisionAchat",
        "targetPath": "context.referenceDecisionAchat"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Enregistrer_Reception_Produits",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "label": "form.demandeReappro.quantiteDemandee"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.quantiteRecue",
        "targetPath": "shared.demandereapprovisionnement.quantiteRecue"
      },
      {
        "sourcePath": "form.dateReception",
        "targetPath": "shared.demandereapprovisionnement.dateReception"
      },
      {
        "sourcePath": "form.commentaireReception",
        "targetPath": "shared.demandereapprovisionnement.commentaireReception"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Examiner_Demande_Reapprovisionnement",
    "activityType": "MANUAL",
    "candidateRoles": [
      "RESPONSABLE_ACHATS"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "label": "form.demandeReappro.quantiteDemandee"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.justification",
        "targetPath": "form.demandeReappro.justification",
        "label": "form.demandeReappro.justification"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "label": "form.demandeReappro.quantiteDemandee"
      },
      {
        "sourceType": "PREVIOUS_ACTIVITY",
        "sourceRef": "UserTask_Creer_Demande_Reapprovisionnement",
        "sourcePath": "UserTask_Creer_Demande_Reapprovisionnement.demandeReappro.justification",
        "targetPath": "form.demandeReappro.justification",
        "label": "form.demandeReappro.justification"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.demandeJustifiee",
        "targetPath": "context.demandeJustifiee"
      },
      {
        "sourcePath": "form.commentaireResponsableAchats",
        "targetPath": "context.commentaireResponsableAchats"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Identifier_Produit_Stock_Faible",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.designation",
        "targetPath": "form.produit.designation",
        "label": "form.produit.designation"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "label": "form.stock.quantiteDisponible"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.seuilAlerte",
        "targetPath": "form.stock.seuilAlerte",
        "label": "form.stock.seuilAlerte"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.besoinReapprovisionnement",
        "targetPath": "context.besoinReapprovisionnement"
      },
      {
        "sourcePath": "form.commentaireStock",
        "targetPath": "context.commentaireStock"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Parametrer_Seuils_Stock",
    "activityType": "MANUAL",
    "candidateRoles": [
      "ADMINISTRATEUR"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "SHARED",
    "inputFields": [
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.seuilAlerte",
        "targetPath": "form.stock.seuilAlerte",
        "label": "form.stock.seuilAlerte"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.stock",
        "sourcePath": "shared.stock.quantiteDisponible",
        "targetPath": "form.stock.quantiteDisponible",
        "label": "form.stock.quantiteDisponible"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.stock.seuilAlerte",
        "targetPath": "shared.stock.seuilAlerte"
      },
      {
        "sourcePath": "form.dateMiseAJourSeuil",
        "targetPath": "shared.stock.dateMiseAJourSeuil"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Refuser_Reapprovisionnement",
    "activityType": "MANUAL",
    "candidateRoles": [
      "RESPONSABLE_ACHATS"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireResponsableAchats",
        "targetPath": "form.commentaireResponsableAchats",
        "label": "form.commentaireResponsableAchats"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut"
      },
      {
        "sourcePath": "form.demandeReappro.motifRefus",
        "targetPath": "shared.demandereapprovisionnement.motifRefus"
      }
    ]
  },
  {
    "modelKey": "reapprovisionnement-stock",
    "versionNumber": 1,
    "activityId": "UserTask_Valider_Reapprovisionnement",
    "activityType": "MANUAL",
    "candidateRoles": [
      "RESPONSABLE_ACHATS"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "RESPONSABLE_ACHATS"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "RESPONSABLE_ACHATS"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.numero",
        "targetPath": "form.demandeReappro.numero",
        "label": "form.demandeReappro.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.demandeReappro.quantiteDemandee",
        "targetPath": "form.demandeReappro.quantiteDemandee",
        "label": "form.demandeReappro.quantiteDemandee"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.demandeReappro.statut",
        "targetPath": "shared.demandereapprovisionnement.statut"
      },
      {
        "sourcePath": "form.dateValidationAchats",
        "targetPath": "shared.demandereapprovisionnement.dateValidationAchats"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Analyser_Motif_Reclamation",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.categorieReclamation",
        "targetPath": "form.categorieReclamation",
        "label": "form.categorieReclamation"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.verificationStockNecessaire",
        "targetPath": "context.verificationStockNecessaire"
      },
      {
        "sourcePath": "form.validationCommercialeNecessaire",
        "targetPath": "context.validationCommercialeNecessaire"
      },
      {
        "sourcePath": "form.analyseServiceClient",
        "targetPath": "context.analyseServiceClient"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Cloturer_Reclamation",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.type",
        "targetPath": "form.decision.type",
        "label": "form.decision.type"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.notificationClient",
        "targetPath": "form.notificationClient",
        "label": "form.notificationClient"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut"
      },
      {
        "sourcePath": "form.dateCloture",
        "targetPath": "shared.reclamation.dateCloture"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Consulter_Reponse",
    "activityType": "MANUAL",
    "candidateRoles": [
      "CLIENT"
    ],
    "activityViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.type",
        "targetPath": "form.decision.type",
        "label": "form.decision.type"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.commentaire",
        "targetPath": "form.decision.commentaire",
        "label": "form.decision.commentaire"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.dateConsultationClient",
        "targetPath": "context.dateConsultationClient"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Deposer_Reclamation_Produit",
    "activityType": "MANUAL",
    "candidateRoles": [
      "CLIENT"
    ],
    "activityViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "BACKEND_SERVICE",
        "sourceRef": "client-profile",
        "sourcePath": "client-profile.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.client",
        "sourcePath": "shared.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.reclamation.numero",
        "targetPath": "shared.reclamation.numero"
      },
      {
        "sourcePath": "form.reclamation.motif",
        "targetPath": "shared.reclamation.motif"
      },
      {
        "sourcePath": "form.reclamation.description",
        "targetPath": "shared.reclamation.description"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Enregistrer_Decision",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionProposee",
        "targetPath": "form.solutionProposee",
        "label": "form.solutionProposee"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionAcceptee",
        "targetPath": "form.solutionAcceptee",
        "label": "form.solutionAcceptee"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.decision.type",
        "targetPath": "shared.reclamation.decision.type"
      },
      {
        "sourcePath": "form.decision.commentaire",
        "targetPath": "shared.reclamation.decision.commentaire"
      },
      {
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Examiner_Solution_Proposee",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_COMMERCIAL"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionProposee",
        "targetPath": "form.solutionProposee",
        "label": "form.solutionProposee"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.solutionAcceptee",
        "targetPath": "context.solutionAcceptee"
      },
      {
        "sourcePath": "form.commentaireCommercial",
        "targetPath": "context.commentaireCommercial"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Notifier_Client_Decision",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "SERVICE_CLIENT"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.type",
        "targetPath": "form.decision.type",
        "label": "form.decision.type"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.decision.commentaire",
        "targetPath": "form.decision.commentaire",
        "label": "form.decision.commentaire"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient"
      },
      {
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Notifier_Client_Rejet",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "SERVICE_CLIENT"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.motifRejet",
        "targetPath": "form.reclamation.motifRejet",
        "label": "form.reclamation.motifRejet"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.notificationClient",
        "targetPath": "context.notificationClient"
      },
      {
        "sourcePath": "form.dateNotification",
        "targetPath": "context.dateNotification"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Proposer_Solution",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.analyseServiceClient",
        "targetPath": "form.analyseServiceClient",
        "label": "form.analyseServiceClient"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.resultatVerificationProduit",
        "targetPath": "form.resultatVerificationProduit",
        "label": "form.resultatVerificationProduit"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "label": "form.commentaireStock"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.solutionProposee",
        "targetPath": "context.solutionProposee"
      },
      {
        "sourcePath": "form.validationCommercialeNecessaire",
        "targetPath": "context.validationCommercialeNecessaire"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Qualifier_Reclamation",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.motif",
        "targetPath": "form.reclamation.motif",
        "label": "form.reclamation.motif"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.description",
        "targetPath": "form.reclamation.description",
        "label": "form.reclamation.description"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.categorieReclamation",
        "targetPath": "context.categorieReclamation"
      },
      {
        "sourcePath": "form.commentaireQualification",
        "targetPath": "context.commentaireQualification"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Rejeter_Reclamation",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT"
    ],
    "dataViewerRoles": [
      "CLIENT",
      "SERVICE_CLIENT"
    ],
    "outputStorage": "BOTH",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.numero",
        "targetPath": "form.reclamation.numero",
        "label": "form.reclamation.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireVerificationCommande",
        "targetPath": "form.commentaireVerificationCommande",
        "label": "form.commentaireVerificationCommande"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.reclamation.statut",
        "targetPath": "shared.reclamation.statut"
      },
      {
        "sourcePath": "form.reclamation.motifRejet",
        "targetPath": "shared.reclamation.motifRejet"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Renseigner_Resultat_Verification",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "SERVICE_CLIENT"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "SERVICE_CLIENT"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.resultatVerificationProduit",
        "targetPath": "form.resultatVerificationProduit",
        "label": "form.resultatVerificationProduit"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireStock",
        "targetPath": "form.commentaireStock",
        "label": "form.commentaireStock"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.verificationProduitValidee",
        "targetPath": "context.verificationProduitValidee"
      },
      {
        "sourcePath": "form.dateVerificationProduit",
        "targetPath": "context.dateVerificationProduit"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Reviser_Solution",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.solutionProposee",
        "targetPath": "form.solutionProposee",
        "label": "form.solutionProposee"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commentaireCommercial",
        "targetPath": "form.commentaireCommercial",
        "label": "form.commentaireCommercial"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.solutionProposee",
        "targetPath": "context.solutionProposee"
      },
      {
        "sourcePath": "form.commentaireRevision",
        "targetPath": "context.commentaireRevision"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Verifier_Commande_Concernee",
    "activityType": "MANUAL",
    "candidateRoles": [
      "SERVICE_CLIENT"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "dataViewerRoles": [
      "SERVICE_CLIENT",
      "SERVICE_COMMERCIAL"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.client",
        "sourcePath": "shared.client.identite",
        "targetPath": "form.client.identite",
        "label": "form.client.identite"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.reclamationRecevable",
        "targetPath": "context.reclamationRecevable"
      },
      {
        "sourcePath": "form.commentaireVerificationCommande",
        "targetPath": "context.commentaireVerificationCommande"
      }
    ]
  },
  {
    "modelKey": "reclamation-produit",
    "versionNumber": 1,
    "activityId": "UserTask_Verifier_Reference_Etat_Produit",
    "activityType": "MANUAL",
    "candidateRoles": [
      "GESTIONNAIRE_DE_STOCK"
    ],
    "activityViewerRoles": [
      "ADMINISTRATEUR",
      "GESTIONNAIRE_STOCK",
      "SERVICE_CLIENT"
    ],
    "dataViewerRoles": [
      "GESTIONNAIRE_STOCK",
      "SERVICE_CLIENT"
    ],
    "outputStorage": "INSTANCE",
    "inputFields": [
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "PROCESS_CONTEXT",
        "sourceRef": "context",
        "sourcePath": "context.reclamation.motif",
        "targetPath": "form.reclamation.motif",
        "label": "form.reclamation.motif"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.produit",
        "sourcePath": "shared.produit.reference",
        "targetPath": "form.produit.reference",
        "label": "form.produit.reference"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.commande",
        "sourcePath": "shared.commande.numero",
        "targetPath": "form.commande.numero",
        "label": "form.commande.numero"
      },
      {
        "sourceType": "SHARED_DATA",
        "sourceRef": "shared.reclamation",
        "sourcePath": "shared.reclamation.motif",
        "targetPath": "form.reclamation.motif",
        "label": "form.reclamation.motif"
      }
    ],
    "outputFields": [
      {
        "sourcePath": "form.resultatVerificationProduit",
        "targetPath": "context.resultatVerificationProduit"
      },
      {
        "sourcePath": "form.commentaireStock",
        "targetPath": "context.commentaireStock"
      }
    ]
  }
]);

export function listProcessFormDefinitions(modelKey, versionNumber) {
  const normalizedModelKey = String(modelKey || "").trim();
  const normalizedVersion = Number.parseInt(String(versionNumber || ""), 10);
  return generatedProcessFormCatalog.filter(
    (entry) => entry.modelKey === normalizedModelKey && entry.versionNumber === normalizedVersion,
  );
}

export function findProcessActivityFormDefinition(modelKey, versionNumber, activityId) {
  const normalizedActivityId = String(activityId || "").trim();
  return listProcessFormDefinitions(modelKey, versionNumber).find(
    (entry) => entry.activityId === normalizedActivityId,
  ) || null;
}
