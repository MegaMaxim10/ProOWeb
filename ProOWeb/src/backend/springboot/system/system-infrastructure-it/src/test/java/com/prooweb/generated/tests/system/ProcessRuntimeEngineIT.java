package com.prooweb.generated.tests.system;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.prooweb.generated.app.ProowebApplication;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(
  classes = ProowebApplication.class,
  webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
  properties = {
    "spring.datasource.url=jdbc:h2:mem:prooweb-runtime-it;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver",
    "spring.datasource.username=sa",
    "spring.datasource.password=",
    "spring.jpa.hibernate.ddl-auto=create-drop"
  }
)
@AutoConfigureMockMvc
class ProcessRuntimeEngineIT {
  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private ObjectMapper objectMapper;

  @Test
  void shouldStartAndCompleteRuntimeTaskThroughApi() throws Exception {
    mockMvc.perform(
      get("/api/process-runtime/start-options")
        .queryParam("actor", "runtime.user")
        .queryParam("roles", "PROCESS_USER")
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.startOptions").isArray());

    MvcResult startResult = mockMvc.perform(
      post("/api/process-runtime/instances/start")
        .contentType(MediaType.APPLICATION_JSON)
        .content("""
          {
            "modelKey": "reclamation-produit",
            "versionNumber": 1,
            "actor": "runtime.user",
            "roleCodes": ["PROCESS_USER"],
            "initialPayload": {
              "seed": "runtime-test"
            }
          }
          """)
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.instance.instanceId").isNotEmpty())
      .andReturn();

    JsonNode startPayload = objectMapper.readTree(startResult.getResponse().getContentAsString());
    String instanceId = startPayload.path("instance").path("instanceId").asText();
    String taskId = startPayload.path("instance").path("tasks").get(0).path("taskId").asText();

    mockMvc.perform(
      get("/api/process-runtime/instances")
        .queryParam("actor", "runtime.user")
        .queryParam("roles", "PROCESS_USER")
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.instances").isArray());

    mockMvc.perform(
      get("/api/process-runtime/tasks")
        .queryParam("actor", "runtime.supervisor")
        .queryParam("roles", "PROCESS_MONITOR")
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.tasks").isArray())
      .andExpect(jsonPath("$.tasks[0].assignmentStatus").isNotEmpty())
      .andExpect(jsonPath("$.tasks[0].assignmentMode").isNotEmpty())
      .andExpect(jsonPath("$.tasks[0].assignmentStrategy").isNotEmpty());

    mockMvc.perform(
      post("/api/process-runtime/tasks/" + taskId + "/assign")
        .contentType(MediaType.APPLICATION_JSON)
        .content("""
          {
            "instanceId": "__INSTANCE_ID__",
            "actor": "runtime.supervisor",
            "roleCodes": ["PROCESS_MONITOR"],
            "assignee": "runtime.user",
            "force": true
          }
          """.replace("__INSTANCE_ID__", instanceId))
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.task.assignee").value("runtime.user"));

    mockMvc.perform(
      post("/api/process-runtime/tasks/" + taskId + "/complete")
        .contentType(MediaType.APPLICATION_JSON)
        .content("""
          {
            "instanceId": "__INSTANCE_ID__",
            "actor": "runtime.user",
            "roleCodes": ["PROCESS_USER"],
            "payload": {
              "decision": "APPROVED"
            }
          }
          """.replace("__INSTANCE_ID__", instanceId))
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.task.status").value("COMPLETED"));

    mockMvc.perform(
      get("/api/process-runtime/instances/" + instanceId + "/timeline")
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.timeline").isArray());

    MvcResult monitorStartResult = mockMvc.perform(
      post("/api/process-runtime/instances/start")
        .contentType(MediaType.APPLICATION_JSON)
        .content("""
          {
            "modelKey": "reclamation-produit",
            "versionNumber": 1,
            "actor": "runtime.user",
            "roleCodes": ["PROCESS_USER"],
            "initialPayload": {
              "seed": "monitor-run"
            }
          }
          """)
    )
      .andExpect(status().isOk())
      .andReturn();

    JsonNode monitorStartPayload = objectMapper.readTree(monitorStartResult.getResponse().getContentAsString());
    String monitorInstanceId = monitorStartPayload.path("instance").path("instanceId").asText();

    mockMvc.perform(
      post("/api/process-runtime/instances/" + monitorInstanceId + "/stop")
        .contentType(MediaType.APPLICATION_JSON)
        .content("""
          {
            "actor": "runtime.supervisor",
            "roleCodes": ["PROCESS_MONITOR"],
            "reason": "operator-stop"
          }
          """)
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.instance.status").value("STOPPED"));

    mockMvc.perform(
      post("/api/process-runtime/instances/" + monitorInstanceId + "/archive")
        .contentType(MediaType.APPLICATION_JSON)
        .content("""
          {
            "actor": "runtime.supervisor",
            "roleCodes": ["PROCESS_MONITOR"]
          }
          """)
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.instance.status").value("ARCHIVED"));

    mockMvc.perform(
      get("/api/process-runtime/monitor/events")
        .queryParam("actor", "runtime.supervisor")
        .queryParam("roles", "PROCESS_MONITOR")
        .queryParam("instanceId", monitorInstanceId)
        .queryParam("limit", "20")
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.events").isArray())
      .andExpect(jsonPath("$.events[0].actionType").isNotEmpty());

    mockMvc.perform(
      get("/api/process-runtime/preferences")
        .queryParam("actor", "runtime.user")
        .queryParam("roles", "PROCESS_USER")
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.preferences.userId").value("runtime.user"));

    mockMvc.perform(
      post("/api/process-runtime/preferences")
        .contentType(MediaType.APPLICATION_JSON)
        .content("""
          {
            "actor": "runtime.user",
            "roleCodes": ["PROCESS_USER"],
            "preferredLanguage": "fr",
            "preferredTheme": "LIGHT",
            "notificationChannel": "IN_APP",
            "notificationsEnabled": true,
            "automaticTaskPolicy": "AUTO_AFTER_DELAY",
            "automaticTaskDelaySeconds": 12,
            "automaticTaskNotifyOnly": true
          }
          """)
    )
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.preferences.preferredLanguage").value("fr"))
      .andExpect(jsonPath("$.preferences.automaticTaskPolicy").value("AUTO_AFTER_DELAY"))
      .andExpect(jsonPath("$.preferences.automaticTaskDelaySeconds").value(12));
  }
}
