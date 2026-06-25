Feature: Deployed process reapprovisionnement-stock v1 business runtime validation

  Scenario: reapprovisionnement-stock v1 executes end to end as modeled
    Given deployed process "reapprovisionnement-stock" version 1 with actor "runtime.user" and roles "ADMINISTRATEUR,GESTIONNAIRE_STOCK,GESTIONNAIRE_DE_STOCK"
    When I start the deployed process instance at activity "UserTask_Identifier_Produit_Stock_Faible"
    Then the deployed process instance is created
    When I drive the deployed process instance to completion as monitor
    Then the deployed process instance reaches terminal status "COMPLETED"
    And the deployed process timeline contains marker "INSTANCE_STARTED"
    And the deployed process timeline contains activity "UserTask_Identifier_Produit_Stock_Faible"
    And the deployed process timeline contains activity "UserTask_Creer_Demande_Reapprovisionnement"
    And the deployed process timeline contains activity "UserTask_Examiner_Demande_Reapprovisionnement"
    And the deployed process timeline contains marker "INSTANCE_COMPLETED"
