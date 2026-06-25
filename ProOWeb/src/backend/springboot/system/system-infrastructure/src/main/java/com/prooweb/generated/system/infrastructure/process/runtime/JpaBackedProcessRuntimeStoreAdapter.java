package com.prooweb.generated.system.infrastructure.process.runtime;

import com.prooweb.generated.system.application.process.runtime.port.out.ProcessRuntimeStorePort;
import com.prooweb.generated.identity.infrastructure.persistence.IdentityUserJpaRepository;
import com.prooweb.generated.identity.infrastructure.persistence.entity.RoleEntity;
import com.prooweb.generated.identity.infrastructure.persistence.entity.UserAccountEntity;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedClientEntity;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedCommandeEntity;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedDemandereapprovisionnementEntity;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedProduitEntity;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedReclamationEntity;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedStockEntity;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository.SharedClientJpaRepository;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository.SharedCommandeJpaRepository;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository.SharedDemandereapprovisionnementJpaRepository;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository.SharedProduitJpaRepository;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository.SharedReclamationJpaRepository;
import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository.SharedStockJpaRepository;
import com.prooweb.generated.system.domain.process.runtime.ProcessRuntimeInstance;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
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
  private final IdentityUserJpaRepository identityUserJpaRepository;
  private final SharedClientJpaRepository sharedclientjparepository;
  private final SharedCommandeJpaRepository sharedcommandejparepository;
  private final SharedDemandereapprovisionnementJpaRepository shareddemandereapprovisionnementjparepository;
  private final SharedProduitJpaRepository sharedproduitjparepository;
  private final SharedReclamationJpaRepository sharedreclamationjparepository;
  private final SharedStockJpaRepository sharedstockjparepository;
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

  public JpaBackedProcessRuntimeStoreAdapter(
      ObjectMapper objectMapper,
      IdentityUserJpaRepository identityUserJpaRepository,
      SharedClientJpaRepository sharedclientjparepository,
      SharedCommandeJpaRepository sharedcommandejparepository,
      SharedDemandereapprovisionnementJpaRepository shareddemandereapprovisionnementjparepository,
      SharedProduitJpaRepository sharedproduitjparepository,
      SharedReclamationJpaRepository sharedreclamationjparepository,
      SharedStockJpaRepository sharedstockjparepository) {
    this.objectMapper = objectMapper;
    this.identityUserJpaRepository = identityUserJpaRepository;
    this.sharedclientjparepository = sharedclientjparepository;
    this.sharedcommandejparepository = sharedcommandejparepository;
    this.shareddemandereapprovisionnementjparepository = shareddemandereapprovisionnementjparepository;
    this.sharedproduitjparepository = sharedproduitjparepository;
    this.sharedreclamationjparepository = sharedreclamationjparepository;
    this.sharedstockjparepository = sharedstockjparepository;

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
    String normalized = normalizeEntityKey(entityKey);
    if (normalized == null) {
      return Map.of();
    }
    return switch (normalized) {
      case "client" -> sharedclientjparepository.findTopByOrderByIdDesc()
        .map((entity) -> {
          Map<String, Object> values = new HashMap<>();
          values.put("id", entity.getId());
          values.put("identite", entity.getIdentite());
          values.put("email", entity.getEmail());
          values.put("telephone", entity.getTelephone());
          return Map.copyOf(values);
        })
        .orElse(Map.of());
      case "commande" -> sharedcommandejparepository.findTopByOrderByIdDesc()
        .map((entity) -> {
          Map<String, Object> values = new HashMap<>();
          values.put("id", entity.getId());
          values.put("numero", entity.getNumero());
          values.put("statut", entity.getStatut());
          values.put("total", entity.getTotal());
          values.put("adresseLivraison", entity.getAdresselivraison());
          return Map.copyOf(values);
        })
        .orElse(Map.of());
      case "demandereapprovisionnement" -> shareddemandereapprovisionnementjparepository.findTopByOrderByIdDesc()
        .map((entity) -> {
          Map<String, Object> values = new HashMap<>();
          values.put("id", entity.getId());
          values.put("numero", entity.getNumero());
          values.put("quantiteDemandee", entity.getQuantitedemandee());
          values.put("statut", entity.getStatut());
          return Map.copyOf(values);
        })
        .orElse(Map.of());
      case "produit" -> sharedproduitjparepository.findTopByOrderByIdDesc()
        .map((entity) -> {
          Map<String, Object> values = new HashMap<>();
          values.put("id", entity.getId());
          values.put("reference", entity.getReference());
          values.put("designation", entity.getDesignation());
          values.put("prixUnitaire", entity.getPrixunitaire());
          values.put("categorie", entity.getCategorie());
          return Map.copyOf(values);
        })
        .orElse(Map.of());
      case "reclamation" -> sharedreclamationjparepository.findTopByOrderByIdDesc()
        .map((entity) -> {
          Map<String, Object> values = new HashMap<>();
          values.put("id", entity.getId());
          values.put("numero", entity.getNumero());
          values.put("motif", entity.getMotif());
          values.put("description", entity.getDescription());
          values.put("statut", entity.getStatut());
          return Map.copyOf(values);
        })
        .orElse(Map.of());
      case "stock" -> sharedstockjparepository.findTopByOrderByIdDesc()
        .map((entity) -> {
          Map<String, Object> values = new HashMap<>();
          values.put("id", entity.getId());
          values.put("referenceProduit", entity.getReferenceproduit());
          values.put("quantiteDisponible", entity.getQuantitedisponible());
          values.put("seuilAlerte", entity.getSeuilalerte());
          values.put("dateDernierMouvement", entity.getDatederniermouvement());
          return Map.copyOf(values);
        })
        .orElse(Map.of());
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
      case "client" -> {
        Long id = coerce(payload.get("id"), Long.class);
        SharedClientEntity entity = id == null
          ? new SharedClientEntity()
          : sharedclientjparepository.findById(id).orElseGet(SharedClientEntity::new);
        entity.setIdentite(coerce(payload.get("identite"), String.class));
        entity.setEmail(coerce(payload.get("email"), String.class));
        entity.setTelephone(coerce(payload.get("telephone"), String.class));
        
        sharedclientjparepository.save(entity);
      }
      case "commande" -> {
        Long id = coerce(payload.get("id"), Long.class);
        SharedCommandeEntity entity = id == null
          ? new SharedCommandeEntity()
          : sharedcommandejparepository.findById(id).orElseGet(SharedCommandeEntity::new);
        entity.setNumero(coerce(payload.get("numero"), String.class));
        entity.setStatut(coerce(payload.get("statut"), String.class));
        entity.setTotal(coerce(payload.get("total"), BigDecimal.class));
        entity.setAdresselivraison(coerce(payload.get("adresseLivraison"), String.class));
        
        sharedcommandejparepository.save(entity);
      }
      case "demandereapprovisionnement" -> {
        Long id = coerce(payload.get("id"), Long.class);
        SharedDemandereapprovisionnementEntity entity = id == null
          ? new SharedDemandereapprovisionnementEntity()
          : shareddemandereapprovisionnementjparepository.findById(id).orElseGet(SharedDemandereapprovisionnementEntity::new);
        entity.setNumero(coerce(payload.get("numero"), String.class));
        entity.setQuantitedemandee(coerce(payload.get("quantiteDemandee"), BigDecimal.class));
        entity.setStatut(coerce(payload.get("statut"), String.class));
        
        shareddemandereapprovisionnementjparepository.save(entity);
      }
      case "produit" -> {
        Long id = coerce(payload.get("id"), Long.class);
        SharedProduitEntity entity = id == null
          ? new SharedProduitEntity()
          : sharedproduitjparepository.findById(id).orElseGet(SharedProduitEntity::new);
        entity.setReference(coerce(payload.get("reference"), String.class));
        entity.setDesignation(coerce(payload.get("designation"), String.class));
        entity.setPrixunitaire(coerce(payload.get("prixUnitaire"), BigDecimal.class));
        entity.setCategorie(coerce(payload.get("categorie"), String.class));
        
        sharedproduitjparepository.save(entity);
      }
      case "reclamation" -> {
        Long id = coerce(payload.get("id"), Long.class);
        SharedReclamationEntity entity = id == null
          ? new SharedReclamationEntity()
          : sharedreclamationjparepository.findById(id).orElseGet(SharedReclamationEntity::new);
        entity.setNumero(coerce(payload.get("numero"), String.class));
        entity.setMotif(coerce(payload.get("motif"), String.class));
        entity.setDescription(coerce(payload.get("description"), String.class));
        entity.setStatut(coerce(payload.get("statut"), String.class));
        
        sharedreclamationjparepository.save(entity);
      }
      case "stock" -> {
        Long id = coerce(payload.get("id"), Long.class);
        SharedStockEntity entity = id == null
          ? new SharedStockEntity()
          : sharedstockjparepository.findById(id).orElseGet(SharedStockEntity::new);
        entity.setReferenceproduit(coerce(payload.get("referenceProduit"), String.class));
        entity.setQuantitedisponible(coerce(payload.get("quantiteDisponible"), BigDecimal.class));
        entity.setSeuilalerte(coerce(payload.get("seuilAlerte"), BigDecimal.class));
        entity.setDatederniermouvement(coerce(payload.get("dateDernierMouvement"), Instant.class));
        
        sharedstockjparepository.save(entity);
      }
      default -> {
      }
    }
  }

  @Override
  public List<String> listSharedDataEntityKeys() {
    List<String> keys = new ArrayList<>();
    if (sharedclientjparepository.count() > 0) {
      keys.add("client");
    }
    if (sharedcommandejparepository.count() > 0) {
      keys.add("commande");
    }
    if (shareddemandereapprovisionnementjparepository.count() > 0) {
      keys.add("demandereapprovisionnement");
    }
    if (sharedproduitjparepository.count() > 0) {
      keys.add("produit");
    }
    if (sharedreclamationjparepository.count() > 0) {
      keys.add("reclamation");
    }
    if (sharedstockjparepository.count() > 0) {
      keys.add("stock");
    }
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
      case "client" -> sharedclientjparepository.deleteAll();
      case "commande" -> sharedcommandejparepository.deleteAll();
      case "demandereapprovisionnement" -> shareddemandereapprovisionnementjparepository.deleteAll();
      case "produit" -> sharedproduitjparepository.deleteAll();
      case "reclamation" -> sharedreclamationjparepository.deleteAll();
      case "stock" -> sharedstockjparepository.deleteAll();
      default -> {
      }
    }
  }

  @Override
  public List<ProcessRuntimeStorePort.RuntimeUserDescriptor> listUsers() {
    Map<String, ProcessRuntimeStorePort.RuntimeUserDescriptor> descriptorsByUserId = new LinkedHashMap<>();
    for (ProcessRuntimeStorePort.RuntimeUserDescriptor user : users) {
      descriptorsByUserId.put(user.userId(), user);
    }
    identityUserJpaRepository.findAll().stream()
      .filter(UserAccountEntity::isActive)
      .filter((user) -> user.getUsername() != null && !user.getUsername().isBlank())
      .map(this::toRuntimeUserDescriptor)
      .forEach((user) -> descriptorsByUserId.put(user.userId(), user));
    return List.copyOf(descriptorsByUserId.values());
  }

  private ProcessRuntimeStorePort.RuntimeUserDescriptor toRuntimeUserDescriptor(UserAccountEntity user) {
    List<String> roleCodes = user.getRoles().stream()
      .filter(RoleEntity::isActive)
      .map(RoleEntity::getCode)
      .filter((code) -> code != null && !code.isBlank())
      .sorted()
      .toList();
    return new ProcessRuntimeStorePort.RuntimeUserDescriptor(user.getUsername(), roleCodes, null, null);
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
