# Rapport de simulation ProOWeb - 2026-05-25

## 1. Contexte

Cette simulation a ete executee sur l'etat actuel du code ProOWeb, sans initialiser le workspace reel du depot.

Pour eviter de modifier le projet courant, le scenario a ete cree dans un dossier temporaire systeme via les modules internes:

- `ProOWeb/src/lib/process-modeling/catalog.js`
- `ProOWeb/src/lib/process-modeling/spec-v1.js`
- `ProOWeb/src/lib/process-modeling/promotion-pipeline.js`
- `ProOWeb/src/lib/process-modeling/automatic-task-catalog.js`

Le but etait de verifier ce que ProOWeb sait deja simuler aujourd'hui:

- creation d'un modele de processus;
- validation de la specification `spec-v1`;
- transition de version vers `VALIDATED`;
- simulation de la version;
- generation du resume runtime;
- generation du resume data;
- preview de timeline.

## 2. Scenario choisi

Scenario: demande d'achat simplifiee.

Le processus contient 4 activites:

1. `A` - saisie de la demande d'achat.
2. `B` - validation de la demande.
3. `C` - notification automatique.
4. `D` - archivage de la demande.

Les transitions BPMN directes sont:

- `A -> B`
- `B -> C`
- `C -> D`

Le scenario couvre:

- 3 activites manuelles;
- 1 activite automatique;
- 1 entite de donnees partagee;
- 1 source d'entree;
- 1 mapping d'entree;
- 1 mapping de sortie;
- 1 role de demarrage;
- 1 role de monitoring.

## 3. Preparation de la simulation

### Etape 1 - Creation d'un workspace temporaire

Un dossier temporaire a ete cree avec `fs.mkdtempSync`.

Objectif:

- isoler la simulation;
- ne pas creer de dossier `.prooweb` dans le workspace reel;
- ne pas generer d'application Spring Boot/React dans le depot courant.

Resultat:

- workspace temporaire cree avec succes;
- aucun fichier du depot principal n'a ete modifie par la simulation.

### Etape 2 - Chargement du catalogue de taches automatiques

Le catalogue a ete charge via:

- `readAutomaticTaskCatalog(rootDir, { includeSources: false })`
- `buildAutomaticTaskTypeLookup(catalog)`

Objectif:

- permettre la validation des activites automatiques;
- verifier que le type de tache automatique reference est connu.

Resultat:

- catalogue charge avec succes;
- l'activite automatique utilise `core.echo`;
- aucune erreur de catalogue n'a bloque la simulation.

### Etape 3 - Construction du BPMN

Le BPMN utilise dans la simulation contient uniquement les activites et les sequence flows entre activites.

Choix volontaire:

- la preview actuelle de simulation traverse proprement les transitions directes entre activites;
- un BPMN plus complet avec start/end events a montre un comportement bloquant lors d'un premier essai manuel;
- cette limite doit etre analysee avant d'en faire un scenario de reference officiel.

## 4. Specification fonctionnelle simulee

### Demarrage

Configuration:

- `startActivities`: `A`
- `startableByRoles`: `PROCESS_USER`
- `allowAutoStartWhenNoManualEntry`: `true`

Interpretation:

- le processus demarre sur l'activite `A`;
- un utilisateur avec le role `PROCESS_USER` peut initier l'instance.

### Monitoring

Configuration:

- `monitorRoles`: `PROCESS_MONITOR`

Interpretation:

- les operations de supervision sont reservees au role `PROCESS_MONITOR`.

### Donnees partagees

Entite modelisee:

- `purchase-request`

Champs:

- `requestId`
- `amount`
- `status`

Interpretation:

- la simulation reconnait une entite de donnees partagee;
- le contrat data produit un graphe de lineage minimal.

### Activites

Activite `A`:

- type: `MANUAL`
- strategie d'assignation: `ROLE_QUEUE`
- sortie: stockage `BOTH`
- mapping: `form.status -> shared.purchase-request.status`

Activite `B`:

- type: `MANUAL`
- strategie d'assignation: `ROLE_QUEUE`
- entree: `PROCESS_CONTEXT`
- mapping d'entree: `status -> form.status`

Activite `C`:

- type: `AUTOMATIC`
- strategie d'assignation: `ROLE_QUEUE`
- execution automatique: `core.echo`
- trigger: `IMMEDIATE`

Activite `D`:

- type: `MANUAL`
- strategie d'assignation: `ROLE_QUEUE`

## 5. Execution et resultats

### Etape 1 - Validation de la specification avant creation

Commande interne:

- `validateProcessSpecificationV1(specification, { bpmnXml, strict: true, automaticTaskTypesByKey })`

Resultat:

- valid: `true`
- erreurs: `0`
- warnings: `0`

Conclusion:

- la specification est acceptee par le validateur actuel;
- les activites BPMN correspondent bien aux activites declarees;
- les roles, types d'activites, mappings et references de donnees sont acceptes.

### Etape 2 - Creation du modele

Commande interne:

- `createProcessModel(rootDir, payload)`

Payload logique:

- `modelKey`: `sim-data`
- `title`: `Sim Data`
- `version`: `1`
- statut initial: `DRAFT`

Resultat:

- modele cree avec succes;
- version initiale creee;
- specification normalisee et stockee dans le catalogue temporaire.

### Etape 3 - Validation de la version

Commande interne:

- `transitionProcessModelVersion(rootDir, "sim-data", 1, "VALIDATED")`

Resultat:

- version `1` transitionnee vers `VALIDATED`;
- la simulation a ensuite ete executee sur une version validee.

### Etape 4 - Simulation de la version

Commande interne:

- `simulateProcessModelVersion({ rootDir, modelKey: "sim-data", versionNumber: 1 })`

Resultat global:

