function buildFrontendCss() {

  return `:root {
  color-scheme: light;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: radial-gradient(circle at top right, #e9f4ff 0%, #f7fbff 42%, #ffffff 100%);
  color: #123;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
}

.app-shell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
}

.card {
  width: min(720px, 100%);
  background: #ffffff;
  border: 1px solid #cddceb;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 20px 45px rgba(13, 44, 77, 0.08);
}

.eyebrow {
  margin: 0;
  text-transform: uppercase;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  color: #355676;
}

h1 {
  margin: 0.75rem 0;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
}

.muted {
  color: #4b647c;
}

.ok {
  color: #0a7c2a;
  font-weight: 700;
}

.warn {
  color: #8c4c00;
  font-weight: 700;
}

.error {
  color: #b42318;
  font-weight: 600;
}

.identity-grid {
  margin-top: 1.25rem;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

.identity-box {
  border: 1px solid #d7e2ee;
  border-radius: 12px;
  background: #fbfdff;
  padding: 0.85rem;
}

.identity-box h3 {
  margin-top: 0;
}

.identity-box label {
  display: block;
  margin-bottom: 0.6rem;
  font-size: 0.92rem;
}

.inline-checkbox {
  display: flex !important;
  align-items: center;
  gap: 0.45rem;
}

.inline-checkbox input[type="checkbox"] {
  width: auto;
}

.identity-box input,
.identity-box select,
.identity-box textarea {
  width: 100%;
  border: 1px solid #c4d1de;
  border-radius: 8px;
  padding: 0.42rem 0.55rem;
  font-size: 0.95rem;
}

.identity-box textarea {
  resize: vertical;
}

.identity-box button {
  margin-top: 0.5rem;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  background: #165d95;
  color: #ffffff;
  cursor: pointer;
}

.identity-box button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.identity-form {
  display: grid;
  gap: 0.5rem;
}

.identity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.identity-list li {
  border: 1px solid #dce7f2;
  border-radius: 8px;
  padding: 0.55rem 0.65rem;
  display: grid;
  gap: 0.2rem;
}

.identity-list small {
  color: #556f87;
}

.assign-row {
  margin-top: 0.45rem;
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.assign-row select,
.assign-row input {
  flex: 1;
  min-width: 180px;
}

.auth-grid {
  margin-top: 1rem;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

.auth-box {
  border: 1px solid #d7e2ee;
  border-radius: 12px;
  background: #fbfdff;
  padding: 0.85rem;
}

.auth-box h3 {
  margin-top: 0;
}

.auth-form {
  display: grid;
  gap: 0.5rem;
}

.auth-form input,
.auth-form select {
  width: 100%;
  border: 1px solid #c4d1de;
  border-radius: 8px;
  padding: 0.42rem 0.55rem;
  font-size: 0.95rem;
  background: #ffffff;
}

.auth-form button {
  border: none;
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  background: #1d6f5f;
  color: #ffffff;
  cursor: pointer;
}

.auth-form button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.auth-result {
  margin-top: 0.85rem;
  border-radius: 10px;
  border: 1px solid #dce7f2;
  background: #f7fbff;
  padding: 0.75rem;
  overflow: auto;
}

.runtime-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.45rem;
}

.runtime-actions button {
  margin-top: 0;
}

.runtime-json {
  font-family: "Consolas", "Courier New", monospace;
}

.runtime-timeline {
  margin: 0.75rem 0 0;
  padding-left: 1.05rem;
  display: grid;
  gap: 0.45rem;
}

.runtime-form-grid {
  margin-top: 0.45rem;
  border: 1px solid #d7e2ee;
  border-radius: 8px;
  background: #f8fbff;
  padding: 0.55rem;
  display: grid;
  gap: 0.45rem;
}

.runtime-form-grid label {
  display: grid;
  gap: 0.25rem;
  font-size: 0.85rem;
}

.runtime-view-switch {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0.4rem 0 0.6rem;
}

.runtime-view-switch button {
  margin-top: 0;
  background: #dbe8f5;
  color: #15344f;
}

.runtime-view-switch button.is-active {
  background: #0f5f9a;
  color: #fff;
}

.monitor-event-list {
  list-style: none;
  margin: 0.75rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.6rem;
  max-height: 320px;
  overflow: auto;
}

.monitor-event-list li {
  border: 1px solid #dce7f2;
  border-radius: 8px;
  padding: 0.55rem 0.65rem;
  background: #ffffff;
  display: grid;
  gap: 0.2rem;
}

.monitor-event-list small {
  color: #556f87;
}

/* ─────────────── App Layout (sidebar + content) ─────────────── */

.app-layout {
  display: flex;
  min-height: 100vh;
}

.app-sidebar {
  width: 240px;
  background: #1a2a3a;
  color: #dce7f2;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 100;
}

.sidebar-header {
  padding: 1.25rem 1rem;
  border-bottom: 1px solid #2a3a4a;
}

.sidebar-header h2 {
  margin: 0;
  font-size: 1.1rem;
  color: #ffffff;
}

.sidebar-nav {
  flex: 1;
  padding: 0.75rem 0;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 1rem;
  color: #b0c4d8;
  text-decoration: none;
  font-size: 0.92rem;
  border-left: 3px solid transparent;
  transition: background 0.15s, color 0.15s;
}

.nav-item:hover {
  background: #223344;
  color: #ffffff;
}

.nav-item.active {
  background: #1e3348;
  color: #ffffff;
  border-left-color: #4a9eff;
}

.nav-code {
  width: 1.9rem;
  min-width: 1.9rem;
  border: 1px solid #40566c;
  border-radius: 6px;
  padding: 0.12rem 0;
  text-align: center;
  font-size: 0.66rem;
  font-weight: 700;
  line-height: 1.2;
  color: #d8e7f5;
}

.sidebar-footer {
  padding: 0.75rem 1rem;
  border-top: 1px solid #2a3a4a;
}

.auth-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.auth-actor {
  margin: 0;
  font-size: 0.82rem;
  color: #b0c4d8;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.btn-logout {
  background: transparent;
  border: 1px solid #4a5a6a;
  color: #dce7f2;
  border-radius: 6px;
  padding: 0.3rem 0.6rem;
  font-size: 0.78rem;
  cursor: pointer;
  white-space: nowrap;
}

.btn-logout:hover {
  background: #3a2a2a;
  border-color: #8a4a4a;
}

.app-content {
  flex: 1;
  margin-left: 240px;
  padding: 2rem;
  min-height: 100vh;
}

/* ─────────────── Dashboard Page ─────────────── */

.dashboard-page {
  display: grid;
  gap: 1.5rem;
}

.welcome-card h1 {
  margin: 0.75rem 0;
}

.auth-card h2,
.status-card h2,
.nav-card h2 {
  margin-top: 0;
}

.status-card .btn-logout {
  margin-top: 0.5rem;
}

.nav-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.nav-links li {
  padding: 0.4rem 0;
}

.nav-links a {
  color: #165d95;
  text-decoration: none;
  font-weight: 500;
}

.nav-links a:hover {
  text-decoration: underline;
}
`;
}

module.exports = {
  buildFrontendCss,
};
