package com.prooweb.generated.system.infrastructure.process.runtime;

import com.prooweb.generated.system.application.process.runtime.port.out.ProcessRuntimeStorePort;


import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeInstance;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Component;

@Primary
@Component
public class JpaBackedProcessRuntimeStoreAdapter implements ProcessRuntimeStorePort {
  private final Map<String, ProcessRuntimeInstance> byInstanceId = new ConcurrentHashMap<>();
  private final List<ProcessRuntimeStorePort.RuntimeMonitorEvent> monitorEvents = new CopyOnWriteArrayList<>();
  private final Map<String, ProcessRuntimeStorePort.RuntimeUserPreferences> userPreferencesByUserId = new ConcurrentHashMap<>();
  private final ObjectMapper objectMapper;

  private final List<ProcessRuntimeStorePort.RuntimeUserDescriptor> users = List.of(
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.user", List.of("PROCESS_USER"), "unit.operations", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.supervisor", List.of("PROCESS_MONITOR", "PROCESS_USER"), "unit.operations", "runtime.admin"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.approverA", List.of("PROCESS_USER"), "unit.finance", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.approverB", List.of("PROCESS_USER"), "unit.finance", "runtime.supervisor"),
    new ProcessRuntimeStorePort.RuntimeUserDescriptor("runtime.admin", List.of("ADMINISTRATOR", "PROCESS_MONITOR"), "unit.executive", null)
  );
  private final ProcessRuntimeStorePort.RuntimeOrganizationSnapshot organizationSnapshot = new ProcessRuntimeStorePort.RuntimeOrganizationSnapshot(
    List.of(
      new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.executive", null, "runtime.admin", List.of("runtime.admin")),
      new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.operations", "unit.executive", "runtime.supervisor", List.of("runtime.user", "runtime.supervisor")),
      new ProcessRuntimeStorePort.RuntimeOrganizationUnitDescriptor("unit.finance", "unit.executive", "runtime.supervisor", List.of("runtime.approverA", "runtime.approverB"))
    )
  );

  public JpaBackedProcessRuntimeStoreAdapter(
      ObjectMapper objectMapper) {
    this.objectMapper = objectMapper;

    registerDefaultPreference("runtime.user", "Runtime User", "en", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("runtime.supervisor", "Runtime Supervisor", "en", "SYSTEM", "IN_APP_EMAIL", true, "AUTO_IMMEDIATE", 0, true);
    registerDefaultPreference("runtime.approverA", "Runtime Approver A", "en", "SYSTEM", "IN_APP_EMAIL", true, "AUTO_AFTER_DELAY", 30, true);
    registerDefaultPreference("runtime.approverB", "Runtime Approver B", "en", "SYSTEM", "IN_APP_EMAIL", true, "MANUAL_TRIGGER", 0, true);
    registerDefaultPreference("runtime.admin", "Runtime Administrator", "en", "SYSTEM", "IN_APP_EMAIL", true, "AUTO_IMMEDIATE", 0, true);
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
    String normalized = normalizeEntityKey(entityKey);
    if (normalized == null) {
      return Map.of();
    }
    return switch (normalized) {
      default -> Map.of();
    };
  }

  @Override
  public void writeSharedData(String entityKey, Map<String, Object> values) {
    String normalized = normalizeEntityKey(entityKey);
    if (normalized == null) {
      return;
    }
    Map<String, Object> payload = values == null ? Map.of() : values;
    switch (normalized) {
      default -> {
      }
    }
  }

  @Override
  public List<String> listSharedDataEntityKeys() {
    List<String> keys = new ArrayList<>();

    keys.sort(String::compareTo);
    return keys;
  }

  @Override
  public void deleteSharedData(String entityKey) {
    String normalized = normalizeEntityKey(entityKey);
    if (normalized == null) {
      return;
    }
    switch (normalized) {
      default -> {
      }
    }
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

  private String normalizeEntityKey(String value) {
    if (value == null) {
      return null;
    }
    String normalized = value.trim().toLowerCase().replaceAll("[^a-z0-9._-]+", "-").replaceAll("^-+|-+$", "");
    return normalized.isBlank() ? null : normalized;
  }

  private <T> T coerce(Object raw, Class<T> targetType) {
    if (raw == null) {
      return null;
    }
    try {
      return objectMapper.convertValue(raw, targetType);
    } catch (IllegalArgumentException error) {
      return null;
    }
  }

  private String toJsonText(Object raw) {
    if (raw == null) {
      return null;
    }
    if (raw instanceof String text) {
      return text;
    }
    try {
      return objectMapper.writeValueAsString(raw);
    } catch (JsonProcessingException error) {
      return String.valueOf(raw);
    }
  }
}
