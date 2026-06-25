package com.prooweb.generated.system.domain.process.runtime;

import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public class ProcessRuntimeInstance {
  private final String instanceId;
  private final String modelKey;
  private final int versionNumber;
  private final String startedBy;
  private ProcessRuntimeState state;
  private final Instant startedAt;
  private Instant updatedAt;
  private String archivedBy;
  private String stoppedBy;
  private String stopReason;
  private final List<ProcessRuntimeTask> tasks;
  private final List<String> timeline;
  private final Map<String, Object> contextData;
  private final Map<String, Map<String, Object>> activityOutputs;

  public ProcessRuntimeInstance(String instanceId, String modelKey, int versionNumber, String startedBy, Map<String, Object> initialPayload) {
    this.instanceId = instanceId;
    this.modelKey = modelKey;
    this.versionNumber = versionNumber;
    this.startedBy = startedBy;
    this.state = ProcessRuntimeState.RUNNING;
    this.startedAt = Instant.now();
    this.updatedAt = this.startedAt;
    this.tasks = new ArrayList<>();
    this.timeline = new ArrayList<>();
    this.contextData = new HashMap<>(initialPayload == null ? Map.of() : initialPayload);
    this.activityOutputs = new HashMap<>();
  }

  public String instanceId() {
    return instanceId;
  }

  public String modelKey() {
    return modelKey;
  }

  public int versionNumber() {
    return versionNumber;
  }

  public String startedBy() {
    return startedBy;
  }

  public ProcessRuntimeState state() {
    return state;
  }

  public Instant startedAt() {
    return startedAt;
  }

  public Instant updatedAt() {
    return updatedAt;
  }

  public String archivedBy() {
    return archivedBy;
  }

  public String stoppedBy() {
    return stoppedBy;
  }

  public String stopReason() {
    return stopReason;
  }

  public List<ProcessRuntimeTask> tasks() {
    return List.copyOf(tasks);
  }

  public List<String> timeline() {
    return List.copyOf(timeline);
  }

  public Map<String, Object> contextData() {
    return Map.copyOf(contextData);
  }

  public void addTimelineEntry(String event) {
    timeline.add(event);
    this.updatedAt = Instant.now();
  }

  public void putContextData(Map<String, Object> values) {
    if (values != null) {
      contextData.putAll(values);
      this.updatedAt = Instant.now();
    }
  }

  public void addTask(ProcessRuntimeTask task) {
    tasks.add(task);
    this.updatedAt = Instant.now();
  }

  public Optional<ProcessRuntimeTask> findTask(String taskId) {
    return tasks.stream().filter((task) -> task.taskId().equals(taskId)).findFirst();
  }

  public void recordActivityOutput(String activityId, Map<String, Object> output) {
    activityOutputs.put(activityId, new HashMap<>(output == null ? Map.of() : output));
    this.updatedAt = Instant.now();
  }

  public Map<String, Object> readActivityOutput(String activityId) {
    return Map.copyOf(activityOutputs.getOrDefault(activityId, Map.of()));
  }

  public void markCompleted() {
    this.state = ProcessRuntimeState.COMPLETED;
    this.updatedAt = Instant.now();
  }

  public void stop(String actor, String reason) {
    this.state = ProcessRuntimeState.STOPPED;
    this.stoppedBy = actor;
    this.stopReason = reason;
    this.updatedAt = Instant.now();
  }

  public void archive(String actor) {
    this.state = ProcessRuntimeState.ARCHIVED;
    this.archivedBy = actor;
    this.updatedAt = Instant.now();
  }
}
