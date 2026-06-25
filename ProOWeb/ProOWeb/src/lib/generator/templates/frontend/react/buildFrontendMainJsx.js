function buildFrontendMainJsx(options = {}) {
  const identityRoute = options.identityEnabled
    ? `\n            <Route path="identity" element={<IdentityAdminPanel />} />`
    : "";
  const authRoute = options.authEnabled
    ? `\n            <Route path="auth" element={<AuthenticationWorkbench />} />`
    : "";
  const sessionRoute = options.sessionSecurityEnabled
    ? `\n            <Route path="sessions" element={<SessionSecurityPanel />} />`
    : "";
  const orgRoute = options.organizationEnabled
    ? `\n            <Route path="organization" element={<OrganizationHierarchyPanel />} />`
    : "";
  const notifRoute = options.notificationsEnabled
    ? `\n            <Route path="notifications" element={<NotificationWorkflowPanel />} />`
    : "";
  const processRoute = options.processRuntimeEnabled
    ? `\n            <Route path="processes" element={<ProcessRuntimeWorkbench />} />`
    : "";

  const identityImport = options.identityEnabled
    ? `import { IdentityAdminPanel } from "./modules/identity/ui/IdentityAdminPanel";\n`
    : "";
  const authImport = options.authEnabled
    ? `import { AuthenticationWorkbench } from "./modules/auth/ui/AuthenticationWorkbench";\n`
    : "";
  const sessionImport = options.sessionSecurityEnabled
    ? `import { SessionSecurityPanel } from "./modules/session-security/ui/SessionSecurityPanel";\n`
    : "";
  const orgImport = options.organizationEnabled
    ? `import { OrganizationHierarchyPanel } from "./modules/organization/ui/OrganizationHierarchyPanel";\n`
    : "";
  const notifImport = options.notificationsEnabled
    ? `import { NotificationWorkflowPanel } from "./modules/notifications/ui/NotificationWorkflowPanel";\n`
    : "";
  const processImport = options.processRuntimeEnabled
    ? `import { ProcessRuntimeWorkbench } from "./modules/processes/ui/ProcessRuntimeWorkbench";\n`
    : "";

  const userManagementRoute = options.authEnabled
    ? `\n            <Route path="administration/utilisateurs" element={<UserManagement />} />`
    : "";

  const businessRoutes = options.processRuntimeEnabled
    ? `\n            <Route path="portail" element={<BusinessHub />} />
            <Route path="processus/:modelKey" element={<ProcessPageRouter />} />`
    : "";

  const authImportUserMgmt = options.authEnabled
    ? `import { UserManagement } from "./modules/auth/ui/UserManagement";\n`
    : "";

  return `import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./modules/auth/ui/AuthContext";
import { AppLayout } from "./shared/ui/AppLayout";
import { DashboardPage } from "./modules/system/ui/DashboardPage";
${identityImport}${authImport}${sessionImport}${orgImport}${notifImport}${processImport}${authImportUserMgmt}import { BusinessHub } from "./modules/processes/ui/BusinessHub";
import { BusinessLogin } from "./modules/processes/ui/BusinessLogin";
import { ProtectedRoute } from "./modules/processes/ui/ProtectedRoute";
import { ProcessPageRouter } from "./modules/processes/ui/ProcessPageRouter";
import "./shared/ui/app-shell.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="connexion" element={<BusinessLogin />} />
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />${identityRoute}${authRoute}${sessionRoute}${orgRoute}${notifRoute}${processRoute}
            <Route element={<ProtectedRoute />}>${userManagementRoute}${businessRoutes}
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
`;
}

module.exports = {
  buildFrontendMainJsx,
};
