import { useMemo } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../modules/auth/ui/AuthContext";

function parseRoles(raw) {
  return Array.from(new Set(String(raw || "").split(",").map(s => s.trim().toUpperCase()).filter(Boolean)));
}

const ALL_NAV_ITEMS = [
  { label: "Portail Métier", path: "/portail", icon: "\u269B", roles: null },
  { label: "Administration", path: "/administration/utilisateurs", icon: "\u2692", roles: ["ADMINISTRATEUR"] },
];

export function AppLayout() {
  const navigate = useNavigate();
  const { actor, isAuthenticated, logout, roleCodes: rawRoleCodes } = useAuth();
  const roleCodes = useMemo(() => parseRoles(rawRoleCodes), [rawRoleCodes]);

  const visibleItems = useMemo(() => {
    return ALL_NAV_ITEMS.filter(item => !item.roles || roleCodes.some(r => item.roles.includes(r)));
  }, [roleCodes]);

  return (
    <div className="app-layout">
      {isAuthenticated && (
        <aside className="app-sidebar">
          <div className="sidebar-header">
            <h2>ProOWeb</h2>
          </div>
          <nav className="sidebar-nav">
            {visibleItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-footer">
            <div className="auth-info">
              <p className="auth-actor">{actor}</p>
              <button className="btn-logout" onClick={() => { logout(); navigate("/connexion"); }}>Déconnexion</button>
            </div>
          </div>
        </aside>
      )}
      <main className={`app-content${!isAuthenticated ? ' app-content--full' : ''}`}>
        <Outlet />
      </main>
    </div>
  );
}
