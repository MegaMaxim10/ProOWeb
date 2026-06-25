function buildFrontendProcessPageRouterJsx() {
  return `import { useMemo, Suspense, lazy } from "react";
import { useParams, Navigate } from "react-router-dom";
import { useAuth } from "../../auth/ui/AuthContext";
import { generatedProcessRegistry, findGeneratedProcessDescriptor } from "../generatedProcessRegistry";
import { generatedProcessPagesCatalog } from "../generatedProcessPagesCatalog";
import { getProcessIcon } from "./process-business-utils";

function parseRoles(raw) {
  return Array.from(new Set(String(raw || "").split(",").map(s => s.trim().toUpperCase()).filter(Boolean)));
}

export function ProcessPageRouter() {
  const { modelKey } = useParams();
  const { actor, roleCodes: authRoleCode } = useAuth();
  const roleCodes = useMemo(() => parseRoles(authRoleCode), [authRoleCode]);
  const processDef = useMemo(() => findGeneratedProcessDescriptor(modelKey), [modelKey]);

  const hasAccess = useMemo(() => {
    if (!processDef) return false;
    if (roleCodes.includes("ADMINISTRATEUR")) return true;
    return (processDef.laneRoles || []).some(lr => roleCodes.includes(lr.roleCode));
  }, [roleCodes, processDef]);

  if (!processDef) {
    return <Navigate to="/portail" replace />;
  }

  if (!hasAccess) {
    return <Navigate to="/portail" replace />;
  }

  const PageComponent = generatedProcessPagesCatalog[modelKey];
  if (!PageComponent) {
    return (
      <div className="bp-page">
        <div className="bp-page-header">
          <div className="bp-page-header-text">
            <h1>{getProcessIcon(modelKey)} {processDef.title || modelKey}</h1>
            <p>{processDef.description || "Interface de gestion du processus."}</p>
          </div>
        </div>
        <div className="bp-section">
          <p className="bp-subtitle">La page d\u00e9di\u00e9e \u00e0 ce processus n\u0027est pas encore disponible. Utilisez le poste de travail g\u00e9n\u00e9rique ci-dessous.</p>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={
      <div className="bp-page">
        <div className="bp-section" style={{ textAlign: "center", padding: "3rem" }}>
          <div className="bp-skeleton" style={{ width: "60%", margin: "0 auto 1rem" }} />
          <div className="bp-skeleton" style={{ width: "40%", margin: "0 auto" }} />
        </div>
      </div>
    }>
      <PageComponent />
    </Suspense>
  );
}
`;
}

module.exports = {
  buildFrontendProcessPageRouterJsx,
};
