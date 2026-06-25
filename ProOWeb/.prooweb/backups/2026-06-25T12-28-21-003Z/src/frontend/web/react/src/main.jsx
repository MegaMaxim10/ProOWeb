import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./modules/auth/ui/AuthContext";
import { AppLayout } from "./shared/ui/AppLayout";
import { DashboardPage } from "./modules/system/ui/DashboardPage";
import { IdentityAdminPanel } from "./modules/identity/ui/IdentityAdminPanel";
import { AuthenticationWorkbench } from "./modules/auth/ui/AuthenticationWorkbench";
import { SessionSecurityPanel } from "./modules/session-security/ui/SessionSecurityPanel";
import { OrganizationHierarchyPanel } from "./modules/organization/ui/OrganizationHierarchyPanel";
import { NotificationWorkflowPanel } from "./modules/notifications/ui/NotificationWorkflowPanel";
import { ProcessRuntimeWorkbench } from "./modules/processes/ui/ProcessRuntimeWorkbench";
import { UserManagement } from "./modules/auth/ui/UserManagement";
import { BusinessHub } from "./modules/processes/ui/BusinessHub";
import { BusinessLogin } from "./modules/processes/ui/BusinessLogin";
import { ProtectedRoute } from "./modules/processes/ui/ProtectedRoute";
import { CommandeClientProcessPage } from "./modules/processes/ui/CommandeClientProcessPage";
import { ReapprovisionnementStockProcessPage } from "./modules/processes/ui/ReapprovisionnementStockProcessPage";
import { ReclamationProduitProcessPage } from "./modules/processes/ui/ReclamationProduitProcessPage";
import "./shared/ui/app-shell.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="connexion" element={<BusinessLogin />} />
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="identity" element={<IdentityAdminPanel />} />
            <Route path="auth" element={<AuthenticationWorkbench />} />
            <Route path="sessions" element={<SessionSecurityPanel />} />
            <Route path="organization" element={<OrganizationHierarchyPanel />} />
            <Route path="notifications" element={<NotificationWorkflowPanel />} />
            <Route path="processes" element={<ProcessRuntimeWorkbench />} />
            <Route element={<ProtectedRoute />}>
              <Route path="administration/utilisateurs" element={<UserManagement />} />
              <Route path="portail" element={<BusinessHub />} />
              <Route path="processus/commande-client" element={<CommandeClientProcessPage />} />
              <Route path="processus/reapprovisionnement-stock" element={<ReapprovisionnementStockProcessPage />} />
              <Route path="processus/reclamation-produit" element={<ReclamationProduitProcessPage />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
