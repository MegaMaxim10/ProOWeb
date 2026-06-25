package com.prooweb.generated.system.application.process.runtime.port.in;

import java.time.Instant;
import java.util.List;
import java.util.Map;

public interface ProcessRuntimeEngineUseCase {
  List<StartOption> listStartOptions(StartOptionsQuery query);

  RuntimeInstanceView startInstance(StartCommand command);

  List<RuntimeInstanceView> listInstances(InstanceQuery query);

  List<RuntimeTaskView> listTasks(TaskQuery query);

  RuntimeTaskView assignTask(AssignTaskCommand command);

  RuntimeTaskView completeTask(CompleteTaskCommand command);

  RuntimeInstanceView readInstance(ReadInstanceQuery query);

  RuntimeInstanceView stopInstance(StopCommand command);

  RuntimeInstanceView archiveInstance(ArchiveCommand command);

  List<MonitorEventView> listMonitorEvents(MonitorEventsQuery query);

  RuntimeUserPreferencesView readUserPreferences(UserPreferencesQuery query);

  RuntimeUserPreferencesView updateUserPreferences(UpdateUserPreferencesCommand command);

  List<String> readTimeline(String instanceId);

  List<SharedDataEntityView> listSharedDataEntities(SharedDataQuery query);

  SharedDataEntityView readSharedDataEntity(ReadSharedDataQuery query);

  SharedDataEntityView upsertSharedDataEntity(UpsertSharedDataCommand command);

  boolean deleteSharedDataEntity(DeleteSharedDataCommand command);

  record StartOptionsQuery(String actor, List<String> roleCodes) {
  }

  record StartCommand(
      String modelKey,
      int versionNumber,
      String startActivityId,
      String actor,
      List<String> roleCodes,
      Map<String, Object> initialPayload) {
  }

  record TaskQuery(String actor, List<String> roleCodes) {
  }

  record InstanceQuery(String actor, List<String> roleCodes) {
  }

  record ReadInstanceQuery(String instanceId, String actor, List<String> roleCodes) {
  }

  record MonitorEventsQuery(
      String actor,
      List<String> roleCodes,
      String instanceId,
      String actionType,
      int limit) {
  }

  record UserPreferencesQuery(
      String actor,
      List<String> roleCodes,
      String targetUserId) {
  }

  record SharedDataQuery(String actor, List<String> roleCodes) {
  }

  record ReadSharedDataQuery(String actor, List<String> roleCodes, String entityKey) {
  }

  record UpsertSharedDataCommand(
      String actor,
      List<String> roleCodes,
      String entityKey,
      Map<String, Object> values) {
  }

  record DeleteSharedDataCommand(
      String actor,
      List<String> roleCodes,
      String entityKey) {
  }

  record CompleteTaskCommand(String instanceId, String taskId, String actor, List<String> roleCodes, Map<String, Object> payload) {
  }

  record AssignTaskCommand(
      String instanceId,
      String taskId,
      String actor,
      List<String> roleCodes,
      String assignee,
      boolean force) {
  }

  record StopCommand(String instanceId, String actor, List<String> roleCodes, String reason) {
  }

  record ArchiveCommand(String instanceId, String actor, List<String> roleCodes) {
  }

  record UpdateUserPreferencesCommand(
      String actor,
      List<String> roleCodes,
      String targetUserId,
      String profileDisplayName,
      String profilePhotoUrl,
      String preferredLanguage,
      String preferredTheme,
      String notificationChannel,
      boolean notificationsEnabled,
      String automaticTaskPolicy,
      int automaticTaskDelaySeconds,
      boolean automaticTaskNotifyOnly) {
  }

  record StartOption(
      String modelKey,
      int versionNumber,
      List<String> allowedStartActivities,
      List<String> startableByRoles) {
  }

  record RuntimeTaskView(
      String instanceId,
      String taskId,
      String activityId,
      String activityType,
      String assignee,
      String assignmentStatus,
      String assignmentMode,
      String assignmentStrategy,
      List<String> candidateRoles,
      List<String> manualAssignerRoles,
      String automaticTaskPolicy,
      Instant autoExecuteAt,
      String status,
      Instant createdAt,
      Instant assignedAt,
      Instant completedAt,
      Map<String, Object> inputData,
      Map<String, Object> outputData) {
  }

  record RuntimeInstanceView(
      String instanceId,
      String modelKey,
      int versionNumber,
      String status,
      String startedBy,
      Instant startedAt,
      Instant updatedAt,
      String stoppedBy,
      String stopReason,
      String archivedBy,
      List<RuntimeTaskView> tasks) {
  }

  record MonitorEventView(
      String eventId,
      Instant occurredAt,
      String actionType,
      String actor,
      List<String> actorRoleCodes,
      String targetType,
      String targetId,
      String details,
      boolean forced) {
  }

  record RuntimeUserPreferencesView(
      String userId,
      String profileDisplayName,
      String profilePhotoUrl,
      String preferredLanguage,
      String preferredTheme,
      String notificationChannel,
      boolean notificationsEnabled,
      String automaticTaskPolicy,
      int automaticTaskDelaySeconds,
      boolean automaticTaskNotifyOnly) {
  }

  record SharedDataFieldView(
      String name,
      String type,
      boolean required,
      boolean indexed,
      boolean unique) {
  }

  record SharedDataEntityView(
      String entityKey,
      String displayName,
      String tableName,
      boolean modeled,
      List<SharedDataFieldView> fields,
      Map<String, Object> values) {
  }
}
