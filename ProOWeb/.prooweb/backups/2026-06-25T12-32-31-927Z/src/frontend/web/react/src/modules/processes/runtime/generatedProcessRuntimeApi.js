const PROCESS_RUNTIME_API_ROOT = "/api/process-runtime";

let runtimeAuthorizationHeader = "";

export function configureProcessRuntimeApiAuth({ basicCredentials = "" } = {}) {
  runtimeAuthorizationHeader = basicCredentials ? "Basic " + basicCredentials : "";
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    method: options.method || "GET",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(runtimeAuthorizationHeader ? { Authorization: runtimeAuthorizationHeader } : {}),
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.error || ("Process runtime request failed: " + response.status));
  }

  return payload;
}

function buildBasicHeader(username, password) {
  const raw = String(username || "") + ":" + String(password || "");
  if (typeof globalThis.btoa !== "function") {
    throw new Error("Browser runtime does not support Base64 encoding.");
  }
  return "Basic " + globalThis.btoa(raw);
}

function requestJsonWithBasic(url, payload = {}, basicAuth = null) {
  const headers = basicAuth
    ? {
        Authorization: buildBasicHeader(basicAuth.username, basicAuth.password),
      }
    : {};
  return requestJson(url, {
    method: "POST",
    body: payload,
    headers,
  });
}

export function fetchProcessRuntimeStartOptions({ actor = "", roles = [] } = {}) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/start-options?" + query.toString());
}

export function startProcessRuntimeInstance(payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/instances/start", {
    method: "POST",
    body: payload,
  });
}

export function listProcessRuntimeTasks({ actor = "", roles = [] } = {}) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/tasks?" + query.toString());
}

export function listProcessRuntimeInstances({ actor = "", roles = [] } = {}) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/instances?" + query.toString());
}

export function completeProcessRuntimeTask(taskId, payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/tasks/" + encodeURIComponent(taskId) + "/complete", {
    method: "POST",
    body: payload,
  });
}

export function assignProcessRuntimeTask(taskId, payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/tasks/" + encodeURIComponent(taskId) + "/assign", {
    method: "POST",
    body: payload,
  });
}

export function readProcessRuntimeInstance(instanceId, { actor = "", roles = [] } = {}) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  return requestJson(
    PROCESS_RUNTIME_API_ROOT + "/instances/" + encodeURIComponent(instanceId) + "?" + query.toString(),
  );
}

export function readProcessRuntimeTimeline(instanceId) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/instances/" + encodeURIComponent(instanceId) + "/timeline");
}

export function listProcessRuntimeMonitorEvents(
  { actor = "", roles = [], instanceId = "", actionType = "", limit = 100 } = {},
) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  if (instanceId) {
    query.set("instanceId", instanceId);
  }
  if (actionType) {
    query.set("actionType", actionType);
  }
  if (limit) {
    query.set("limit", String(limit));
  }
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/monitor/events?" + query.toString());
}

export function readProcessRuntimeUserPreferences({ actor = "", roles = [], targetUserId = "" } = {}) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  if (targetUserId) {
    query.set("targetUserId", targetUserId);
  }
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/preferences?" + query.toString());
}

export function updateProcessRuntimeUserPreferences(payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/preferences", {
    method: "POST",
    body: payload,
  });
}

export function listProcessRuntimeSharedDataEntities({ actor = "", roles = [] } = {}) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/shared-data/entities?" + query.toString());
}

export function readProcessRuntimeSharedDataEntity(entityKey, { actor = "", roles = [] } = {}) {
  const query = new URLSearchParams();
  if (actor) {
    query.set("actor", actor);
  }
  for (const role of roles) {
    if (role) {
      query.append("roles", role);
    }
  }
  return requestJson(
    PROCESS_RUNTIME_API_ROOT + "/shared-data/entities/" + encodeURIComponent(entityKey) + "?" + query.toString(),
  );
}

export function upsertProcessRuntimeSharedDataEntity(entityKey, payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/shared-data/entities/" + encodeURIComponent(entityKey), {
    method: "POST",
    body: payload,
  });
}

export function deleteProcessRuntimeSharedDataEntity(entityKey, payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/shared-data/entities/" + encodeURIComponent(entityKey), {
    method: "DELETE",
    body: payload,
  });
}

export function setupOtpMfaWithBasicAuth({ username, password }) {
  return requestJsonWithBasic("/api/account/mfa/otp/setup", {}, { username, password });
}

export function setupTotpMfaWithBasicAuth({ username, password }) {
  return requestJsonWithBasic("/api/account/mfa/totp/setup", {}, { username, password });
}

export function requestPasswordReset(payload) {
  return requestJson("/api/auth/password-reset/request", {
    method: "POST",
    body: payload,
  });
}

export function confirmPasswordReset(payload) {
  return requestJson("/api/auth/password-reset/confirm", {
    method: "POST",
    body: payload,
  });
}

export function stopProcessRuntimeInstance(instanceId, payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/instances/" + encodeURIComponent(instanceId) + "/stop", {
    method: "POST",
    body: payload,
  });
}

export function archiveProcessRuntimeInstance(instanceId, payload) {
  return requestJson(PROCESS_RUNTIME_API_ROOT + "/instances/" + encodeURIComponent(instanceId) + "/archive", {
    method: "POST",
    body: payload,
  });
}
