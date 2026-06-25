import React from "react";

const GeneratedCommandeClientV1Page = React.lazy(() => import("./commande-client/GeneratedCommandeClientV1ProcessPage").then(module => ({ default: module.GeneratedCommandeClientV1ProcessPage })));
const GeneratedReapprovisionnementStockV1Page = React.lazy(() => import("./reapprovisionnement-stock/GeneratedReapprovisionnementStockV1ProcessPage").then(module => ({ default: module.GeneratedReapprovisionnementStockV1ProcessPage })));
const GeneratedReclamationProduitV1Page = React.lazy(() => import("./reclamation-produit/GeneratedReclamationProduitV1ProcessPage").then(module => ({ default: module.GeneratedReclamationProduitV1ProcessPage })));

export const generatedProcessPagesCatalog = Object.freeze({
  "commande-client": GeneratedCommandeClientV1Page,
  "reapprovisionnement-stock": GeneratedReapprovisionnementStockV1Page,
  "reclamation-produit": GeneratedReclamationProduitV1Page,
});
