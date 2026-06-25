function buildFrontendDashboardPageJsx(options = {}) {
  const identityHint = options.identityEnabled
    ? '\n        <li><Link to="/identity">Identity &amp; RBAC</Link> — manage users, roles, and permissions</li>'
    : "";
  const authHint = options.authEnabled
    ? '\n        <li><Link to="/auth">Authentication</Link> — login, register, password reset, MFA</li>'
    : "";
  const sessionHint = options.sessionSecurityEnabled
    ? '\n        <li><Link to="/sessions">Sessions</Link> — monitor and revoke active sessions</li>'
    : "";
  const orgHint = options.organizationEnabled
    ? '\n        <li><Link to="/organization">Organization</Link> — manage hierarchy units and assignments</li>'
    : "";
  const notifHint = options.notificationsEnabled
    ? '\n        <li><Link to="/notifications">Notifications</Link> — dispatch and audit emails</li>'
    : "";
  const processHint = options.processRuntimeEnabled
    ? '\n        <li><Link to="/processes">Process Runtime</Link> — start, track, and complete process instances</li>'
    : "";

  return `import { Link } from "react-router-dom";
import { useState } from "react";
import { useSystemSnapshot } from "./useSystemSnapshot";
import { useAuth } from "../../auth/ui/AuthContext";

export function DashboardPage() {
  const { snapshot, loading, error, healthLabel } = useSystemSnapshot();
  const { actor, roleCodes, apiUsername, isAuthenticated, login, logout } = useAuth();
  const [authForm, setAuthForm] = useState(() => ({
    actor: actor || "",
    roles: roleCodes || "EMPLOYEE",
    username: apiUsername || actor || "",
    password: "",
  }));
  const [businessUserForm, setBusinessUserForm] = useState(() => ({
    displayName: "",
    email: "",
    username: "",
    password: "",
    roleCode: "EMPLOYEE",
  }));
  const [authError, setAuthError] = useState("");
  const [businessUserMessage, setBusinessUserMessage] = useState("");
  const [creatingBusinessUser, setCreatingBusinessUser] = useState(false);
  const meta = snapshot?.meta;

  function updateAuthField(field, value) {
    setAuthError("");
    setAuthForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function updateBusinessUserField(field, value) {
    setAuthError("");
    setBusinessUserMessage("");
    setBusinessUserForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function submitAuthentication(event) {
    event.preventDefault();
    const username = authForm.username || authForm.actor;
    if (!username.trim() || !authForm.password) {
      setAuthError("Saisissez un nom d'utilisateur API et un mot de passe avant de continuer.");
      return;
    }
    login({
      actor: authForm.actor,
      roles: authForm.roles,
      username,
      password: authForm.password,
    });
  }

  async function createBusinessUser(event) {
    event.preventDefault();
    setAuthError("");
    setBusinessUserMessage("");
    setCreatingBusinessUser(true);

    try {
      const response = await fetch("/api/auth/business-users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(businessUserForm),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(payload?.error || payload?.message || "Impossible de creer le compte metier.");
      }

      setBusinessUserMessage("Compte cree. Vous pouvez maintenant vous connecter avec ce compte.");
      setAuthForm({
        actor: businessUserForm.username,
        roles: businessUserForm.roleCode,
        username: businessUserForm.username,
        password: businessUserForm.password,
      });
    } catch (cause) {
      setAuthError(cause?.message || "Impossible de creer le compte metier.");
    } finally {
      setCreatingBusinessUser(false);
    }
  }

  return (
    <div className="dashboard-page">
      <section className="card welcome-card">
        <p className="eyebrow">ProOWeb generated project</p>
        <h1>{meta?.siteTitle || "Business Application"}</h1>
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

      {!isAuthenticated ? (
        <section className="card auth-card">
          <h2>Comptes metier</h2>
          <div className="auth-grid">
            <form className="auth-box auth-form" onSubmit={createBusinessUser}>
              <h3>Creer un compte</h3>
              <label>
                Nom complet
                <input
                  type="text"
                  value={businessUserForm.displayName}
                  onChange={(e) => updateBusinessUserField("displayName", e.target.value)}
                  placeholder="e.g. Alice Employe"
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={businessUserForm.email}
                  onChange={(e) => updateBusinessUserField("email", e.target.value)}
                  placeholder="alice@example.com"
                  required
                />
              </label>
              <label>
                Nom d'utilisateur
                <input
                  type="text"
                  value={businessUserForm.username}
                  onChange={(e) => updateBusinessUserField("username", e.target.value)}
                  placeholder="alice"
                  required
                />
              </label>
              <label>
                Mot de passe
                <input
                  type="password"
                  value={businessUserForm.password}
                  onChange={(e) => updateBusinessUserField("password", e.target.value)}
                  placeholder="Password123!"
                  required
                />
              </label>
              <label>
                Role metier
                <select
                  value={businessUserForm.roleCode}
                  onChange={(e) => updateBusinessUserField("roleCode", e.target.value)}
                >
                  <option value="EMPLOYEE">Employe</option>
                  <option value="MANAGER">Manager</option>
                </select>
              </label>
              <button type="submit" disabled={creatingBusinessUser}>
                {creatingBusinessUser ? "Creation..." : "Creer le compte"}
              </button>
              {businessUserMessage ? <p className="ok">{businessUserMessage}</p> : null}
            </form>

            <form className="auth-box auth-form" onSubmit={submitAuthentication}>
              <h3>Se connecter</h3>
              <label>
                Actor (username)
                <input
                  type="text"
                  value={authForm.actor}
                  onChange={(e) => updateAuthField("actor", e.target.value)}
                  placeholder="e.g. employee.user"
                />
              </label>
              <label>
                Role codes
                <input
                  type="text"
                  value={authForm.roles}
                  onChange={(e) => updateAuthField("roles", e.target.value)}
                  placeholder="e.g. EMPLOYEE"
                />
              </label>
              <label>
                API username
                <input
                  type="text"
                  value={authForm.username}
                  onChange={(e) => updateAuthField("username", e.target.value)}
                  placeholder="backend username"
                />
              </label>
              <label>
                API password
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => updateAuthField("password", e.target.value)}
                  placeholder="backend password"
                  required
                />
              </label>
              {authError ? <p className="error">{authError}</p> : null}
              <button type="submit">
                Se connecter
              </button>
            </form>
          </div>
        </section>
      ) : (
        <section className="card status-card">
          <h2>Authenticated as <strong>{actor}</strong></h2>
          <p>Roles: {roleCodes}</p>
          <button className="btn-logout" onClick={logout}>Logout</button>
        </section>
      )}

      <section className="card nav-card">
        <h2>Navigation</h2>
        <ul className="nav-links">${identityHint}${authHint}${sessionHint}${orgHint}${notifHint}${processHint}
        </ul>
      </section>
    </div>
  );
}
`;
}

module.exports = {
  buildFrontendDashboardPageJsx,
};
