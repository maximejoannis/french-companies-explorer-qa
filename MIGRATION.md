# Migration

## 2.2.0 → 2.3.0

| Changement | Impact pour les tests | Action recommandée |
|---|---|---|
| Le titre principal de chaque vue est annoncé au niveau 1 (`aria-level`), toujours dans une balise `h2` | `getByRole("heading", { level: 2 })` ne le trouve plus | Utiliser `level: 1`, ou seulement le nom |
| Les intitulés de blocs (« FINANCES », « DIRIGEANTS »…) ont le rôle `heading` de niveau 2 | `getByRole("heading")` trouve plus d'éléments | Préciser le nom |
| Nom accessible du bouton de langue : « EN – Switch to English » et « FR – Passer en français » | Recherche avec `exact: true` | Mettre à jour |
| Après une action au clavier, le focus reste sur l'élément au lieu de revenir au `body` | Tests sur l'élément actif | Mettre à jour |
| Nouveau raccourci `z` | Tests qui tapent `z` hors d'un champ | Mettre à jour |
| `#routeAnnouncer` reçoit plus de messages (fiche chargée, suggestions, erreurs) | Tests sur son texte exact | Mettre à jour |
| Le toast masqué reste dans le DOM avec une taille nulle, sans `display: none` | Aucun : `toBeHidden()` reste vrai | — |
| Les messages de la liste de suggestions n'ont plus `role="status"` | `getByRole("status")` | Lire le texte de la liste ou `#routeAnnouncer` |
| Nouvelle vue `accessibility`, nouveau bouton dans le pied de page | Tests qui comptent ses éléments | Mettre à jour |
| Page À propos : 11 nouveautés au lieu de 10 | Tests qui les comptent | Mettre à jour |
| Couleurs de texte et de bordure modifiées | Comparaisons d'images | Régénérer les références |

Aucun `id` ni `data-testid` n'est supprimé ni renommé.

## 2.1.2 → 2.2.0

| Changement | Impact pour les tests | Action recommandée |
|---|---|---|
| Une case à cocher précède le statut sur les cartes de résultats et le nom dans le tableau | `getByRole("checkbox")` peut trouver plus d'éléments | Cibler `select-<siren>` ou `select-all`. Le tableau garde 6 colonnes |
| Un second bouton nommé « Annuler » peut s'afficher après une suppression de favoris | Une recherche par nom peut être ambiguë | Cibler `undo-button` |
| Toasts `Retiré des favoris.` et `Favoris supprimés.` inchangés, barre d'annulation séparée | Aucun | — |
| Nouvelle vue `exercises` et bouton « Exercices » dans le menu | Tests qui comptent les entrées du menu | Mettre à jour |
| Nouvelle clé `fce:v2:exercises`, nouvelle ligne d'inventaire et nouveau champ `exercises` dans l'export RGPD | Tests sur 7 catégories ou sur l'export exact | Passer à 8 catégories |
| Page À propos : 10 nouveautés au lieu de 9 | Tests qui les comptent | Mettre à jour |

Aucun sélecteur n'est supprimé ni renommé.

## 2.1.1 → 2.1.2

| Changement | Impact pour les tests | Action recommandée |
|---|---|---|
| `fixtures` : une fiche ouverte par `?view=detail&siren=…` n'a plus d'établissement | Les tests sur les établissements échouent | Ouvrir la fiche depuis des résultats (`?q=paris`, puis « Voir la fiche ») |
| `fixtures` : une recherche par SIRET ne renvoie que l'établissement demandé | Nombre d'établissements différent | Mettre à jour |
| `fixtures` : région, résultat net et prénom(s) sont appliqués | Moins de résultats avec ces filtres | Mettre à jour les nombres attendus |
| Nouveau `data-testid` : `establishments-unavailable` | Aucun | — |
| URL de proximité sans `radius` : 5 km au lieu de 1 | Plus de résultats | Mettre à jour |

## 2.1.0 → 2.1.1

| Changement | Impact pour les tests | Action recommandée |
|---|---|---|
| `personName` et `personFirstNames` sont toujours vides dans `fce:v2:history` et `fce:v2:saved-searches` | Relancer une recherche enregistrée ne réapplique pas le filtre dirigeant | Pour rejouer ce filtre, ouvrir l'URL (`?q=…&person=…`) |
| Toast de sauvegarde complété si un dirigeant est saisi : « Recherche sauvegardée. Le nom du dirigeant n’est pas enregistré. » | Assertion textuelle exacte dans ce cas seulement | Mettre à jour |
| Cache de l'API renommé `fce-api-v2` et minimisé | Tests qui lisent `fce-api-v1` | Lire `fce-api-v2` |
| Hors ligne : proximité et recherche par dirigeant non servies par le cache | Message d'erreur réseau attendu | Adapter les tests hors ligne |
| CSV : `"-12000"` au lieu de `"'-12000"` pour les colonnes numériques | Assertions sur les montants négatifs | Mettre à jour |

Aucun sélecteur n'est supprimé ni renommé.

## 2.0.0 → 2.1.0

