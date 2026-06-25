package com.prooweb.generated.system.domain.process.runtime;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

public class ProcessRuntimeTask {
  private final String taskId;
  private final String activityId;
  private final String activityType;
  private String assignee;
  private String assignedBy;
  private Instant assignedAt;
  private ProcessRuntimeTaskState state;
  private final Map<String, Object> inputData;
  private final Map<String, Object> outputData;
  private final String automaticTaskPolicy;
  private final Instant autoExecuteAt;
  private final Instant createdAt;
  private Instant completedAt;

  public ProcessRuntimeTask(String taskId, String activityId, String assignee, Map<String, Object> inputData) {
    this(taskId, activityId, "MANUAL", assignee, inputData, "NONE", null);
  }

  public ProcessRuntimeTask(
      String taskId,
      String activityId,
      String activityType,
      String assignee,
      Map<String, Object> inputData,
      String automaticTaskPolicy,
      Instant autoExecuteAt) {
    this.taskId = taskId;
    this.activityId = activityId;
    this.activityType = activityType == null || activityType.isBlank() ? "MANUAL" : activityType;
    this.assignee = assignee;
    this.assignedBy = assignee == null || assignee.isBlank() ? null : "SYSTEM";
    this.assignedAt = assignee == null || assignee.isBlank() ? null : Instant.now();
    this.state = ProcessRuntimeTaskState.PENDING;
    this.inputData = new HashMap<>(inputData == null ? Map.of() : inputData);
    this.outputData = new HashMap<>();
    this.automaticTaskPolicy = automaticTaskPolicy == null || automaticTaskPolicy.isBlank()
      ? "NONE"
      : automaticTaskPolicy;
    this.autoExecuteAt = autoExecuteAt;
    this.createdAt = Instant.now();
  }

  public String taskId() {
    return taskId;
  }

  public String activityId() {
    return activityId;
  }

  public String activityType() {
    return activityType;
  }

  public String assignee() {
    return assignee;
  }

  public String assignedBy() {
    return assignedBy;
  }

  public Instant assignedAt() {
    return assignedAt;
  }

  public ProcessRuntimeTaskState state() {
    return state;
  }

  public Map<String, Object> inputData() {
    return Map.copyOf(inputData);
  }

  public Map<String, Object> outputData() {
    return Map.copyOf(outputData);
  }

  public String automaticTaskPolicy() {
    return automaticTaskPolicy;
  }

  public Instant autoExecuteAt() {
    return autoExecuteAt;
  }

  public Instant createdAt() {
    return createdAt;
  }

  public Instant completedAt() {
    return completedAt;
  }

  public boolean isAssigned() {
    return assignee != null && !assignee.isBlank();
  }

  public void assign(String assignee, String actor) {
    this.assignee = assignee == null || assignee.isBlank() ? null : assignee;
    this.assignedBy = actor == null || actor.isBlank() ? "SYSTEM" : actor;
    this.assignedAt = this.assignee == null ? null : Instant.now();
  }

  public void unassign(String actor) {
    this.assignee = null;
    this.assignedBy = actor == null || actor.isBlank() ? "SYSTEM" : actor;
    this.assignedAt = null;
  }

  public void complete(Map<String, Object> outputPayload) {
    this.state = ProcessRuntimeTaskState.COMPLETED;
    this.outputData.clear();
    if (outputPayload != null) {
      this.outputData.putAll(outputPayload);
    }
    this.completedAt = Instant.now();
  }
}
