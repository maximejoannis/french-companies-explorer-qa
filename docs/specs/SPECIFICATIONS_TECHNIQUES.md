# Spécifications techniques : French Companies Explorer

| Élément | Valeur |
|---|---|
| Version de l'application | 2.3.0 |
| Base analysée | Commit `78b8ec8` et évolutions 2.3.0 |
| Date | 27/12/2026 |
| Statut | Brouillon à valider |

> Les règles métier (`RG-…`) sont définies dans [SPECIFICATIONS_FONCTIONNELLES.md](SPECIFICATIONS_FONCTIONNELLES.md) et les écarts (`EC-nn`) dans [ECARTS_ET_QUESTIONS.md](ECARTS_ET_QUESTIONS.md). Les marqueurs de preuve ont le même sens dans les trois documents.

**Sommaire**

- [1. Vue d'ensemble](#1-vue-densemble)
- [2. Architecture](#2-architecture)
- [3. Flux principaux](#3-flux-principaux)
- [4. Contrats d'API](#4-contrats-dapi)
- [5. Résilience réseau](#5-résilience-réseau)
- [6. État et URL](#6-état-et-url)
- [7. Modèle de données](#7-modèle-de-données)
- [8. Persistance](#8-persistance)
- [9. Formats d'échange](#9-formats-déchange)
- [10. Sécurité](#10-sécurité)
- [11. PWA](#11-pwa)
- [12. Accessibilité et internationalisation](#12-accessibilité-et-internationalisation)
- [13. Labo QA](#13-labo-qa)
- [14. Testabilité](#14-testabilité)
- [15. Qualité, CI/CD et exploitation](#15-qualité-cicd-et-exploitation)
- [16. Décisions d'architecture](#16-décisions-darchitecture)
- [17. Constantes de référence](#17-constantes-de-référence)

## 1. Vue d'ensemble

L'application est un site statique. Tout le traitement a lieu dans le navigateur, qui appelle directement deux API publiques sans clé.

```mermaid
flowchart LR
  U["Navigateur"] -->|"fichiers statiques"| P["GitHub Pages"]
  U -->|"/search, /near_point"| R["API Recherche d'Entreprises"]
  U -->|"/communes"| G["API Découpage administratif"]
  U -->|"lecture et écriture"| L["localStorage"]
  U -->|"Labo QA"| S["sessionStorage"]
  U -->|"hors ligne"| C["Cache du service worker"]
```

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-ARCHI-01 | Aucune dépendance d'exécution : les paquets npm servent uniquement au développement | `package.json` | [Vérifié] |
| ET-ARCHI-02 | Aucun framework, bundler ni étape de compilation : le navigateur charge des modules ES natifs | `index.html` | [Vérifié] |
| ET-ARCHI-03 | L'application doit être servie en HTTP. L'ouverture par `file://` ne fonctionne pas | `README.md` | [Lu dans le code] |

## 2. Architecture

```mermaid
flowchart TD
  main["src/main.js : effets de bord"] --> app["src/app.js : init()"]
  main -. "?qa=1" .-> lab["src/qa-lab"]
  main --> pwa["src/pwa.js"]
  app --> ui["src/ui : vues, routeur, DOM"]
  app --> services["src/services : HTTP, API, stockage"]
  app --> state["src/state : store"]
  ui --> core["src/core : domaine pur"]
  services --> core
  sw["sw.js"] --> core
```

| Module | Rôle |
|---|---|
| `src/main.js` | Seul point d'entrée à effets de bord. Charge le Labo QA si besoin, appelle `init`, enregistre le service worker |
| `src/app.js` | Assemble l'application : stockage, langue, réseau, vues, écouteurs globaux |
| `src/config.js` | Adresses des API, limites, clés de stockage, listes de valeurs |
| `src/core/` | Règles métier pures : critères, URL, normalisation, tri, export, RGPD |
| `src/services/` | HTTP, clients d'API, stockage, presse-papiers, téléchargement |
| `src/state/store.js` | État observable unique |
| `src/ui/` | Construction du DOM, routeur, composants, vues |
| `src/locales/` | Dictionnaires français et anglais |
| `src/qa-lab/` | Simulation du réseau et du stockage, données fictives |

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-ARCHI-04 | `src/core/` n'importe ni l'interface, ni les services, ni l'état, et n'utilise ni DOM, ni réseau, ni stockage. ESLint bloque toute infraction | `eslint.config.js` | [Vérifié] |
| ET-ARCHI-05 | Fenêtre, transport HTTP, stockage, horloge, hasard, minuteurs et identifiants sont injectables dans `init` | `src/app.js`, `init` | [Vérifié] |
| ET-ARCHI-06 | `html[data-ready="true"]` est posé à la fin de `init`. Il signale que l'interface est prête, pas que les données sont chargées | `src/app.js`, `init` | [Vérifié] |

**Séquence de démarrage**

```mermaid
sequenceDiagram
  participant M as main.js
  participant Q as qa-lab
  participant A as app.js
  participant S as Stockage
  participant R as Routeur
  opt qa=1 dans l'URL
    M->>Q: import dynamique
    Q-->>M: transport et stockage simulés
  end
  M->>A: init(options)
  A->>S: migration v1, lecture validée
  A->>S: purge de l'historique expiré
  A->>R: start()
  R->>A: affichage de la vue de l'URL
  A->>A: data-ready = true
  M->>M: enregistrement du service worker
```

## 3. Flux principaux

### 3.1 Recherche avec commune à résoudre

```mermaid
sequenceDiagram
  actor U as Utilisateur
  participant V as Vue Recherche
  participant R as Routeur
  participant G as API Communes
  participant A as API Recherche
  U->>V: valide le formulaire
  V->>R: go(search, push)
  R->>V: show(state)
  V->>V: detectQueryType, validateCriteria
  opt commune sans code INSEE
    V->>G: /communes?nom=...
    G-->>V: code INSEE
  end
  V->>A: /search
  A-->>V: résultats
  V->>V: ignore la réponse si elle est obsolète
  V->>R: sync(URL)
  V-->>U: cartes, statistiques, pagination
```

### 3.2 Ouverture d'une fiche

```mermaid
sequenceDiagram
  participant V as Vue Fiche
  participant M as Cache mémoire
  participant A as API Recherche
  participant S as Favoris et comparaison
  V->>M: entreprise déjà reçue ?
  alt oui
    M-->>V: entreprise
  else non
    V->>A: /search?q=SIREN
    alt SIREN identique
      A-->>V: entreprise
    else erreur ou absence
      V->>S: instantané enregistré ?
      S-->>V: fiche partielle ou message
    end
  end
```

Conséquence : une fiche ouverte depuis des résultats affiche les établissements de cette recherche (10 au maximum), alors que la même fiche ouverte par son URL n'en reçoit aucun (RG-FICHE-12).

### 3.3 Actualisation des favoris

```mermaid
sequenceDiagram
  participant V as Vue Favoris
  participant A as API Recherche
  participant S as Stockage
  loop chaque favori, l'un après l'autre
    V->>A: /search?q=SIREN
    A-->>V: données fraîches
    V->>V: minimisation, comparaison avec l'instantané
  end
  V->>S: enregistrement en une fois
```

### 3.4 Export de toutes les pages

```mermaid
sequenceDiagram
  participant D as Fenêtre d'export
  participant A as API Recherche
  loop jusqu'à 20 pages de 25
    D->>A: /search?page=n et per_page=25
    A-->>D: résultats
  end
  D->>D: coupe à 500 lignes, construit le fichier
  D-->>D: téléchargement
```

## 4. Contrats d'API

### 4.1 Appels

| ID | Appel | Paramètres | Usage |
|---|---|---|---|
| ET-API-01 | `GET /search` | Voir 4.2 | Recherche, analyse, export |
| ET-API-02 | `GET /search` | `q=<siren>`, `per_page=1`, `limite_matching_etablissements=100` | Fiche, réponse de l'API, comparaison partagée, évolution financière, veille |
| ET-API-03 | `GET /search` | `q`, `per_page=5`, `minimal=true`, `include=siege` | Suggestions, sans relance |
| ET-API-04 | `GET /near_point` | `lat`, `long`, `radius`, `page`, `per_page=25`, `activite_principale`, `section_activite_principale` | Proximité |
| ET-API-05 | `GET /communes` | `nom`, `boost=population`, `fields=nom,code,codesPostaux,centre`, `limit=8` | Communes, une relance |

Sources : `src/services/companies-api.js` et `src/services/geo-api.js`. Preuve : [Vérifié].

### 4.2 Correspondance des critères de `/search`

| Critère | Paramètre d'API | Paramètre d'URL de l'application |
|---|---|---|
| `query` | `q` | `q` |
| `postalCode` | `code_postal` | `cp` |
| `city` | Aucun, converti en `cityCode` | `city` |
| `cityCode` | `code_commune` | `cityCode` |
| `status` | `etat_administratif` | `status` |
| `naf` | `activite_principale` | `naf` |
| `department` | `departement` | `department` |
| `region` | `region` | `region` |
| `workforce` | `tranche_effectif_salarie` | `workforce` |
| `category` | `categorie_entreprise` | `category` |
| `legalForm` | `nature_juridique` | `legal` |
| `section` | `section_activite_principale` | `section` |
| `labels` | Un paramètre `est_…=true` par label | `labels` |
| `revenueMin`, `revenueMax` | `ca_min`, `ca_max` | `caMin`, `caMax` |
| `netMin`, `netMax` | `resultat_net_min`, `resultat_net_max` | `netMin`, `netMax` |
| `personName` | `nom_personne` | `person` |
| `personFirstNames` | `prenoms_personne` | `firstNames` |
| `pageSize` | `per_page` | `size` |
| `sort` | Aucun, tri local | `sort` |
| page | `page` | `page` |

Sources : `src/core/criteria.js` (`toApiParams`) et `src/core/url-state.js` (`CRITERIA_PARAMS`).

### 4.3 Champs de réponse et tolérance

| Champ de l'API | Usage | Si absent |
|---|---|---|
| `results`, `total_results`, `total_pages` | Liste et pagination | Liste vide, total recalculé |
| `siren` | Identifiant | **Résultat écarté** |
| `nom_complet` | Nom | `nom_raison_sociale`, puis `nom`, puis « Entreprise sans nom » |
| `sigle`, `date_creation`, `categorie_entreprise`, `nature_juridique`, `tranche_effectif_salarie` | Fiche, cartes | « Non renseigné » |
| `activite_principale`, `section_activite_principale` | Activité | Code du siège, sinon « Non renseigné » |
| `libelle_activite_principale` | Libellé d'activité | Code seul. L'API réelle ne renvoie pas ce champ (EC-07) |
| `etat_administratif` | Statut | Statut du siège, sinon « Non renseigné » |
| `siege` | Adresse, SIRET, coordonnées | Champs vides |
| `matching_etablissements` | Établissements | Liste vide. Toujours vide pour une recherche par SIREN (RG-FICHE-12) |
| `dirigeants` | Dirigeants | « Aucun dirigeant publié. » |
| `finances` | Exercices | « Aucune donnée financière publiée. » |
| `complements` | Labels | « Aucun label déclaré. » |
| `tva` | Numéro de TVA | Calcul à partir du SIREN |
| `statut_diffusion` | Minimisation | Considéré comme non partiel |

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-API-06 | `normalizeCompany` renvoie toujours un objet complet, sans champ indéfini | `src/core/company.js`, `normalizeCompany` | [Vérifié] |
| ET-API-07 | `tva` est accepté sous forme de texte, de tableau ou d'objet. L'API réelle renvoie un tableau de textes au premier niveau | `src/core/company.js`, `vatFrom` | [Vérifié] sur une réponse réelle |
| ET-API-08 | Le numéro de TVA calculé suit la formule : clé = (12 + 3 × (SIREN mod 97)) mod 97 | `src/core/company.js`, `computeVatNumber` | [Vérifié] |

## 5. Résilience réseau

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-API-09 | Une tentative est interrompue après 8 000 ms (`timeoutMs`) | `src/services/http.js`, `createHttp` | [Vérifié] |
| ET-API-10 | Une erreur relançable déclenche 2 relances au maximum (`maxRetries`), soit 3 tentatives | `src/services/http.js`, `getJson` | [Vérifié] |
| ET-API-11 | L'attente vaut 400 ms (`retryBaseDelayMs`) × 2ⁿ, majorée de 0 à 50 % au hasard | `src/services/http.js`, `getJson` | [Vérifié] |
| ET-API-12 | Si une erreur 429 fournit `Retry-After`, en secondes ou en date, cette valeur remplace l'attente, plafonnée à 10 000 ms (`maxRetryAfterMs`) | `src/services/http.js`, `parseRetryAfter` | [Vérifié] |
| ET-API-13 | Les départs vers l'API Recherche sont espacés d'au moins 200 ms, soit 5 par seconde (`requestsPerSecond`), relances comprises. L'API Communes n'est pas limitée | `src/core/rate-limiter.js`, `createRateLimiter` | [Vérifié] |
| ET-API-14 | Une nouvelle recherche annule la précédente. Une annulation n'affiche aucune erreur | `src/ui/views/search.js`, `run` | [Vérifié] |

| Type d'erreur (`HttpErrorKind`) | Cause | Relance | Clé du message |
|---|---|---|---|
| `validation` | 400, 422 | Non | `error.validation` |
| `not-found` | 404 | Non | `error.not-found` |
| `rate-limit` | 429 | Oui | `error.rate-limit` |
| `server` | 500 et plus | Oui | `error.server` |
| `network` | Échec de connexion | Oui | `error.network` |
| `timeout` | Délai dépassé | Oui | `error.timeout` |
| `invalid-response` | JSON illisible | Non | `error.invalid-response` |
| `http` | Autre code | Non | `error.http` |

Exceptions au nombre de relances : 0 pour les suggestions d'entreprises et le test des API, 1 pour les communes.

## 6. État et URL

### 6.1 Store

| Clé | Contenu | Persistée |
|---|---|---|
| `prefs` | Préférences | Oui |
| `favorites`, `favoriteMeta` | Favoris, notes et tags | Oui |
| `compare` | Instantanés comparés | Oui |
| `history`, `saved` | Historique, recherches sauvegardées | Oui |
| `exercises` | Identifiants des exercices terminés | Oui |
| `search` | Statut, type d'erreur, critères, page, entreprises, total, nombre de pages | Non |

Un cache mémoire séparé garde les entreprises reçues pendant la session (`companyCache` dans `src/app.js`).

### 6.2 Paramètres d'URL

| Paramètre | Type | Valeurs admises | Défaut | Vues |
|---|---|---|---|---|
| `view` | Texte | `home`, `search`, `detail`, `favorites`, `compare`, `history`, `nearby`, `about`, `privacy`, `exercises`, `accessibility` | `search` si `q` existe, sinon `home` | Toutes |
| `lang` | Texte | `fr`, `en` | Préférence, sinon `fr` | Toutes |
| `q` | Texte | 200 caractères lus, 100 acceptés | Vide | Recherche, fiche |
| `cp`, `city`, `cityCode`, `naf`, `department`, `region`, `workforce`, `status`, `category`, `legal`, `section`, `caMin`, `caMax`, `netMin`, `netMax`, `person`, `firstNames` | Texte | Voir RG-FILT-01 à RG-FILT-12 | Vide | Recherche, fiche |
| `labels` | Liste | Labels filtrables séparés par des virgules | Vide | Recherche, fiche |
| `size` | Entier | 10, 20, 25 | 20 | Recherche, fiche |
| `sort` | Texte | `relevance`, `name-asc`, `name-desc`, `creation-newest`, `creation-oldest`, `status`, `distance` | `relevance` | Recherche, fiche |
| `page` | Entier | 1 et plus | 1 | Recherche |
| `siren` | Texte | 9 chiffres | Aucun, retour à la recherche ou à l'accueil | Fiche |
| `sirens` | Liste | 3 SIREN distincts au maximum | Vide | Comparaison |
| `lat`, `lon` | Nombre | -90 à 90, -180 à 180 | Aucun | Proximité |
| `radius` | Entier | 1 à 50 | 5 | Proximité |
| `nnaf`, `nsection` | Texte | Code NAF, lettre A à U | Vide | Proximité |
| `place` | Texte | 80 caractères | Vide | Proximité |
| `qa` | Entier | `1` | Inactif | Toutes |
| `qaScenario`, `qaLatency`, `qaStorage` | Texte, entier, texte | Voir section 13 | `none`, `0`, `normal` | Toutes |

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-ARCHI-07 | L'URL est la source de vérité de la navigation. Une action de l'utilisateur crée une entrée (`pushState`), une synchronisation la remplace (`replaceState`) | `src/ui/router.js`, `createRouter` | [Vérifié] |
| ET-ARCHI-08 | Un paramètre inconnu ou hors liste est ignoré, puis disparaît à la navigation suivante | `src/core/url-state.js`, `paramsToState` | [Vérifié] |
| ET-ARCHI-09 | Les paramètres du Labo QA sont conservés d'une vue à l'autre | `src/core/url-state.js`, `carryQaParams` | [Vérifié] |

## 7. Modèle de données

### 7.1 Entreprise normalisée (`Company`)

| Champ | Type | Contrainte |
|---|---|---|
| `siren` | Texte | 9 chiffres ou vide |
| `name`, `acronym` | Texte | 250 et 60 caractères |
| `activity`, `activityLabel`, `section` | Texte | 6, 200 et 1 caractères |
| `status` | Texte | `A` (active), `C` (cessée) ou vide |
| `creation` | Date | `AAAA-MM-JJ` ou vide |
| `legal`, `category`, `workforce` | Texte | 4, 3 et 2 caractères |
| `siret` | Texte | 14 chiffres ou vide |
| `address`, `postalCode`, `city`, `department` | Texte | 300, 5, 120 et 3 caractères |
| `latitude`, `longitude` | Nombre | Dans les limites terrestres, sinon `null` |
| `establishmentsCount`, `openEstablishmentsCount` | Entier | Positif ou `null` |
| `establishments` | Liste | SIRET, adresse, ville, code postal, statut (`A` ou `F`), siège |
| `directors` | Liste | Type, nom, prénoms, qualité, naissance (année ou mois), SIREN |
| `finances` | Liste | Année, CA, résultat net, variation du CA |
| `labels` | Liste | Parmi les 14 labels de `LABELS` |
| `vat`, `vatComputed` | Texte, booléen | Numéro et indication de calcul |
| `diffusion` | Texte | `O`, `P` ou vide |
| `minimized` | Texte | Vide, `ei` ou `partial` |

### 7.2 Données enregistrées

| Objet | Champs | Origine |
|---|---|---|
| Instantané | Champs de `Company` sauf sigle, établissements, dirigeants, finances et TVA ; dernier CA, dernier résultat net et dernière année en plus | `toSnapshot` |
| Favori | Instantané, `addedAt`, `refreshedAt`, `changes[{field, before, after}]` | `sanitizeFavorite` |
| Note et tags | `{ siren: { note, tags[] } }` | `sanitizeMetaMap` |
| Entrée d'historique | Critères sans dirigeant, `at` | `sanitizeHistoryEntry` |
| Recherche sauvegardée | Critères sans dirigeant, `id`, `name`, `createdAt` | `sanitizeSavedSearch` |
| Exercices terminés | Liste d'identifiants connus | `sanitizeExercises` |
| Préférences | `theme`, `contrast`, `density`, `motion`, `fontScale`, `shortcuts`, `resultsView`, `lang`, `retentionDays`, `minimizePersonal` | `sanitizePrefs` |

Sources : `src/core/company.js` et `src/core/schema.js`.

## 8. Persistance

| Clé | Contenu | Plafond | Conservation | Effacement |
|---|---|---|---|---|
| `fce:v2:favorites` | Favoris | 100 | Jusqu'à suppression | Vue Favoris, Confidentialité |
| `fce:v2:favorite-meta` | Notes et tags | Un par favori | Jusqu'à suppression | Avec le favori, Confidentialité |
| `fce:v2:compare` | Comparaison | 3 | Jusqu'à suppression | Vue Comparaison, Confidentialité |
| `fce:v2:history` | Historique | 12 | RG-RGPD-06 | Vue Historique, Confidentialité |
| `fce:v2:saved-searches` | Recherches sauvegardées | 12 | Jusqu'à suppression | Vue Historique, Confidentialité |
| `fce:v2:prefs` | Préférences | 1 | Jusqu'à suppression | Confidentialité |
| `fce:v2:exercises` | Exercices terminés | 8 | Jusqu'à suppression | Vue Exercices, Confidentialité |
| `fce:v2:migrated` | Date de migration v1 | 1 | Jusqu'à l'effacement total | Effacement total |
| `fce:v2:probe` | Test d'accès | 1 | Quelques instants | Automatique |
| `fce:qa` (session) | Réglages du Labo QA | 1 | Durée de l'onglet | Fermeture, effacement total |

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-DATA-01 | Toute donnée lue est validée, car le stockage est partagé par tous les sites de la même origine. Une entrée invalide est écartée sans erreur | `src/core/schema.js`, `sanitizeList` | [Vérifié] |
| ET-DATA-02 | Un stockage plein ou bloqué n'interrompt jamais l'application. Le message d'alerte apparaît une fois par chargement | `src/services/storage.js`, `createStorage` | [Vérifié] |
| ET-DATA-03 | Les clés v1 (`fce_*`) sont converties une fois, puis supprimées si toutes les écritures ont réussi | `src/services/storage.js`, `migrateFromV1` | [Vérifié] |
| ET-DATA-04 | Les noms de dirigeants enregistrés par une version antérieure à la 2.1.1 sont effacés au chargement | `src/app.js`, `init` | [Vérifié] |
| ET-DATA-05 | Deux onglets ouverts ne se synchronisent pas : le dernier qui écrit une clé l'emporte | `src/state/store.js`, `createStore` | [Lu dans le code] |

## 9. Formats d'échange

| Fichier | Nom | Format |
|---|---|---|
| Export CSV | `entreprises-<périmètre>-<recherche>.csv` | UTF-8 avec BOM, séparateur `;`, fins de ligne CRLF, toutes les cellules entre guillemets |
| Export JSON | `entreprises-<périmètre>-<recherche>.json` | Tableau d'objets, une clé par colonne choisie |
| Favoris | `favoris-fce-AAAA-MM-JJ.json`, `undo-bar`, `undo-button`, `undo-message`, `{ schema: "fce-favorites", version: 2, exportedAt, items[] }` |
| Données personnelles | `mes-donnees-fce-AAAA-MM-JJ.json` | `{ schema: "fce-personal-data", version: 1, app, exportedAt, notice, data }` |

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-DATA-06 | La recherche insérée dans un nom de fichier est réduite aux lettres sans accent, chiffres et tirets, sur 40 caractères | `src/core/export.js`, `slugify` | [Vérifié] |
| ET-DATA-07 | L'en-tête d'un CSV suit la langue de l'interface. Les clés d'un JSON sont fixes | `src/core/export.js`, `buildCsv` | [Vérifié] |
| ET-DATA-08 | Le fichier des données personnelles ne peut pas être réimporté dans l'application | `src/core/favorites-io.js`, `parseFavoritesFile` | [Lu dans le code] |

**Colonnes d'export**

| Identifiant | En-tête français | Par défaut |
|---|---|---|
| `siren` | SIREN | Oui |
| `name` | Nom | Oui |
| `status` | Statut | Oui |
| `activity` | Code activité | Oui |
| `activityLabel` | Activité | Non |
| `city` | Ville | Oui |
| `postalCode` | Code postal | Oui |
| `creation` | Création | Oui |
| `siret` | SIRET du siège | Oui |
| `category` | Catégorie | Non |
| `workforce` | Effectif | Non |
| `legal` | Nature juridique | Non |
| `revenue` | Dernier CA | Non |
| `netIncome` | Dernier résultat net | Non |
| `labels` | Labels | Non |
| `vat` | TVA intracommunautaire | Non |
| `distance` | Distance | Non |
| `note` | Note | Non |
| `tags` | Tags | Non |
| `directors` | Dirigeants | Non |

La colonne `distance` n'est jamais remplie, car les résultats de proximité ne sont pas exportables (EC-10).

## 10. Sécurité

| ID | Menace | Protection | Source | Preuve |
|---|---|---|---|---|
| ET-SEC-01 | Injection de script (XSS) | DOM construit avec des nœuds texte. `innerHTML` et l'attribut `style` sont interdits | `src/ui/dom.js`, `createDom` | [Vérifié] |
| ET-SEC-02 | Lien malveillant | `href` et `src` limités à `https://`, `./`, `#`, `blob:` et `mailto:` | `src/ui/dom.js`, `applyAttrs` | [Vérifié] |
| ET-SEC-03 | Injection de formules dans un tableur | RG-EXP-04 | `src/core/csv.js`, `neutralizeCsvFormula` | [Vérifié] |
| ET-SEC-04 | Stockage altéré par un autre site de la même origine | ET-DATA-01 | `src/core/schema.js` | [Vérifié] |
| ET-SEC-05 | Fuite d'information vers un site externe | `rel="noopener noreferrer"` sur les liens externes | `src/ui/render.js` | [Lu dans le code] |
| ET-SEC-06 | Dépendance vulnérable | `npm audit --audit-level=high` bloquant en CI | `.github/workflows/ci.yml` | [Vérifié] |

**Content-Security-Policy** (balise `<meta>` de `index.html`)

| Directive | Valeur | Effet |
|---|---|---|
| `default-src` | `'self'` | Tout est interdit hors du site, sauf exception ci-dessous |
| `script-src` | `'self'` | Aucun script externe ni en ligne |
| `style-src` | `'self'` | Aucun style externe ni en ligne |
| `font-src` | `'self'` | Polices du site seulement |
| `img-src` | `'self' data:` | Images du site et images intégrées |
| `connect-src` | `'self' https://recherche-entreprises.api.gouv.fr https://geo.api.gouv.fr` | Appels limités au site et aux deux API |
| `worker-src` | `'self'` | Service worker du site seulement |
| `manifest-src` | `'self'` | Manifeste du site seulement |
| `base-uri` | `'none'` | Balise `<base>` interdite |
| `form-action` | `'self'` | Envoi de formulaire vers le site seulement |
| `object-src` | `'none'` | Aucun contenu embarqué |

La politique étant fournie par une balise `<meta>`, elle ne peut pas contenir `frame-ancestors` : l'intégration du site dans une page tierce n'est pas bloquée.

## 11. PWA

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-ARCHI-10 | Interface : réponse immédiate depuis le cache `fce-shell-<version>`, puis mise à jour en arrière-plan | `sw.js`, `shell` | [Vérifié] |
| ET-ARCHI-11 | API : réseau d'abord. En cas d'échec, réponse du cache `fce-api-v2` si elle a moins de 24 h | `sw.js`, `api` | [Vérifié] |
| ET-ARCHI-12 | Une navigation est mise en cache sans ses paramètres d'URL | `src/core/cache-strategy.js`, `shellCacheKey` | [Vérifié] |
| ET-ARCHI-13 | `version.json` et les requêtes RG-PWA-03 ne passent jamais par le cache | `src/core/cache-strategy.js`, `strategyFor` | [Vérifié] |
| ET-ARCHI-14 | À l'activation, les caches `fce-` d'anciennes versions et les réponses expirées sont supprimés | `sw.js`, `purgeExpiredApiResponses` | [Lu dans le code] |
| ET-ARCHI-15 | Le service worker est un module ES. Un navigateur incompatible garde l'application en ligne, sans mode hors ligne | `src/pwa.js`, `registerServiceWorker` | [Vérifié] |

Le Labo QA remplace le transport HTTP avant le service worker : ses scénarios ne permettent pas de tester le cache de l'API.

## 12. Accessibilité et internationalisation

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-ARCHI-16 | Les suggestions suivent le modèle « combobox » d'ARIA (`role`, `aria-expanded`, `aria-activedescendant`) | `src/ui/autocomplete.js`, `createAutocomplete` | [Vérifié] |
| ET-ARCHI-17 | Les fenêtres utilisent l'élément natif `<dialog>` | `index.html` | [Vérifié] |
| ET-ARCHI-18 | Au changement de vue, le focus va sur le titre et la vue est annoncée. Pas de déplacement au premier chargement | `src/app.js`, `onRoute` | [Vérifié] |
| ET-ARCHI-19 | Le tableau de résultats indique le tri avec `aria-sort` | `src/ui/render.js`, `companyTable` | [Vérifié] |
| ET-ARCHI-20 | Les deux dictionnaires contiennent les mêmes clés. Un test bloque tout oubli | `src/core/i18n.js`, `missingKeys` | [Vérifié] |
| ET-ARCHI-21 | Les pluriels suivent `Intl.PluralRules`. Nombres, montants et dates suivent la langue | `src/core/i18n.js`, `createTranslator` | [Vérifié] |
| ET-ARCHI-22 | `replace()` conserve le focus de la zone reconstruite. Toute vue doit l'utiliser plutôt que `replaceChildren` | `src/ui/focus-keeper.js`, `keepFocus` | [Vérifié] |
| ET-ARCHI-23 | Les annonces passent par `ctx.announce` et une région toujours présente. Le toast masqué garde une taille nulle au lieu de `display: none` | `src/app.js`, `styles.css` | [Vérifié] |
| ET-ARCHI-24 | Les couleurs de texte viennent des variables `--text`, `--muted` et `--link`. `--brand` est réservée aux fonds et aux tracés. Un test contrôle les contrastes des 4 affichages | `styles.css` | [Vérifié] |

Le panneau du Labo QA n'est pas traduit : il reste en français.

## 13. Labo QA

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-QA-01 | Le module est importé dynamiquement seulement si `qa=1` | `src/main.js` | [Vérifié] |
| ET-QA-02 | La latence est plafonnée à 10 000 ms. Elle s'ajoute avant chaque réponse simulée ou réelle et compte dans le délai de ET-API-09 : à partir de 8 000 ms, elle provoque donc une erreur de délai | `src/qa-lab/index.js`, `createQaTransport` | [Vérifié] |
| ET-QA-03 | Un changement de scénario ou de latence vaut dès l'appel suivant. Un changement de stockage recharge la page | `src/qa-lab/index.js`, `mountQaPanel` | [Vérifié] |

| Scénario | Effet | Résultat dans l'interface |
|---|---|---|
| `none` | API réelle | Normal |
| `fixtures` | Données fictives locales | Normal, sans réseau |
| `400`, `404` | Réponse d'erreur | Message immédiat, sans relance |
| `429` | Réponse d'erreur, `Retry-After: 1` | Message après 2 relances espacées d'une seconde |
| `500` | Réponse d'erreur | Message après 2 relances |
| `timeout` | Aucune réponse | Message après 3 délais de 8 s, soit environ 25 s |
| `invalid-json` | Réponse HTML avec un code 200 | Message de réponse illisible |
| `empty` | Liste vide | État « aucun résultat » |
| `offline` | Échec de connexion | Message après 2 relances |

| Stockage | Effet |
|---|---|
| `normal` | Stockage réel du navigateur |
| `blocked` | Aucun stockage |
| `quota` | Lecture possible, écriture refusée |

**Données fictives utiles aux tests**

| SIREN | Intérêt |
|---|---|
| `900000001` | Cas complet : dirigeants, finances sur 3 ans avec une perte, 3 établissements dont 1 fermé (visibles depuis des résultats) |
| `900000019` | Société dirigeante, liée à la précédente |
| `900000043` | Entrepreneur individuel, sans date de création |
| `900000076` | Nom contenant une balise HTML hostile |
| `900000084` | Nom commençant par une formule de tableur |
| `900000100` | Plus grande entreprise : 40 établissements déclarés |
| `900000118` | Diffusion partielle, presque aucune donnée |

La recherche `*` renvoie les 12 entreprises fictives.

## 14. Testabilité

| ID | Contrat à ne pas casser | Preuve |
|---|---|---|
| ET-QA-04 | Le signal `html[data-ready="true"]` | [Vérifié] |
| ET-QA-05 | Les identifiants HTML, les 8 `data-testid` et les attributs `data-*` hérités de la v1.1.1 | [Vérifié] |
| ET-QA-06 | Les noms et valeurs des paramètres d'URL de la section 6.2 | [Vérifié] |
| ET-QA-07 | Les clés et formats de stockage de la section 8 | [Vérifié] |
| ET-QA-08 | Les scénarios et données fictives de la section 13 | [Vérifié] |

La Content-Security-Policy bloque `page.addScriptTag({ content })`. `page.evaluate` et `addInitScript` restent utilisables.

**Liste complète des `data-testid`** (184, dont certains prennent une valeur variable notée `<…>`)

| Zone | `data-testid` |
|---|---|
| À propos | `about-api-status`, `about-version` |
| Filtres | `active-filters`, `advanced-filters-count`, `filter-category`, `filter-label-<clé>`, `filter-labels`, `filter-legal-form`, `filter-net-max`, `filter-net-min`, `filter-person`, `filter-person-first-names`, `filter-revenue-max`, `filter-revenue-min`, `filter-section` |
| Analyse | `analytics-cancel`, `analytics-chart-<axe>`, `analytics-pages`, `analytics-panel`, `analytics-progress`, `analytics-table-<axe>`, `analytics-toggle` |
| Résultats | `company-card-<siren>`, `local-filter`, `results-grid`, `results-stats`, `results-table`, `select-<siren>`, `select-all`, `selection-add`, `selection-bar`, `selection-clear`, `selection-count`, `sort-select`, `view-toggle` |
| Comparaison | `compare-diff-only`, `compare-move-left`, `compare-move-right`, `compare-panel-<siren>`, `compare-share`, `compare-table`, `evolution-empty`, `evolution-error`, `evolution-index`, `evolution-retry`, `evolution-show`, `evolution-single-year`, `finance-chart-<grandeur>`, `finance-evolution`, `finance-readout-<grandeur>`, `finance-table-<grandeur>` |
| Fiche | `copy-vat`, `detail-cached`, `detail-directors`, `detail-finances-chart`, `detail-finances-empty`, `detail-finances-table`, `detail-labels`, `detail-partial-diffusion`, `detail-state`, `detail-vat`, `establishments-pagination`, `establishments-summary`, `establishments-unavailable`, `print-detail`, `raw-copy`, `raw-error`, `raw-hide`, `raw-json`, `raw-load`, `raw-response`, `raw-url` |
| Confidentialité | `erase-ack`, `erase-cancel`, `erase-confirm`, `erase-dialog`, `privacy-count-<cat>`, `privacy-erase-<cat>`, `privacy-erase-all`, `privacy-export`, `privacy-inventory`, `privacy-legal`, `privacy-license-link`, `privacy-minimize`, `privacy-recipients`, `privacy-retention`, `privacy-status`, `privacy-summary`, `privacy-total-size` |
| Recherche | `error-retry`, `identifier-warning`, `query-hint`, `query-input`, `search-button`, `search-form`, `search-state` |
| Export | `export-column-<id>`, `export-columns`, `export-confirm`, `export-progress` |
| Favoris | `favorite-ack`, `favorite-card-<siren>`, `favorite-changed-badge`, `favorite-changes`, `favorite-minimized`, `favorite-note`, `favorite-refresh`, `favorite-save-meta`, `favorite-tags`, `favorite-toggle`, `favorites-export`, `favorites-import`, `favorites-import-mode`, `favorites-progress`, `favorites-refresh`, `favorites-refresh-cancel`, `favorites-search`, `favorites-sort`, `favorites-tag-filter` |
| Navigation | `footer-accessibility`, `footer-license`, `footer-privacy`, `lang-switch`, `menu-toggle`, `nav-about`, `nav-exercises`, `nav-nearby`, `report-open` |
| Historique | `history-item`, `save-search-confirm`, `save-search-dialog`, `save-search-name`, `saved-search-item` |
| Proximité | `nearby-form`, `nearby-grid`, `nearby-place`, `nearby-point`, `nearby-radius`, `nearby-state`, `nearby-submit`, `nearby-use-location`, `result-distance`, `result-osm-link` |
| PWA | `offline-banner`, `update-available` |
| Préférences | `pref-contrast`, `pref-density`, `pref-font-scale`, `pref-lang`, `pref-motion`, `pref-shortcuts`, `pref-theme`, `preferences-dialog`, `preferences-open`, `shortcuts-dialog` |
| Accessibilité | `accessibility-checks`, `accessibility-limits`, `accessibility-report`, `accessibility-statement`, `accessibility-status` |
| Exercices | `exercise-<id>`, `exercise-done`, `exercise-hint`, `exercise-start`, `exercises-list`, `exercises-status` |
| Signalement | `report-actual`, `report-close`, `report-copy`, `report-dialog`, `report-expected`, `report-github`, `report-preview`, `report-severity`, `report-steps`, `report-title` |
| Labo QA | `qa-lab-banner`, `qa-lab-latency`, `qa-lab-panel`, `qa-lab-scenario`, `qa-lab-storage` |

## 15. Qualité, CI/CD et exploitation

| ID | Exigence | Source | Preuve |
|---|---|---|---|
| ET-CI-01 | Couverture minimale : 80 % au global et 90 % sur `src/core/`, pour les lignes, branches, fonctions et instructions | `vitest.config.js` | [Vérifié] |
| ET-CI-02 | Chaque push sur `main` et chaque pull request lance lint, format, types, tests, audit, puis un test de fumée dans Chromium | `.github/workflows/ci.yml` | [Lu dans le code] |
| ET-CI-03 | Le déploiement n'a lieu que sur `main` et si toutes les étapes précédentes réussissent | `.github/workflows/ci.yml` | [Lu dans le code] |
| ET-CI-04 | Le site publié ne contient ni tests, ni scripts, ni `node_modules` | `scripts/build-site.mjs` | [Lu dans le code] |
| ET-CI-05 | Dependabot est désactivé volontairement | Commit `b55a676` | [Vérifié] |

Mesure sur la version 2.3.0 : 493 tests réussis dans 23 fichiers. Couverture : 98,2 % des lignes, 91,1 % des branches.

```mermaid
flowchart LR
  Q["Lint, format, types, tests, audit"] --> F["Test de fumée Chromium"]
  F --> D["Déploiement GitHub Pages, main seulement"]
```

| Commande | Rôle |
|---|---|
| `npm ci` | Installer les versions exactes |
| `npm start` | Serveur local sur le port 4173, modifiable avec `PORT` |
| `npm test` | Tests |
| `npm run check` | Lint, format, types, couverture |
| `npm run smoke` | Test de fumée |
| `npm run build:site` | Préparer le site dans `_site` |

**Changer de version.** Le numéro figure dans `package.json`, `package-lock.json`, `src/config.js`, `sw.js`, `index.html` et `version.json`. Aucun contrôle ne vérifie leur cohérence.

**Dépannage**

| Symptôme | Cause | Solution |
|---|---|---|
| Page blanche en local | Ouverture par `file://` | `npm start` |
| Ancienne version affichée | Cache du service worker | Cliquer sur « Recharger » dans le bandeau |
| Erreurs 429 répétées | Débit partagé par adresse IP | Attendre, ou utiliser `qaScenario=fixtures` |
| Audit en échec sans changement de code | Nouvelle faille publiée | `npm audit fix`, puis relancer `npm run check` |

## 16. Décisions d'architecture

| Décision | Raison | Conséquence |
|---|---|---|
| Site statique sans backend | Hébergement gratuit, aucune donnée côté serveur | Pas de synchronisation, dépendance directe aux API |
| JavaScript natif, sans framework | Aucune dépendance d'exécution | Rendu et routage écrits à la main |
| Types par JSDoc vérifiés par `tsc` | Déduit du code : typage sans compilation | Mode `strict` désactivé, garanties partielles |
| `src/core/` pur | Tests rapides et déterministes | Injection systématique des dépendances |
| Débit limité à 5 requêtes par seconde | Marge sous la limite documentée de 7 | Un export de 20 pages dure au moins 4 secondes |
| Français par défaut | Compatibilité avec les tests Playwright existants | La langue du navigateur est ignorée |
| Clé de Luhn non bloquante | L'API est la source de vérité | L'utilisateur peut lancer une recherche vouée à l'échec |
| Tri sur la page courante | Déduit du code : aucun paramètre de tri n'est envoyé à l'API | Le tri ne porte pas sur l'ensemble des résultats |
| Minimisation systématique du cache | Le service worker n'a pas accès aux préférences | Nom absent hors ligne, même si l'option est désactivée |

## 17. Constantes de référence

Valeurs de `LIMITS` dans `src/config.js`.

| Constante | Valeur | Unité ou rôle | Référence |
|---|---|---|---|
| `requestsPerSecond` | 5 | requêtes par seconde | ET-API-13 |
| `timeoutMs` | 8000 | ms, délai maximal | ET-API-09 |
| `maxRetries` | 2 | relances | ET-API-10 |
| `retryBaseDelayMs` | 400 | ms, attente de base | ET-API-11 |
| `maxRetryAfterMs` | 10000 | ms, plafond de `Retry-After` | ET-API-12 |
| `perPageOptions` | 10, 20, 25 | résultats par page | EF-FILT-01 |
| `defaultPerPage` | 20 | résultats par page par défaut | EF-FILT-01 |
| `maxPerPage` | 25 | maximum de l'API par page | ET-API-04 |
| `queryMaxLength` | 100 | caractères | RG-RECH-03 |
| `historyMax` | 12 | entrées | RG-HIST-01 |
| `savedMax` | 12 | recherches | RG-HIST-05 |
| `savedNameMax` | 80 | caractères | EF-HIST-02 |
| `favoritesMax` | 100 | favoris | RG-FAV-01 |
| `compareMax` | 3 | entreprises | RG-COMP-01 |
| `noteMax` | 500 | caractères | RG-FAV-05 |
| `tagsMax` | 8 | tags | RG-FAV-06 |
| `tagLength` | 30 | caractères par tag | RG-FAV-06 |
| `importMaxBytes` | 1048576 | octets | RG-FAV-12 |
| `personNameMax` | 60 | caractères | RG-FILT-11 |
| `radiusMin` | 1 | km | RG-PROX-01 |
| `radiusMax` | 50 | km | RG-PROX-01 |
| `radiusDefault` | 5 | km | RG-PROX-02 |
| `analyticsMaxPages` | 4 | pages | RG-ANA-01 |
| `exportMaxRows` | 500 | lignes | RG-EXP-01 |
| `establishmentsPageSize` | 10 | établissements par page | RG-FICHE-10 |
| `detailEstablishmentsLimit` | 100 | établissements demandés | RG-FICHE-11 |
| `toastDurationMs` | 2600 | ms | RG-RES-19 |
| `undoDurationMs` | 10000 | ms | RG-FAV-18 |
| `autocompleteDelayMs` | 300 | ms | RG-RECH-09 |
| `cityAutocompleteDelayMs` | 250 | ms | RG-FILT-15 |
| `geolocationDecimals` | 2 | décimales | RG-PROX-03 |
