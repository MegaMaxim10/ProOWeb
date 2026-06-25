import { generatedProcessLabelsCatalog } from "../runtime/generatedProcessLabels";

export function getFieldType(path) {
  if (/\.date[A-Z]/.test(path)) return "date";
  if (/\.(?:total|quantite|seuil|montant|prix)/.test(path)) return "number";
  return "text";
}

export function getLabel(path) {
  return generatedProcessLabelsCatalog[path] || path.replace("form.", "").replace(/\./g, " ");
}

export function getProcessIcon(modelKey, index = 0) {
  const icons = ["💰", "📦", "⚠️", "📋", "🔍", "🛠️", "🌐", "💡", "💼", "📈"];
  const keyMap = {
    "commande-client": "🛒",
    "reapprovisionnement-stock": "📦",
    "reclamation-produit": "⚠️",
    "achat": "💳",
    "facture": "📋",
    "livraison": "🚚",
    "qualite": "✅",
    "rh": "👥",
    "production": "🏭",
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
