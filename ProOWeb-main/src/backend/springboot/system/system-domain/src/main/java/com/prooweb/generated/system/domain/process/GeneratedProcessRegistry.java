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
      new ProcessDeploymentDescriptor("conges", 1, "classpath:processes/conges/v1.bpmn", "classpath:processes/conges/v1.runtime.json", "classpath:processes/conges/v1.data.json", 0, 0, 0, 0, "", "PROCESS_MONITOR"),
      new ProcessDeploymentDescriptor("demande_cong-s", 1, "classpath:processes/demande_cong-s/v1.bpmn", "classpath:processes/demande_cong-s/v1.runtime.json", "classpath:processes/demande_cong-s/v1.data.json", 4, 1, 0, 0, "PROCESS_USER", "PROCESS_MONITOR")
    );
  }
}
