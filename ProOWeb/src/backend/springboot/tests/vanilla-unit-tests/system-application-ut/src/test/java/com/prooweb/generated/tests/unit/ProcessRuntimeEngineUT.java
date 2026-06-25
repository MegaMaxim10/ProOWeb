package com.prooweb.generated.tests.unit;

import com.prooweb.generated.system.application.process.runtime.port.in.ProcessRuntimeEngineUseCase;
import com.prooweb.generated.system.application.process.runtime.port.out.ProcessRuntimeStorePort;
import com.prooweb.generated.system.application.process.runtime.service.ProcessRuntimeEngineService;
import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeInstance;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class ProcessRuntimeEngineUT {
  @Test
  void shouldStartAndCompleteTaskForDeployedProcess() {
    ProcessRuntimeEngineUseCase useCase = new ProcessRuntimeEngineService(new InMemoryStore());

    List<ProcessRuntimeEngineUseCase.StartOption> startOptions = useCase.listStartOptions(
      new ProcessRuntimeEngineUseCase.StartOptionsQuery("alice", List.of("PROCESS_USER"))
    );
    assertThat(startOptions).isNotEmpty();

    ProcessRuntimeEngineUseCase.StartOption option = startOptions.get(0);
    ProcessRuntimeEngineUseCase.RuntimeInstanceView started = useCase.startInstance(
      new ProcessRuntimeEngineUseCase.StartCommand(
        option.modelKey(),
        option.versionNumber(),
        option.allowedStartActivities().isEmpty() ? null : option.allowedStartActivities().get(0),
        "alice",
        List.of("PROCESS_USER"),
        Map.of("amount", 1000)
      )
    );

    assertThat(started.instanceId()).isNotBlank();
    assertThat(started.tasks()).isNotEmpty();

    ProcessRuntimeEngineUseCase.RuntimeTaskView task = started.tasks().stream()
      .filter((entry) -> "PENDING".equals(entry.status()))
      .findFirst()
      .orElseThrow();

    ProcessRuntimeEngineUseCase.RuntimeTaskView completed = useCase.completeTask(
      new ProcessRuntimeEngineUseCase.CompleteTaskCommand(
        started.instanceId(),
        task.taskId(),
        "alice",
        List.of("PROCESS_USER"),
        Map.of("decision", "APPROVED")
      )
    );

    assertThat(completed.status()).isEqualTo("COMPLETED");
  }

  @Test
  void shouldAllowMonitorToAssignPendingTask() {
    ProcessRuntimeEngineUseCase useCase = new ProcessRuntimeEngineService(new InMemoryStore());
    ProcessRuntimeEngineUseCase.StartOption option = useCase.listStartOptions(
      new ProcessRuntimeEngineUseCase.StartOptionsQuery("alice", List.of("PROCESS_USER"))
    ).get(0);

    ProcessRuntimeEngineUseCase.RuntimeInstanceView started = useCase.startInstance(
      new ProcessRuntimeEngineUseCase.StartCommand(
        option.modelKey(),
        option.versionNumber(),
        option.allowedStartActivities().isEmpty() ? null : option.allowedStartActivities().get(0),
        "alice",
        List.of("PROCESS_USER"),
        Map.of("seed", "assignment-test")
      )
    );

    ProcessRuntimeEngineUseCase.RuntimeTaskView pending = started.tasks().stream()
      .filter((entry) -> "PENDING".equals(entry.status()))
      .findFirst()
      .orElseThrow();

    ProcessRuntimeEngineUseCase.RuntimeTaskView reassigned = useCase.assignTask(
      new ProcessRuntimeEngineUseCase.AssignTaskCommand(
        started.instanceId(),
        pending.taskId(),
        "manager",
        List.of("PROCESS_MONITOR"),
        "alice",
        true
      )
    );

    assertThat(reassigned.assignee()).isEqualTo("alice");
    assertThat(reassigned.assignmentStatus()).isEqualTo("ASSIGNED");
  }

  @Test
  void shouldRequireMonitorRoleForGovernanceActionsAndTrackAuditEvents() {
    ProcessRuntimeEngineUseCase useCase = new ProcessRuntimeEngineService(new InMemoryStore());
    ProcessRuntimeEngineUseCase.StartOption option = useCase.listStartOptions(
      new ProcessRuntimeEngineUseCase.StartOptionsQuery("alice", List.of("PROCESS_USER"))
    ).get(0);

    ProcessRuntimeEngineUseCase.RuntimeInstanceView started = useCase.startInstance(
      new ProcessRuntimeEngineUseCase.StartCommand(
        option.modelKey(),
        option.versionNumber(),
        option.allowedStartActivities().isEmpty() ? null : option.allowedStartActivities().get(0),
        "alice",
        List.of("PROCESS_USER"),
        Map.of("seed", "monitor-audit-test")
      )
    );

    assertThatThrownBy(() ->
      useCase.stopInstance(
        new ProcessRuntimeEngineUseCase.StopCommand(
          started.instanceId(),
          "alice",
          List.of("PROCESS_USER"),
          "not-allowed"
        )
      )
    ).isInstanceOf(IllegalStateException.class);

    ProcessRuntimeEngineUseCase.RuntimeInstanceView stopped = useCase.stopInstance(
      new ProcessRuntimeEngineUseCase.StopCommand(
        started.instanceId(),
        "manager",
        List.of("PROCESS_MONITOR"),
        "suspicious runtime drift"
      )
    );
    assertThat(stopped.status()).isEqualTo("STOPPED");

    ProcessRuntimeEngineUseCase.RuntimeInstanceView archived = useCase.archiveInstance(
      new ProcessRuntimeEngineUseCase.ArchiveCommand(
        started.instanceId(),
        "manager",
        List.of("PROCESS_MONITOR")
      )
    );
    assertThat(archived.status()).isEqualTo("ARCHIVED");

    List<ProcessRuntimeEngineUseCase.MonitorEventView> events = useCase.listMonitorEvents(
      new ProcessRuntimeEngineUseCase.MonitorEventsQuery(
        "manager",
        List.of("PROCESS_MONITOR"),
        started.instanceId(),
        "",
        20
      )
    );

    assertThat(events).isNotEmpty();
    assertThat(events).anyMatch((entry) -> "INSTANCE_STOP".equals(entry.actionType()));
    assertThat(events).anyMatch((entry) -> "INSTANCE_ARCHIVE".equals(entry.actionType()));
  }

  @Test
  void shouldReadAndUpdateUserPreferences() {
    ProcessRuntimeEngineUseCase useCase = new ProcessRuntimeEngineService(new InMemoryStore());

    ProcessRuntimeEngineUseCase.RuntimeUserPreferencesView current = useCase.readUserPreferences(
      new ProcessRuntimeEngineUseCase.UserPreferencesQuery("alice", List.of("PROCESS_USER"), null)
    );
    assertThat(current.userId()).isEqualTo("alice");

    ProcessRuntimeEngineUseCase.RuntimeUserPreferencesView updated = useCase.updateUserPreferences(
      new ProcessRuntimeEngineUseCase.UpdateUserPreferencesCommand(
        "alice",
        List.of("PROCESS_USER"),
        null,
        "Alice Cooper",
        "",
        "fr",
        "LIGHT",
        "IN_APP",
        true,
        "AUTO_AFTER_DELAY",
        30,
        true
      )
    );

    assertThat(updated.profileDisplayName()).isEqualTo("Alice Cooper");
    assertThat(updated.preferredLanguage()).isEqualTo("fr");
    assertThat(updated.automaticTaskPolicy()).isEqualTo("AUTO_AFTER_DELAY");
    assertThat(updated.automaticTaskDelaySeconds()).isEqualTo(30);
  }

  private static final class InMemoryStore implements ProcessRuntimeStorePort {
    private final Map<String, ProcessRuntimeInstance> byId = new HashMap<>();
    private final Map<String, Map<String, Object>> sharedDataByEntity = new HashMap<>();
    private final List<ProcessRuntimeStorePort.RuntimeMonitorEvent> monitorEvents = new ArrayList<>();
    private final Map<String, ProcessRuntimeStorePort.RuntimeUserPreferences> preferencesByUserId = new HashMap<>();
    private final List<ProcessRuntimeStorePort.RuntimeUserDescriptor> users = List.of(
      new ProcessRuntimeStorePort.RuntimeUserDescriptor("alice", List.of("PROCESS_USER"), "unit.operations", "manager"),
      new ProcessRuntimeStorePort.RuntimeUserDescriptor("manager", List.of("PROCESS_MONITOR", "PROCESS_USER"), "unit.operations", "admin"),
      new ProcessRuntimeStorePort.RuntimeUserDescriptor("admin", List.of("ADMINISTRATOR", "PROCESS_MONITOR"), "unit.executive", null)
    );
    private final ProcessRuntimeStorePort.RuntimeOrganizationSnapshot organizationSnapshot = new ProcessRuntimeStorePort.RuntimeOrganizationSnapshot(
      List.of(
        new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.executive", null, "admin", List.of("admin")),
        new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.operations", "unit.executive", "manager", List.of("alice", "manager"))
      )
    );

    private InMemoryStore() {
      preferencesByUserId.put(
        "alice",
        new ProcessRuntimeStorePort.RuntimeUserPreferences(
          "alice",
          "Alice",
          "",
          "en",
          "SYSTEM",
          "IN_APP_EMAIL",
          true,
          "MANUAL_TRIGGER",
          0,
          true
        )
      );
      preferencesByUserId.put(
        "manager",
        new ProcessRuntimeStorePort.RuntimeUserPreferences(
          "manager",
          "Manager",
          "",
          "en",
          "SYSTEM",
          "IN_APP_EMAIL",
          true,
          "AUTO_IMMEDIATE",
          0,
          true
        )
      );
    }

    @Override
    public List<ProcessRuntimeInstance> listInstances() {
      return new ArrayList<>(byId.values());
    }

    @Override
    public Optional<ProcessRuntimeInstance> findById(String instanceId) {
      return Optional.ofNullable(byId.get(instanceId));
    }

    @Override
    public void save(ProcessRuntimeInstance instance) {
      byId.put(instance.instanceId(), instance);
    }

    @Override
    public Map<String, Object> readSharedData(String entityKey) {
      return Map.copyOf(sharedDataByEntity.getOrDefault(entityKey, Map.of()));
    }

    @Override
    public void writeSharedData(String entityKey, Map<String, Object> values) {
      if (entityKey == null || entityKey.isBlank()) {
        return;
      }

      Map<String, Object> merged = new HashMap<>(sharedDataByEntity.getOrDefault(entityKey, Map.of()));
      if (values != null) {
        merged.putAll(values);
      }
      sharedDataByEntity.put(entityKey, merged);
    }

    @Override
    public List<String> listSharedDataEntityKeys() {
      return sharedDataByEntity.keySet().stream().sorted().toList();
    }

    @Override
    public void deleteSharedData(String entityKey) {
      if (entityKey == null || entityKey.isBlank()) {
        return;
      }
      sharedDataByEntity.remove(entityKey);
    }

    @Override
    public List<ProcessRuntimeStorePort.RuntimeUserDescriptor> listUsers() {
      return users;
    }

    @Override
    public ProcessRuntimeStorePort.RuntimeOrganizationSnapshot readOrganizationSnapshot() {
      return organizationSnapshot;
    }

    @Override
    public void appendMonitorEvent(ProcessRuntimeStorePort.RuntimeMonitorEvent event) {
      if (event == null) {
        return;
      }
      monitorEvents.add(
        new ProcessRuntimeStorePort.RuntimeMonitorEvent(
          event.eventId(),
          event.occurredAt() == null ? Instant.now() : event.occurredAt(),
          event.actionType(),
          event.actor(),
          event.actorRoleCodes() == null ? List.of() : List.copyOf(event.actorRoleCodes()),
          event.targetType(),
          event.targetId(),
          event.details(),
          event.forced()
        )
      );
    }

    @Override
    public List<ProcessRuntimeStorePort.RuntimeMonitorEvent> listMonitorEvents() {
      return List.copyOf(monitorEvents);
    }

    @Override
    public ProcessRuntimeStorePort.RuntimeUserPreferences readUserPreferences(String userId) {
      return preferencesByUserId.get(userId);
    }

    @Override
    public void saveUserPreferences(ProcessRuntimeStorePort.RuntimeUserPreferences preferences) {
      if (preferences == null || preferences.userId() == null || preferences.userId().isBlank()) {
        return;
      }
      preferencesByUserId.put(preferences.userId(), preferences);
    }
  }
}
