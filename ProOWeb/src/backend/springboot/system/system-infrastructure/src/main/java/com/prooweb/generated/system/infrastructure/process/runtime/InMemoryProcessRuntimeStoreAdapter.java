package com.prooweb.generated.system.infrastructure.process.runtime;

import com.prooweb.generated.system.application.process.runtime.port.out.ProcessRuntimeStorePort;
import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeInstance;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import org.springframework.stereotype.Component;

@Component
public class InMemoryProcessRuntimeStoreAdapter implements ProcessRuntimeStorePort {
  private final Map<String, ProcessRuntimeInstance> byInstanceId = new ConcurrentHashMap<>();
  private final Map<String, Map<String, Object>> sharedDataByEntity = new ConcurrentHashMap<>();
  private final List<ProcessRuntimeStorePort.RuntimeMonitorEvent> monitorEvents = new CopyOnWriteArrayList<>();
  private final Map<String, ProcessRuntimeStorePort.RuntimeUserPreferences> userPreferencesByUserId = new ConcurrentHashMap<>();
  private final List<ProcessRuntimeStorePort.RuntimeUserDescriptor> users = List.of(
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.user", List.of("PROCESS_USER"), "unit.operations", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.supervisor", List.of("PROCESS_MONITOR", "PROCESS_USER"), "unit.operations", "runtime.admin"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.approverA", List.of("PROCESS_USER"), "unit.finance", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.approverB", List.of("PROCESS_USER"), "unit.finance", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.admin", List.of("ADMINISTRATOR", "PROCESS_MONITOR"), "unit.executive", null),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("yuri.client", List.of("CLIENT", "PROCESS_USER"), "unit.business", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("yuri.commercial", List.of("SERVICE_COMMERCIAL", "PROCESS_USER"), "unit.business", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("yuri.stock", List.of("GESTIONNAIRE_DE_STOCK", "GESTIONNAIRE_STOCK", "PROCESS_USER"), "unit.business", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("yuri.achats", List.of("RESPONSABLE_ACHATS", "PROCESS_USER"), "unit.business", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("yuri.serviceclient", List.of("SERVICE_CLIENT", "PROCESS_USER"), "unit.business", "runtime.supervisor")
  );
  private final ProcessRuntimeStorePort.RuntimeOrganizationSnapshot organizationSnapshot = new ProcessRuntimeStorePort.RuntimeOrganizationSnapshot(
    List.of(
      new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.executive", null, "runtime.admin", List.of("runtime.admin")),
      new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.operations", "unit.executive", "runtime.supervisor", List.of("runtime.user", "runtime.supervisor")),
      new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.finance", "unit.executive", "runtime.supervisor", List.of("runtime.approverA", "runtime.approverB")),
      new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.business", "unit.executive", "runtime.supervisor", List.of("yuri.client", "yuri.commercial", "yuri.stock", "yuri.achats", "yuri.serviceclient"))
    )
  );

  public InMemoryProcessRuntimeStoreAdapter() {
    registerDefaultPreference("runtime.user", "Runtime User", "en", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("runtime.supervisor", "Runtime Supervisor", "en", "SYSTEM", "IN_APP_EMAIL", true, "AUTO_IMMEDIATE", 0, true);
    registerDefaultPreference("runtime.approverA", "Runtime Approver A", "en", "SYSTEM", "IN_APP_EMAIL", true, "AUTO_AFTER_DELAY", 30, true);
    registerDefaultPreference("runtime.approverB", "Runtime Approver B", "en", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("runtime.admin", "Runtime Administrator", "en", "SYSTEM", "IN_APP_EMAIL", true, "AUTO_IMMEDIATE", 0, true);
    registerDefaultPreference("yuri.client", "Yuri Client", "fr", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("yuri.commercial", "Yuri Commercial", "fr", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("yuri.stock", "Yuri Stock", "fr", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("yuri.achats", "Yuri Achats", "fr", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("yuri.serviceclient", "Yuri Service Client", "fr", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
  }

  private void registerDefaultPreference(
      String userId,
      String displayName,
      String language,
      String theme,
      String channel,
      boolean notificationsEnabled,
      String automaticTaskPolicy,
      int automaticTaskDelaySeconds,
      boolean automaticTaskNotifyOnly) {
    userPreferencesByUserId.put(
      userId,
      new ProcessRuntimeStorePort.RuntimeUserPreferences(
        userId,
        displayName,
        "",
        language,
        theme,
        channel,
        notificationsEnabled,
        automaticTaskPolicy,
        automaticTaskDelaySeconds,
        automaticTaskNotifyOnly
      )
    );
  }

  @Override
  public List<ProcessRuntimeInstance> listInstances() {
    return new ArrayList<>(byInstanceId.values());
  }

  @Override
  public Optional<ProcessRuntimeInstance> findById(String instanceId) {
    return Optional.ofNullable(byInstanceId.get(instanceId));
  }

  @Override
  public void save(ProcessRuntimeInstance instance) {
    byInstanceId.put(instance.instanceId(), instance);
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

    sharedDataByEntity.compute(
      entityKey,
      (ignored, previous) -> {
        Map<String, Object> next = new HashMap<>(previous == null ? Map.of() : previous);
        if (values != null) {
          next.putAll(values);
        }
        return next;
      }
    );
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
    if (userId == null || userId.isBlank()) {
      return null;
    }
    return userPreferencesByUserId.get(userId);
  }

  @Override
  public void saveUserPreferences(ProcessRuntimeStorePort.RuntimeUserPreferences preferences) {
    if (preferences == null || preferences.userId() == null || preferences.userId().isBlank()) {
      return;
    }
    userPreferencesByUserId.put(
      preferences.userId(),
      new ProcessRuntimeStorePort.RuntimeUserPreferences(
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
      )
    );
  }
}
