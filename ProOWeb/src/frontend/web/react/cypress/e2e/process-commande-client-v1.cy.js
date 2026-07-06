describe("Deployed process commande-client v1 business flow", () => {
  const modelKey = "commande-client";
  const versionNumber = 1;
  const happyPathActivityIds = ["UserTask_PasserCommande","UserTask_VerifierInfosCommande"];
  const activityTypeById = {
  "UserTask_AnnulerCommande": "MANUAL",
  "UserTask_ConfirmerCommandePreparee": "MANUAL",
  "UserTask_ConsulterConfirmation": "MANUAL",
  "UserTask_EnregistrerPreparation": "MANUAL",
  "UserTask_InformerClientAttente": "MANUAL",
  "UserTask_MarquerCommandeAttenteStock": "MANUAL",
  "UserTask_NotifierAnnulationClient": "MANUAL",
  "UserTask_PasserCommande": "MANUAL",
  "UserTask_PreparerCommande": "MANUAL",
  "UserTask_ValiderCommande": "MANUAL",
  "UserTask_VerifierDisponibiliteProduits": "MANUAL",
  "UserTask_VerifierInfosCommande": "MANUAL"
};
  const firstActivityId = "UserTask_PasserCommande";
  const actorId = "YuriRoos";
  const actorRole = "EMPLOYEE";

  let started = false;
  let instanceId = "prc-cypress-generated";
  let instanceStatus = "RUNNING";
  let timeline = [];
  let pendingTasks = [];
  let pathCursor = 0;

  function buildTask(activityId) {
    const activityType = String(activityTypeById[activityId] || "MANUAL").toUpperCase();
    return {
      taskId: "tsk-" + activityId + "-" + String(pathCursor),
      instanceId,
      activityId,
      assignee: actorId,
      activityType,
      assignmentStatus: "ASSIGNED",
      assignmentMode: "AUTOMATIC",
      assignmentStrategy: "ROLE_QUEUE",
      candidateRoles: [actorRole],
      manualAssignerRoles: ["PROCESS_MONITOR"],
      automaticTaskPolicy: activityType === "AUTOMATIC" ? "AUTO_IMMEDIATE" : "NONE",
    };
  }

  function advancePathUntilPendingOrCompleted() {
    while (pathCursor < happyPathActivityIds.length) {
      const activityId = happyPathActivityIds[pathCursor];
      const activityType = String(activityTypeById[activityId] || "MANUAL").toUpperCase();
      if (activityType === "AUTOMATIC") {
        timeline.push("AUTOMATIC_ACTIVITY_EXECUTED:" + activityId + ":AUTO_IMMEDIATE:" + actorId);
        pathCursor += 1;
        continue;
      }

      pendingTasks = [buildTask(activityId)];
      timeline.push("TASK_CREATED:" + activityId + ":" + actorId + ":AUTO_ASSIGNED_ROLE_QUEUE");
      return;
    }

    pendingTasks = [];
    instanceStatus = "COMPLETED";
    timeline.push("INSTANCE_COMPLETED");
  }

  function buildInstancePayload() {
    return {
      instanceId,
      modelKey,
      versionNumber,
      status: instanceStatus,
      startedBy: actorId,
      tasks: pendingTasks.map((task) => ({
        taskId: task.taskId,
        activityId: task.activityId,
        assignee: task.assignee,
        status: "PENDING",
      })),
    };
  }

  beforeEach(() => {
    started = false;
    instanceId = "prc-cypress-generated";
    instanceStatus = "RUNNING";
    timeline = [];
    pendingTasks = [];
    pathCursor = 0;

    cy.intercept("GET", "**/api/meta*", {
      statusCode: 200,
      body: {
        siteTitle: "Generated ProOWeb App",
        backend: "springboot",
        database: "postgresql",
        swaggerEnabled: true,
        swaggerProfiles: ["dev", "test"],
      },
    });

    cy.intercept("GET", "**/api/system-health*", {
      statusCode: 200,
      body: {
        status: "UP",
      },
    });

    cy.intercept("GET", "**/api/process-runtime/start-options*", {
      statusCode: 200,
      body: {
        startOptions: [
          {
            modelKey,
            versionNumber,
            allowedStartActivities: firstActivityId ? [firstActivityId] : [],
            startableByRoles: [actorRole],
          },
        ],
      },
    }).as("runtimeStartOptions");

    cy.intercept("GET", "**/api/process-runtime/tasks*", (request) => {
      request.reply({
        statusCode: 200,
        body: {
          tasks: started ? pendingTasks : [],
        },
      });
    });

    cy.intercept("GET", "**/api/process-runtime/instances/*/timeline*", (request) => {
      request.reply({
        statusCode: 200,
        body: {
          timeline: started ? timeline : [],
        },
      });
    });

    cy.intercept("GET", "**/api/process-runtime/instances/*", (request) => {
      request.reply({
        statusCode: 200,
        body: {
          instance: started
            ? buildInstancePayload()
            : null,
        },
      });
    });

    cy.intercept("GET", "**/api/process-runtime/instances*", (request) => {
      request.reply({
        statusCode: 200,
        body: {
          instances: started ? [buildInstancePayload()] : [],
        },
      });
    });

    cy.intercept("GET", "**/api/process-runtime/preferences*", {
      statusCode: 200,
      body: {
        preferences: {
          userId: actorId,
          profileDisplayName: "Process User",
          profilePhotoUrl: "",
          preferredLanguage: "en",
          preferredTheme: "SYSTEM",
          notificationChannel: "IN_APP_EMAIL",
          notificationsEnabled: true,
          automaticTaskPolicy: "MANUAL_TRIGGER",
          automaticTaskDelaySeconds: 0,
          automaticTaskNotifyOnly: true,
        },
      },
    });

    cy.intercept("GET", "**/api/process-runtime/monitor/events*", {
      statusCode: 200,
      body: {
        events: [],
      },
    });

    cy.intercept("POST", "**/api/process-runtime/instances/start", (request) => {
      started = true;
      instanceStatus = "RUNNING";
      timeline = ["INSTANCE_STARTED:" + actorId];
      pendingTasks = [];
      pathCursor = 0;
      advancePathUntilPendingOrCompleted();
      request.reply({
        statusCode: 200,
        body: {
          instance: buildInstancePayload(),
        },
      });
    });

    cy.intercept("POST", "**/api/process-runtime/tasks/*/assign", (request) => {
      const taskId = String(request.url.split("/tasks/")[1] || "").split("/")[0];
      pendingTasks = pendingTasks.map((task) =>
        task.taskId === taskId
          ? {
              ...task,
              assignee: String(request.body?.assignee || actorId),
            }
          : task,
      );
      request.reply({
        statusCode: 200,
        body: {
          task: pendingTasks[0] || null,
        },
      });
    });

    cy.intercept("POST", "**/api/process-runtime/tasks/*/complete", (request) => {
      const currentTask = pendingTasks[0] || null;
      if (currentTask) {
        timeline.push("TASK_COMPLETED:" + currentTask.activityId + ":" + actorId);
        pendingTasks = [];
        pathCursor += 1;
      }
      advancePathUntilPendingOrCompleted();

      request.reply({
        statusCode: 200,
        body: {
          task: currentTask
            ? {
                ...currentTask,
                status: "COMPLETED",
              }
            : null,
        },
      });
    });
  });

  it("executes a modeled business flow end to end on the generated runtime workbench", () => {
    cy.visit("/processes");
    cy.contains("Process Runtime Workbench");
    cy.contains("label", "Actor").find("input").clear().type(actorId);
    cy.contains("label", "Role codes (CSV)").find("input").clear().type(actorRole);
    cy.contains("button", "Refresh runtime snapshot").click();
    cy.wait("@runtimeStartOptions");
    cy.contains("button", "Start process instance", { timeout: 10000 }).should("not.be.disabled").click();

    const manualHappyPathSize = happyPathActivityIds.filter((activityId) =>
      String(activityTypeById[activityId] || "MANUAL").toUpperCase() !== "AUTOMATIC",
    ).length;

    for (let index = 0; index < manualHappyPathSize; index += 1) {
      cy.contains("button", "Complete task").should("be.enabled").click();
    }

    cy.contains("button", "Refresh runtime snapshot").click();
    cy.wait("@runtimeStartOptions");
    cy.contains("Selected status:");
    cy.contains("COMPLETED");
    cy.contains("INSTANCE_COMPLETED");
    happyPathActivityIds.forEach((activityId) => {
      cy.contains(activityId);
    });
  });
});
