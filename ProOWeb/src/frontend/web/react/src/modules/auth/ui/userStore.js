const STORAGE_KEY = "prooweb_users";

const DEFAULT_USERS = [
  { username: "admin", password: "admin", role: "ADMINISTRATEUR,ADMINISTRATOR,PROCESS_MONITOR,CLIENT,GESTIONNAIRE_STOCK,GESTIONNAIRE_DE_STOCK,RESPONSABLE_ACHATS,SERVICE_COMMERCIAL,SERVICE_CLIENT" },
  { username: "yuri.client", password: "client123", role: "CLIENT" },
  { username: "yuri.commercial", password: "commercial123", role: "SERVICE_COMMERCIAL" },
  { username: "yuri.stock", password: "stock123", role: "GESTIONNAIRE_STOCK,GESTIONNAIRE_DE_STOCK" },
  { username: "yuri.achats", password: "achats123", role: "RESPONSABLE_ACHATS" },
  { username: "yuri.serviceclient", password: "service123", role: "SERVICE_CLIENT" },
];

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function writeStore(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function ensureStore() {
  let users = readStore();
  if (!users || users.length === 0) {
    users = [...DEFAULT_USERS];
    writeStore(users);
    return users;
  }
  const byUsername = new Map(users.map((user) => [user.username, user]));
  for (const defaultUser of DEFAULT_USERS) {
    const existing = byUsername.get(defaultUser.username);
    byUsername.set(defaultUser.username, existing ? { ...defaultUser, ...existing, role: defaultUser.role } : defaultUser);
  }
  users = Array.from(byUsername.values());
  writeStore(users);
  return users;
}

export function getUsers() {
  return ensureStore();
}

export function saveUser({ username, password, role }) {
  const users = ensureStore();
  const existing = users.findIndex(u => u.username === username);
  if (existing >= 0) {
    users[existing] = { username, password, role };
  } else {
    users.push({ username, password, role });
  }
  writeStore(users);
  return true;
}

export function deleteUser(username) {
  let users = ensureStore();
  users = users.filter(u => u.username !== username);
  writeStore(users);
  return true;
}

export function authenticate(username, password) {
  const users = ensureStore();
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return null;
  return { username: user.username, role: user.role };
}
