# Generated Workspace

This workspace was generated and managed by ProOWeb.

## Project
- Title: E-commerce_Application
- Slug: e-commerce-application
- Base package: com.prooweb.generated
- Generated root: .

## Stack
- Backend: springboot
- Frontend (web): react
- Frontend (mobile): none
- Database: postgresql

## Generated architecture
- Backend: strict modular hexagonal architecture:
  - gateway (request orchestration),
  - kernel (kernel-domain, kernel-application, kernel-infrastructure),
  - common (common-domain, common-application, common-infrastructure),
  - system (system-domain, system-application, system-infrastructure),
  - composition module (e-commerce-application-application),
  - tests (test-support, vanilla-unit-tests/*-ut, *-it).
- Frontend: feature module system split into domain, application, infrastructure, ui.

## Backend options
- Swagger UI: enabled
- Swagger profiles: dev
- External IAM auth: disabled
- External IAM providers: none
- Session/device security: enabled
- Suspicious window (minutes): 30
- Max distinct devices in window: 3
- Organization hierarchy: enabled
- Default assignment strategy: SUPERVISOR_THEN_ANCESTORS
- Max hierarchy traversal depth: 8
- Notifications: enabled
- Notification sender: no-reply@prooweb.local
- Notification audit channel: enabled
- Liquibase: enabled
- Liquibase changelog path: classpath:db/changelog/db.changelog-master.yaml
- Liquibase contexts: baseline,reference-data
- ProOWeb process modeling workspace: enabled
- Process versioning strategy: LINEAR
- Max versions per model (editor catalog): 5
- Allow direct deployment from draft (editor action): disabled
- Backend BDD E2E (Cucumber): enabled
- Frontend E2E (Cypress): enabled

## Active feature packs
- backend-platform
- frontend-web-react
- identity-rbac
- auth-flows
- organization-hierarchy
- process-modeling-core
- notifications-email
- database-liquibase
- mobile-placeholder
- deployment-docker
- workspace-scripts
- workspace-readme
- session-device-security
- backend-cucumber-bdd
- frontend-cypress-e2e

## Workspace helper scripts (inside .)
- Windows: build-all.ps1, test-all.ps1, verify-all.ps1, start-profile.ps1
- Linux: build-all.sh, test-all.sh, verify-all.sh, start-profile.sh

## NPM shortcuts (from repository root)
- npm run compile
- npm test
- npm run verify
- npm run start:dev
- npm run start:demo
- npm run start:test
- npm run start:preprod
- npm run start:prod
