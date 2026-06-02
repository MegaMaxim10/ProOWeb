import { useSystemSnapshot } from "./useSystemSnapshot";
import { IdentityAdminPanel } from "../../identity/ui/IdentityAdminPanel";

import { AuthenticationWorkbench } from "../../auth/ui/AuthenticationWorkbench";

import { SessionSecurityPanel } from "../../session-security/ui/SessionSecurityPanel";

import { OrganizationHierarchyPanel } from "../../organization/ui/OrganizationHierarchyPanel";

import { NotificationWorkflowPanel } from "../../notifications/ui/NotificationWorkflowPanel";

import { ProcessRuntimeWorkbench } from "../../processes/ui/ProcessRuntimeWorkbench";

export function ShellApp() {
  const { snapshot, loading, error, healthLabel } = useSystemSnapshot();
  const meta = snapshot?.meta;

  return (
    <main className="app-shell">
      <section className="card">
        <p className="eyebrow">ProOWeb generated project</p>
        <h1>{meta?.siteTitle}</h1>
        <p>
          Backend: <strong>{meta?.backend}</strong> | Database: <strong>{meta?.database}</strong>
        </p>

        {meta?.swaggerEnabled ? (
          <p>
            Swagger UI active on profiles: <strong>{(meta.swaggerProfiles || []).join(", ") || "-"}</strong>
          </p>
        ) : (
          <p>Swagger UI disabled.</p>
        )}

        {loading ? <p>Loading backend status...</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {!loading && !error ? (
          <p>
            Healthcheck: <span className={healthLabel === "UP" ? "ok" : "warn"}>{healthLabel}</span>
          </p>
        ) : null}
      </section>
      <IdentityAdminPanel />
      <AuthenticationWorkbench />
      <SessionSecurityPanel />
      <OrganizationHierarchyPanel />
      <NotificationWorkflowPanel />
      <ProcessRuntimeWorkbench />
    </main>
  );
}
