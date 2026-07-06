import coverage from "../fixtures/generated-bpmn-coverage.json";

const realStack = Cypress.env("REAL_STACK") === true || Cypress.env("REAL_STACK") === "true";
const suite = realStack ? describe : describe.skip;

function valueForField(fieldPath, step, scenarioId) {
  if (step.decision && fieldPath.endsWith(step.decision.variable)) {
    return String(step.decision.value);
  }
  if (/\.date[A-Z]/.test(fieldPath)) {
    return "2026-07-05T12:00:00Z";
  }
  if (/\.(?:total|quantite|seuil|montant|prix)/i.test(fieldPath)) {
    return "1";
  }
  if (/(?:Recevable|Disponible|Justifiee|Necessaire|Acceptee|Validee)$/.test(fieldPath)) {
    return "true";
  }
  return `e2e-${scenarioId}`;
}

function loginAndOpenRuntime() {
  cy.visit("/connexion");
  cy.get('input[autocomplete="username"]').type("admin");
  cy.get('input[autocomplete="current-password"]').type("admin");
  cy.contains("button", "Se connecter").click();
  cy.get('a[href="/processes"]').click();
  cy.contains("Process Runtime Workbench");
}

suite("Real browser/frontend/backend/PostgreSQL BPMN coverage", () => {
  for (const process of coverage.processes) {
    for (const scenario of process.scenarios) {
      it(`${scenario.scenarioId} executes its complete BPMN path on the real stack`, () => {
        cy.intercept("GET", "**/api/process-runtime/start-options*").as("startOptions");
        cy.intercept("POST", "**/api/process-runtime/instances/start").as("startInstance");
        cy.intercept("POST", "**/api/process-runtime/tasks/*/complete").as("completeTask");

        loginAndOpenRuntime();
        cy.wait("@startOptions").its("response.statusCode").should("eq", 200);
        cy.get('[data-testid="runtime-actor"]').clear().type(`e2e.${scenario.scenarioId}`);
        cy.get('[data-testid="runtime-roles"]').clear().type(
          "ADMINISTRATEUR,ADMINISTRATOR,PROCESS_MONITOR,CLIENT,GESTIONNAIRE_STOCK,GESTIONNAIRE_DE_STOCK,RESPONSABLE_ACHATS,SERVICE_COMMERCIAL,SERVICE_CLIENT",
        );
        cy.contains("button", "Refresh runtime snapshot").click();
        cy.wait("@startOptions").its("response.statusCode").should("eq", 200);
        cy.get('[data-testid="runtime-process"]').select(`${scenario.modelKey}::${scenario.versionNumber}`);
        cy.get('[data-testid="runtime-start-activity"]').select(scenario.startActivityId);
        cy.get('[data-testid="runtime-start-payload"]').clear().type(
          JSON.stringify({ seed: scenario.scenarioId }),
          { parseSpecialCharSequences: false },
        );
        cy.get('[data-testid="runtime-start"]').click();

        cy.wait("@startInstance").then((interception) => {
          expect(interception.response.statusCode).to.eq(200);
          const instanceId = interception.response.body.instance.instanceId;
          expect(instanceId).to.be.a("string").and.not.be.empty;

          for (const step of scenario.manualSteps) {
            const taskSelector = `[data-testid="runtime-task"][data-instance-id="${instanceId}"][data-activity-id="${step.activityId}"]`;
            cy.get(taskSelector, { timeout: 20000 }).should("be.visible").within(() => {
              cy.get('[data-testid="runtime-task-field"]').each(($field) => {
                const fieldPath = $field.attr("data-field-path");
                cy.wrap($field).clear().type(valueForField(fieldPath, step, scenario.scenarioId), {
                  parseSpecialCharSequences: false,
                });
              });
              const decisionPayload = step.decision
                ? { [`form.${step.decision.variable}`]: step.decision.value }
                : {};
              cy.root().parents("section.card").find('[data-testid="runtime-completion-payload"]')
                .clear().type(JSON.stringify(decisionPayload), { parseSpecialCharSequences: false });
              cy.get('[data-testid="runtime-complete-task"]').click();
            });
            cy.wait("@completeTask").its("response.statusCode").should("eq", 200);
          }

          cy.contains("Selected status:").parent().should("contain.text", "COMPLETED");
          cy.contains("INSTANCE_COMPLETED");
        });
      });
    }
  }
});
