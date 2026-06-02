package com.prooweb.generated.system.domain.process.runtime;

import java.util.List;
import java.util.Optional;
import java.util.Map;

public final class GeneratedProcessRuntimeCatalog {
  private GeneratedProcessRuntimeCatalog() {
  }

  public record FieldMappingDescriptor(
      String from,
      String to) {
  }

  public record InputSourceDescriptor(
      String sourceType,
      String sourceRef,
      List<FieldMappingDescriptor> mappings) {
  }

  public record ActivityDescriptor(
      String activityId,
      String activityType,
      List<String> candidateRoles,
      String assignmentMode,
      String assignmentStrategy,
      boolean allowPreviouslyAssignedAssignee,
      List<String> manualAssignerRoles,
      int maxAssignees,
      String automaticHandlerRef,
      String automaticTaskTypeKey,
      Map<String, Object> automaticConfiguration,
      List<String> activityViewerRoles,
      List<String> dataViewerRoles,
      List<InputSourceDescriptor> inputSources,
      String outputStorage,
      List<FieldMappingDescriptor> outputMappings) {
  }

  public record TransitionDescriptor(
      String sourceActivityId,
      String targetActivityId) {
  }

  public record SharedFieldDescriptor(
      String name,
      String type,
      boolean required,
      boolean indexed,
      boolean unique) {
  }

  public record SharedRelationDescriptor(
      String name,
      String type,
      String targetEntityKey,
      String mappedBy,
      String joinColumn,
      String joinTable,
      String inverseJoinColumn,
      boolean required) {
  }

  public record SharedEntityDescriptor(
      String entityKey,
      String displayName,
      String tableName,
      boolean modeled,
      List<SharedFieldDescriptor> fields,
      List<SharedRelationDescriptor> relations) {
  }

  public record ProcessDescriptor(
      String modelKey,
      int versionNumber,
      List<String> startableByRoles,
      List<String> startActivities,
      List<ActivityDescriptor> activities,
      List<TransitionDescriptor> transitions,
      List<SharedEntityDescriptor> sharedEntities) {
  }

  public static List<ProcessDescriptor> deployedProcesses() {
    return List.of(
      new ProcessDescriptor(
        "conges",
        1,
        List.of(),
        List.of(),
        List.of(),
        List.of(),
        List.of()
      ),
      new ProcessDescriptor(
        "demande_cong-s",
        1,
        List.of("PROCESS_USER"),
        List.of("Activity_0eyqa8r", "Activity_0kkn08m"),
        List.of(
        new ActivityDescriptor("Activity_0eyqa8r", "MANUAL", List.of("PROCESS_USER"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATOR", "PROCESS_MONITOR"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of(), "INSTANCE", List.of()),
        new ActivityDescriptor("Activity_0kkn08m", "MANUAL", List.of("PROCESS_USER"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATOR", "PROCESS_MONITOR"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of(), "INSTANCE", List.of()),
        new ActivityDescriptor("Activity_0y1usv5", "MANUAL", List.of("PROCESS_USER"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATOR", "PROCESS_MONITOR"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of(), "INSTANCE", List.of()),
        new ActivityDescriptor("Activity_15j7h1q", "AUTOMATIC", List.of("PROCESS_USER"), "AUTOMATIC", "SINGLE_MATCH_ONLY", true, List.of("ADMINISTRATOR", "PROCESS_MONITOR"), 1, "handlers.activity15j7h1q", "core.echo", Map.of(), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of(), "INSTANCE", List.of()),
        new ActivityDescriptor("Activity_1x4uxrz", "MANUAL", List.of("PROCESS_USER"), "AUTOMATIC", "ROLE_QUEUE", true, List.of("ADMINISTRATOR", "PROCESS_MONITOR"), 1, "", "core.echo", Map.of(), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of("ADMINISTRATOR", "PROCESS_MONITOR", "PROCESS_USER"), List.of(), "INSTANCE", List.of())
      ),
        List.of(
        new TransitionDescriptor("Activity_0eyqa8r", "Activity_15j7h1q"),
        new TransitionDescriptor("Activity_0kkn08m", "Activity_1x4uxrz"),
        new TransitionDescriptor("Activity_15j7h1q", "Activity_0y1usv5")
      ),
        List.of()
      )
    );
  }

  public static Optional<ProcessDescriptor> find(String modelKey, int versionNumber) {
    return deployedProcesses().stream()
      .filter((entry) -> entry.modelKey().equals(modelKey) && entry.versionNumber() == versionNumber)
      .findFirst();
  }
}
