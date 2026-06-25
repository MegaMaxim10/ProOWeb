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

export function getProcessIcon(modelKey, index = 0) {
  const icons = ["\ud83d\udcb0", "\ud83d\udce6", "\u26a0\ufe0f", "\ud83d\udccb", "\ud83d\udd0d", "\ud83d\udee0\ufe0f", "\ud83c\udf10", "\ud83d\udca1", "\ud83d\udcbc", "\ud83d\udcc8"];
  const keyMap = {
    "commande-client": "\ud83d\uded2",
    "reapprovisionnement-stock": "\ud83d\udce6",
    "reclamation-produit": "\u26a0\ufe0f",
    "achat": "\ud83d\udcb3",
    "facture": "\ud83d\udccb",
    "livraison": "\ud83d\ude9a",
    "qualite": "\u2705",
    "rh": "\ud83d\udc65",
    "production": "\ud83c\udfed",
  };
  return keyMap[modelKey] || icons[index % icons.length];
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
