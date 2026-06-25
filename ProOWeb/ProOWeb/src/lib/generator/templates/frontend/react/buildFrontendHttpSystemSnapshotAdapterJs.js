function buildFrontendHttpSystemSnapshotAdapterJs() {
  return `const FALLBACK_META = {
  siteTitle: "Demande de congé",
  backend: "springboot",
  database: "postgresql",
  swaggerEnabled: false,
  swaggerProfiles: [],
};

async function fetchJsonOrFallback(url, fallback, { signal } = {}) {
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      return fallback;
    }
    return await response.json();
  } catch (cause) {
    if (cause?.name === "AbortError") {
      throw cause;
    }
    return fallback;
  }
}

export function createHttpSystemSnapshotAdapter({ baseUrl = "" } = {}) {
  return async function loadSystemSnapshot({ signal } = {}) {
    const [meta, health] = await Promise.all([
      fetchJsonOrFallback(baseUrl + "/api/meta", FALLBACK_META, { signal }),
      fetchJsonOrFallback(baseUrl + "/api/system-health", { status: "DOWN" }, { signal }),
    ]);

    return { meta, health };
  };
}
`;
}

module.exports = {
  buildFrontendHttpSystemSnapshotAdapterJs,
};
