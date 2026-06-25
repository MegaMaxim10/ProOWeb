Feature: Deployed process reclamation-produit v1 business runtime validation

  Scenario: reclamation-produit v1 executes end to end as modeled
    Given deployed process "reclamation-produit" version 1 with actor "runtime.user" and roles "CLIENT"
    When I start the deployed process instance at activity "UserTask_Deposer_Reclamation_Produit"
    Then the deployed process instance is created
    When I drive the deployed process instance to completion as monitor
    Then the deployed process instance reaches terminal status "COMPLETED"
    And the deployed process timeline contains marker "INSTANCE_STARTED"
    And the deployed process timeline contains activity "UserTask_Deposer_Reclamation_Produit"
    And the deployed process timeline contains activity "UserTask_Qualifier_Reclamation"
    And the deployed process timeline contains activity "UserTask_Verifier_Commande_Concernee"
    And the deployed process timeline contains marker "INSTANCE_COMPLETED"
