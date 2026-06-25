package com.prooweb.generated.gateway.api;

import com.prooweb.generated.system.application.process.runtime.port.in.ProcessRuntimeEngineUseCase;
import io.swagger.v3.oas.annotations.Operation;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/process-runtime")
public class ProcessRuntimeController {
  private final ProcessRuntimeEngineUseCase processRuntimeEngineUseCase;

  public ProcessRuntimeController(ProcessRuntimeEngineUseCase processRuntimeEngineUseCase) {
    this.processRuntimeEngineUseCase = processRuntimeEngineUseCase;
  }

  @ExceptionHandler(IllegalArgumentException.class)
  public ResponseEntity<Map<String, Object>> handleIllegalArgument(IllegalArgumentException exception) {
    String message = exception.getMessage() == null ? "Invalid process runtime request" : exception.getMessage();
    HttpStatus status = message.contains("cannot start process") ? HttpStatus.FORBIDDEN : HttpStatus.BAD_REQUEST;
    return ResponseEntity.status(status).body(Map.of("error", message));
  }

  @ExceptionHandler(IllegalStateException.class)
  public ResponseEntity<Map<String, Object>> handleIllegalState(IllegalStateException exception) {
    String message = exception.getMessage() == null ? "Invalid process runtime state" : exception.getMessage();
    HttpStatus status = message.contains("not allowed to start") ? HttpStatus.FORBIDDEN : HttpStatus.CONFLICT;
    return ResponseEntity.status(status).body(Map.of("error", message));
  }

  @Operation(summary = "List guided start options for an actor and roles")
  @GetMapping("/start-options")
  public Map<String, Object> listStartOptions(
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles
  ) {
    return Map.of(
      "startOptions",
      processRuntimeEngineUseCase.listStartOptions(new ProcessRuntimeEngineUseCase.StartOptionsQuery(actor, roles))
    );
  }

  @Operation(summary = "Start a process instance")
  @PostMapping("/instances/start")
  public Map<String, Object> startInstance(@RequestBody StartInstancePayload payload) {
    return Map.of(
      "instance",
      processRuntimeEngineUseCase.startInstance(
        new ProcessRuntimeEngineUseCase.StartCommand(
          payload.modelKey(),
          payload.versionNumber(),
          payload.startActivityId(),
          payload.actor(),
          payload.roleCodes(),
          payload.initialPayload()
        )
      )
    );
  }

  @Operation(summary = "List runtime instances visible to actor roles")
  @GetMapping("/instances")
  public Map<String, Object> listInstances(
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles
  ) {
    return Map.of(
      "instances",
      processRuntimeEngineUseCase.listInstances(new ProcessRuntimeEngineUseCase.InstanceQuery(actor, roles))
    );
  }

  @Operation(summary = "List pending tasks for actor and roles")
  @GetMapping("/tasks")
  public Map<String, Object> listTasks(
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles
  ) {
    return Map.of(
      "tasks",
      processRuntimeEngineUseCase.listTasks(new ProcessRuntimeEngineUseCase.TaskQuery(actor, roles))
    );
  }

  @Operation(summary = "Complete a runtime task")
  @PostMapping("/tasks/{taskId}/complete")
  public Map<String, Object> completeTask(
    @PathVariable("taskId") String taskId,
    @RequestBody CompleteTaskPayload payload
  ) {
    return Map.of(
      "task",
      processRuntimeEngineUseCase.completeTask(
        new ProcessRuntimeEngineUseCase.CompleteTaskCommand(
          payload.instanceId(),
          taskId,
          payload.actor(),
          payload.roleCodes(),
          payload.payload()
        )
      )
    );
  }

  @Operation(summary = "Assign or reassign a runtime task")
  @PostMapping("/tasks/{taskId}/assign")
  public Map<String, Object> assignTask(
    @PathVariable("taskId") String taskId,
    @RequestBody AssignTaskPayload payload
  ) {
    return Map.of(
      "task",
      processRuntimeEngineUseCase.assignTask(
        new ProcessRuntimeEngineUseCase.AssignTaskCommand(
          payload.instanceId(),
          taskId,
          payload.actor(),
          payload.roleCodes(),
          payload.assignee(),
          payload.force()
        )
      )
    );
  }

  @Operation(summary = "Read process runtime instance with role-aware data filtering")
  @GetMapping("/instances/{instanceId}")
  public Map<String, Object> readInstance(
    @PathVariable("instanceId") String instanceId,
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles
  ) {
    return Map.of(
      "instance",
      processRuntimeEngineUseCase.readInstance(new ProcessRuntimeEngineUseCase.ReadInstanceQuery(instanceId, actor, roles))
    );
  }

  @Operation(summary = "Read process runtime timeline")
  @GetMapping("/instances/{instanceId}/timeline")
  public Map<String, Object> readTimeline(@PathVariable("instanceId") String instanceId) {
    return Map.of("timeline", processRuntimeEngineUseCase.readTimeline(instanceId));
  }

  @Operation(summary = "Stop runtime instance")
  @PostMapping("/instances/{instanceId}/stop")
  public Map<String, Object> stopInstance(
    @PathVariable("instanceId") String instanceId,
    @RequestBody StopInstancePayload payload
  ) {
    return Map.of(
      "instance",
      processRuntimeEngineUseCase.stopInstance(
        new ProcessRuntimeEngineUseCase.StopCommand(instanceId, payload.actor(), payload.roleCodes(), payload.reason())
      )
    );
  }

