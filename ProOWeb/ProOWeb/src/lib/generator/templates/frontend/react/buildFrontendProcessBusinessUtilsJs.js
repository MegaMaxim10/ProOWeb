function buildFrontendProcessBusinessUtilsJs() {
  return `import { generatedProcessLabelsCatalog } from "../runtime/generatedProcessLabels";

export function getFieldType(path) {
  if (/\\.date[A-Z]/.test(path)) return "date";
  if (/\\.(?:total|quantite|seuil|montant|prix)/.test(path)) return "number";
  return "text";
}

export function getLabel(path) {
  return generatedProcessLabelsCatalog[path] || path.replace("form.", "").replace(/\\./g, " ");
}

export function getProcessReference(modelKey, index = 0) {
  const keyMap = {
    "commande-client": "CC",
    "reapprovisionnement-stock": "RS",
    "reclamation-produit": "RP",
    "achat": "AC",
    "facture": "FA",
    "livraison": "LI",
    "qualite": "QA",
    "rh": "RH",
    "production": "PR",
  };
  if (keyMap[modelKey]) return keyMap[modelKey];
  const segments = String(modelKey || "")
    .split(/[-_\\s]+/)
    .map((part) => part.trim()[0])
    .filter(Boolean)
    .join("")
    .toUpperCase();
  return segments.slice(0, 3) || \`P$\{index + 1}\`;
}

export function getRoleDisplayName(roleCode) {
  const roles = {
    CLIENT: "Client",
    SERVICE_COMMERCIAL: "Service commercial",
    GESTIONNAIRE_DE_STOCK: "Gestionnaire de stock",
    RESPONSABLE_ACHATS: "Responsable achats",
    SERVICE_CLIENT: "Service client",
    ADMINISTRATEUR: "Administrateur",
    GESTIONNAIRE_STOCK: "Gestionnaire de stock",
    ADMINISTRATOR: "Administrateur",
    PROCESS_ACTOR: "Acteur",
  };
  return roles[roleCode] || roleCode;
}
`;
}

module.exports = {
  buildFrontendProcessBusinessUtilsJs,
};
