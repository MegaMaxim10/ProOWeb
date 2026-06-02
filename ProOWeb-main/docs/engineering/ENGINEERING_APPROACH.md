# Approche d'ingenierie pour la suite de ProOWeb

## 1. Objectif du document

Ce document propose une approche d'ingenierie complete pour poursuivre le developpement de ProOWeb a partir de l'etat actuel du depot.

Il ne remplace pas les documents produit et architecture existants. Il les transforme en plan de travail concret: comment stabiliser l'existant, prioriser les prochaines fonctionnalites, livrer sans casser le generateur, et construire une trajectoire soutenable jusqu'a une version demonstrable et industrialisable.

## 2. Etat observe du projet

### 2.1 Structure actuelle

Le depot contient principalement:

- `ProOWeb/`: le code de l'editeur web et du generateur.
- `ProOWeb/src/server.js`: serveur Node.js HTTP natif expose sur `http://localhost:1755`.
- `ProOWeb/src/routes/app-router.js`: routage API et pages publiques.
- `ProOWeb/src/services/`: services applicatifs pour workspace et modelisation de processus.
- `ProOWeb/src/lib/`: noyau de generation, migration, workspace, gouvernance des templates et modelisation BPMN/process.
- `ProOWeb/public/`: interfaces wizard et dashboard, assets CSS/JS, Monaco et BPMN.io embarques.
- `docs/`: documentation produit, principes d'architecture et ADR.
- `scripts/dispatch.js`: delegue les commandes build/test/verify/start aux scripts generes apres initialisation du workspace.

Le depot courant ne contient pas encore de dossier `.prooweb` ni de code applicatif genere a la racine (`src/backend`, `src/frontend`, `deployment`, scripts generes). Il correspond donc a un etat d'editeur/generateur non initialise dans ce workspace local.

### 2.2 Capacites deja documentees et codees

Les documents et le code montrent que ProOWeb a deja une base importante:

- Wizard d'initialisation du workspace.
- Dashboard post-initialisation.
- Generation d'une application backend Spring Boot modulaire et frontend React/Vite.
- Manifest `.prooweb-managed.json` pour suivre les fichiers generes.
- Smart migration avec sauvegardes automatiques.
- Reconfiguration via `POST /api/reconfigure`.
- Feature packs configurables:
  - backend platform,
  - frontend React,
  - identity/RBAC,
  - auth flows,
  - external IAM,
  - session/device security,
  - organization hierarchy,
  - process modeling core,
  - notifications email,
  - database Liquibase,
  - BDD backend Cucumber,
  - E2E frontend Cypress,
  - mobile placeholder,
  - deployment Docker,
  - workspace scripts,
  - workspace README.
- Gouvernance des overrides de templates via `.prooweb/template-overrides*`.
- Modelisation de processus cote editeur:
  - catalogue de modeles,
  - versions,
  - specification `spec-v1`,
  - contrats runtime et data,
  - validation,
  - deployment/undeployment,
  - simulation,
  - promotion,
  - rollback,
  - historique undo/redo,
  - catalogue de taches automatiques.
- Interface dashboard avancee:
  - studio BPMN avec `bpmn-js`,
  - edition XML via Monaco,
  - panneaux process modeling,
  - reconfiguration,
  - template overrides,
  - workspace shell.

### 2.3 Contraintes techniques actuelles

- Le serveur est en Node.js CommonJS, sans framework web externe.
- Le routage est explicite et centralise dans `app-router.js`.
- Le generateur ecrit des fichiers manages, calcule leurs hash SHA-256 et applique des overrides deterministes.
- Les commandes `npm run compile`, `npm run test`, `npm run verify` dependent des scripts generes par le workspace. Elles ne peuvent pas valider grand-chose tant que le wizard n'a pas ete execute.
- Le code source genere n'est pas present dans ce workspace local, donc les prochains travaux doivent distinguer:
  - evolution de l'editeur/generateur,
  - validation sur un workspace genere de reference.

## 3. Principes directeurs pour la suite

### 3.1 Preserver le contrat central

ProOWeb doit rester un generateur source-owned: l'equipe garde le code genere, peut le modifier, et ProOWeb doit migrer/regenerer sans detruire les modifications.

Chaque fonctionnalite nouvelle doit donc repondre a trois questions:

1. Quel code source est genere?
2. Comment ce code est-il suivi, migre et sauvegarde?
3. Comment l'utilisateur comprend-il ce qui a ete cree, modifie, ignore ou sauvegarde?

### 3.2 Prioriser la verticalite

La suite doit eviter d'empiler des options non validees. Pour chaque increment, il faut livrer une tranche verticale:

- formulaire ou action dans ProOWeb,
- API editeur,
- generation backend/frontend,
- migration/reconfiguration,
- tests,
- documentation,
- scenario de demonstration.

### 3.3 Stabiliser avant d'elargir