  @Operation(summary = "Archive runtime instance")
  @PostMapping("/instances/{instanceId}/archive")
  public Map<String, Object> archiveInstance(
    @PathVariable("instanceId") String instanceId,
    @RequestBody ArchiveInstancePayload payload
  ) {
    return Map.of(
      "instance",
      processRuntimeEngineUseCase.archiveInstance(
        new ProcessRuntimeEngineUseCase.ArchiveCommand(instanceId, payload.actor(), payload.roleCodes())
      )
    );
  }

  @Operation(summary = "List PROCESS_MONITOR governance audit events")
  @GetMapping("/monitor/events")
  public Map<String, Object> listMonitorEvents(
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles,
    @RequestParam(name = "instanceId", required = false) String instanceId,
    @RequestParam(name = "actionType", required = false) String actionType,
    @RequestParam(name = "limit", required = false, defaultValue = "100") int limit
  ) {
    return Map.of(
      "events",
      processRuntimeEngineUseCase.listMonitorEvents(
        new ProcessRuntimeEngineUseCase.MonitorEventsQuery(actor, roles, instanceId, actionType, limit)
      )
    );
  }

  @Operation(summary = "Read runtime user preferences")
  @GetMapping("/preferences")
  public Map<String, Object> readUserPreferences(
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles,
    @RequestParam(name = "targetUserId", required = false) String targetUserId
  ) {
    return Map.of(
      "preferences",
      processRuntimeEngineUseCase.readUserPreferences(
        new ProcessRuntimeEngineUseCase.UserPreferencesQuery(actor, roles, targetUserId)
      )
    );
  }

  @Operation(summary = "Update runtime user preferences")
  @PostMapping("/preferences")
  public Map<String, Object> updateUserPreferences(@RequestBody UpdateUserPreferencesPayload payload) {
    return Map.of(
      "preferences",
      processRuntimeEngineUseCase.updateUserPreferences(
        new ProcessRuntimeEngineUseCase.UpdateUserPreferencesCommand(
          payload.actor(),
          payload.roleCodes(),
          payload.targetUserId(),
          payload.profileDisplayName(),
          payload.profilePhotoUrl(),
          payload.preferredLanguage(),
          payload.preferredTheme(),
          payload.notificationChannel(),
          payload.notificationsEnabled(),
          payload.automaticTaskPolicy(),
          payload.automaticTaskDelaySeconds(),
          payload.automaticTaskNotifyOnly()
        )
      )
    );
  }

  @Operation(summary = "List modeled shared process entities and their current values")
  @GetMapping("/shared-data/entities")
  public Map<String, Object> listSharedDataEntities(
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles
  ) {
    return Map.of(
      "entities",
      processRuntimeEngineUseCase.listSharedDataEntities(
        new ProcessRuntimeEngineUseCase.SharedDataQuery(actor, roles)
      )
    );
  }

  @Operation(summary = "Read one shared process entity payload")
  @GetMapping("/shared-data/entities/{entityKey}")
  public Map<String, Object> readSharedDataEntity(
    @PathVariable("entityKey") String entityKey,
    @RequestParam(name = "actor", required = false) String actor,
    @RequestParam(name = "roles", required = false) List<String> roles
  ) {
    return Map.of(
      "entity",
      processRuntimeEngineUseCase.readSharedDataEntity(
        new ProcessRuntimeEngineUseCase.ReadSharedDataQuery(actor, roles, entityKey)
      )
    );
  }

  @Operation(summary = "Upsert shared process entity data")
  @PostMapping("/shared-data/entities/{entityKey}")
  public Map<String, Object> upsertSharedDataEntity(
    @PathVariable("entityKey") String entityKey,
    @RequestBody SharedDataMutationPayload payload
  ) {
    return Map.of(
      "entity",
      processRuntimeEngineUseCase.upsertSharedDataEntity(
        new ProcessRuntimeEngineUseCase.UpsertSharedDataCommand(
          payload.actor(),
          payload.roleCodes(),
          entityKey,
          payload.values()
        )
      )
    );
  }

  @Operation(summary = "Delete shared process entity data")
  @DeleteMapping("/shared-data/entities/{entityKey}")
  public Map<String, Object> deleteSharedDataEntity(
    @PathVariable("entityKey") String entityKey,
    @RequestBody SharedDataDeletePayload payload
  ) {
    return Map.of(
      "deleted",
      Boolean.valueOf(
        processRuntimeEngineUseCase.deleteSharedDataEntity(
          new ProcessRuntimeEngineUseCase.DeleteSharedDataCommand(
            payload.actor(),
            payload.roleCodes(),
            entityKey
          )
        )
      )
    );
  }

  public record StartInstancePayload(
    String modelKey,
    int versionNumber,
    String startActivityId,
    String actor,
    List<String> roleCodes,
    Map<String, Object> initialPayload
  ) {
  }

  public record CompleteTaskPayload(
    String instanceId,
    String actor,
    List<String> roleCodes,
    Map<String, Object> payload
  ) {
  }

  public record AssignTaskPayload(
    String instanceId,
    String actor,
    List<String> roleCodes,
    String assignee,
    boolean force
  ) {
  }

  public record StopInstancePayload(
    String actor,
    List<String> roleCodes,
    String reason
  ) {
  }

  public record ArchiveInstancePayload(
    String actor,
    List<String> roleCodes
  ) {
  }

  public record UpdateUserPreferencesPayload(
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
      boolean automaticTaskNotifyOnly
  ) {
  }

  public record SharedDataMutationPayload(
    String actor,
    List<String> roleCodes,
    Map<String, Object> values
  ) {
  }

  public record SharedDataDeletePayload(
    String actor,
    List<String> roleCodes
  ) {
  }
}
