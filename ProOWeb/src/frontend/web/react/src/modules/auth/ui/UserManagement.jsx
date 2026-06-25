import { useState, useEffect, useCallback, useMemo } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { getUsers, saveUser, deleteUser } from "./userStore";
import "../../processes/ui/process-business.css";

function parseRoles(raw) {
  return Array.from(new Set(String(raw || "").split(",").map(s => s.trim().toUpperCase()).filter(Boolean)));
}

const ROLE_OPTIONS = [
  { value: "CLIENT", label: "Client" },
  { value: "SERVICE_COMMERCIAL", label: "Service commercial" },
  { value: "GESTIONNAIRE_STOCK,GESTIONNAIRE_DE_STOCK", label: "Gestionnaire de stock" },
  { value: "RESPONSABLE_ACHATS", label: "Responsable achats" },
  { value: "SERVICE_CLIENT", label: "Service client" },
  { value: "ADMINISTRATEUR", label: "Administrateur" },
];

export function UserManagement() {
  const { roleCodes: rawRoleCodes } = useAuth();
  const roleCodes = useMemo(() => parseRoles(rawRoleCodes), [rawRoleCodes]);

  if (!roleCodes.includes("ADMINISTRATEUR")) {
    return <Navigate to="/portail" replace />;
  }

  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CLIENT");
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState(null);

  const refresh = useCallback(() => setUsers(getUsers()), []);

  useEffect(() => { refresh(); }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setMsg({ type: "error", text: "Tous les champs sont requis." });
      return;
    }
    saveUser({ username: username.trim(), password, role });
    setMsg({ type: "success", text: editing ? "Utilisateur modifié." : "Utilisateur créé." });
    setUsername(""); setPassword(""); setRole("CLIENT"); setEditing(null);
    refresh();
    setTimeout(() => setMsg(null), 3000);
  }

  function handleEdit(u) {
    setUsername(u.username);
    setPassword(u.password);
    setRole(u.role);
    setEditing(u.username);
  }

  function handleDelete(username) {
    if (!window.confirm(`Supprimer l'utilisateur ${username} ?`)) return;
    deleteUser(username);
    setMsg({ type: "success", text: "Utilisateur supprimé." });
    refresh();
    setTimeout(() => setMsg(null), 3000);
  }

  return (
    <div className="bp-page">
      <h1>Gestion des utilisateurs</h1>
      <p className="subtitle">Créer et gérer les comptes des utilisateurs métier.</p>

      {msg && <div className={`bp-msg bp-msg-${msg.type}`}>{msg.text}</div>}

      <div className="bp-grid-2">
        <div className="bp-section">
          <h2>{editing ? "Modifier un utilisateur" : "Nouvel utilisateur"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="bp-field">
              <label>Nom d'utilisateur</label>
              <input value={username} onChange={e => setUsername(e.target.value)} placeholder="ex: jean.dupont" required />
            </div>
            <div className="bp-field">
              <label>Mot de passe</label>
              <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe" type="text" required />
            </div>
            <div className="bp-field">
              <label>Rôle</label>
              <select value={role} onChange={e => setRole(e.target.value)}>
                {ROLE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div className="bp-actions">
              <button className="bp-btn" type="submit">{editing ? "Enregistrer" : "Créer"}</button>
              {editing && (
                <button className="bp-btn bp-btn-outline" type="button" onClick={() => { setEditing(null); setUsername(""); setPassword(""); setRole("CLIENT"); }}>
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bp-section">
          <h2>Utilisateurs ({users.length})</h2>
          {users.length === 0 ? (
            <div className="bp-empty">Aucun utilisateur.</div>
          ) : (
            <ul className="bp-instance-list">
              {users.map(u => {
                const opt = ROLE_OPTIONS.find(r => r.value === u.role);
                return (
                  <li key={u.username} className="bp-instance-item">
                    <div>
                      <strong style={{ fontSize: ".9rem" }}>{u.username}</strong>
                      <span className="bp-role-badge" style={{ marginLeft: 8 }}>{opt ? opt.label : u.role}</span>
                    </div>
                    <div className="bp-actions">
                      <button className="bp-btn bp-btn-sm bp-btn-outline" onClick={() => handleEdit(u)}>Modifier</button>
                      <button className="bp-btn bp-btn-sm bp-btn-danger" onClick={() => handleDelete(u.username)}>Supprimer</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
