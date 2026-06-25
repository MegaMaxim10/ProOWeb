import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/ui/AuthContext";
import { generatedProcessRegistry } from "../generatedProcessRegistry";
import { getProcessReference, getRoleDisplayName } from "./process-business-utils";
import "./process-business.css";

function parseRoles(raw) {
  return Array.from(new Set(String(raw || "").split(",").map(s => s.trim().toUpperCase()).filter(Boolean)));
}

export function BusinessHub() {
  const navigate = useNavigate();
  const { actor, roleCodes: rawRoleCodes } = useAuth();
  const roleCodes = useMemo(() => parseRoles(rawRoleCodes), [rawRoleCodes]);

  const visibleProcesses = useMemo(() => {
    if (roleCodes.includes("ADMINISTRATEUR")) return generatedProcessRegistry;
    return generatedProcessRegistry.filter(proc =>
      (proc.laneRoles || []).some(lr => roleCodes.includes(lr.roleCode))
    );
  }, [roleCodes]);

  const statIconClass = (index) => {
    const classes = ["blue", "green", "amber", "red"];
    return classes[index % classes.length];
  };

  return (
    <div className="bp-hub">
      <div className="bp-hub-header">
        <h1>Portail Métier</h1>
        <p>Gérez les processus opérationnels liés à votre rôle.</p>
      </div>

      <div className="bp-hub-stats">
        <div className="bp-stat-card">
          <div className="bp-stat-icon blue">ACC</div>
          <div className="bp-stat-body">
            <h3>{visibleProcesses.length}</h3>
            <p>Processus accessibles</p>
          </div>
        </div>
        <div className="bp-stat-card">
          <div className="bp-stat-icon green">DEP</div>
          <div className="bp-stat-body">
            <h3>{visibleProcesses.filter(p => p.status === "DEPLOYED").length}</h3>
            <p>Processus déployés</p>
          </div>
        </div>
        <div className="bp-stat-card">
          <div className="bp-stat-icon amber">ROL</div>
          <div className="bp-stat-body">
            <h3>{roleCodes.length}</h3>
            <p>Votre rôle</p>
          </div>
        </div>
      </div>

      <div className="bp-cards">
        {visibleProcesses.map((proc, index) => (
          <div key={proc.modelKey} className="bp-card">
            <div className="bp-card-icon">{getProcessReference(proc.modelKey, index)}</div>
            <h2>{proc.title}</h2>
            <p>{proc.description}</p>
            <div className="bp-card-footer">
              <div className="bp-role-badges">
                {(proc.laneRoles || []).map((r) => (
                  <span key={r.roleCode} className="bp-role-badge">
                    {getRoleDisplayName(r.roleCode) || r.displayName}
                  </span>
                ))}
              </div>
              <button className="bp-btn-primary" onClick={() => navigate(`/processus/${proc.modelKey}`)}>
                Accéder
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
