import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/ui/AuthContext";
import { authenticate } from "../../auth/ui/userStore";
import "./process-business.css";

export function BusinessLogin() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    navigate("/portail", { replace: true });
    return null;
  }

  function handleLogin(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Veuillez saisir votre identifiant et mot de passe.");
      return;
    }
    const user = authenticate(username.trim(), password);
    if (!user) {
      setError("Identifiant ou mot de passe incorrect.");
      return;
    }
    setError("");
    login({
      actor: user.username,
      roles: user.role,
      username: user.username,
      password: password,
    });
    navigate("/portail", { replace: true });
  }

  return (
    <div className="bp-login-page">
      <div className="bp-login-card">
        <div className="bp-login-header">
          <div className="bp-login-logo">🏢</div>
          <h1>Portail Métier</h1>
          <p>Connectez-vous avec votre compte utilisateur.</p>
        </div>

        {error && <div className="bp-msg bp-msg-err bp-login-err">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="bp-login-body">
            <div className="bp-field">
              <label>Nom d'utilisateur</label>
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="ex: yuri.client"
                autoFocus
                autoComplete="username"
              />
            </div>
            <div className="bp-field">
              <label>Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Mot de passe"
                autoComplete="current-password"
              />
            </div>
            <p className="bp-login-legend">
              Comptes disponibles : admin/admin, yuri.client/client123, yuri.commercial/commercial123, etc.
            </p>
          </div>
          <div className="bp-login-footer">
            <button className="bp-btn bp-btn-block" type="submit">
              Se connecter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
