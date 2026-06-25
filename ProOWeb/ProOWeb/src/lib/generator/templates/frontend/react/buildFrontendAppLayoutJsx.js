function buildFrontendAppLayoutJsx(options = {}) {
  const systemItem = `        { label: "Dashboard", path: "/", code: "DB" },`;
  const identityItem = options.identityEnabled
    ? `\n        { label: "Identity & RBAC", path: "/identity", code: "ID" },`
    : "";
  const authItem = options.authEnabled
    ? `\n        { label: "Authentication", path: "/auth", code: "AU" },`
    : "";
  const sessionItem = options.sessionSecurityEnabled
    ? `\n        { label: "Sessions", path: "/sessions", code: "SE" },`
    : "";
  const orgItem = options.organizationEnabled
    ? `\n        { label: "Organization", path: "/organization", code: "OR" },`
    : "";
  const notifItem = options.notificationsEnabled
    ? `\n        { label: "Notifications", path: "/notifications", code: "NO" },`
    : "";
  const processItem = options.processRuntimeEnabled
    ? `\n        { label: "Process Runtime", path: "/processes", code: "PR" },`
    : "";

  return `import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../modules/auth/ui/AuthContext";

const NAV_ITEMS = [${systemItem}${identityItem}${authItem}${sessionItem}${orgItem}${notifItem}${processItem}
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
`;
}

module.exports = {
  buildFrontendAppLayoutJsx,
};
