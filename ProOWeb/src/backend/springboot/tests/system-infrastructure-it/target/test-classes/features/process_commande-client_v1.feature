Feature: Deployed process commande-client v1 business runtime validation

  Scenario: commande-client v1 executes end to end as modeled
    Given deployed process "commande-client" version 1 with actor "runtime.user" and roles "CLIENT"
    When I start the deployed process instance at activity "UserTask_PasserCommande"
    Then the deployed process instance is created
    When I drive the deployed process instance to completion as monitor
    Then the deployed process instance reaches terminal status "COMPLETED"
    And the deployed process timeline contains marker "INSTANCE_STARTED"
    And the deployed process timeline contains activity "UserTask_PasserCommande"
    And the deployed process timeline contains activity "UserTask_VerifierInfosCommande"
    And the deployed process timeline contains marker "INSTANCE_COMPLETED"
