export const DEFAULT_SITE_TITLE = "Demande de congé";

export function createSystemSnapshot() {
  return {
    meta: {
      siteTitle: DEFAULT_SITE_TITLE,
      backend: "springboot",
      database: "postgresql",
      swaggerEnabled: false,
      swaggerProfiles: [],
    },
    health: {
      status: "unknown",
    },
  };
}