Le projet a deja beaucoup de surface fonctionnelle. Le prochain effort doit d'abord rendre cette surface verifiable:

- un workspace de reference,
- des jeux de donnees/processus exemples,
- des tests automatiques,
- une procedure de verification reproductible,
- une matrice de compatibilite feature packs/profils.

## 4. Architecture cible de travail

### 4.1 Editeur ProOWeb

Responsabilites:

- guider la configuration du projet,
- stocker la configuration dans `.prooweb/workspace.json`,
- gerer les modeles de processus dans `.prooweb/process-models`,
- compiler les choix utilisateur en fichiers source,
- produire des rapports comprehensibles de generation, migration, deployment et promotion.

Regle d'ingenierie:

- garder les controllers fins,
- mettre les regles dans les services et `lib`,
- eviter de disperser les routes,
- versionner explicitement tout format persistant.

### 4.2 Generateur

Responsabilites:

- produire le backend, le frontend, le deploiement et les scripts,
- appliquer les feature packs,
- appliquer le package Java configurable,
- ecrire le manifest de fichiers manages,
- appliquer les overrides.

Regle d'ingenierie:

- chaque feature pack doit declarer ses dependances, ses fichiers generes, ses tests et ses impacts de migration;
- chaque template doit etre deterministe;
- chaque fichier genere doit avoir un owner/categorie utiles pour les rapports.

### 4.3 Application generee

Responsabilites:

- executer les workflows metier,
- fournir les APIs backend,
- exposer les ecrans utilisateur/admin,
- supporter les profils `dev`, `demo`, `test`, `preprod`, `prod`.

Regle d'ingenierie:

- backend strictement modulaire;
- frontend oriente workbench operationnel;
- tests et coverage generes avec le code;
- pas de dependance runtime inutile vers l'editeur ProOWeb.

## 5. Chantiers prioritaires

### Chantier A - Baseline executable et verification continue

Objectif: disposer d'une base demonstrable a tout moment.

Travaux:

- Creer un workspace de reference par le wizard.
- Generer une application exemple avec:
  - identity/RBAC,
  - auth flows,
  - organization hierarchy,
  - notifications,
  - Liquibase,
  - process modeling,
  - BDD backend et E2E frontend optionnels.
- Documenter les commandes exactes de lancement.
- Verifier que `npm run compile`, `npm run test`, `npm run verify` fonctionnent apres generation.
- Ajouter un scenario de reference de bout en bout.

Livrable attendu:

- une procedure `docs/engineering/REFERENCE_WORKSPACE.md`;
- un rapport de verification;
- une liste courte des defauts bloquants.

### Chantier B - Qualite du generateur et tests unitaires editeur

Objectif: tester le generateur avant meme de lancer l'application generee.

Travaux:

- Introduire un test runner JavaScript pour le code ProOWeb lui-meme.
- Tester les fonctions critiques:
  - normalisation workspace,
  - selection feature packs,
  - generation manifest,
  - package transform,
  - smart migration,
  - template overrides,
  - validation `spec-v1`,
  - runtime/data contract generation.
- Ajouter des snapshots textuels controles pour certains fichiers generes.

Livrable attendu:

- `npm test` doit tester l'editeur/generateur meme sans workspace initialise;
- les tests de l'application generee restent delegues aux scripts generes.

### Chantier C - Industrialisation process modeling

Objectif: rendre la modelisation de processus fiable pour une demonstration metier.

Travaux:

- Stabiliser le schema `spec-v1`.
- Definir un processus exemple officiel:
  - demande d'achat,
  - validation hierarchique,
  - notification,
  - tache automatique,
  - stockage de donnees d'instance et donnees partagees,
  - operations PROCESS_MONITOR.
- Renforcer la validation:
  - activites orphelines,
  - transitions manquantes,
  - roles inexistants,
  - mappings de donnees invalides,
  - handlers automatiques non resolus.
- Ameliorer le feedback dashboard avant deployment.

Livrable attendu:

- un processus exemple qui passe creation, validation, simulation, promotion, deploy, execution et rollback.

### Chantier D - Experience dashboard et ergonomie developpeur

Objectif: transformer l'interface en outil quotidien lisible.

Travaux:

- Rendre les rapports migration/deployment plus actionnables.
- Ajouter des etats vides utiles.
- Ajouter une navigation plus claire entre workspace, processus, data, templates et aide.
- Harmoniser les formulaires longs.
- Clarifier les erreurs API cote interface.

Livrable attendu:

- dashboard utilisable sans connaitre le code interne;
- moins de dependance a la console pour comprendre les erreurs.

### Chantier E - Gouvernance de migration et upgrades ProOWeb

Objectif: preparer l'evolution de ProOWeb sans casser les projets deja generes.

Travaux:

- Versionner les schemas persistants:
  - workspace config,
  - manifest,
  - process models,
  - automatic task catalog,
  - template overrides,
  - promotion artifacts.
