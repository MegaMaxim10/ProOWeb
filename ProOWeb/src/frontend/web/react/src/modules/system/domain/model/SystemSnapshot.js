export const DEFAULT_SITE_TITLE = "E-commerce_Application";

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
