import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../modules/auth/ui/AuthContext";

const NAV_ITEMS = [        { label: "Dashboard", path: "/", icon: "\u2302" },
        { label: "Identity & RBAC", path: "/identity", icon: "\u263A" },
        { label: "Authentication", path: "/auth", icon: "\u2602" },
        { label: "Sessions", path: "/sessions", icon: "\u2691" },
        { label: "Organization", path: "/organization", icon: "\u2603" },
        { label: "Notifications", path: "/notifications", icon: "\u2709" },
        { label: "Process Runtime", path: "/processes", icon: "\u2699" },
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
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
          {isAuthenticated ? (
            <NavLink
              to="/portail"
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
            >
              <span className="nav-icon">{String.fromCodePoint(0x1F3E2)}</span>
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
