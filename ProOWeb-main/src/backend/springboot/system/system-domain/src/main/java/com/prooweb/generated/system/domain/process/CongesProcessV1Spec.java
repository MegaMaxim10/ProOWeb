package com.prooweb.generated.system.domain.process;

public record CongesProcessV1Spec(String modelKey, int versionNumber, String bpmnResourcePath) {
  public static CongesProcessV1Spec definition() {
    return new CongesProcessV1Spec("conges", 1, "classpath:processes/conges/v1.bpmn");
  }
}
