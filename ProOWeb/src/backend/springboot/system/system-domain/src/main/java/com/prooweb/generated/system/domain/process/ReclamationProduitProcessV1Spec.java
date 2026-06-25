package com.prooweb.generated.system.domain.process;

public record ReclamationProduitProcessV1Spec(String modelKey, int versionNumber, String bpmnResourcePath) {
  public static ReclamationProduitProcessV1Spec definition() {
    return new ReclamationProduitProcessV1Spec("reclamation-produit", 1, "classpath:processes/reclamation-produit/v1.bpmn");
  }
}
