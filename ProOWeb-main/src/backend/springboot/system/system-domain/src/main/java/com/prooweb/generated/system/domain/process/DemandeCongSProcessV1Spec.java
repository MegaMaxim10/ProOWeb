package com.prooweb.generated.system.domain.process;

public record DemandeCongSProcessV1Spec(String modelKey, int versionNumber, String bpmnResourcePath) {
  public static DemandeCongSProcessV1Spec definition() {
    return new DemandeCongSProcessV1Spec("demande_cong-s", 1, "classpath:processes/demande_cong-s/v1.bpmn");
  }
}
