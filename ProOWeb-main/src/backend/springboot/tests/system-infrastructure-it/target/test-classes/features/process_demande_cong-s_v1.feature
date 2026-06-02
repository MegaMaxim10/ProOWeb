Feature: Deployed process demande_cong-s v1 business runtime validation

  Scenario: demande_cong-s v1 executes end to end as modeled
    Given deployed process "demande_cong-s" version 1 with actor "runtime.user" and roles "PROCESS_USER"
    When I start the deployed process instance
    Then the deployed process instance is created
    When I drive the deployed process instance to completion as monitor
    Then the deployed process instance reaches terminal status "COMPLETED"
    And the deployed process timeline contains marker "INSTANCE_STARTED"
    And the deployed process timeline contains activity "Activity_0eyqa8r"
    And the deployed process timeline contains activity "Activity_15j7h1q"
    And the deployed process timeline contains activity "Activity_0y1usv5"
    And the deployed process timeline contains marker "INSTANCE_COMPLETED"
