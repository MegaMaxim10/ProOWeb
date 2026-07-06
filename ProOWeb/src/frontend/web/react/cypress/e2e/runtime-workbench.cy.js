describe("Generated runtime workbench", () => {
  it("renders the shell and process runtime settings panels", () => {
    cy.visit("/processes");
    cy.contains("Process Runtime Workbench");
    cy.contains("User settings");
    cy.contains("Credentials and MFA quick actions");
  });

  it("exposes runtime catalog section", () => {
    cy.visit("/processes");
    cy.contains("Runtime catalogs");
    cy.contains("Startable process entries:");
  });
});