- Ajouter des migrations internes de metadata.
- Produire un rapport d'upgrade ProOWeb distinct du rapport de regeneration applicative.
- Tester les cas:
  - fichier manage modifie manuellement,
  - fichier unmanaged sur chemin nouvellement manage,
  - feature pack ajoute,
  - feature pack retire,
  - override applique,
  - override ignore.

Livrable attendu:

- migration reproductible et auditable entre deux versions de ProOWeb.

## 6. Methode de livraison recommandee

### 6.1 Cadence

Travailler par increments courts de 1 a 2 semaines.

Chaque increment doit avoir:

- un objectif utilisateur clair;
- une tranche verticale;
- une demonstration locale;
- une verification automatique;
- une mise a jour documentation si le contrat change.

### 6.2 Definition of Done

Une fonctionnalite ProOWeb est terminee lorsque:

- l'API ou l'UI est implementee;
- la generation produit des fichiers coherents;
- le manifest trace les fichiers generes;
- la migration gere le cas enable/disable/reconfigure;
- un test couvre le comportement critique;
- le scenario est demonstrable;
- la documentation est mise a jour.

### 6.3 Strate de tests

Niveau 1: tests editeur/generateur

- rapides;
- executables sans workspace initialise;
- verifies a chaque changement.

Niveau 2: tests generation

- generer un workspace temporaire;
- verifier fichiers attendus, manifest, hash, package transform, overrides.

Niveau 3: tests application generee

- backend Maven unit/integration;
- frontend Vitest/Cypress;
- verification Docker/profils quand necessaire.

Niveau 4: tests scenario

- scenario metier complet sur processus exemple;
- promotion/rollback;
- migration avec conflits simules.

## 7. Backlog propose

### Priorite 1

- Ajouter une suite de tests pour ProOWeb lui-meme.
- Creer un workspace de reference et documenter son cycle build/test/verify.
- Ajouter un processus exemple officiel.
- Verifier la generation full mode sur un projet propre.
- Produire une matrice feature packs x artefacts generes x tests.

### Priorite 2

- Ameliorer les rapports dashboard de migration/deployment.
- Renforcer les validations process spec/data contract.
- Introduire des fixtures de migration.
- Documenter les schemas persistants.
- Ajouter des tests sur template overrides.

### Priorite 3

- Industrialiser la promotion pipeline avec preuves de tests et coverage.
- Stabiliser les operations PROCESS_MONITOR.
- Etendre l'experience utilisateur des settings et preferences.
- Preparer une version demonstrable pour soutenance ou evaluation projet.

## 8. Risques et mitigations

### Risque: surface fonctionnelle trop large

Mitigation:

- travailler par scenarios verticaux;
- refuser les fonctionnalites non demonstrables;
- maintenir une liste "apres MVP".

### Risque: generateur difficile a tester

Mitigation:

- separer generation pure, ecriture fichier et migration;
- utiliser des workspaces temporaires;
- comparer manifest et contenus attendus.

### Risque: migration destructive

Mitigation:

- sauvegarde obligatoire avant overwrite;
- rapport detaille;
- tests de conflits;
- interdiction de toucher les fichiers unmanaged.

### Risque: dashboard trop complexe

Mitigation:

- parcours utilisateur par role;
- etats vides clairs;
- actions groupees par intention;
- rapports lisibles avant details techniques.

### Risque: divergence documentation/code

Mitigation:

- relier chaque increment a un ADR, roadmap ou contrat;
- mettre a jour la documentation uniquement quand le contrat change;
- garder un document de reference workspace executable.

## 9. Prochaine sequence concrete

Sequence recommandee pour reprendre le developpement:

1. Lancer ProOWeb et initialiser un workspace de reference.
2. Generer l'application avec les feature packs par defaut.
3. Executer les commandes generees `compile`, `test`, `verify`.
4. Noter les erreurs bloquantes dans un rapport court.
5. Ajouter une suite de tests Node.js pour l'editeur/generateur.
6. Creer un processus exemple officiel et le deployer.
7. Corriger les defauts observes dans la generation et la validation.
8. Ameliorer le dashboard autour des rapports et erreurs.

## 10. Resultat attendu

La prochaine version utile de ProOWeb doit permettre de demontrer ceci, de bout en bout:

- un utilisateur initialise un projet;
- ProOWeb genere une application complete;
- l'utilisateur modele un processus;
- ProOWeb valide, simule, promeut et deploie ce processus;
- l'application generee expose les ecrans et APIs necessaires;
- une modification de configuration ou de template se migre avec rapport et sauvegarde;
- les tests prouvent que le comportement critique reste stable.

Cette trajectoire garde ProOWeb ambitieux, mais elle remet l'ingenierie au centre: preuve executable, generation deterministe, migration auditable, et experience utilisateur utilisable.
