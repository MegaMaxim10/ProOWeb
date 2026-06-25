import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../modules/auth/ui/AuthContext";

const NAV_ITEMS = [        { label: "Dashboard", path: "/", code: "DB" },
        { label: "Identity & RBAC", path: "/identity", code: "ID" },
        { label: "Authentication", path: "/auth", code: "AU" },
        { label: "Sessions", path: "/sessions", code: "SE" },
        { label: "Organization", path: "/organization", code: "OR" },
        { label: "Notifications", path: "/notifications", code: "NO" },
        { label: "Process Runtime", path: "/processes", code: "PR" },
];

export function AppLayout() {
  const { actor, isAuthenticated, logout } = useAuth();

  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <div className="sidebar-header">
          <h2>ProOWeb</h2>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
            >
              <span className="nav-code">{item.code}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
          {isAuthenticated ? (
            <NavLink
              to="/portail"
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
            >
              <span className="nav-code">PM</span>
              <span className="nav-label">Portail Métier</span>
            </NavLink>
          ) : null}
        </nav>
        <div className="sidebar-footer">
          {isAuthenticated ? (
            <div className="auth-info">
              <p className="auth-actor">{actor}</p>
              <button className="btn-logout" onClick={logout}>Logout</button>
            </div>
          ) : null}
        </div>
      </aside>
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}