| Changement | Impact pour les tests | Action recommandée |
|---|---|---|
| Les clés `fce_*` (v1) sont supprimées après migration | Les tests qui relisaient les clés v1 après chargement échouent | Lire les clés `fce:v2:*` |
| Les favoris et la comparaison d'un **entrepreneur individuel** sont enregistrés sans nom ni adresse (option par défaut) | Le titre de carte devient « Entrepreneur individuel (SIREN …) » | Désactiver l'option (`privacy-minimize`) ou adapter l'assertion |
| L'historique de plus de **90 jours** est purgé au chargement | Les historiques injectés avec des dates anciennes disparaissent | Injecter des dates récentes ou régler `retentionDays: 0` dans `fce:v2:prefs` |
| `setupQaLab` renvoie `{ transport, storageBackend }` | Usage interne uniquement | — |
| Nouvelle vue `?view=privacy` et pied de page | Aucun sélecteur existant modifié | — |

# Migration 1.1.1 → 2.0.0

Ce document s'adresse en priorité au **dépôt d'automatisation Playwright** et à la personne qui administre le dépôt GitHub.

## Ce qui ne change pas (garanti par `tests/integration/shell.test.js`)

- Tous les `id` de la v1.1.1 sont présents (`queryInput`, `searchForm`, `resultsGrid`, `sortSelect`, `exportDialog`, `detailFav`, `copySiren`, `establishmentList`…).
- Les 8 `data-testid` historiques sont conservés (`search-form`, `query-input`, `search-button`, `sort-select`, `results-stats`, `active-filters`, `results-grid`, `company-card-<siren>`).
- Les attributs `data-*` utilisés comme sélecteurs : `data-route`, `data-query`, `data-fav`, `data-detail`, `data-compare`, `data-remove`, `data-open`, `data-h`, `data-saved`, `data-del-saved`, `data-rm`, `data-est-filter`, `data-remove-filter` (clés `cp`, `city`, `naf`, `department`, `region`, `workforce`, `status`, `size`, `sort`), `data-detail-fav`, `#resetActiveFilters`.
- Les URL v1 (`?q=…&cp=…&status=…&size=…&sort=…&page=…`) restent valides.
- Les textes français visibles (« 4 résultats », « Aucune entreprise ne correspond à cette recherche. », « Ajouté aux favoris. »…). **La langue par défaut reste le français**, même si le navigateur de test est en `en-US` (locale par défaut de Playwright). L'anglais ne s'active que par `?lang=en` ou par la préférence utilisateur.
- Les données locales v1 (`fce_favorites`, `fce_history`, `fce_saved`, `fce_compare`, `fce_favorite_meta`, `fce_theme`) sont **migrées automatiquement** au premier chargement ; les clés v1 sont conservées (retour arrière possible) — **jusqu'à la 2.0.0 seulement**, voir 2.0.0 → 2.1.0.

## Ce qui change

| Changement | Impact pour les tests | Action recommandée |
|---|---|---|
| Script chargé en `type="module"` depuis `src/main.js` (l'ancien `app.js` racine est supprimé) | Les tests qui attendaient `load` peuvent démarrer avant l'initialisation | Attendre `html[data-ready="true"]` avant d'interagir |
| Navigation par `pushState` et paramètre `?view=` (`favorites`, `compare`, `history`, `detail&siren=…`, `nearby`, `about`) | `page.goBack()` revient désormais à la vue précédente au lieu de quitter l'app | Mettre à jour les tests qui supposaient l'ancien comportement |
| Libellés de formulaire enveloppés dans un `<span>` (`<label><span>Code postal</span><input></label>`) | Aucun : le nom accessible est identique (`getByLabel('Code postal')`) | — |
| Nommage des recherches : `<dialog id="saveSearchDialog">` au lieu de `window.prompt()` | Les tests utilisant `page.on('dialog')` pour nommer une recherche échouent | Remplir `[data-testid=save-search-name]` puis cliquer `[data-testid=save-search-confirm]` |
| Statut d'établissement fermé reconnu (`F`) | Le filtre « Fermés » renvoie désormais des établissements | Mettre à jour les assertions qui attendaient une liste vide |
| Le tri par date place les dates manquantes en fin | Ordre des cartes différent pour « Création récente » | Mettre à jour les instantanés d'ordre |
| Libellé du compteur au singulier/pluriel (`1 résultat`, `4 résultats` au lieu de `4 résultat(s)`) | Assertions textuelles du compteur | Utiliser une regex `/\d+ résultats?/` |
| Titre de l'onglet par vue (`Favoris · French Companies Explorer`) | Assertions sur `document.title` | Mettre à jour |
| Toast « Lien copié. » (au lieu de « Lien de la recherche copié. ») | Assertion textuelle | Mettre à jour |
| Nouvelle CSP stricte | Les scripts injectés par les tests via `page.addScriptTag({ content })` sont bloqués | Utiliser `page.evaluate` ou `addInitScript` (non concernés par la CSP) |

## Nouveaux outils pour l'automatisation

- **Mode Labo QA** : `?qa=1&qaScenario=fixtures` sert des données fictives déterministes, sans réseau ; scénarios `400`, `404`, `429`, `500`, `timeout`, `invalid-json`, `empty`, `offline` ; `qaLatency=<ms>` pour tester les états de chargement.
- Plus de 110 `data-testid` (liste dans `docs/TRACEABILITY.md`).
- Signal `html[data-ready="true"]`.

## Déploiement GitHub Pages

Le workflow `.github/workflows/ci.yml` publie le site **uniquement si lint, types, tests, couverture et test de fumée passent**. Il faut basculer une fois la source de GitHub Pages : *Settings → Pages → Build and deployment → Source : GitHub Actions*. Le dossier publié (`_site/`) ne contient que les fichiers d'exécution (ni tests ni `node_modules`).
