package com.prooweb.generated.system.domain.process;

public record CommandeClientProcessV1Spec(String modelKey, int versionNumber, String bpmnResourcePath) {
  public static CommandeClientProcessV1Spec definition() {
    return new CommandeClientProcessV1Spec("commande-client", 1, "classpath:processes/commande-client/v1.bpmn");
  }
}
