package com.prooweb.generated.system.domain.process;

import java.util.List;

public final class GeneratedProcessRegistry {
  private GeneratedProcessRegistry() {
  }

  public record ProcessDeploymentDescriptor(
      String modelKey,
      int versionNumber,
      String bpmnResourcePath,
      String runtimeContractResourcePath,
      String dataContractResourcePath,
      int manualActivityCount,
      int automaticActivityCount,
      int sharedDataEntityCount,
      int dataMappingCount,
      String startableByRolesCsv,
      String monitorRolesCsv) {
  }

  public static List<ProcessDeploymentDescriptor> deployedProcesses() {
    return List.of(
      new ProcessDeploymentDescriptor("commande-client", 1, "classpath:processes/commande-client/v1.bpmn", "classpath:processes/commande-client/v1.runtime.json", "classpath:processes/commande-client/v1.data.json", 12, 0, 4, 26, "CLIENT", "ADMINISTRATEUR,SERVICE_COMMERCIAL"),
      new ProcessDeploymentDescriptor("reapprovisionnement-stock", 1, "classpath:processes/reapprovisionnement-stock/v1.bpmn", "classpath:processes/reapprovisionnement-stock/v1.runtime.json", "classpath:processes/reapprovisionnement-stock/v1.data.json", 10, 1, 3, 24, "ADMINISTRATEUR,GESTIONNAIRE_STOCK", "ADMINISTRATEUR,RESPONSABLE_ACHATS"),
      new ProcessDeploymentDescriptor("reclamation-produit", 1, "classpath:processes/reclamation-produit/v1.bpmn", "classpath:processes/reclamation-produit/v1.runtime.json", "classpath:processes/reclamation-produit/v1.data.json", 15, 0, 4, 32, "CLIENT", "ADMINISTRATEUR,SERVICE_CLIENT,SERVICE_COMMERCIAL")
    );
  }
}
