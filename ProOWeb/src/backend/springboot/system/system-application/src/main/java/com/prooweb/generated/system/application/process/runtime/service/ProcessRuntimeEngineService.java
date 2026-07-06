package com.prooweb.generated.system.application.process.runtime.service;

import com.prooweb.generated.system.application.process.runtime.handlers.AutomaticHandler;
import com.prooweb.generated.system.application.process.runtime.port.in.ProcessRuntimeEngineUseCase;
import com.prooweb.generated.system.application.process.runtime.port.out.ProcessRuntimeStorePort;
import com.prooweb.generated.system.domain.process.runtime.GeneratedProcessRuntimeCatalog;
import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeInstance;
import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeState;
import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeTask;
import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeTaskState;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class ProcessRuntimeEngineService implements ProcessRuntimeEngineUseCase {
  private static final Logger PROCESS_EVENT_LOGGER = LoggerFactory.getLogger("PROCESS_RUNTIME_AUDIT");
  private final ProcessRuntimeStorePort processRuntimeStorePort;
  private final Map<String, AutomaticHandler> automaticHandlers;

  public ProcessRuntimeEngineService(ProcessRuntimeStorePort processRuntimeStorePort) {
    this(processRuntimeStorePort, List.of());
  }

  public ProcessRuntimeEngineService(ProcessRuntimeStorePort processRuntimeStorePort, List<AutomaticHandler> automaticHandlers) {
    this.processRuntimeStorePort = processRuntimeStorePort;
    this.automaticHandlers = automaticHandlers == null
      ? Map.of()
      : automaticHandlers.stream().collect(Collectors.toMap(AutomaticHandler::taskTypeKey, Function.identity()));
  }

  @Override
  public List<StartOption> listStartOptions(StartOptionsQuery query) {
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    return GeneratedProcessRuntimeCatalog.deployedProcesses().stream()
      .filter((descriptor) -> descriptor.startableByRoles().isEmpty() || descriptor.startableByRoles().stream().anyMatch(roles::contains))
      .map((descriptor) -> {
        List<String> startActivities = descriptor.startActivities();
        if (startActivities == null || startActivities.isEmpty()) {
          startActivities = detectEntryActivities(descriptor, roles);
        } else {
          startActivities = startActivities.stream()
            .filter((activityId) -> isActivityStartableByRoles(descriptor, activityId, roles))
            .toList();
          if (startActivities.isEmpty()) {
            startActivities = detectEntryActivities(descriptor, roles);
          }
        }

        return new StartOption(
          descriptor.modelKey(),
          descriptor.versionNumber(),
          startActivities,
          descriptor.startableByRoles()
        );
      })
      .toList();
  }

  @Override
  public RuntimeInstanceView startInstance(StartCommand command) {
    GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
      .find(command.modelKey(), command.versionNumber())
      .orElseThrow(() -> new IllegalArgumentException("Unknown deployed process model/version"));
    List<String> actorRoles = command.roleCodes() == null ? List.of() : command.roleCodes();
    if (!descriptor.startableByRoles().isEmpty() && descriptor.startableByRoles().stream().noneMatch(actorRoles::contains)) {
      throw new IllegalStateException("Actor roles are not allowed to start this process.");
    }

    String startActivityId = resolveStartActivityId(descriptor, command.startActivityId(), actorRoles);
    ProcessRuntimeInstance instance = new ProcessRuntimeInstance(
      "prc-" + UUID.randomUUID(),
      descriptor.modelKey(),
      descriptor.versionNumber(),
      command.actor(),
      command.initialPayload()
    );
    instance.addTimelineEntry("INSTANCE_STARTED:" + command.actor());
    createOrAdvanceTasks(instance, descriptor, startActivityId, command.actor(), command.initialPayload(), true);
    logProcessEvent("INSTANCE_STARTED", instance, startActivityId, command.actor(), null, "startActivityId=" + startActivityId);

    processRuntimeStorePort.save(instance);
    return toInstanceView(instance, descriptor, actorRoles);
  }

  @Override
  public List<RuntimeInstanceView> listInstances(InstanceQuery query) {
    String actor = query.actor();
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    boolean monitorPrivileges = hasMonitorPrivileges(roles);
    List<ProcessRuntimeInstance> runtimeInstances = new ArrayList<>(processRuntimeStorePort.listInstances());
    flushAutomaticTasksForInstances(runtimeInstances);

    return runtimeInstances.stream()
      .filter((instance) -> {
        if (monitorPrivileges) {
          return true;
        }
        if (actor == null || actor.isBlank()) {
          return false;
        }
        GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
          .find(instance.modelKey(), instance.versionNumber())
          .orElse(null);
        return canActorSeeInstance(instance, descriptor, actor, roles);
      })
      .map((instance) -> {
        GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
          .find(instance.modelKey(), instance.versionNumber())
          .orElse(null);
        return toInstanceView(instance, descriptor, roles);
      })
      .toList();
  }

  @Override
  public List<RuntimeTaskView> listTasks(TaskQuery query) {
    String actor = query.actor();
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    boolean monitorPrivileges = hasMonitorPrivileges(roles);
    List<ProcessRuntimeInstance> runtimeInstances = new ArrayList<>(processRuntimeStorePort.listInstances());
    flushAutomaticTasksForInstances(runtimeInstances);
    return runtimeInstances.stream()
      .flatMap((instance) -> {
        GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
          .find(instance.modelKey(), instance.versionNumber())
          .orElse(null);
        return instance.tasks().stream()
          .filter((task) -> task.state() == ProcessRuntimeTaskState.PENDING)
          .filter((task) -> {
            GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor = descriptor == null
              ? null
              : findActivity(descriptor, task.activityId()).orElse(null);

            if (monitorPrivileges) {
              if (actor == null || actor.isBlank()) {
                return true;
              }
              return Objects.equals(task.assignee(), actor)
                || canActorAssignTask(activityDescriptor, roles)
                || canActorClaimTask(instance, activityDescriptor, actor, roles);
            }

            if (actor == null || actor.isBlank()) {
              return false;
            }

            if (Objects.equals(task.assignee(), actor)) {
              return true;
            }

            if (task.isAssigned() && canActorClaimAssignedTask(instance, activityDescriptor, actor, roles)) {
              return true;
            }

            if (!task.isAssigned() && canActorClaimTask(instance, activityDescriptor, actor, roles)) {
              return true;
            }

            return false;
          })
          .map((task) -> {
            GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor = descriptor == null
              ? null
              : findActivity(descriptor, task.activityId()).orElse(null);
            return toTaskView(instance.instanceId(), task, activityDescriptor, roles);
          });
      })
      .toList();
  }

  @Override
  public RuntimeTaskView assignTask(AssignTaskCommand command) {
    ProcessRuntimeInstance instance = processRuntimeStorePort.findById(command.instanceId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown process instance"));
    if (instance.state() != ProcessRuntimeState.RUNNING) {
      throw new IllegalStateException("Instance is not running");
    }

    ProcessRuntimeTask task = instance.findTask(command.taskId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown task"));
    if (task.state() != ProcessRuntimeTaskState.PENDING) {
      throw new IllegalStateException("Task is not assignable because it is no longer pending.");
    }

    GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
      .find(instance.modelKey(), instance.versionNumber())
      .orElseThrow(() -> new IllegalArgumentException("Missing deployed descriptor for instance"));
    GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor = findActivity(descriptor, task.activityId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown activity in deployed descriptor"));

    String assignee = normalizeActor(command.assignee());
    if (assignee == null) {
      throw new IllegalArgumentException("assignee is required.");
    }

    String actor = normalizeActor(command.actor());
    List<String> actorRoles = command.roleCodes() == null ? List.of() : command.roleCodes();
    boolean monitorPrivileges = hasMonitorPrivileges(actorRoles);
    if (!monitorPrivileges && actor == null) {
      throw new IllegalStateException("actor is required to assign task.");
    }
    if (!monitorPrivileges && !canActorAssignTask(activityDescriptor, actorRoles)) {
      throw new IllegalStateException("Actor is not allowed to assign this task.");
    }
    if (!monitorPrivileges && command.force()) {
      throw new IllegalStateException("Force assignment requires PROCESS_MONITOR or ADMINISTRATOR role.");
    }

    boolean forceMode = monitorPrivileges && command.force();

    AssignmentResolution resolution = resolveManualAssignment(
      instance,
      activityDescriptor,
      command.actor(),
      actorRoles,
      assignee,
      forceMode
    );
    if (resolution.assignee() == null) {
      throw new IllegalStateException("Unable to assign task: " + resolution.reason());
    }

    task.assign(resolution.assignee(), command.actor());
    instance.addTimelineEntry("TASK_ASSIGNED:" + task.activityId() + ":" + resolution.assignee() + ":" + resolution.reason());
    logProcessEvent(
      "TASK_ASSIGNED",
      instance,
      task.activityId(),
      command.actor(),
      resolution.assignee(),
      "reason=" + resolution.reason()
    );
    processRuntimeStorePort.save(instance);
    if (monitorPrivileges || forceMode) {
      appendMonitorEvent(
        "TASK_ASSIGN",
        command.actor(),
        actorRoles,
        "TASK",
        task.taskId(),
        "instanceId=" + instance.instanceId() + ",assignee=" + resolution.assignee() + ",reason=" + resolution.reason(),
        forceMode
      );
    }
    return toTaskView(instance.instanceId(), task, activityDescriptor, actorRoles);
  }

  @Override
  public RuntimeTaskView completeTask(CompleteTaskCommand command) {
    ProcessRuntimeInstance instance = processRuntimeStorePort.findById(command.instanceId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown process instance"));
    if (instance.state() != ProcessRuntimeState.RUNNING) {
      throw new IllegalStateException("Instance is not running");
    }

    ProcessRuntimeTask task = instance.findTask(command.taskId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown task"));
    if (task.state() != ProcessRuntimeTaskState.PENDING) {
      throw new IllegalStateException("Task already completed or cancelled");
    }

    GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
      .find(instance.modelKey(), instance.versionNumber())
      .orElseThrow(() -> new IllegalArgumentException("Missing deployed descriptor for instance"));
    GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor = findActivity(descriptor, task.activityId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown activity in deployed descriptor"));
    String actor = normalizeActor(command.actor());
    List<String> actorRoles = command.roleCodes() == null ? List.of() : command.roleCodes();
    boolean monitorPrivileges = hasMonitorPrivileges(actorRoles);
    if (!task.isAssigned()) {
      boolean actorCanClaimTask = canActorClaimTask(instance, activityDescriptor, actor, actorRoles);
      if (!monitorPrivileges && !canActorAssignTask(activityDescriptor, actorRoles) && !actorCanClaimTask) {
        throw new IllegalStateException("Task is unassigned and actor cannot resolve assignment.");
      }

      AssignmentResolution autoResolution = resolveAssignment(instance, activityDescriptor, actor, actorRoles, false);
      if (autoResolution.assignee() == null) {
        throw new IllegalStateException("Task requires assignment before completion.");
      }
      task.assign(autoResolution.assignee(), actor);
      instance.addTimelineEntry("TASK_AUTO_ASSIGNED_FOR_COMPLETION:" + task.activityId() + ":" + autoResolution.assignee());
    }

    if (!monitorPrivileges && actor != null && !Objects.equals(task.assignee(), actor)) {
      if (!canActorClaimAssignedTask(instance, activityDescriptor, actor, actorRoles)) {
        throw new IllegalStateException("Actor cannot complete a task assigned to another user.");
      }
      task.assign(actor, actor);
      instance.addTimelineEntry("TASK_CLAIMED_FOR_COMPLETION:" + task.activityId() + ":" + actor);
    }

    Map<String, Object> payload = command.payload() == null ? Map.of() : command.payload();
    Map<String, Object> mappedOutput;
    if ("AUTOMATIC".equals(normalizeUpper(task.activityType(), "MANUAL"))) {
      Map<String, Object> automaticOutput = executeAutomaticActivity(activityDescriptor, task.inputData(), instance);
      mappedOutput = applyOutputMappings(automaticOutput, activityDescriptor.outputMappings(), actor);
      instance.addTimelineEntry(
        "AUTOMATIC_TASK_TRIGGERED:"
          + task.activityId()
          + ":"
          + (actor == null ? "SYSTEM" : actor)
      );
    } else {
      mappedOutput = applyOutputMappings(payload, activityDescriptor.outputMappings(), actor);
    }

    task.complete(mappedOutput);
    instance.recordActivityOutput(task.activityId(), mappedOutput);
    applyOutputStorage(instance, activityDescriptor, mappedOutput);
    instance.addTimelineEntry("TASK_COMPLETED:" + task.activityId() + ":" + command.actor());
    logProcessEvent(
      "TASK_COMPLETED",
      instance,
      task.activityId(),
      command.actor(),
      task.assignee(),
      "activityType=" + normalizeUpper(task.activityType(), "MANUAL")
    );

    createOrAdvanceTasks(instance, descriptor, task.activityId(), command.actor(), command.payload(), false);

    processRuntimeStorePort.save(instance);
    return toTaskView(instance.instanceId(), task, activityDescriptor, command.roleCodes());
  }

  @Override
  public RuntimeInstanceView readInstance(ReadInstanceQuery query) {
    ProcessRuntimeInstance instance = processRuntimeStorePort.findById(query.instanceId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown process instance"));
    GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
      .find(instance.modelKey(), instance.versionNumber())
      .orElse(null);
    if (descriptor != null) {
      flushDueAutomaticTasks(instance, descriptor);
    }
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    boolean monitorPrivileges = hasMonitorPrivileges(roles);
    if (!monitorPrivileges) {
      String actor = query.actor();
      if (actor == null || actor.isBlank()) {
        throw new IllegalStateException("actor is required to read this runtime instance.");
      }

      boolean actorCanAccess = Objects.equals(instance.startedBy(), actor)
        || instance.tasks().stream().anyMatch((task) -> Objects.equals(task.assignee(), actor))
        || canRoleConsultInstance(descriptor, roles);
      if (!actorCanAccess) {
        throw new IllegalStateException("Actor is not allowed to access this runtime instance.");
      }
    }

    return toInstanceView(instance, descriptor, roles);
  }

  @Override
  public RuntimeInstanceView stopInstance(StopCommand command) {
    ProcessRuntimeInstance instance = processRuntimeStorePort.findById(command.instanceId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown process instance"));
    List<String> roles = command.roleCodes() == null ? List.of() : command.roleCodes();
    ensureMonitorPrivilege(command.actor(), roles, "stop runtime instances");
    instance.stop(command.actor(), command.reason());
    instance.addTimelineEntry("INSTANCE_STOPPED:" + command.actor() + ":" + command.reason());
    logProcessEvent(
      "INSTANCE_STOPPED",
      instance,
      null,
      command.actor(),
      null,
      "reason=" + normalizeBlank(command.reason())
    );
    processRuntimeStorePort.save(instance);
    appendMonitorEvent(
      "INSTANCE_STOP",
      command.actor(),
      roles,
      "INSTANCE",
      instance.instanceId(),
      "reason=" + normalizeBlank(command.reason()),
      true
    );
    GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
      .find(instance.modelKey(), instance.versionNumber())
      .orElse(null);
    return toInstanceView(instance, descriptor, roles);
  }

  @Override
  public RuntimeInstanceView archiveInstance(ArchiveCommand command) {
    ProcessRuntimeInstance instance = processRuntimeStorePort.findById(command.instanceId())
      .orElseThrow(() -> new IllegalArgumentException("Unknown process instance"));
    List<String> roles = command.roleCodes() == null ? List.of() : command.roleCodes();
    ensureMonitorPrivilege(command.actor(), roles, "archive runtime instances");
    instance.archive(command.actor());
    instance.addTimelineEntry("INSTANCE_ARCHIVED:" + command.actor());
    logProcessEvent("INSTANCE_ARCHIVED", instance, null, command.actor(), null, "archiveRequested=true");
    processRuntimeStorePort.save(instance);
    appendMonitorEvent(
      "INSTANCE_ARCHIVE",
      command.actor(),
      roles,
      "INSTANCE",
      instance.instanceId(),
      "archiveRequestedBy=" + normalizeBlank(command.actor()),
      true
    );
    GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
      .find(instance.modelKey(), instance.versionNumber())
      .orElse(null);
    return toInstanceView(instance, descriptor, roles);
  }

  @Override
  public List<MonitorEventView> listMonitorEvents(MonitorEventsQuery query) {
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    ensureMonitorPrivilege(query.actor(), roles, "read runtime monitor events");
    int maxRows = query.limit() <= 0 ? 100 : Math.min(query.limit(), 500);
    String requestedInstanceId = normalizeBlank(query.instanceId());
    String requestedActionType = normalizeUpper(query.actionType(), "");
    return processRuntimeStorePort.listMonitorEvents().stream()
      .filter((event) -> requestedInstanceId.isBlank() || Objects.equals(event.targetId(), requestedInstanceId))
      .filter((event) -> requestedActionType.isBlank() || requestedActionType.equals(normalizeUpper(event.actionType(), "")))
      .sorted(Comparator.comparing(ProcessRuntimeStorePort.RuntimeMonitorEvent::occurredAt).reversed())
      .limit(maxRows)
      .map((event) -> new MonitorEventView(
        event.eventId(),
        event.occurredAt(),
        event.actionType(),
        event.actor(),
        event.actorRoleCodes(),
        event.targetType(),
        event.targetId(),
        event.details(),
        event.forced()
      ))
      .toList();
  }

  @Override
  public RuntimeUserPreferencesView readUserPreferences(UserPreferencesQuery query) {
    String actor = normalizeActor(query.actor());
    if (actor == null) {
      throw new IllegalStateException("actor is required to read user preferences.");
    }
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    String targetUserId = normalizeActor(query.targetUserId());
    String resolvedUserId = targetUserId == null ? actor : targetUserId;
    if (!Objects.equals(actor, resolvedUserId) && !hasMonitorPrivileges(roles)) {
      throw new IllegalStateException("Only PROCESS_MONITOR or ADMINISTRATOR can read another user's preferences.");
    }

    ProcessRuntimeStorePort.RuntimeUserPreferences preferences = loadUserPreferences(resolvedUserId);
    return toUserPreferencesView(preferences);
  }

  @Override
  public RuntimeUserPreferencesView updateUserPreferences(UpdateUserPreferencesCommand command) {
    String actor = normalizeActor(command.actor());
    if (actor == null) {
      throw new IllegalStateException("actor is required to update user preferences.");
    }
    List<String> roles = command.roleCodes() == null ? List.of() : command.roleCodes();
    String targetUserId = normalizeActor(command.targetUserId());
    String resolvedUserId = targetUserId == null ? actor : targetUserId;
    boolean updatingAnotherUser = !Objects.equals(actor, resolvedUserId);
    if (updatingAnotherUser && !hasMonitorPrivileges(roles)) {
      throw new IllegalStateException("Only PROCESS_MONITOR or ADMINISTRATOR can update another user's preferences.");
    }

    ProcessRuntimeStorePort.RuntimeUserPreferences previous = loadUserPreferences(resolvedUserId);
    ProcessRuntimeStorePort.RuntimeUserPreferences updated = normalizeUserPreferences(
      resolvedUserId,
      command.profileDisplayName(),
      command.profilePhotoUrl(),
      command.preferredLanguage(),
      command.preferredTheme(),
      command.notificationChannel(),
      command.notificationsEnabled(),
      command.automaticTaskPolicy(),
      command.automaticTaskDelaySeconds(),
      command.automaticTaskNotifyOnly(),
      previous
    );
    processRuntimeStorePort.saveUserPreferences(updated);

    if (updatingAnotherUser) {
      appendMonitorEvent(
        "USER_PREFERENCES_UPDATE",
        actor,
        roles,
        "USER",
        resolvedUserId,
        "updatedByMonitor=true,automaticTaskPolicy="
          + normalizeUpper(updated.automaticTaskPolicy(), "MANUAL_TRIGGER"),
        false
      );
    }

    return toUserPreferencesView(updated);
  }

  @Override
  public List<SharedDataEntityView> listSharedDataEntities(SharedDataQuery query) {
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    ensureMonitorPrivilege(query.actor(), roles, "read shared process entities");
    Map<String, GeneratedProcessRuntimeCatalog.SharedEntityDescriptor> catalog = listSharedEntityCatalogByKey();
    Set<String> keys = new HashSet<>(catalog.keySet());
    keys.addAll(processRuntimeStorePort.listSharedDataEntityKeys());

    return keys.stream()
      .sorted()
      .map((entityKey) -> toSharedDataEntityView(entityKey, catalog.get(entityKey)))
      .toList();
  }

  @Override
  public SharedDataEntityView readSharedDataEntity(ReadSharedDataQuery query) {
    List<String> roles = query.roleCodes() == null ? List.of() : query.roleCodes();
    ensureMonitorPrivilege(query.actor(), roles, "read shared process entity data");
    String entityKey = normalizeSharedEntityKey(query.entityKey());
    if (entityKey == null) {
      throw new IllegalArgumentException("entityKey is required.");
    }
    Map<String, GeneratedProcessRuntimeCatalog.SharedEntityDescriptor> catalog = listSharedEntityCatalogByKey();
    return toSharedDataEntityView(entityKey, catalog.get(entityKey));
  }

  @Override
  public SharedDataEntityView upsertSharedDataEntity(UpsertSharedDataCommand command) {
    List<String> roles = command.roleCodes() == null ? List.of() : command.roleCodes();
    ensureMonitorPrivilege(command.actor(), roles, "update shared process entity data");
    String entityKey = normalizeSharedEntityKey(command.entityKey());
    if (entityKey == null) {
      throw new IllegalArgumentException("entityKey is required.");
    }
    processRuntimeStorePort.writeSharedData(entityKey, command.values() == null ? Map.of() : command.values());
    Map<String, GeneratedProcessRuntimeCatalog.SharedEntityDescriptor> catalog = listSharedEntityCatalogByKey();
    appendMonitorEvent(
      "SHARED_DATA_UPSERT",
      command.actor(),
      roles,
      "SHARED_ENTITY",
      entityKey,
      "fields=" + (command.values() == null ? 0 : command.values().size()),
      false
    );
    return toSharedDataEntityView(entityKey, catalog.get(entityKey));
  }

  @Override
  public boolean deleteSharedDataEntity(DeleteSharedDataCommand command) {
    List<String> roles = command.roleCodes() == null ? List.of() : command.roleCodes();
    ensureMonitorPrivilege(command.actor(), roles, "delete shared process entity data");
    String entityKey = normalizeSharedEntityKey(command.entityKey());
    if (entityKey == null) {
      throw new IllegalArgumentException("entityKey is required.");
    }
    processRuntimeStorePort.deleteSharedData(entityKey);
    appendMonitorEvent(
      "SHARED_DATA_DELETE",
      command.actor(),
      roles,
      "SHARED_ENTITY",
      entityKey,
      "deleted=true",
      false
    );
    return true;
  }

  @Override
  public List<String> readTimeline(String instanceId) {
    ProcessRuntimeInstance instance = processRuntimeStorePort.findById(instanceId)
      .orElseThrow(() -> new IllegalArgumentException("Unknown process instance"));
    GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
      .find(instance.modelKey(), instance.versionNumber())
      .orElse(null);
    if (descriptor != null) {
      flushDueAutomaticTasks(instance, descriptor);
    }
    return instance.timeline();
  }

  private String resolveStartActivityId(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String requestedStartActivityId,
      List<String> actorRoles) {
    List<String> roles = actorRoles == null ? List.of() : actorRoles;
    if (requestedStartActivityId != null && !requestedStartActivityId.isBlank()) {
      if (!hasActivity(descriptor, requestedStartActivityId)) {
        throw new IllegalArgumentException("Unknown requested start activity: " + requestedStartActivityId);
      }
      if (!isActivityStartableByRoles(descriptor, requestedStartActivityId, roles)) {
        throw new IllegalStateException("Requested start activity is not startable for actor roles.");
      }
      return requestedStartActivityId;
    }

    List<String> startActivities = descriptor.startActivities();
    if (startActivities != null && !startActivities.isEmpty()) {
      Optional<String> startActivity = startActivities.stream()
        .filter((activityId) -> isActivityStartableByRoles(descriptor, activityId, roles))
        .findFirst();
      if (startActivity.isPresent()) {
        return startActivity.get();
      }
    }

    return detectEntryActivities(descriptor, roles).stream()
      .findFirst()
      .orElseThrow(() -> new IllegalArgumentException("No startable activity for actor roles"));
  }

  private void createOrAdvanceTasks(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String activityId,
      String actor,
      Map<String, Object> payload,
      boolean createFromCurrent) {
    if (createFromCurrent) {
      processActivity(instance, descriptor, activityId, actor, payload, new HashSet<>());
      maybeCompleteInstance(instance);
      return;
    }

    advanceFromNode(instance, descriptor, activityId, actor, payload, new HashSet<>());
    maybeCompleteInstance(instance);
  }

  private void advanceFromNode(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String nodeId,
      String actor,
      Map<String, Object> payload,
      Set<String> pathVisited) {
    if (instance.state() != ProcessRuntimeState.RUNNING) {
      return;
    }

    List<GeneratedProcessRuntimeCatalog.TransitionDescriptor> outgoingTransitions = descriptor.transitions().stream()
      .filter((transition) -> Objects.equals(transition.sourceNodeId(), nodeId))
      .toList();
    if (outgoingTransitions.isEmpty()) {
      return;
    }

    for (GeneratedProcessRuntimeCatalog.TransitionDescriptor transition : outgoingTransitions) {
      String targetNodeId = transition.targetNodeId();
      if (targetNodeId == null || targetNodeId.isBlank()) {
        continue;
      }

      Optional<GeneratedProcessRuntimeCatalog.ActivityDescriptor> targetActivity = findActivity(descriptor, targetNodeId);
      if (targetActivity.isPresent()) {
        processActivity(instance, descriptor, targetNodeId, actor, payload, new HashSet<>(pathVisited));
        continue;
      }

      Optional<GeneratedProcessRuntimeCatalog.FlowNodeDescriptor> targetNode = findFlowNode(descriptor, targetNodeId);
      if (targetNode.isEmpty()) {
        instance.addTimelineEntry("UNKNOWN_FLOW_NODE:" + targetNodeId);
        continue;
      }

      if (pathVisited.contains(targetNodeId)) {
        instance.addTimelineEntry("FLOW_CYCLE_DETECTED:" + targetNodeId);
        continue;
      }

      GeneratedProcessRuntimeCatalog.FlowNodeDescriptor node = targetNode.get();
      instance.addTimelineEntry(
        "FLOW_NODE_VISITED:"
          + (node.nodeType() == null || node.nodeType().isBlank() ? "CONTROL_NODE" : node.nodeType())
          + ":"
          + node.nodeId()
      );

      if (node.nodeType() != null && "EXCLUSIVE_GATEWAY".equals(node.nodeType())) {
        List<GeneratedProcessRuntimeCatalog.TransitionDescriptor> gatewayTransitions = descriptor.transitions().stream()
          .filter((t) -> Objects.equals(t.sourceNodeId(), targetNodeId))
          .filter((t) -> t.conditionLabel() != null && !t.conditionLabel().isBlank())
          .toList();
        if (!gatewayTransitions.isEmpty()) {
          String decisionVar = extractGatewayDecisionVariable(node.nodeId());
          Map<String, Object> ctx = instance.contextData();
          Object rawValue = null;
          if (decisionVar != null) {
            rawValue = readPathValue(ctx, "context." + decisionVar);
            if (rawValue == null) {
              rawValue = ctx.get(decisionVar);
            }
            if (rawValue == null) {
              rawValue = readPathValue(ctx, "form." + decisionVar);
            }
          }
          if (rawValue != null) {
            boolean decision = Boolean.TRUE.equals(rawValue) || "true".equalsIgnoreCase(String.valueOf(rawValue));
            String expectedCondition = decision ? "Oui" : "Non";
            for (GeneratedProcessRuntimeCatalog.TransitionDescriptor ct : gatewayTransitions) {
              if (Objects.equals(ct.conditionLabel(), expectedCondition)) {
                instance.addTimelineEntry("GATEWAY_DECISION:" + node.nodeId() + ":" + expectedCondition);
                Set<String> nextVisited = new HashSet<>(pathVisited);
                nextVisited.add(targetNodeId);
                advanceFromNode(instance, descriptor, ct.targetNodeId(), actor, payload, nextVisited);
              }
            }
            continue;
          }
        }
      }

      Set<String> nextVisited = new HashSet<>(pathVisited);
      nextVisited.add(targetNodeId);
      advanceFromNode(instance, descriptor, targetNodeId, actor, payload, nextVisited);
    }
  }

  private void processActivity(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String activityId,
      String actor,
      Map<String, Object> payload,
      Set<String> pathVisited) {
    if (instance.state() != ProcessRuntimeState.RUNNING) {
      return;
    }

    if (pathVisited.contains(activityId)) {
      instance.addTimelineEntry("FLOW_CYCLE_DETECTED:" + activityId);
      return;
    }

    GeneratedProcessRuntimeCatalog.ActivityDescriptor descriptorActivity = findActivity(descriptor, activityId)
      .orElseThrow(() -> new IllegalArgumentException("Unknown activity in descriptor: " + activityId));
    Set<String> nextVisited = new HashSet<>(pathVisited);
    nextVisited.add(activityId);

    if ("AUTOMATIC".equals(descriptorActivity.activityType())) {
      if (hasActiveTaskForActivity(instance, activityId)) {
        instance.addTimelineEntry("AUTOMATIC_TASK_ALREADY_TRACKED:" + descriptorActivity.activityId());
        return;
      }
      String normalizedActor = normalizeActor(actor);
      List<String> actorRoles = resolveActorRoles(normalizedActor);
      AssignmentResolution assignmentResolution = resolveAssignment(
        instance,
        descriptorActivity,
        normalizedActor,
        actorRoles,
        false
      );
      String assignee = assignmentResolution.assignee();
      Map<String, Object> automaticInput = resolveActivityInput(descriptorActivity, instance);
      AutomaticExecutionPlan executionPlan = resolveAutomaticExecutionPlan(assignee);
      if (executionPlan.executeImmediately()) {
        Map<String, Object> automaticOutput = executeAutomaticActivity(descriptorActivity, automaticInput, instance);
        Map<String, Object> mappedAutomaticOutput = applyOutputMappings(
          automaticOutput,
          descriptorActivity.outputMappings(),
          "SYSTEM"
        );
        instance.recordActivityOutput(descriptorActivity.activityId(), mappedAutomaticOutput);
        applyOutputStorage(instance, descriptorActivity, mappedAutomaticOutput);
        instance.addTimelineEntry(
          "AUTOMATIC_ACTIVITY_EXECUTED:"
            + descriptorActivity.activityId()
            + ":"
            + executionPlan.policy()
            + ":"
            + (assignee == null ? "SYSTEM" : assignee)
        );
        logProcessEvent(
          "AUTOMATIC_ACTIVITY_EXECUTED",
          instance,
          descriptorActivity.activityId(),
          actor,
          assignee,
          "policy=" + executionPlan.policy()
        );
      } else {
        ProcessRuntimeTask automaticTask = new ProcessRuntimeTask(
          "tsk-" + UUID.randomUUID(),
          descriptorActivity.activityId(),
          "AUTOMATIC",
          assignee,
          automaticInput,
          executionPlan.policy(),
          executionPlan.autoExecuteAt()
        );
        instance.addTask(automaticTask);
        instance.addTimelineEntry(
          "AUTOMATIC_TASK_CREATED:"
            + descriptorActivity.activityId()
            + ":"
            + (assignee == null ? "UNASSIGNED" : assignee)
            + ":"
            + executionPlan.policy()
            + ":"
            + (executionPlan.autoExecuteAt() == null ? "NO_DEADLINE" : executionPlan.autoExecuteAt())
        );
        logProcessEvent(
          "AUTOMATIC_TASK_CREATED",
          instance,
          descriptorActivity.activityId(),
          actor,
          assignee,
          "policy=" + executionPlan.policy()
        );
      }

      if (!executionPlan.executeImmediately()) {
        return;
      }
      advanceFromNode(instance, descriptor, activityId, actor, payload, nextVisited);
      return;
    }

    if (hasActiveTaskForActivity(instance, activityId)) {
      instance.addTimelineEntry("TASK_ALREADY_TRACKED:" + descriptorActivity.activityId());
      return;
    }

    String normalizedActor = normalizeActor(actor);
    List<String> actorRoles = resolveActorRoles(normalizedActor);
    AssignmentResolution assignmentResolution = resolveAssignment(
      instance,
      descriptorActivity,
      normalizedActor,
      actorRoles,
      false
    );
    String assignee = assignmentResolution.assignee();
    Map<String, Object> inputData = resolveActivityInput(descriptorActivity, instance);
    ProcessRuntimeTask task = new ProcessRuntimeTask(
      "tsk-" + UUID.randomUUID(),
      descriptorActivity.activityId(),
      "MANUAL",
      assignee,
      inputData,
      "NONE",
      null
    );
    instance.addTask(task);
    instance.addTimelineEntry(
      "TASK_CREATED:" + descriptorActivity.activityId()
      + ":" + (assignee == null ? "UNASSIGNED" : assignee)
      + ":" + assignmentResolution.reason()
    );
    logProcessEvent(
      "TASK_CREATED",
      instance,
      descriptorActivity.activityId(),
      actor,
      assignee,
      "assignmentReason=" + assignmentResolution.reason()
    );
  }

  private AssignmentResolution resolveAssignment(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      String actor,
      List<String> actorRoles,
      boolean forceManualAssignment) {
    if (activityDescriptor == null) {
      return new AssignmentResolution(null, List.of(), "MISSING_ACTIVITY_DESCRIPTOR");
    }

    String mode = normalizeUpper(activityDescriptor.assignmentMode(), "AUTOMATIC");
    String strategy = normalizeUpper(activityDescriptor.assignmentStrategy(), "ROLE_QUEUE");
    if ("MANUAL".equals(mode) && !forceManualAssignment) {
      return new AssignmentResolution(null, List.of(), "MANUAL_ASSIGNMENT_REQUIRED");
    }
    if ("MANUAL_ONLY".equals(strategy) && !forceManualAssignment) {
      return new AssignmentResolution(null, List.of(), "MANUAL_ONLY_STRATEGY");
    }

    List<ProcessRuntimeStorePort.RuntimeUserDescriptor> eligibleCandidates = resolveEligibleCandidates(
      instance,
      activityDescriptor,
      actor,
      actorRoles
    );
    if (eligibleCandidates.isEmpty()) {
      return new AssignmentResolution(null, List.of(), "NO_MATCHING_CANDIDATE");
    }

    List<String> candidateIds = eligibleCandidates.stream()
      .map(ProcessRuntimeStorePort.RuntimeUserDescriptor::userId)
      .toList();

    if ("SINGLE_MATCH_ONLY".equals(strategy)) {
      if (eligibleCandidates.size() == 1) {
        return new AssignmentResolution(eligibleCandidates.get(0).userId(), candidateIds, "SINGLE_MATCH");
      }
      return new AssignmentResolution(null, candidateIds, "MULTI_MATCH_REQUIRES_MANUAL_ASSIGNMENT");
    }

    ProcessRuntimeStorePort.RuntimeUserDescriptor selected = selectCandidateByStrategy(
      instance,
      activityDescriptor,
      strategy,
      actor,
      eligibleCandidates
    );
    if (selected == null) {
      return new AssignmentResolution(null, candidateIds, "NO_CANDIDATE_SELECTED");
    }

    return new AssignmentResolution(selected.userId(), candidateIds, "AUTO_ASSIGNED_" + strategy);
  }

  private AssignmentResolution resolveManualAssignment(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      String actor,
      List<String> actorRoles,
      String requestedAssignee,
      boolean force) {
    String normalizedRequested = normalizeActor(requestedAssignee);
    if (normalizedRequested == null) {
      return new AssignmentResolution(null, List.of(), "ASSIGNEE_REQUIRED");
    }

    if (force) {
      return new AssignmentResolution(normalizedRequested, List.of(normalizedRequested), "FORCED_ASSIGNMENT");
    }

    List<ProcessRuntimeStorePort.RuntimeUserDescriptor> eligibleCandidates = resolveEligibleCandidates(
      instance,
      activityDescriptor,
      actor,
      actorRoles
    );
    List<String> candidateIds = eligibleCandidates.stream()
      .map(ProcessRuntimeStorePort.RuntimeUserDescriptor::userId)
      .toList();
    if (candidateIds.contains(normalizedRequested)) {
      return new AssignmentResolution(normalizedRequested, candidateIds, "MANUAL_ASSIGNMENT_VALIDATED");
    }

    return new AssignmentResolution(null, candidateIds, "ASSIGNEE_NOT_ELIGIBLE");
  }

  private List<ProcessRuntimeStorePort.RuntimeUserDescriptor> resolveEligibleCandidates(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      String actor,
      List<String> actorRoles) {
    List<String> requiredRoles = activityDescriptor.candidateRoles() == null ? List.of() : activityDescriptor.candidateRoles();
    List<ProcessRuntimeStorePort.RuntimeUserDescriptor> users = new ArrayList<>(processRuntimeStorePort.listUsers());
    String normalizedActor = normalizeActor(actor);
    if (normalizedActor != null && users.stream().noneMatch((entry) -> Objects.equals(entry.userId(), normalizedActor))) {
      users.add(
        new ProcessRuntimeStorePort.RuntimeUserDescriptor(
          normalizedActor,
          actorRoles == null ? List.of() : actorRoles,
          null,
          null
        )
      );
    }

    List<ProcessRuntimeStorePort.RuntimeUserDescriptor> roleFiltered = users.stream()
      .filter((user) -> requiredRoles.isEmpty() || hasRoleIntersection(user.roleCodes(), requiredRoles))
      .sorted(Comparator.comparing((user) -> normalizeActor(user.userId()), Comparator.nullsLast(String::compareTo)))
      .toList();
    if (roleFiltered.isEmpty()) {
      return List.of();
    }

    Set<String> blockedAssignees = new HashSet<>();
    if (!activityDescriptor.allowPreviouslyAssignedAssignee()) {
      for (ProcessRuntimeTask task : instance.tasks()) {
        if (task.assignee() != null && !task.assignee().isBlank()) {
          blockedAssignees.add(task.assignee());
        }
      }
    }

    List<ProcessRuntimeStorePort.RuntimeUserDescriptor> previousRuleFiltered = roleFiltered.stream()
      .filter((entry) -> !blockedAssignees.contains(entry.userId()))
      .toList();
    if (previousRuleFiltered.isEmpty()) {
      return List.of();
    }

    String strategy = normalizeUpper(activityDescriptor.assignmentStrategy(), "ROLE_QUEUE");
    if ("SUPERVISOR_ONLY".equals(strategy) || "SUPERVISOR_THEN_ANCESTORS".equals(strategy)) {
      List<String> supervisorChain = resolveSupervisorChain(normalizedActor, previousRuleFiltered);
      if (supervisorChain.isEmpty()) {
        return previousRuleFiltered;
      }
      List<ProcessRuntimeStorePort.RuntimeUserDescriptor> supervisorCandidates = previousRuleFiltered.stream()
        .filter((entry) -> supervisorChain.contains(entry.userId()))
        .sorted(Comparator.comparingInt((entry) -> supervisorChain.indexOf(entry.userId())))
        .toList();
      if ("SUPERVISOR_ONLY".equals(strategy)) {
        if (supervisorCandidates.isEmpty()) {
          return List.of();
        }
        return List.of(supervisorCandidates.get(0));
      }
      if (!supervisorCandidates.isEmpty()) {
        return supervisorCandidates;
      }
    }

    if ("UNIT_MEMBERS".equals(strategy)) {
      String actorUnitId = resolveActorUnitId(normalizedActor, previousRuleFiltered);
      if (actorUnitId == null) {
        return previousRuleFiltered;
      }
      List<ProcessRuntimeStorePort.RuntimeUserDescriptor> unitMembers = previousRuleFiltered.stream()
        .filter((entry) -> Objects.equals(actorUnitId, normalizeActor(entry.unitId())))
        .toList();
      if (!unitMembers.isEmpty()) {
        return unitMembers;
      }
    }

    return previousRuleFiltered;
  }

  private ProcessRuntimeStorePort.RuntimeUserDescriptor selectCandidateByStrategy(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      String strategy,
      String actor,
      List<ProcessRuntimeStorePort.RuntimeUserDescriptor> candidates) {
    if (candidates == null || candidates.isEmpty()) {
      return null;
    }

    if ("ROUND_ROBIN".equals(strategy)) {
      int currentIndex = readRoundRobinIndex(instance, activityDescriptor.activityId());
      int selectedIndex = Math.floorMod(currentIndex, candidates.size());
      writeRoundRobinIndex(instance, activityDescriptor.activityId(), currentIndex + 1);
      return candidates.get(selectedIndex);
    }

    if ("SUPERVISOR_ONLY".equals(strategy) || "SUPERVISOR_THEN_ANCESTORS".equals(strategy)) {
      ProcessRuntimeStorePort.RuntimeUserDescriptor actorCandidate = findActorCandidate(actor, candidates);
      if (actorCandidate != null) {
        return actorCandidate;
      }
      return candidates.get(0);
    }

    if ("UNIT_MEMBERS".equals(strategy)) {
      ProcessRuntimeStorePort.RuntimeUserDescriptor actorCandidate = findActorCandidate(actor, candidates);
      if (actorCandidate != null) {
        return actorCandidate;
      }
      return candidates.get(0);
    }

    if ("ROLE_QUEUE".equals(strategy)) {
      ProcessRuntimeStorePort.RuntimeUserDescriptor actorCandidate = findActorCandidate(actor, candidates);
      if (actorCandidate != null) {
        return actorCandidate;
      }
      return candidates.get(0);
    }

    return candidates.get(0);
  }

  private ProcessRuntimeStorePort.RuntimeUserDescriptor findActorCandidate(
      String actor,
      List<ProcessRuntimeStorePort.RuntimeUserDescriptor> candidates) {
    String normalizedActor = normalizeActor(actor);
    if (normalizedActor == null || candidates == null || candidates.isEmpty()) {
      return null;
    }
    return candidates.stream()
      .filter((entry) -> Objects.equals(normalizedActor, normalizeActor(entry.userId())))
      .findFirst()
      .orElse(null);
  }

  private boolean canActorClaimTask(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      String actor,
      List<String> actorRoles) {
    List<ProcessRuntimeStorePort.RuntimeUserDescriptor> candidates = resolveEligibleCandidates(
      instance,
      activityDescriptor,
      actor,
      actorRoles
    );
    return findActorCandidate(actor, candidates) != null;
  }

  private boolean canActorClaimAssignedTask(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      String actor,
      List<String> actorRoles) {
    if (activityDescriptor == null) {
      return false;
    }
    String strategy = normalizeUpper(activityDescriptor.assignmentStrategy(), "ROLE_QUEUE");
    if (!"SUPERVISOR_ONLY".equals(strategy) && !"SUPERVISOR_THEN_ANCESTORS".equals(strategy)) {
      return false;
    }
    return canActorClaimTask(instance, activityDescriptor, actor, actorRoles);
  }

  private List<String> resolveSupervisorChain(
      String actor,
      List<ProcessRuntimeStorePort.RuntimeUserDescriptor> users) {
    if (actor == null || actor.isBlank() || users == null || users.isEmpty()) {
      return List.of();
    }

    Map<String, ProcessRuntimeStorePort.RuntimeUserDescriptor> byUserId = users.stream()
      .collect(Collectors.toMap(
        (entry) -> normalizeActor(entry.userId()),
        (entry) -> entry,
        (left, right) -> left
      ));
    ProcessRuntimeStorePort.RuntimeUserDescriptor actorDescriptor = byUserId.get(actor);
    if (actorDescriptor == null) {
      return List.of();
    }

    List<String> chain = new ArrayList<>();
    Set<String> visited = new HashSet<>();
    String supervisorId = normalizeActor(actorDescriptor.supervisorId());
    while (supervisorId != null && !visited.contains(supervisorId)) {
      visited.add(supervisorId);
      chain.add(supervisorId);
      ProcessRuntimeStorePort.RuntimeUserDescriptor supervisor = byUserId.get(supervisorId);
      if (supervisor == null) {
        break;
      }
      supervisorId = normalizeActor(supervisor.supervisorId());
    }

    if (!chain.isEmpty()) {
      return chain;
    }

    String actorUnitId = normalizeActor(actorDescriptor.unitId());
    if (actorUnitId == null) {
      return List.of();
    }
    ProcessRuntimeStorePort.RuntimeOrganizationSnapshot snapshot = processRuntimeStorePort.readOrganizationSnapshot();
    if (snapshot == null || snapshot.units() == null) {
      return List.of();
    }
    Map<String, ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor> byUnitId = snapshot.units().stream()
      .collect(Collectors.toMap(
        (entry) -> normalizeActor(entry.unitId()),
        (entry) -> entry,
        (left, right) -> left
      ));
    Set<String> visitedUnits = new HashSet<>();
    String cursorUnitId = actorUnitId;
    while (cursorUnitId != null && !visitedUnits.contains(cursorUnitId)) {
      visitedUnits.add(cursorUnitId);
      ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor unit = byUnitId.get(cursorUnitId);
      if (unit == null) {
        break;
      }
      String managerUserId = normalizeActor(unit.managerUserId());
      if (managerUserId != null) {
        chain.add(managerUserId);
      }
      cursorUnitId = normalizeActor(unit.parentUnitId());
    }

    return chain;
  }

  private String resolveActorUnitId(
      String actor,
      List<ProcessRuntimeStorePort.RuntimeUserDescriptor> users) {
    if (actor == null || actor.isBlank() || users == null) {
      return null;
    }
    return users.stream()
      .filter((entry) -> Objects.equals(actor, normalizeActor(entry.userId())))
      .map((entry) -> normalizeActor(entry.unitId()))
      .filter(Objects::nonNull)
      .findFirst()
      .orElse(null);
  }

  private int readRoundRobinIndex(ProcessRuntimeInstance instance, String activityId) {
    Object value = instance.contextData().get("__assignment_rr__" + activityId);
    if (value instanceof Number) {
      return ((Number) value).intValue();
    }
    if (value != null) {
      try {
        return Integer.parseInt(String.valueOf(value));
      } catch (NumberFormatException ignored) {
        return 0;
      }
    }
    return 0;
  }

  private void writeRoundRobinIndex(ProcessRuntimeInstance instance, String activityId, int nextIndex) {
    Map<String, Object> update = new HashMap<>();
    update.put("__assignment_rr__" + activityId, Integer.valueOf(nextIndex));
    instance.putContextData(update);
  }

  private Map<String, GeneratedProcessRuntimeCatalog.SharedEntityDescriptor> listSharedEntityCatalogByKey() {
    Map<String, GeneratedProcessRuntimeCatalog.SharedEntityDescriptor> byKey = new HashMap<>();
    for (GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor : GeneratedProcessRuntimeCatalog.deployedProcesses()) {
      if (descriptor == null || descriptor.sharedEntities() == null) {
        continue;
      }
      for (GeneratedProcessRuntimeCatalog.SharedEntityDescriptor sharedEntity : descriptor.sharedEntities()) {
        String entityKey = normalizeSharedEntityKey(sharedEntity == null ? null : sharedEntity.entityKey());
        if (entityKey == null || byKey.containsKey(entityKey)) {
          continue;
        }
        byKey.put(entityKey, sharedEntity);
      }
    }
    return byKey;
  }

  private String normalizeSharedEntityKey(String value) {
    String normalized = normalizeBlank(value).toLowerCase();
    if (normalized.isBlank()) {
      return null;
    }
    normalized = normalized
      .replaceAll("[^a-z0-9._-]+", "-")
      .replaceAll("^-+|-+$", "")
      .replaceAll("-{2,}", "-");
    return normalized.isBlank() ? null : normalized;
  }

  private SharedDataEntityView toSharedDataEntityView(
      String entityKey,
      GeneratedProcessRuntimeCatalog.SharedEntityDescriptor descriptor) {
    String normalizedKey = normalizeSharedEntityKey(entityKey);
    if (normalizedKey == null) {
      throw new IllegalArgumentException("entityKey is required.");
    }
    Map<String, Object> values = processRuntimeStorePort.readSharedData(normalizedKey);
    List<SharedDataFieldView> fields = descriptor == null || descriptor.fields() == null
      ? List.of()
      : descriptor.fields().stream()
        .map((field) -> new SharedDataFieldView(
          field.name(),
          normalizeUpper(field.type(), "STRING"),
          field.required(),
          field.indexed(),
          field.unique()
        ))
        .toList();
    String displayName = descriptor == null ? normalizedKey : normalizeBlank(descriptor.displayName());
    if (displayName.isBlank()) {
      displayName = normalizedKey;
    }
    String tableName = descriptor == null ? "" : normalizeBlank(descriptor.tableName());
    boolean modeled = descriptor != null && descriptor.modeled();
    return new SharedDataEntityView(
      normalizedKey,
      displayName,
      tableName,
      modeled,
      fields,
      values == null ? Map.of() : Map.copyOf(values)
    );
  }

  private String normalizeActor(String value) {
    String normalized = value == null ? "" : value.trim();
    return normalized.isBlank() ? null : normalized;
  }

  private String normalizeUpper(String value, String fallback) {
    String normalized = value == null ? "" : value.trim().toUpperCase();
    return normalized.isBlank() ? fallback : normalized;
  }

  private String normalizeBlank(String value) {
    String normalized = value == null ? "" : value.trim();
    return normalized;
  }

  private boolean hasMonitorPrivileges(List<String> actorRoles) {
    List<String> roles = actorRoles == null ? List.of() : actorRoles;
    return roles.stream().anyMatch((role) ->
      "PROCESS_MONITOR".equals(role) || "ADMINISTRATOR".equals(role)
    );
  }

  private void ensureMonitorPrivilege(String actor, List<String> actorRoles, String actionLabel) {
    if (!hasMonitorPrivileges(actorRoles)) {
      throw new IllegalStateException("Actor is not allowed to " + actionLabel + ".");
    }
    if (normalizeActor(actor) == null) {
      throw new IllegalStateException("actor is required to " + actionLabel + ".");
    }
  }

  private void appendMonitorEvent(
      String actionType,
      String actor,
      List<String> actorRoles,
      String targetType,
      String targetId,
      String details,
      boolean forced) {
    ProcessRuntimeStorePort.RuntimeMonitorEvent event =
      new ProcessRuntimeStorePort.RuntimeMonitorEvent(
        "evt-" + UUID.randomUUID(),
        Instant.now(),
        normalizeUpper(actionType, "UNKNOWN"),
        normalizeBlank(actor),
        actorRoles == null ? List.of() : List.copyOf(actorRoles),
        normalizeUpper(targetType, "UNKNOWN"),
        normalizeBlank(targetId),
        normalizeBlank(details),
        forced
      );
    processRuntimeStorePort.appendMonitorEvent(
      event
    );
    PROCESS_EVENT_LOGGER.info(
      "MONITOR_EVENT eventId={} actionType={} actorHash={} targetType={} targetIdHash={} forced={} details={}",
      event.eventId(),
      event.actionType(),
      anonymizeIdentity(event.actor()),
      event.targetType(),
      anonymizeIdentity(event.targetId()),
      Boolean.valueOf(event.forced()),
      sanitizeLogText(event.details())
    );
  }

  private void logProcessEvent(
      String eventType,
      ProcessRuntimeInstance instance,
      String activityId,
      String actor,
      String assignee,
      String details) {
    if (instance == null) {
      return;
    }
    PROCESS_EVENT_LOGGER.info(
      "PROCESS_EVENT eventType={} modelKey={} version={} instanceIdHash={} activityId={} actorHash={} assigneeHash={} state={} details={}",
      sanitizeLogText(eventType),
      sanitizeLogText(instance.modelKey()),
      Integer.valueOf(instance.versionNumber()),
      anonymizeIdentity(instance.instanceId()),
      sanitizeLogText(activityId),
      anonymizeIdentity(actor),
      anonymizeIdentity(assignee),
      sanitizeLogText(String.valueOf(instance.state())),
      sanitizeLogText(details)
    );
  }

  private String anonymizeIdentity(String value) {
    String normalized = normalizeBlank(value);
    if (normalized.isBlank()) {
      return "anonymous";
    }

    try {
      MessageDigest digest = MessageDigest.getInstance("SHA-256");
      byte[] hash = digest.digest(normalized.getBytes(StandardCharsets.UTF_8));
      StringBuilder builder = new StringBuilder();
      int maxBytes = Math.min(hash.length, 8);
      for (int index = 0; index < maxBytes; index += 1) {
        builder.append(String.format("%02x", Integer.valueOf(hash[index] & 0xff)));
      }
      return builder.toString();
    } catch (NoSuchAlgorithmException exception) {
      return "hash_error";
    }
  }

  private String sanitizeLogText(String value) {
    String normalized = normalizeBlank(value)
      .replace("\r", " ")
      .replace("\n", " ");
    if (normalized.length() <= 240) {
      return normalized;
    }
    return normalized.substring(0, 240);
  }

  private ProcessRuntimeStorePort.RuntimeUserPreferences loadUserPreferences(String userId) {
    String normalizedUserId = normalizeActor(userId);
    if (normalizedUserId == null) {
      normalizedUserId = "anonymous";
    }
    ProcessRuntimeStorePort.RuntimeUserPreferences loaded = processRuntimeStorePort.readUserPreferences(normalizedUserId);
    if (loaded != null) {
      return normalizeUserPreferences(
        normalizedUserId,
        loaded.profileDisplayName(),
        loaded.profilePhotoUrl(),
        loaded.preferredLanguage(),
        loaded.preferredTheme(),
        loaded.notificationChannel(),
        loaded.notificationsEnabled(),
        loaded.automaticTaskPolicy(),
        loaded.automaticTaskDelaySeconds(),
        loaded.automaticTaskNotifyOnly(),
        null
      );
    }

    return normalizeUserPreferences(
      normalizedUserId,
      normalizedUserId,
      "",
      "en",
      "system",
      "IN_APP_EMAIL",
      true,
      "MANUAL_TRIGGER",
      0,
      true,
      null
    );
  }

  private ProcessRuntimeStorePort.RuntimeUserPreferences normalizeUserPreferences(
      String userId,
      String profileDisplayName,
      String profilePhotoUrl,
      String preferredLanguage,
      String preferredTheme,
      String notificationChannel,
      boolean notificationsEnabled,
      String automaticTaskPolicy,
      int automaticTaskDelaySeconds,
      boolean automaticTaskNotifyOnly,
      ProcessRuntimeStorePort.RuntimeUserPreferences fallback) {
    String normalizedUserId = normalizeActor(userId);
    if (normalizedUserId == null) {
      normalizedUserId = fallback == null ? "anonymous" : normalizeActor(fallback.userId());
    }
    String normalizedDisplayName = normalizeBlank(profileDisplayName);
    if (normalizedDisplayName.isBlank()) {
      normalizedDisplayName = fallback == null
        ? normalizedUserId
        : normalizeBlank(fallback.profileDisplayName());
    }
    if (normalizedDisplayName.isBlank()) {
      normalizedDisplayName = normalizedUserId;
    }

    String normalizedPhotoUrl = normalizeBlank(profilePhotoUrl);
    if (normalizedPhotoUrl.isBlank() && fallback != null) {
      normalizedPhotoUrl = normalizeBlank(fallback.profilePhotoUrl());
    }

    String normalizedLanguage = normalizeBlank(preferredLanguage).toLowerCase();
    if (normalizedLanguage.isBlank()) {
      normalizedLanguage = fallback == null ? "en" : normalizeBlank(fallback.preferredLanguage()).toLowerCase();
    }
    if (normalizedLanguage.isBlank()) {
      normalizedLanguage = "en";
    }

    String normalizedTheme = normalizeUpper(preferredTheme, "");
    if (normalizedTheme.isBlank()) {
      normalizedTheme = fallback == null ? "SYSTEM" : normalizeUpper(fallback.preferredTheme(), "SYSTEM");
    }
    if (!Set.of("SYSTEM", "LIGHT", "DARK").contains(normalizedTheme)) {
      normalizedTheme = "SYSTEM";
    }

    String normalizedChannel = normalizeUpper(notificationChannel, "");
    if (normalizedChannel.isBlank()) {
      normalizedChannel = fallback == null ? "IN_APP_EMAIL" : normalizeUpper(fallback.notificationChannel(), "IN_APP_EMAIL");
    }
    if (!Set.of("IN_APP", "EMAIL", "IN_APP_EMAIL", "DISABLED").contains(normalizedChannel)) {
      normalizedChannel = "IN_APP_EMAIL";
    }

    String normalizedPolicy = normalizeUpper(automaticTaskPolicy, "");
    if (normalizedPolicy.isBlank()) {
      normalizedPolicy = fallback == null ? "MANUAL_TRIGGER" : normalizeUpper(fallback.automaticTaskPolicy(), "MANUAL_TRIGGER");
    }
    if (!Set.of("MANUAL_TRIGGER", "AUTO_IMMEDIATE", "AUTO_AFTER_DELAY").contains(normalizedPolicy)) {
      normalizedPolicy = "MANUAL_TRIGGER";
    }

    int normalizedDelay = automaticTaskDelaySeconds;
    if (normalizedDelay < 0 && fallback != null) {
      normalizedDelay = fallback.automaticTaskDelaySeconds();
    }
    if (normalizedDelay < 0) {
      normalizedDelay = 0;
    }
    if (normalizedDelay > 86400) {
      normalizedDelay = 86400;
    }

    boolean normalizedNotificationsEnabled = notificationsEnabled;
    if ("DISABLED".equals(normalizedChannel)) {
      normalizedNotificationsEnabled = false;
    }

    return new ProcessRuntimeStorePort.RuntimeUserPreferences(
      normalizedUserId,
      normalizedDisplayName,
      normalizedPhotoUrl,
      normalizedLanguage,
      normalizedTheme,
      normalizedChannel,
      normalizedNotificationsEnabled,
      normalizedPolicy,
      normalizedDelay,
      automaticTaskNotifyOnly
    );
  }

  private RuntimeUserPreferencesView toUserPreferencesView(ProcessRuntimeStorePort.RuntimeUserPreferences preferences) {
    return new RuntimeUserPreferencesView(
      preferences.userId(),
      preferences.profileDisplayName(),
      preferences.profilePhotoUrl(),
      preferences.preferredLanguage(),
      preferences.preferredTheme(),
      preferences.notificationChannel(),
      preferences.notificationsEnabled(),
      preferences.automaticTaskPolicy(),
      preferences.automaticTaskDelaySeconds(),
      preferences.automaticTaskNotifyOnly()
    );
  }

  private AutomaticExecutionPlan resolveAutomaticExecutionPlan(String assignee) {
    if (assignee == null || assignee.isBlank()) {
      return new AutomaticExecutionPlan("AUTO_IMMEDIATE", null, true);
    }
    ProcessRuntimeStorePort.RuntimeUserPreferences preferences = loadUserPreferences(assignee);
    String policy = normalizeUpper(preferences.automaticTaskPolicy(), "MANUAL_TRIGGER");
    if ("AUTO_IMMEDIATE".equals(policy)) {
      return new AutomaticExecutionPlan(policy, null, true);
    }
    if ("AUTO_AFTER_DELAY".equals(policy)) {
      int delaySeconds = Math.max(0, preferences.automaticTaskDelaySeconds());
      if (delaySeconds <= 0) {
        return new AutomaticExecutionPlan("AUTO_IMMEDIATE", null, true);
      }
      return new AutomaticExecutionPlan(policy, Instant.now().plusSeconds(delaySeconds), false);
    }
    return new AutomaticExecutionPlan("MANUAL_TRIGGER", null, false);
  }

  private void flushAutomaticTasksForInstances(List<ProcessRuntimeInstance> instances) {
    if (instances == null || instances.isEmpty()) {
      return;
    }
    for (ProcessRuntimeInstance instance : instances) {
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor = GeneratedProcessRuntimeCatalog
        .find(instance.modelKey(), instance.versionNumber())
        .orElse(null);
      if (descriptor == null) {
        continue;
      }
      flushDueAutomaticTasks(instance, descriptor);
    }
  }

  private void flushDueAutomaticTasks(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor) {
    if (instance.state() != ProcessRuntimeState.RUNNING) {
      return;
    }

    boolean changed = false;
    boolean progressed = true;
    while (progressed && instance.state() == ProcessRuntimeState.RUNNING) {
      progressed = false;
      for (ProcessRuntimeTask task : instance.tasks()) {
        if (task.state() != ProcessRuntimeTaskState.PENDING) {
          continue;
        }
        if (!"AUTOMATIC".equals(normalizeUpper(task.activityType(), "MANUAL"))) {
          continue;
        }
        if (!"AUTO_AFTER_DELAY".equals(normalizeUpper(task.automaticTaskPolicy(), "NONE"))) {
          continue;
        }
        Instant deadline = task.autoExecuteAt();
        if (deadline == null || deadline.isAfter(Instant.now())) {
          continue;
        }

        GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor = findActivity(descriptor, task.activityId())
          .orElse(null);
        if (activityDescriptor == null) {
          continue;
        }

        completeAutomaticTask(
          instance,
          descriptor,
          task,
          activityDescriptor,
          "SYSTEM_DELAY",
          "AUTO_AFTER_DELAY"
        );
        changed = true;
        progressed = true;
        break;
      }
    }

    if (changed) {
      maybeCompleteInstance(instance);
      processRuntimeStorePort.save(instance);
    }
  }

  private void completeAutomaticTask(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      ProcessRuntimeTask task,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      String actor,
      String completionMode) {
    Map<String, Object> automaticOutput = executeAutomaticActivity(activityDescriptor, task.inputData(), instance);
    Map<String, Object> mappedOutput = applyOutputMappings(automaticOutput, activityDescriptor.outputMappings(), actor);
    task.complete(mappedOutput);
    instance.recordActivityOutput(task.activityId(), mappedOutput);
    applyOutputStorage(instance, activityDescriptor, mappedOutput);
    instance.addTimelineEntry(
      "AUTOMATIC_TASK_COMPLETED:"
        + task.activityId()
        + ":"
        + normalizeUpper(completionMode, "MANUAL_TRIGGER")
        + ":"
        + normalizeBlank(actor)
    );
    logProcessEvent(
      "AUTOMATIC_TASK_COMPLETED",
      instance,
      task.activityId(),
      actor,
      task.assignee(),
      "completionMode=" + normalizeUpper(completionMode, "MANUAL_TRIGGER")
    );
    createOrAdvanceTasks(instance, descriptor, task.activityId(), actor, mappedOutput, false);
  }

  private boolean hasRoleIntersection(List<String> sourceRoles, List<String> requiredRoles) {
    if (requiredRoles == null || requiredRoles.isEmpty()) {
      return true;
    }
    List<String> source = sourceRoles == null ? List.of() : sourceRoles;
    return requiredRoles.stream().anyMatch(source::contains);
  }

  private List<String> resolveActorRoles(String actor) {
    if (actor == null || actor.isBlank()) {
      return List.of();
    }
    return processRuntimeStorePort.listUsers().stream()
      .filter((entry) -> Objects.equals(actor, normalizeActor(entry.userId())))
      .map(ProcessRuntimeStorePort.RuntimeUserDescriptor::roleCodes)
      .filter(Objects::nonNull)
      .findFirst()
      .orElse(List.of());
  }

  private void maybeCompleteInstance(ProcessRuntimeInstance instance) {
    if (instance.state() != ProcessRuntimeState.RUNNING) {
      return;
    }
    boolean hasPendingTasks = instance.tasks().stream()
      .anyMatch((task) -> task.state() == ProcessRuntimeTaskState.PENDING);
    if (!hasPendingTasks) {
      instance.markCompleted();
      instance.addTimelineEntry("INSTANCE_COMPLETED");
      logProcessEvent("INSTANCE_COMPLETED", instance, null, "SYSTEM", null, "state=COMPLETED");
    }
  }

  private Optional<GeneratedProcessRuntimeCatalog.ActivityDescriptor> findActivity(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String activityId) {
    return descriptor.activities().stream()
      .filter((activity) -> Objects.equals(activity.activityId(), activityId))
      .findFirst();
  }

  private Optional<GeneratedProcessRuntimeCatalog.FlowNodeDescriptor> findFlowNode(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String nodeId) {
    return descriptor.flowNodes().stream()
      .filter((node) -> Objects.equals(node.nodeId(), nodeId))
      .findFirst();
  }

  private boolean hasActivity(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String activityId) {
    return findActivity(descriptor, activityId).isPresent();
  }

  private boolean isActivityStartableByRoles(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String activityId,
      List<String> roles) {
    Optional<GeneratedProcessRuntimeCatalog.ActivityDescriptor> activity = findActivity(descriptor, activityId);
    if (activity.isEmpty()) {
      return false;
    }
    if (!"MANUAL".equals(activity.get().activityType())) {
      return true;
    }
    List<String> candidateRoles = activity.get().candidateRoles();
    return candidateRoles == null
      || candidateRoles.isEmpty()
      || candidateRoles.stream().anyMatch(roles::contains);
  }

  private List<String> detectEntryActivities(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      List<String> roles) {
    List<String> startEventActivities = new ArrayList<>();
    for (GeneratedProcessRuntimeCatalog.FlowNodeDescriptor node : descriptor.flowNodes()) {
      if ("START_EVENT".equals(node.nodeType()) || "startEvent".equals(node.elementType())) {
        startEventActivities.addAll(nextExecutableActivityIds(descriptor, node.nodeId()));
      }
    }
    List<String> filteredStartEventActivities = startEventActivities.stream()
      .distinct()
      .filter((activityId) -> isActivityStartableByRoles(descriptor, activityId, roles))
      .toList();
    if (!filteredStartEventActivities.isEmpty()) {
      return filteredStartEventActivities;
    }

    Map<String, Integer> incomingCountByActivity = new HashMap<>();
    for (GeneratedProcessRuntimeCatalog.ActivityDescriptor activity : descriptor.activities()) {
      incomingCountByActivity.put(activity.activityId(), 0);
    }
    for (GeneratedProcessRuntimeCatalog.TransitionDescriptor transition : descriptor.transitions()) {
      incomingCountByActivity.computeIfPresent(
        transition.targetNodeId(),
        (key, value) -> Integer.valueOf(value.intValue() + 1)
      );
    }

    List<String> entryActivities = descriptor.activities().stream()
      .map(GeneratedProcessRuntimeCatalog.ActivityDescriptor::activityId)
      .filter((activityId) -> incomingCountByActivity.getOrDefault(activityId, 0) == 0)
      .filter((activityId) -> isActivityStartableByRoles(descriptor, activityId, roles))
      .toList();
    if (!entryActivities.isEmpty()) {
      return entryActivities;
    }

    return descriptor.activities().stream()
      .map(GeneratedProcessRuntimeCatalog.ActivityDescriptor::activityId)
      .filter((activityId) -> isActivityStartableByRoles(descriptor, activityId, roles))
      .toList();
  }

  private List<String> nextExecutableActivityIds(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String nodeId) {
    return nextExecutableActivityIds(descriptor, nodeId, new HashSet<>()).stream()
      .distinct()
      .toList();
  }

  private List<String> nextExecutableActivityIds(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String nodeId,
      Set<String> visited) {
    if (nodeId == null || nodeId.isBlank() || visited.contains(nodeId)) {
      return List.of();
    }
    Set<String> nextVisited = new HashSet<>(visited);
    nextVisited.add(nodeId);
    List<String> activityIds = new ArrayList<>();
    for (GeneratedProcessRuntimeCatalog.TransitionDescriptor transition : descriptor.transitions()) {
      if (!Objects.equals(transition.sourceNodeId(), nodeId)) {
        continue;
      }
      String targetNodeId = transition.targetNodeId();
      if (findActivity(descriptor, targetNodeId).isPresent()) {
        activityIds.add(targetNodeId);
      } else {
        activityIds.addAll(nextExecutableActivityIds(descriptor, targetNodeId, nextVisited));
      }
    }
    return activityIds;
  }

  private boolean hasActiveTaskForActivity(
      ProcessRuntimeInstance instance,
      String activityId) {
    return instance.tasks().stream()
      .anyMatch((task) -> Objects.equals(task.activityId(), activityId)
        && task.state() != ProcessRuntimeTaskState.COMPLETED
        && task.state() != ProcessRuntimeTaskState.CANCELLED);
  }

  private Map<String, Object> resolveActivityInput(
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      ProcessRuntimeInstance instance) {
    Map<String, Object> input = new HashMap<>();
    for (GeneratedProcessRuntimeCatalog.InputSourceDescriptor source : activityDescriptor.inputSources()) {
      Map<String, Object> sourceData = resolveInputSourceData(source, instance);
      if (source.mappings() == null || source.mappings().isEmpty()) {
        String fallbackKey = source.sourceRef() == null || source.sourceRef().isBlank()
          ? String.valueOf(source.sourceType()).toLowerCase()
          : source.sourceRef();
        input.put(fallbackKey, sourceData);
        continue;
      }

      for (GeneratedProcessRuntimeCatalog.FieldMappingDescriptor mapping : source.mappings()) {
        Object value = readPathValue(sourceData, mapping.from());
        if (value != null) {
          writePathValue(input, mapping.to(), value);
        } else if ("BACKEND_SERVICE".equalsIgnoreCase(source.sourceType())) {
          Object contextValue = instance.contextData().get(mapping.to());
          if (contextValue != null) {
            writePathValue(input, mapping.to(), contextValue);
          }
        }
      }
    }

    return input;
  }

  private Map<String, Object> resolveInputSourceData(
      GeneratedProcessRuntimeCatalog.InputSourceDescriptor source,
      ProcessRuntimeInstance instance) {
    String sourceType = source.sourceType() == null ? "PROCESS_CONTEXT" : source.sourceType().toUpperCase();
    if ("PROCESS_CONTEXT".equals(sourceType)) {
      return instance.contextData();
    }
    if ("PREVIOUS_ACTIVITY".equals(sourceType)) {
      return instance.readActivityOutput(source.sourceRef());
    }
    if ("SHARED_DATA".equals(sourceType)) {
      String sharedEntityKey = normalizeSharedEntityKey(inferSharedEntityKey(source.sourceRef()));
      if (sharedEntityKey == null) {
        return Map.of();
      }
      return processRuntimeStorePort.readSharedData(sharedEntityKey);
    }
    if ("BACKEND_SERVICE".equals(sourceType) || "EXTERNAL_SERVICE".equals(sourceType)) {
      return loadServiceSourceData(sourceType, source.sourceRef(), instance);
    }

    return Map.of();
  }

  private Map<String, Object> loadServiceSourceData(String sourceType, String sourceRef, ProcessRuntimeInstance instance) {
    Map<String, Object> payload = new HashMap<>();
    payload.put("status", "NOT_IMPLEMENTED");
    payload.put("sourceType", sourceType);
    payload.put("sourceRef", sourceRef == null ? "" : sourceRef);
    payload.put("instanceId", instance.instanceId());
    return payload;
  }

  private Map<String, Object> executeAutomaticActivity(
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      Map<String, Object> inputData,
      ProcessRuntimeInstance instance) {
    Map<String, Object> safeInput = inputData == null ? Map.of() : inputData;
    Map<String, Object> configuration = activityDescriptor.automaticConfiguration() == null
      ? Map.of()
      : activityDescriptor.automaticConfiguration();
    String taskTypeKey = normalizeTaskTypeKey(
      activityDescriptor.automaticTaskTypeKey(),
      activityDescriptor.automaticHandlerRef()
    );

    Map<String, Object> builtinOutput = executeBuiltinAutomaticTask(
      taskTypeKey,
      safeInput,
      configuration,
      instance,
      activityDescriptor
    );
    if (builtinOutput != null) {
      return builtinOutput;
    }

    Map<String, Object> customOutput = executeCustomAutomaticTask(
      taskTypeKey,
      safeInput,
      configuration,
      instance,
      activityDescriptor
    );
    if (customOutput != null) {
      return customOutput;
    }

    Map<String, Object> output = new HashMap<>();
    output.put("status", "AUTOMATIC_EXECUTED_STUB");
    output.put("activityId", activityDescriptor.activityId());
    output.put("handlerRef", activityDescriptor.automaticHandlerRef());
    output.put("taskTypeKey", taskTypeKey);
    output.put("instanceId", instance.instanceId());
    if (!safeInput.isEmpty()) {
      output.put("inputEcho", safeInput);
    }
    if (!configuration.isEmpty()) {
      output.put("configurationEcho", configuration);
    }
    return output;
  }

  private String normalizeTaskTypeKey(String taskTypeKey, String handlerRef) {
    String normalized = taskTypeKey == null ? "" : taskTypeKey.trim().toLowerCase();
    if (!normalized.isBlank()) {
      return normalized;
    }

    String fallback = handlerRef == null ? "" : handlerRef.trim().toLowerCase();
    if (fallback.startsWith("handlers.")) {
      fallback = fallback.substring("handlers.".length());
    }
    if (fallback.isBlank()) {
      return "core.echo";
    }
    return "custom." + fallback.replaceAll("[^a-z0-9._-]+", "-");
  }

  private Map<String, Object> executeBuiltinAutomaticTask(
      String taskTypeKey,
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    switch (taskTypeKey) {
      case "core.echo":
        return executeCoreEchoTask(inputData, configuration, instance, activityDescriptor);
      case "core.email.send":
      case "core.email.broadcast":
        return executeCoreEmailTask(taskTypeKey, inputData, configuration, instance, activityDescriptor);
      case "core.document.generate":
        return executeCoreDocumentGenerationTask(inputData, configuration, instance, activityDescriptor);
      case "core.data.delete":
        return executeCoreDeleteDataTask(inputData, configuration, instance, activityDescriptor);
      case "core.data.transform":
      case "core.json.merge":
        return executeCoreDataTransformTask(taskTypeKey, inputData, configuration, instance, activityDescriptor);
      case "core.http.request":
      case "core.webhook.emit":
        return executeCoreHttpOrWebhookTask(taskTypeKey, inputData, configuration, instance, activityDescriptor);
      case "core.wait.delay":
        return executeCoreDelayTask(inputData, configuration, instance, activityDescriptor);
      case "core.notification.emit":
        return executeCoreNotificationTask(inputData, configuration, instance, activityDescriptor);
      case "core.audit.log":
        return executeCoreAuditTask(inputData, configuration, instance, activityDescriptor);
      default:
        return null;
    }
  }

  private Map<String, Object> executeCustomAutomaticTask(
      String taskTypeKey,
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    AutomaticHandler handler = (taskTypeKey == null) ? null : automaticHandlers.get(taskTypeKey);
    if (handler != null) {
      Map<String, Object> result = handler.handle(inputData, configuration);
      if (result != null) {
        result.putIfAbsent("activityId", activityDescriptor.activityId());
        result.putIfAbsent("instanceId", instance.instanceId());
        result.putIfAbsent("taskTypeKey", taskTypeKey);
      }
      return result;
    }
    return null;
  }

  private Map<String, Object> executeCoreEchoTask(
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    Map<String, Object> output = new HashMap<>();
    output.put("status", asString(configuration.get("status"), "ECHO_OK"));
    output.put("activityId", activityDescriptor.activityId());
    output.put("instanceId", instance.instanceId());
    if (asBoolean(configuration.get("includeInput"), true)) {
      output.put("payload", inputData);
    }
    return output;
  }

  private Map<String, Object> executeCoreEmailTask(
      String taskTypeKey,
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    List<String> recipients = readStringList(configuration.get("to"));
    String recipientsFromPath = asString(configuration.get("toFromInputPath"), "");
    if (!recipientsFromPath.isBlank()) {
      recipients.addAll(readStringList(readPathValue(inputData, recipientsFromPath)));
    }
    String recipientListPath = asString(configuration.get("recipientListFromInputPath"), "");
    if (!recipientListPath.isBlank()) {
      recipients.addAll(readStringList(readPathValue(inputData, recipientListPath)));
    }
    recipients = recipients.stream()
      .map((entry) -> entry == null ? "" : entry.trim())
      .filter((entry) -> !entry.isBlank())
      .distinct()
      .toList();
    String subject = asString(configuration.get("subject"), "");
    String subjectFromPath = asString(configuration.get("subjectFromInputPath"), "");
    if (!subjectFromPath.isBlank()) {
      subject = asString(readPathValue(inputData, subjectFromPath), subject);
    }
    String template = asString(configuration.get("template"), "");
    String dataFromPath = asString(configuration.get("dataFromInputPath"), "");
    Object templateData = dataFromPath.isBlank() ? inputData : readPathValue(inputData, dataFromPath);
    String body = renderTemplate(template, templateData);

    Map<String, Object> output = new HashMap<>();
    output.put("status", recipients.isEmpty() ? "NO_RECIPIENT" : "SENT_SIMULATED");
    output.put("taskTypeKey", taskTypeKey);
    output.put("activityId", activityDescriptor.activityId());
    output.put("recipientCount", recipients.size());
    output.put("recipients", recipients);
    output.put("subject", subject);
    output.put("body", body);
    output.put("smtpProfile", asString(configuration.get("smtpProfile"), "default"));
    output.put("instanceId", instance.instanceId());
    return output;
  }

  private Map<String, Object> executeCoreDocumentGenerationTask(
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    String template = asString(configuration.get("template"), "");
    String fileName = asString(configuration.get("fileName"), activityDescriptor.activityId() + "-document.txt");
    String format = asString(configuration.get("format"), "TEXT").toUpperCase();
    String dataFromPath = asString(configuration.get("dataFromInputPath"), "");
    Object templateData = dataFromPath.isBlank() ? inputData : readPathValue(inputData, dataFromPath);

    Map<String, Object> document = new HashMap<>();
    document.put("fileName", fileName);
    document.put("format", format);
    if ("JSON".equals(format)) {
      document.put("content", asString(templateData, "{}"));
    } else {
      document.put("content", renderTemplate(template, templateData));
    }
    document.put("generatedAt", Instant.now().toString());
    document.put("instanceId", instance.instanceId());

    Map<String, Object> output = new HashMap<>();
    output.put("status", "DOCUMENT_GENERATED");
    output.put("activityId", activityDescriptor.activityId());
    output.put("document", document);
    return output;
  }

  private Map<String, Object> executeCoreDeleteDataTask(
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    List<String> contextPaths = readStringList(configuration.get("contextPaths"));
    List<String> sharedEntityKeys = readStringList(configuration.get("sharedEntityKeys"));

    Map<String, Object> output = new HashMap<>();
    output.put("status", "DELETE_APPLIED");
    output.put("activityId", activityDescriptor.activityId());
    output.put("contextPathsRequested", contextPaths);
    output.put("sharedEntitiesRequested", sharedEntityKeys);
    output.put("contextDeletionMode", "ADVISORY");

    for (String entityKey : sharedEntityKeys) {
      if (entityKey == null || entityKey.isBlank()) {
        continue;
      }
      processRuntimeStorePort.writeSharedData(entityKey, Map.of());
    }
    output.put("sharedEntitiesCleared", sharedEntityKeys.size());
    output.put("inputEcho", inputData);
    return output;
  }

  private Map<String, Object> executeCoreDataTransformTask(
      String taskTypeKey,
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    String mode = asString(configuration.get("mode"), "MERGE").toUpperCase();
    String fromPath = asString(configuration.get("fromPath"), "");
    String toPath = asString(configuration.get("toPath"), "");
    List<String> sourcePaths = readStringList(configuration.get("sourcePaths"));

    Map<String, Object> output = new HashMap<>();
    output.put("status", "TRANSFORM_APPLIED");
    output.put("taskTypeKey", taskTypeKey);
    output.put("activityId", activityDescriptor.activityId());
    output.put("mode", mode);
    output.put("instanceId", instance.instanceId());

    if ("PICK".equals(mode) && !fromPath.isBlank()) {
      Object value = readPathValue(inputData, fromPath);
      writePathValue(output, toPath.isBlank() ? "result" : toPath, value);
      return output;
    }

    Map<String, Object> merged = new HashMap<>();
    if (!sourcePaths.isEmpty()) {
      for (String sourcePath : sourcePaths) {
        Object value = readPathValue(inputData, sourcePath);
        if (value instanceof Map<?, ?> typedMap) {
          for (Map.Entry<?, ?> entry : typedMap.entrySet()) {
            if (entry.getKey() != null) {
              merged.put(String.valueOf(entry.getKey()), entry.getValue());
            }
          }
        }
      }
    } else {
      merged.putAll(inputData);
    }
    writePathValue(output, toPath.isBlank() ? "result" : toPath, merged);
    return output;
  }

  private Map<String, Object> executeCoreHttpOrWebhookTask(
      String taskTypeKey,
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    String url = asString(configuration.get("url"), "");
    String method = asString(configuration.get("method"), "POST").toUpperCase();
    String payloadPath = asString(configuration.get("payloadFromInputPath"), "");
    Object payload = payloadPath.isBlank() ? inputData : readPathValue(inputData, payloadPath);

    Map<String, Object> output = new HashMap<>();
    output.put("status", "REQUEST_SIMULATED");
    output.put("taskTypeKey", taskTypeKey);
    output.put("activityId", activityDescriptor.activityId());
    output.put("url", url);
    output.put("method", method);
    output.put("payload", payload);
    output.put("response", Map.of(
      "statusCode", 202,
      "message", "Simulated by generated runtime"
    ));
    output.put("instanceId", instance.instanceId());
    return output;
  }

  private Map<String, Object> executeCoreDelayTask(
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    int delaySeconds = asInteger(configuration.get("delaySeconds"), 0);
    if (delaySeconds < 0) {
      delaySeconds = 0;
    }
    Instant scheduledAt = Instant.now().plusSeconds(delaySeconds);

    Map<String, Object> output = new HashMap<>();
    output.put("status", "DELAY_REGISTERED");
    output.put("activityId", activityDescriptor.activityId());
    output.put("delaySeconds", delaySeconds);
    output.put("scheduledAt", scheduledAt.toString());
    output.put("reason", asString(configuration.get("reason"), ""));
    output.put("instanceId", instance.instanceId());
    output.put("inputEcho", inputData);
    return output;
  }

  private Map<String, Object> executeCoreNotificationTask(
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    String message = asString(configuration.get("message"), "");
    String level = asString(configuration.get("level"), "INFO").toUpperCase();
    String recipientsPath = asString(configuration.get("recipientsFromInputPath"), "");
    List<String> recipients = recipientsPath.isBlank()
      ? List.of()
      : readStringList(readPathValue(inputData, recipientsPath));

    Map<String, Object> output = new HashMap<>();
    output.put("status", recipients.isEmpty() ? "NOTIFICATION_READY" : "NOTIFICATION_DISPATCHED");
    output.put("activityId", activityDescriptor.activityId());
    output.put("message", message);
    output.put("level", level);
    output.put("recipients", recipients);
    output.put("instanceId", instance.instanceId());
    return output;
  }

  private Map<String, Object> executeCoreAuditTask(
      Map<String, Object> inputData,
      Map<String, Object> configuration,
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor) {
    String eventName = asString(configuration.get("eventName"), "PROCESS_AUTOMATIC_AUDIT");
    String category = asString(configuration.get("category"), "PROCESS");
    String detailsPath = asString(configuration.get("detailsFromInputPath"), "");
    Object details = detailsPath.isBlank() ? inputData : readPathValue(inputData, detailsPath);

    logProcessEvent(
      eventName,
      instance,
      activityDescriptor.activityId(),
      "SYSTEM",
      null,
      "category=" + category + ",details=" + safeAuditValue(details)
    );

    Map<String, Object> output = new HashMap<>();
    output.put("status", "AUDIT_EMITTED");
    output.put("activityId", activityDescriptor.activityId());
    output.put("eventName", eventName);
    output.put("category", category);
    output.put("details", details);
    output.put("instanceId", instance.instanceId());
    return output;
  }

  private String renderTemplate(String template, Object data) {
    String content = template == null ? "" : template;
    if (content.isBlank()) {
      return content;
    }
    if (!(data instanceof Map<?, ?> typedMap)) {
      return content;
    }
    String rendered = content;
    for (Map.Entry<?, ?> entry : typedMap.entrySet()) {
      if (entry.getKey() == null) {
        continue;
      }
      String token = " + String.valueOf(entry.getKey()) + ";
      String replacement = entry.getValue() == null ? "" : String.valueOf(entry.getValue());
      rendered = rendered.replace(token, replacement);
    }
    return rendered;
  }

  private List<String> readStringList(Object value) {
    if (value instanceof List<?> typedList) {
      return typedList.stream()
        .map((entry) -> entry == null ? "" : String.valueOf(entry).trim())
        .filter((entry) -> !entry.isBlank())
        .toList();
    }
    String scalar = asString(value, "");
    if (scalar.isBlank()) {
      return List.of();
    }
    return List.of(scalar);
  }

  private boolean asBoolean(Object value, boolean fallback) {
    if (value instanceof Boolean typedBoolean) {
      return typedBoolean;
    }
    String normalized = asString(value, "").toLowerCase();
    if ("true".equals(normalized) || "1".equals(normalized) || "yes".equals(normalized) || "on".equals(normalized)) {
      return true;
    }
    if ("false".equals(normalized) || "0".equals(normalized) || "no".equals(normalized) || "off".equals(normalized)) {
      return false;
    }
    return fallback;
  }

  private int asInteger(Object value, int fallback) {
    if (value instanceof Number typedNumber) {
      return typedNumber.intValue();
    }
    try {
      return Integer.parseInt(asString(value, String.valueOf(fallback)));
    } catch (NumberFormatException ignored) {
      return fallback;
    }
  }

  private String asString(Object value, String fallback) {
    if (value == null) {
      return fallback;
    }
    String normalized = String.valueOf(value);
    return normalized.isBlank() ? fallback : normalized;
  }

  private String safeAuditValue(Object value) {
    if (value == null) {
      return "null";
    }
    String raw = String.valueOf(value);
    if (raw.length() <= 300) {
      return raw;
    }
    return raw.substring(0, 300) + "...";
  }

  private Map<String, Object> applyOutputMappings(
      Map<String, Object> payload,
      List<GeneratedProcessRuntimeCatalog.FieldMappingDescriptor> mappings,
      String actor) {
    Map<String, Object> sourcePayload = payload == null ? Map.of() : payload;

    if (mappings == null || mappings.isEmpty()) {
      return new HashMap<>(sourcePayload);
    }

    Map<String, Object> mapped = new HashMap<>();
    for (GeneratedProcessRuntimeCatalog.FieldMappingDescriptor mapping : mappings) {
      Object value = resolveMappingValue(sourcePayload, mapping.from(), actor);
      if (value != null) {
        writePathValue(mapped, mapping.to(), value);
      }
    }
    return mapped;
  }

  private Object resolveMappingValue(Map<String, Object> payload, String sourcePath, String actor) {
    Object value = readPathValue(payload, sourcePath);
    if (value != null) {
      return value;
    }

    String normalized = normalizePath(sourcePath);
    if (normalized.isBlank()) {
      return null;
    }
    if ("now()".equalsIgnoreCase(normalized)) {
      return Instant.now();
    }
    if ("currentUser.id".equals(normalized)) {
      return normalizeActor(actor);
    }
    if (isQuotedLiteral(normalized)) {
      return normalized.substring(1, normalized.length() - 1);
    }
    if (isConstantLiteral(normalized)) {
      return normalized;
    }
    return null;
  }

  private boolean isQuotedLiteral(String sourcePath) {
    return sourcePath.length() >= 2
      && ((sourcePath.startsWith("\"") && sourcePath.endsWith("\""))
        || (sourcePath.startsWith("'") && sourcePath.endsWith("'")));
  }

  private boolean isConstantLiteral(String sourcePath) {
    return sourcePath.chars().allMatch((character) ->
      Character.isUpperCase(character)
        || Character.isDigit(character)
        || character == '_'
        || character == '-');
  }

  private void applyOutputStorage(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      Map<String, Object> outputPayload) {
    String storage = activityDescriptor.outputStorage() == null
      ? "INSTANCE"
      : activityDescriptor.outputStorage().toUpperCase();

    if ("INSTANCE".equals(storage) || "BOTH".equals(storage)) {
      Map<String, Object> instanceProjection = projectOutputForInstance(outputPayload, activityDescriptor.outputMappings());
      if (!instanceProjection.isEmpty()) {
        instance.putContextData(instanceProjection);
      }
    }

    if ("SHARED".equals(storage) || "BOTH".equals(storage)) {
      Map<String, Map<String, Object>> sharedProjection = projectOutputForShared(outputPayload, activityDescriptor.outputMappings());
      for (Map.Entry<String, Map<String, Object>> entry : sharedProjection.entrySet()) {
        processRuntimeStorePort.writeSharedData(entry.getKey(), entry.getValue());
      }
    }
  }

  private Map<String, Object> projectOutputForInstance(
      Map<String, Object> outputPayload,
      List<GeneratedProcessRuntimeCatalog.FieldMappingDescriptor> mappings) {
    if (outputPayload == null || outputPayload.isEmpty()) {
      return Map.of();
    }

    if (mappings == null || mappings.isEmpty()) {
      return new HashMap<>(outputPayload);
    }

    Map<String, Object> projection = new HashMap<>();
    for (GeneratedProcessRuntimeCatalog.FieldMappingDescriptor mapping : mappings) {
      if (resolveSharedTarget(mapping.to()) != null) {
        continue;
      }
      Object value = readPathValue(outputPayload, mapping.to());
      if (value != null) {
        writePathValue(projection, mapping.to(), value);
      }
    }
    return projection;
  }

  private Map<String, Map<String, Object>> projectOutputForShared(
      Map<String, Object> outputPayload,
      List<GeneratedProcessRuntimeCatalog.FieldMappingDescriptor> mappings) {
    Map<String, Map<String, Object>> projection = new HashMap<>();
    if (outputPayload == null || outputPayload.isEmpty() || mappings == null || mappings.isEmpty()) {
      return projection;
    }

    for (GeneratedProcessRuntimeCatalog.FieldMappingDescriptor mapping : mappings) {
      Object value = readPathValue(outputPayload, mapping.to());
      if (value == null) {
        continue;
      }
      SharedTarget sharedTarget = resolveSharedTarget(mapping.to());
      if (sharedTarget == null) {
        continue;
      }

      Map<String, Object> entityValues = projection.computeIfAbsent(sharedTarget.entityKey, (ignored) -> new HashMap<>());
      writePathValue(entityValues, sharedTarget.fieldPath, value);
    }

    return projection;
  }

  private SharedTarget resolveSharedTarget(String targetPath) {
    String normalized = normalizePath(targetPath);
    String lowered = normalized.toLowerCase();
    if (lowered.startsWith("shared.")) {
      normalized = normalized.substring("shared.".length());
    } else if (lowered.startsWith("shared_data.")) {
      normalized = normalized.substring("shared_data.".length());
    } else if (lowered.startsWith("shareddata.")) {
      normalized = normalized.substring("shareddata.".length());
    } else {
      return null;
    }

    if (normalized.isBlank()) {
      return null;
    }

    int separatorIndex = normalized.indexOf('.');
    String rawEntityKey = separatorIndex < 0 ? normalized : normalized.substring(0, separatorIndex);
    String fieldPath = separatorIndex < 0 ? "value" : normalized.substring(separatorIndex + 1);

    String entityKey = normalizeSharedEntityKey(rawEntityKey);
    if (entityKey == null) {
      return null;
    }
    if (fieldPath.isBlank()) {
      fieldPath = "value";
    }

    return new SharedTarget(entityKey, fieldPath);
  }

  private String inferSharedEntityKey(String sourceRef) {
    SharedTarget target = resolveSharedTarget(sourceRef);
    if (target != null) {
      return normalizeSharedEntityKey(target.entityKey);
    }
    String normalized = normalizePath(sourceRef);
    int separatorIndex = normalized.indexOf('.');
    String candidate = separatorIndex < 0 ? normalized : normalized.substring(0, separatorIndex);
    return normalizeSharedEntityKey(candidate);
  }

  private Object readPathValue(Map<String, Object> source, String path) {
    if (source == null) {
      return null;
    }
    String normalized = normalizePath(path);
    if (normalized.isBlank()) {
      return null;
    }

    Object cursor = source;
    String[] segments = normalized.split("\\.");
    for (String segment : segments) {
      if (!(cursor instanceof Map)) {
        break;
      }
      Map<?, ?> map = (Map<?, ?>) cursor;
      cursor = map.get(segment);
      if (cursor == null) {
        break;
      }
    }
    if (cursor != null) {
      return cursor;
    }

    return source.get(normalized);
  }

  @SuppressWarnings("unchecked")
  private void writePathValue(Map<String, Object> target, String path, Object value) {
    String normalized = normalizePath(path);
    if (normalized.isBlank()) {
      return;
    }

    String[] segments = normalized.split("\\.");
    Map<String, Object> cursor = target;
    for (int index = 0; index < segments.length - 1; index += 1) {
      String segment = segments[index];
      Object next = cursor.get(segment);
      if (!(next instanceof Map)) {
        Map<String, Object> created = new HashMap<>();
        cursor.put(segment, created);
        cursor = created;
      } else {
        cursor = (Map<String, Object>) next;
      }
    }

    cursor.put(segments[segments.length - 1], value);
  }

  private String normalizePath(String path) {
    if (path == null) {
      return "";
    }
    return path.trim().replaceAll("^\\.+", "").replaceAll("\\[(\\d+)\\]", "");
  }

  private boolean canViewTaskData(GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor, List<String> actorRoles) {
    if (activityDescriptor == null || activityDescriptor.dataViewerRoles() == null || activityDescriptor.dataViewerRoles().isEmpty()) {
      return true;
    }
    List<String> roles = actorRoles == null ? List.of() : actorRoles;
    return activityDescriptor.dataViewerRoles().stream().anyMatch(roles::contains);
  }

  private boolean canActorAssignTask(
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      List<String> actorRoles) {
    if (activityDescriptor == null) {
      return false;
    }
    List<String> roles = actorRoles == null ? List.of() : actorRoles;
    if (roles.stream().anyMatch((role) -> "PROCESS_MONITOR".equals(role) || "ADMINISTRATOR".equals(role))) {
      return true;
    }

    if ("MANUAL".equals(normalizeUpper(activityDescriptor.assignmentMode(), "AUTOMATIC"))) {
      if (activityDescriptor.manualAssignerRoles() == null || activityDescriptor.manualAssignerRoles().isEmpty()) {
        return false;
      }
      return activityDescriptor.manualAssignerRoles().stream().anyMatch(roles::contains);
    }

    if ("MANUAL_ONLY".equals(normalizeUpper(activityDescriptor.assignmentStrategy(), "ROLE_QUEUE"))) {
      if (activityDescriptor.manualAssignerRoles() == null || activityDescriptor.manualAssignerRoles().isEmpty()) {
        return false;
      }
      return activityDescriptor.manualAssignerRoles().stream().anyMatch(roles::contains);
    }

    return false;
  }

  private boolean canRoleConsultInstance(
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      List<String> actorRoles) {
    if (descriptor == null) {
      return false;
    }
    List<String> roles = actorRoles == null ? List.of() : actorRoles;
    if (roles.isEmpty()) {
      return false;
    }
    return descriptor.activities().stream()
      .anyMatch((activity) ->
        activity.activityViewerRoles() != null
        && activity.activityViewerRoles().stream().anyMatch(roles::contains)
      );
  }

  private boolean canActorSeeInstance(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      String actor,
      List<String> actorRoles) {
    if (actor == null || actor.isBlank()) {
      return false;
    }

    if (Objects.equals(instance.startedBy(), actor)) {
      return true;
    }
    if (instance.tasks().stream().anyMatch((task) -> Objects.equals(task.assignee(), actor))) {
      return true;
    }
    return canRoleConsultInstance(descriptor, actorRoles);
  }

  private RuntimeTaskView toTaskView(
      String instanceId,
      ProcessRuntimeTask task,
      GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor,
      List<String> actorRoles) {
    boolean canViewData = canViewTaskData(activityDescriptor, actorRoles);
    Map<String, Object> visibleInput = canViewData ? task.inputData() : Map.of();
    Map<String, Object> visibleOutput = canViewData ? task.outputData() : Map.of();

    return new RuntimeTaskView(
      instanceId,
      task.taskId(),
      task.activityId(),
      task.activityType(),
      task.assignee(),
      task.isAssigned() ? "ASSIGNED" : "UNASSIGNED",
      activityDescriptor == null ? "AUTOMATIC" : normalizeUpper(activityDescriptor.assignmentMode(), "AUTOMATIC"),
      activityDescriptor == null ? "ROLE_QUEUE" : normalizeUpper(activityDescriptor.assignmentStrategy(), "ROLE_QUEUE"),
      activityDescriptor == null || activityDescriptor.candidateRoles() == null ? List.of() : activityDescriptor.candidateRoles(),
      activityDescriptor == null || activityDescriptor.manualAssignerRoles() == null ? List.of() : activityDescriptor.manualAssignerRoles(),
      task.automaticTaskPolicy(),
      task.autoExecuteAt(),
      task.state().name(),
      task.createdAt(),
      task.assignedAt(),
      task.completedAt(),
      visibleInput,
      visibleOutput
    );
  }

  private RuntimeInstanceView toInstanceView(
      ProcessRuntimeInstance instance,
      GeneratedProcessRuntimeCatalog.ProcessDescriptor descriptor,
      List<String> actorRoles) {
    List<RuntimeTaskView> taskViews = instance.tasks().stream()
      .map((task) -> {
        GeneratedProcessRuntimeCatalog.ActivityDescriptor activityDescriptor = descriptor == null
          ? null
          : findActivity(descriptor, task.activityId()).orElse(null);
        return toTaskView(instance.instanceId(), task, activityDescriptor, actorRoles);
      })
      .collect(Collectors.toCollection(ArrayList::new));

    return new RuntimeInstanceView(
      instance.instanceId(),
      instance.modelKey(),
      instance.versionNumber(),
      instance.state().name(),
      instance.startedBy(),
      instance.startedAt(),
      instance.updatedAt(),
      instance.stoppedBy(),
      instance.stopReason(),
      instance.archivedBy(),
      taskViews
    );
  }

  private static String extractGatewayDecisionVariable(String gatewayNodeId) {
    if (gatewayNodeId == null || !gatewayNodeId.startsWith("Gateway_")) {
      return null;
    }
    String rawName = gatewayNodeId.substring("Gateway_".length());
    if (rawName.isEmpty()) {
      return null;
    }
    String[] parts = rawName.split("_+");
    StringBuilder variable = new StringBuilder();
    for (String part : parts) {
      if (part.isBlank()) {
        continue;
      }
      if (variable.isEmpty()) {
        variable.append(Character.toLowerCase(part.charAt(0))).append(part.substring(1));
      } else {
        variable.append(Character.toUpperCase(part.charAt(0))).append(part.substring(1));
      }
    }
    return variable.isEmpty() ? null : variable.toString();
  }

  private record SharedTarget(String entityKey, String fieldPath) {
  }

  private record AssignmentResolution(String assignee, List<String> candidateIds, String reason) {
  }

  private record AutomaticExecutionPlan(String policy, Instant autoExecuteAt, boolean executeImmediately) {
  }
}