- outcome: `PASS`
- status: `VALIDATED`
- strictWarnings: `false`
- validation valid: `true`
- erreurs: `0`
- warnings: `0`

## 6. Resume runtime

Resultat runtime produit:

```json
{
  "activityCount": 4,
  "manualActivityCount": 3,
  "automaticActivityCount": 1,
  "transitionCount": 3,
  "startActivityCount": 1,
  "manualActivityIds": [
    "A",
    "B",
    "D"
  ],
  "automaticActivityIds": [
    "C"
  ],
  "startableRoleCount": 1,
  "monitorRoleCount": 1
}
```

Interpretation:

- le moteur detecte les 4 activites attendues;
- les 3 activites manuelles sont bien separees de l'activite automatique;
- les 3 transitions BPMN sont reconnues;
- le point d'entree est bien `A`;
- le role de monitoring est pris en compte.

## 7. Resume data

Resultat data produit:

```json
{
  "activityCount": 4,
  "inputSourceCount": 1,
  "inputMappingCount": 1,
  "outputMappingCount": 1,
  "lineageEdgeCount": 3,
  "sharedDataEntityCount": 1,
  "sharedDataRelationCount": 0,
  "modeledSharedDataEntityCount": 1,
  "inferredSharedDataEntityCount": 0,
  "warningCount": 0
}
```

Interpretation:

- le contrat data reconnait 1 source d'entree;
- 1 mapping d'entree est projete;
- 1 mapping de sortie est projete;
- le graphe de lineage contient 3 liens;
- l'entite partagee `purchase-request` est modelisee explicitement;
- aucune entite n'a ete inferee automatiquement;
- aucune alerte data n'a ete produite.

## 8. Timeline simulee

Timeline produite par le moteur:

```json
[
  {
    "step": 1,
    "marker": "INSTANCE_STARTED"
  },
  {
    "step": 2,
    "marker": "ACTIVITY_SIMULATED",
    "activityId": "A",
    "activityType": "MANUAL",
    "assignmentStrategy": "ROLE_QUEUE"
  },
  {
    "step": 3,
    "marker": "ACTIVITY_SIMULATED",
    "activityId": "B",
    "activityType": "MANUAL",
    "assignmentStrategy": "ROLE_QUEUE"
  },
  {
    "step": 4,
    "marker": "ACTIVITY_SIMULATED",
    "activityId": "C",
    "activityType": "AUTOMATIC",
    "assignmentStrategy": "ROLE_QUEUE"
  },
  {
    "step": 5,
    "marker": "ACTIVITY_SIMULATED",
    "activityId": "D",
    "activityType": "MANUAL",
    "assignmentStrategy": "ROLE_QUEUE"
  },
  {
    "step": 6,
    "marker": "INSTANCE_COMPLETED"
  }
]
```

Interpretation etape par etape:

1. `INSTANCE_STARTED`: l'instance demarre correctement.
2. `A`: la demande d'achat est saisie par un utilisateur.
3. `B`: la validation est atteinte apres la saisie.
4. `C`: la notification automatique est atteinte apres validation.
5. `D`: l'archivage est atteint apres notification.
6. `INSTANCE_COMPLETED`: le chemin complet est considere termine par la preview.

Resultats de parcours:

- entryActivities: `A`
- reachableActivityIds: `A`, `B`, `C`, `D`
- unreachableActivityIds: aucun
- timelineTruncated: `false`

## 9. Conclusion

La simulation montre que l'etat actuel de ProOWeb sait deja:

- creer un modele de processus dans le catalogue;
- valider une specification `spec-v1`;
- distinguer activites manuelles et automatiques;
- utiliser un catalogue de taches automatiques;
- construire un resume runtime;
- construire un resume data;
- calculer un ordre de parcours atteignable;
- produire une timeline de simulation lisible;
- detecter l'absence d'activites inaccessibles.

Le scenario simule passe avec le resultat `PASS`.

## 10. Limites observees

### Limite 1 - Simulation preview, pas execution applicative complete

La simulation actuelle est une preview editeur. Elle ne lance pas encore l'application Spring Boot/React generee et ne prouve pas l'execution reelle des handlers dans le runtime Java.

Pour une preuve bout en bout, il faudra enchainer:

- initialisation workspace;
- generation application;
- deployment du processus;
- lancement backend/frontend;
- execution via APIs runtime;
- verification des tests generes.

### Limite 2 - BPMN complet avec start/end events a investiguer

Un premier essai avec un BPMN plus complet contenant start event et end event a bloque lors de la simulation scriptable.

Le scenario stable utilise donc des transitions directes entre activites. C'est suffisant pour tester la preview actuelle, mais il faut ouvrir un chantier pour fiabiliser les BPMN complets:

- start event vers premiere activite;
- derniere activite vers end event;
- gateways;
- branches paralleles;
- boucles controlees.

### Limite 3 - Le workspace reel n'est pas initialise

Le depot actuel ne contient pas encore:

- `.prooweb/workspace.json`;
- `.prooweb-managed.json`;
- `src/backend/springboot`;
- `src/frontend/web/react`;
- `deployment/docker`;
- scripts generes `build-all`, `test-all`, `verify-all`.

La prochaine simulation devrait donc etre faite apres initialisation du workspace pour couvrir la generation et l'execution reelle.

## 11. Recommandation immediate

Prochaine etape recommandee:

1. Initialiser un workspace ProOWeb de reference.
2. Generer l'application avec les feature packs par defaut.
3. Rejouer ce scenario dans le dashboard.
4. Deployer le processus.
5. Executer les commandes `compile`, `test`, `verify`.
6. Comparer la preview editeur avec le comportement de l'application generee.

Cela permettra de passer d'une simulation moteur a une demonstration bout en bout.
