package com.prooweb.generated.system.domain.process;

public record ReapprovisionnementStockProcessV1Spec(String modelKey, int versionNumber, String bpmnResourcePath) {
  public static ReapprovisionnementStockProcessV1Spec definition() {
    return new ReapprovisionnementStockProcessV1Spec("reapprovisionnement-stock", 1, "classpath:processes/reapprovisionnement-stock/v1.bpmn");
  }
}
