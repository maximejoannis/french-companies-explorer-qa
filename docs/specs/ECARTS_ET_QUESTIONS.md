# Écarts et questions : French Companies Explorer

| Élément | Valeur |
|---|---|
| Version de l'application | 2.3.0 |
| Base analysée | Commit `78b8ec8` et évolutions 2.3.0 |
| Date | 27/12/2026 |
| Statut | Brouillon à valider |

> Ce document complète [SPECIFICATIONS_FONCTIONNELLES.md](SPECIFICATIONS_FONCTIONNELLES.md) et [SPECIFICATIONS_TECHNIQUES.md](SPECIFICATIONS_TECHNIQUES.md). Trois écarts sont corrigés en 2.1.2 ; les autres sont conservés volontairement.
>
> **Contexte.** L'application est un projet personnel, utilisé comme terrain d'entraînement QA. Un écart n'est donc pas forcément un défaut à corriger : c'est d'abord un cas réel à reproduire, à décrire et à automatiser.

**Sommaire**

- [1. Écarts conservés](#1-écarts-conservés)
- [2. Écarts corrigés en 2.1.2](#2-écarts-corrigés-en-212)
- [3. Verdict sur les pistes du prompt](#3-verdict-sur-les-pistes-du-prompt)
- [4. Décisions](#4-décisions)
- [5. Points non vérifiés](#5-points-non-vérifiés)
- [6. Matrice de traçabilité](#6-matrice-de-traçabilité)
- [7. Suites possibles](#7-suites-possibles)

## 1. Écarts conservés

Ces 14 écarts restent en place dans l'application. Ils seront vérifiés plus tard par des tests QA.

Gravité, évaluée pour un terrain d'entraînement : **majeure** (résultat faux ou tests trompeurs), **mineure** (gêne avec contournement), **faible** (documentation ou détail).

| ID | Sujet | Ce que dit la documentation ou l'interface | Ce que fait l'application | Preuve | Gravité | Statut |
|---|---|---|---|---|---|---|
| EC-03 | Dirigeants hors ligne | « Aucun dirigeant publié. » | Une fiche servie par le cache hors ligne affiche ce message, même si l'entreprise a des dirigeants. Aucun bandeau ne signale le cache | Exécution avec `stripPersonalData`. `directorsSection` dans `src/ui/views/detail.js` | Mineure | À vérifier par des tests QA |
| EC-04 | Filtre local persistant | « Filtrer dans **ces** résultats » | Le texte reste actif après une nouvelle recherche. La page peut sembler vide alors que le compteur indique des résultats | Exécution : filtre « café », puis recherche « lyon » : 2 résultats, aucun affiché | Mineure | À vérifier par des tests QA |
| EC-05 | Codes de département | « Le code département est invalide. » | `00`, `20`, `96` et `975` sont acceptés, alors que l'OpenAPI de l'API les exclut | Exécution et OpenAPI officielle. `validateCriteria` dans `src/core/criteria.js` | Mineure | À vérifier par des tests QA |
| EC-06 | Changement de langue | Le bouton EN ou FR change la langue | Avec `lang=en` dans l'URL, le retour au français est perdu au rechargement. Si la préférence est déjà « Français », le bouton n'a aucun effet | Deux exécutions. `updatePrefs` dans `src/app.js` | Mineure | À vérifier par des tests QA |
| EC-07 | Libellé d'activité | Colonne d'export « Activité », libellé sur les cartes | L'API réelle ne renvoie pas `libelle_activite_principale`. Seul le code NAF s'affiche et la colonne reste vide | Réponse réelle et OpenAPI | Mineure | À vérifier par des tests QA |
| EC-08 | Import de favoris et RGPD | `PRIVACY.md` : nom et adresse des entrepreneurs individuels et des entreprises en diffusion partielle jamais enregistrés (option par défaut) | L'import enregistre le nom présent dans le fichier, sans minimisation | Exécution : import de `900000043`, nom enregistré. `importFile` dans `src/ui/views/favorites.js` | Mineure | À vérifier par des tests QA |
| EC-10 | Colonne d'export « Distance » | Colonne proposée | Toujours vide : les résultats de proximité ne sont pas exportables | `collect` dans `src/ui/export-dialog.js` | Faible | À vérifier par des tests QA |
| EC-11 | Bandeau hors ligne | « Hors ligne : les dernières données consultées restent disponibles. » | Faux pour les recherches à proximité et par dirigeant, jamais mises en cache | `strategyFor` dans `src/core/cache-strategy.js` | Faible | À vérifier par des tests QA |
| EC-12 | Tri par distance dans l'URL | Six tris proposés | `sort=distance` est accepté dans l'URL. La liste de tri apparaît alors vide | Exécution. `SORT_MODES` dans `src/config.js` | Faible | À vérifier par des tests QA |
| EC-13 | Messages jamais affichés | Présents dans les dictionnaires | `validation.queryTooLong` et `nearby.needPoint` sont masqués par des contrôles antérieurs | `run` dans `src/ui/views/search.js`, `show` dans `src/ui/views/nearby.js` | Faible | À vérifier par des tests QA |
| EC-14 | Dependabot | `CHANGELOG.md`, version 2.0.0 : Dependabot cité dans l'outillage | Désactivé volontairement | Commit `b55a676` | Faible | À vérifier par des tests QA |
| EC-15 | Documents en retard | `docs/TRACEABILITY.md` titré v2.0.0. `docs/coverage-summary.txt` : 97,93 % des lignes | Version 2.3.0. `README.md` et mesure actuelle : 98,2 % | Lecture et exécution | Faible | À vérifier par des tests QA |
| EC-16 | Label « Service public » | Label affiché sur la fiche | L'OpenAPI déclare `est_service_public` obsolète, remplacé par `est_administration` | OpenAPI officielle. `LABELS` dans `src/config.js` | Faible | À vérifier par des tests QA |
| EC-17 | Codes dans le suivi des favoris | Statut, effectif et catégorie affichés en clair ailleurs (« En activité », « 10–19 », « Grande entreprise ») | Après « Actualiser », un favori modifié affiche les codes : « Statut : C → A », « Effectif : 02 → 11 », « Catégorie : GE → PME » | Exécution dans Chromium. `card` dans `src/ui/views/favorites.js`, `diffSnapshots` dans `src/core/diff.js` | Mineure | À vérifier par des tests QA |

### Pistes de tests

| Écart | Niveau | Ce qu'il fait travailler | Exercice |
|---|---|---|---|
| EC-04 | Débutant | Test exploratoire, enchaînement d'états | Combiner filtre local, nouvelle recherche et changement de page |
| EC-05 | Débutant | Partitions d'équivalence et valeurs limites | Construire la table des codes acceptés et refusés, puis la comparer à l'OpenAPI |
| EC-12 | Débutant | Test par manipulation d'URL | Essayer des valeurs de `sort` admises, inconnues et inattendues |
| EC-06 | Intermédiaire | Table de décision | Croiser langue de l'URL, préférence enregistrée et clic sur le bouton |
| EC-08 | Intermédiaire | Test RGPD, préparation d'un fichier de données | Fabriquer un fichier d'import, puis contrôler le stockage |
| EC-10 | Intermédiaire | Test de cohérence entre fonctions | Vérifier chaque colonne pour chaque périmètre d'export |
| EC-17 | Intermédiaire | Test de cohérence d'affichage, préparation de données | Modifier un favori enregistré, l'actualiser, puis comparer chaque valeur avec celle de la fiche |
| EC-03 | Avancé | Test hors ligne, service worker | Automatiser une fiche consultée en ligne, puis hors ligne |
| EC-07 | Avancé | Test de contrat | Vérifier les champs de l'API lus par l'application |

EC-11 et EC-13 à EC-16 sont des points de documentation ou de texte : ils se vérifient par revue statique.

## 2. Écarts corrigés en 2.1.2

| ID | Sujet | Avant | Correction | Tests |
|---|---|---|---|---|
| EC-01 | Établissements de la fiche | Les données fictives en renvoyaient pour un SIREN, alors que l'API réelle n'en renvoie jamais | Données fictives alignées sur l'API. La fiche explique pourquoi la liste est vide. L'API ne permet pas d'obtenir la liste complète | `tests/unit/qa-lab.test.js` et `tests/integration/views.test.js`, « #33 » |
| EC-02 | Rayon de proximité | 5 km devenaient 1 km au rechargement ou dans un lien partagé | Un rayon absent de l'URL vaut 5 km | `tests/unit/url-state.test.js` et `tests/integration/shell.test.js`, « #32 » |
| EC-09 | Données fictives incomplètes | Les filtres région, résultat net et prénom(s) étaient ignorés | Filtres appliqués | `tests/unit/qa-lab.test.js`, « #34 » |

## 3. Verdict sur les pistes du prompt

| Piste (section C.7) | Verdict | Détail |
|---|---|---|
| 1. Rayon de proximité | **Confirmée** | EC-02, corrigé en 2.1.2 |
| 2. Dirigeants hors ligne | **Confirmée** | EC-03 |
| 3. Départements d'outre-mer | **Partiellement infirmée** | Le refus de `98x` est cohérent avec l'API, qui ne les accepte pas. L'acceptation de codes inexistants est confirmée (EC-05) |
| 4. Dependabot | **Confirmée** | EC-14 |
| 5. Documents en retard | **Confirmée** | EC-15 |
| 6a. Forme du champ `tva` | **Levée** | Tableau de textes au premier niveau, correctement lu |
| 6b. `libelle_activite_principale` | **Levée** | Absent de l'API (EC-07) |
| 6c. Règle des SIRET de La Poste | **Non vérifiable** | Aucune source INSEE consultée |

## 4. Décisions

| Sujet | Décision |
|---|---|
| EC-01, EC-02, EC-09 | Corrigés en 2.1.2 (décision du responsable du projet) |
| Les 14 autres écarts | Conservés, à vérifier plus tard par des tests QA (décision du responsable du projet) |

Aucune question ne bloque l'utilisation des spécifications. Points observés, sans décision attendue : suppressions sans confirmation (RG-RES-20), treizième recherche sauvegardée (RG-HIST-05), lien de comparaison (RG-COMP-03, RG-COMP-04), navigateurs pris en charge non définis. Le niveau d'accessibilité visé est WCAG 2.2 AA (EF-A11Y-04).

## 5. Points non vérifiés

| Point | Raison |
|---|---|
| Règle La Poste (RG-RECH-05) | Aucune source INSEE consultée |
| Comportement de l'API réelle au-delà d'une réponse | Une seule réponse réelle lue, dans une copie datée du 16/10/2026 |
| Code renvoyé par l'API pour un département refusé (EC-05) | Déduit de l'OpenAPI, appel non effectué |
| Application déployée | Contenu de la page lu sur la version 2.1.0, puis comportements vérifiés en local sur la 2.1.2 |
| Firefox, Safari, appareils mobiles | Seul Chromium est utilisé par le test de fumée |
| Lecteurs d'écran, contrastes, score Lighthouse | Aucun outil ni mesure dans le dépôt |
| Exécution de la CI sur GitHub | Configuration lue, exécutions non consultées |

## 6. Matrice de traçabilité

Les tests cités sont ceux du dépôt. « Aucun » signale une exigence sans test automatisé dédié.

| Exigence | Règles | Critères d'acceptation | Fichiers source | Tests existants | `data-testid` |
|---|---|---|---|---|---|
| EF-RECH-01 | RG-RECH-01, RG-RECH-02, RG-RECH-03, RG-RECH-04, RG-RECH-05, RG-RECH-06, RG-RECH-07, RG-RECH-08 | CA-RECH-01, CA-RECH-02, CA-RECH-03, CA-RECH-04 | `src/core/query.js`, `src/config.js`, `src/core/luhn.js`, `src/ui/views/search.js`, `src/core/i18n.js` | `tests/integration/search.test.js` : recherche<br>`tests/unit/luhn-query.test.js` : query, luhn | `search-form`, `query-input`, `query-hint`, `identifier-warning`, `search-button`, `search-state`, `error-retry`, `results-grid`, `company-card-<siren>` |
| EF-RECH-02 | RG-RECH-09, RG-RECH-10, RG-RECH-11 | CA-RECH-05, CA-RECH-06, CA-RECH-07 | `src/ui/views/search.js`, `src/ui/autocomplete.js` | `tests/integration/shell.test.js` : autocomplétion | `query-input` |
| EF-RECH-03 | RG-RECH-12, RG-RECH-13 | CA-RECH-08, CA-RECH-09 | `src/config.js`, `src/app.js` | `tests/integration/shell.test.js` : navigation | Aucun |
| EF-FILT-01 | RG-FILT-01, RG-FILT-02, RG-FILT-03, RG-FILT-04, RG-FILT-05, RG-FILT-06, RG-FILT-07, RG-FILT-08, RG-FILT-09, RG-FILT-10, RG-FILT-11, RG-FILT-12, RG-FILT-13, RG-FILT-14, RG-FILT-15 | CA-FILT-01, CA-FILT-02, CA-FILT-03, CA-FILT-04 | `src/core/criteria.js`, `src/services/geo-api.js`, `src/ui/views/search.js` | `tests/unit/criteria.test.js` : validateCriteria<br>`tests/integration/search.test.js` : recherche | `advanced-filters-count`, `filter-category`, `filter-legal-form`, `filter-section`, `filter-labels`, `filter-label-<clé>`, `filter-revenue-min`, `filter-revenue-max`, `filter-net-min`, `filter-net-max`, `filter-person`, `filter-person-first-names` |
| EF-FILT-02 | RG-FILT-16, RG-FILT-17 | CA-FILT-05, CA-FILT-06, CA-FILT-07 | `src/ui/views/search.js` | `tests/integration/search.test.js` : recherche | `active-filters` |
| EF-RES-01 | RG-RES-01, RG-RES-02, RG-RES-03, RG-RES-04 | CA-RES-01, CA-RES-02, CA-RES-03 | `src/ui/render.js`, `src/ui/views/search.js` | `tests/integration/search.test.js` : recherche<br>`tests/unit/lists.test.js` : computeStats | `results-grid`, `results-table`, `results-stats`, `view-toggle`, `company-card-<siren>`, `favorite-toggle` |
| EF-RES-02 | RG-RES-05, RG-RES-06, RG-RES-07, RG-RES-08, RG-RES-09 | CA-RES-04, CA-RES-05 | `src/core/sort.js`, `src/ui/views/search.js` | `tests/unit/lists.test.js` : sortCompanies<br>`tests/integration/search.test.js` : recherche | `sort-select`, `local-filter`, `results-table` |
| EF-RES-03 | RG-RES-10, RG-RES-11, RG-RES-12 | CA-RES-06, CA-RES-07, CA-RES-08 | `src/ui/views/search.js`, `src/core/url-state.js` | `tests/integration/search.test.js` : recherche<br>`tests/unit/url-state.test.js` : positiveInt | Aucun |
| EF-RES-04 | RG-RES-13, RG-RES-14, RG-RES-15 | CA-RES-09, CA-RES-10 | `src/core/url-state.js`, `src/ui/views/search.js` | `tests/integration/views.test.js` : historique et recherches sauvegardées<br>`tests/unit/url-state.test.js` : stateToParams | Aucun |
| EF-ANA-01 | RG-ANA-01, RG-ANA-02, RG-ANA-03, RG-ANA-04 | CA-ANA-01, CA-ANA-02, CA-ANA-03 | `src/ui/views/search.js`, `src/core/aggregate.js` | `tests/integration/views.test.js` : analyse (N-7)<br>`tests/unit/lists.test.js` : aggregate | `analytics-toggle`, `analytics-panel`, `analytics-pages`, `analytics-cancel`, `analytics-progress`, `analytics-chart-<axe>`, `analytics-table-<axe>` |
| EF-FICHE-01 | RG-FICHE-01, RG-FICHE-02, RG-FICHE-03, RG-FICHE-04, RG-FICHE-05, RG-FICHE-06, RG-FICHE-07, RG-FICHE-08 | CA-FICHE-01, CA-FICHE-02, CA-FICHE-03 | `src/services/companies-api.js`, `src/ui/views/detail.js`, `src/core/company.js`, `src/core/finances.js` | `tests/integration/views.test.js` : fiche entreprise (N-1)<br>`tests/unit/company.test.js` : normalizeCompany<br>`tests/unit/finances-geo.test.js` : finances | `detail-state`, `detail-cached`, `detail-partial-diffusion`, `detail-vat`, `copy-vat`, `detail-labels`, `detail-finances-table`, `detail-finances-chart`, `detail-finances-empty`, `detail-directors`, `print-detail` |
| EF-FICHE-02 | RG-FICHE-09, RG-FICHE-10, RG-FICHE-11, RG-FICHE-12, RG-FICHE-13 | CA-FICHE-04, CA-FICHE-05, CA-FICHE-07, CA-FICHE-06 | `src/ui/views/detail.js`, `src/services/companies-api.js` | `tests/integration/views.test.js` : fiche entreprise (N-1) | `establishments-summary`, `establishments-unavailable`, `establishments-pagination` |
| EF-FAV-01 | RG-FAV-01, RG-FAV-02, RG-FAV-03, RG-FAV-04 | CA-FAV-01, CA-FAV-02, CA-FAV-03 | `src/app.js`, `src/ui/views/favorites.js` | `tests/integration/views.test.js` : favoris (N-4) | `favorite-toggle`, `favorite-card-<siren>`, `favorite-minimized` |
| EF-FAV-02 | RG-FAV-05, RG-FAV-06, RG-FAV-07, RG-FAV-08 | CA-FAV-04, CA-FAV-05, CA-FAV-06 | `src/ui/views/favorites.js`, `src/core/schema.js` | `tests/integration/views.test.js` : favoris (N-4)<br>`tests/unit/schema.test.js` : schema | `favorite-note`, `favorite-tags`, `favorite-save-meta`, `favorites-search`, `favorites-tag-filter`, `favorites-sort` |
| EF-FAV-03 | RG-FAV-09, RG-FAV-10, RG-FAV-11, RG-FAV-12, RG-FAV-13 | CA-FAV-07, CA-FAV-08, CA-FAV-09 | `src/ui/views/favorites.js`, `src/core/favorites-io.js` | `tests/integration/views.test.js` : favoris (N-4)<br>`tests/unit/schema.test.js` : favorites-io | `favorites-export`, `favorites-import`, `favorites-import-mode` |
| EF-FAV-04 | RG-FAV-14, RG-FAV-15, RG-FAV-16, RG-FAV-17 | CA-FAV-10, CA-FAV-11, CA-FAV-12 | `src/core/diff.js`, `src/ui/views/favorites.js` | `tests/integration/views.test.js` : favoris (N-4)<br>`tests/unit/lists.test.js` : diffSnapshots<br>`tests/integration/privacy.test.js` : cache hors ligne minimisé (#29) | `favorite-refresh`, `favorites-refresh`, `favorites-refresh-cancel`, `favorites-progress`, `favorite-changed-badge`, `favorite-changes`, `favorite-ack` |
| EF-COMP-01 | RG-COMP-01, RG-COMP-02, RG-COMP-03, RG-COMP-04 | CA-COMP-01, CA-COMP-02, CA-COMP-03 | `src/core/compare.js`, `src/ui/views/compare.js` | `tests/integration/views.test.js` : comparaison (N-8)<br>`tests/unit/lists.test.js` : compare | `compare-table`, `compare-panel-<siren>`, `compare-diff-only`, `compare-share`, `compare-move-left`, `compare-move-right` |
| EF-HIST-01 | RG-HIST-01, RG-HIST-02, RG-HIST-03, RG-HIST-04 | CA-HIST-01, CA-HIST-02, CA-HIST-03, CA-HIST-04 | `src/core/history.js`, `src/core/criteria.js`, `src/ui/views/history.js` | `tests/unit/lists.test.js` : history<br>`tests/integration/search.test.js` : recherche<br>`tests/integration/privacy.test.js` : nom de dirigeant recherché (#28) | `history-item` |
| EF-HIST-02 | RG-HIST-05, RG-HIST-06 | CA-HIST-05, CA-HIST-06, CA-HIST-07 | `src/core/history.js`, `src/app.js` | `tests/integration/views.test.js` : historique et recherches sauvegardées<br>`tests/integration/privacy.test.js` : nom de dirigeant recherché (#28) | `save-search-dialog`, `save-search-name`, `save-search-confirm`, `saved-search-item` |
| EF-PROX-01 | RG-PROX-01, RG-PROX-02, RG-PROX-03, RG-PROX-04, RG-PROX-05, RG-PROX-06 | CA-PROX-01, CA-PROX-02, CA-PROX-03, CA-PROX-04 | `src/core/url-state.js`, `src/ui/views/nearby.js`, `src/core/geo.js` | `tests/integration/shell.test.js` : à proximité (N-6)<br>`tests/unit/finances-geo.test.js` : geo | `nearby-form`, `nearby-place`, `nearby-use-location`, `nearby-point`, `nearby-radius`, `nearby-submit`, `nearby-state`, `nearby-grid`, `result-distance`, `result-osm-link` |
| EF-EXP-01 | RG-EXP-01, RG-EXP-02, RG-EXP-03, RG-EXP-04, RG-EXP-05, RG-EXP-06 | CA-EXP-01, CA-EXP-02, CA-EXP-03, CA-EXP-04 | `src/ui/export-dialog.js`, `src/core/export.js`, `src/core/csv.js`, `src/core/company.js` | `tests/integration/views.test.js` : export (N-10)<br>`tests/unit/csv-export.test.js` : csv, export | `export-columns`, `export-column-<id>`, `export-progress`, `export-confirm` |
| EF-RGPD-01 | RG-RGPD-01, RG-RGPD-02, RG-RGPD-03, RG-RGPD-04, RG-RGPD-05 | CA-RGPD-01, CA-RGPD-02, CA-RGPD-03 | `src/core/privacy.js`, `src/ui/views/privacy.js`, `src/services/storage.js` | `tests/integration/privacy.test.js` : page Confidentialité (N-16)<br>`tests/unit/privacy.test.js` : inventaire, effacement | `privacy-summary`, `privacy-inventory`, `privacy-count-<cat>`, `privacy-erase-<cat>`, `privacy-total-size`, `privacy-export`, `privacy-erase-all`, `privacy-status`, `erase-dialog`, `erase-ack`, `erase-confirm`, `erase-cancel` |
| EF-RGPD-02 | RG-RGPD-06, RG-RGPD-07, RG-RGPD-08, RG-RGPD-09, RG-RGPD-10 | CA-RGPD-04, CA-RGPD-05, CA-RGPD-06, CA-RGPD-07 | `src/core/privacy.js`, `src/ui/views/privacy.js` | `tests/integration/privacy.test.js` : durée de conservation, minimisation<br>`tests/unit/infra.test.js` : cache strategy | `privacy-retention`, `privacy-minimize`, `privacy-recipients`, `privacy-legal`, `privacy-license-link`, `favorite-minimized` |
| EF-PREF-01 | RG-PREF-01, RG-PREF-02, RG-PREF-03 | CA-PREF-01, CA-PREF-02, CA-PREF-03 | `src/ui/preferences.js`, `src/app.js` | `tests/integration/shell.test.js` : préférences, thème et langue | `preferences-open`, `preferences-dialog`, `pref-theme`, `pref-contrast`, `pref-density`, `pref-motion`, `pref-font-scale`, `pref-lang`, `lang-switch` |
| EF-PREF-02 | RG-PREF-04, RG-PREF-05 | CA-PREF-04, CA-PREF-05 | `src/core/shortcuts.js` | `tests/integration/shell.test.js` : navigation<br>`tests/unit/infra.test.js` : raccourcis | `shortcuts-dialog`, `pref-shortcuts` |
| EF-PWA-01 | RG-PWA-01, RG-PWA-02, RG-PWA-03, RG-PWA-04 | CA-PWA-01, CA-PWA-02, CA-PWA-03 | `src/app.js`, `src/core/cache-strategy.js`, `src/pwa.js` | `tests/unit/pwa.test.js` : registerServiceWorker<br>`tests/unit/infra.test.js` : cache strategy | `offline-banner`, `update-available` |
| EF-QA-01 | RG-QA-01, RG-QA-02, RG-QA-03, RG-QA-04 | CA-QA-01, CA-QA-02, CA-QA-03 | `src/main.js`, `src/qa-lab/fixtures.js`, `src/qa-lab/index.js` | `tests/unit/qa-lab.test.js` : toutes les suites | `qa-lab-banner`, `qa-lab-panel`, `qa-lab-scenario`, `qa-lab-latency`, `qa-lab-storage` |
| EF-APROP-01 | RG-APROP-01, RG-APROP-02 | CA-APROP-01, CA-APROP-02 | `src/ui/views/about.js` | `tests/integration/shell.test.js` : à propos (N-15) | `nav-about`, `about-version`, `about-api-status` |
| EF-RES-05 | RG-RES-28, RG-RES-29, RG-RES-30 | CA-RES-11, CA-RES-12 | `src/ui/views/search.js`, `src/app.js` | `tests/integration/evolutions.test.js` : sélection de plusieurs résultats (US-68) | `selection-bar`, `select-all`, `select-<siren>`, `selection-count`, `selection-add`, `selection-clear` |
| EF-FICHE-03 | RG-FICHE-14, RG-FICHE-15, RG-FICHE-16 | CA-FICHE-08 | `src/ui/raw-panel.js`, `sw.js`, `styles.css` | `tests/integration/evolutions.test.js` : réponse de l'API (US-62) | `raw-response`, `raw-load`, `raw-url`, `raw-json`, `raw-copy`, `raw-hide`, `raw-error` |
| EF-FAV-05 | RG-FAV-18, RG-FAV-19, RG-FAV-20, RG-FAV-21 | CA-FAV-13, CA-FAV-14 | `src/ui/undo-bar.js`, `src/core/favorites-undo.js`, `src/app.js`, `src/ui/views/privacy.js` | `tests/integration/evolutions.test.js` : annuler une suppression (US-65)<br>`tests/unit/evolutions.test.js` : restauration, barre d'annulation | `undo-bar`, `undo-message`, `undo-button` |
| EF-COMP-02 | RG-COMP-05, RG-COMP-06, RG-COMP-07, RG-COMP-08 | CA-COMP-04, CA-COMP-05 | `src/core/finance-series.js`, `src/ui/finance-evolution.js` | `tests/integration/evolutions.test.js` : évolution financière (US-67)<br>`tests/unit/evolutions.test.js` : séries financières | `finance-evolution`, `evolution-show`, `evolution-index`, `evolution-empty`, `evolution-single-year`, `evolution-error`, `evolution-retry`, `finance-chart-<grandeur>`, `finance-table-<grandeur>`, `finance-readout-<grandeur>` |
| EF-QA-02 | RG-QA-05, RG-QA-06, RG-QA-07 | CA-QA-04 | `src/core/exercises.js`, `src/ui/views/exercises.js` | `tests/integration/evolutions.test.js` : exercices QA (US-63)<br>`tests/unit/evolutions.test.js` : exercices QA | `nav-exercises`, `exercises-status`, `exercises-list`, `exercise-<id>`, `exercise-start`, `exercise-hint`, `exercise-done` |
| EF-APROP-02 | RG-APROP-03, RG-APROP-04, RG-APROP-05 | CA-APROP-03 | `src/core/bug-report.js`, `src/ui/report-dialog.js` | `tests/integration/evolutions.test.js` : ticket d'anomalie (US-64)<br>`tests/unit/evolutions.test.js` : ticket d'anomalie | `report-open`, `report-dialog`, `report-title`, `report-severity`, `report-steps`, `report-expected`, `report-actual`, `report-preview`, `report-copy`, `report-github`, `report-close` |
| EF-A11Y-01 | RG-A11Y-01, RG-A11Y-02, RG-A11Y-03, RG-A11Y-04, RG-A11Y-05 | CA-A11Y-01, CA-A11Y-02 | `styles.css`, `src/ui/focus-keeper.js`, `src/app.js`, `src/core/shortcuts.js`, `src/ui/autocomplete.js` | `tests/integration/accessibility.test.js` : clavier (US-72)<br>`tests/unit/accessibility.test.js` : focus conservé, raccourci d'annulation | `undo-bar`, `menu-toggle`, `favorite-toggle` |
| EF-A11Y-02 | RG-A11Y-06, RG-A11Y-07, RG-A11Y-08, RG-A11Y-09, RG-A11Y-10 | CA-A11Y-03, CA-A11Y-04 | `index.html`, `src/ui/views/detail.js`, `src/app.js`, `src/ui/autocomplete.js`, `src/ui/line-chart.js`, `src/ui/views/nearby.js` | `tests/integration/accessibility.test.js` : lecteur d'écran (US-73) | `detail-directors`, `raw-response`, `finance-evolution`, `results-table`, `nearby-grid` |
| EF-A11Y-03 | RG-A11Y-11, RG-A11Y-12, RG-A11Y-13 | CA-A11Y-05 | `styles.css` | `tests/unit/accessibility.test.js` : contraste des couleurs de texte | `pref-theme`, `pref-contrast` |
| EF-A11Y-04 | RG-A11Y-14, RG-A11Y-15, RG-A11Y-16 | CA-A11Y-06 | `index.html`, `src/ui/report-dialog.js` | `tests/integration/accessibility.test.js` : déclaration d'accessibilité (US-76) | `footer-accessibility`, `accessibility-statement`, `accessibility-status`, `accessibility-checks`, `accessibility-limits`, `accessibility-report` |
| Règles transverses | RG-RES-16, RG-RES-17, RG-RES-18, RG-RES-19, RG-RES-20, RG-RES-21, RG-RES-22, RG-RES-23, RG-RES-24, RG-RES-25, RG-RES-26, RG-RES-27 | CA-RECH-09, CA-RES-03, CA-FAV-03, CA-QA-02 | `src/services/http.js`, `src/ui/toast.js`, `src/ui/router.js`, `src/app.js` | `tests/integration/search.test.js` : erreurs réseau<br>`tests/integration/shell.test.js` : navigation | `error-retry`, `search-state`, `menu-toggle` |

**Exigences techniques**, regroupées par domaine

| Exigences | Règles liées | Critères d'acceptation | Fichiers source | Tests existants |
|---|---|---|---|---|
| ET-ARCHI-01 à ET-ARCHI-24 | RG-PWA-03, RG-RES-21 | CA-PWA-01, CA-PWA-02, CA-RES-09 | `package.json`, `index.html`, `README.md`, `src/core/`, `eslint.config.js`, `src/app.js`, `src/ui/router.js`, `src/core/url-state.js`, `sw.js`, `src/core/cache-strategy.js`, `version.json`, `src/pwa.js`, `src/ui/autocomplete.js`, `src/ui/render.js`, `src/core/i18n.js` | `tests/integration/shell.test.js` : navigation, préférences<br>`tests/unit/i18n-parity.test.js` : dictionnaires<br>`tests/unit/infra.test.js` : i18n, cache strategy<br>`tests/unit/url-state.test.js` : paramsToState |
| ET-API-01 à ET-API-14 | RG-FICHE-01, RG-FICHE-03, RG-RES-18 | CA-FICHE-02, CA-QA-02 | `src/core/company.js`, `src/services/http.js`, `src/core/rate-limiter.js`, `src/ui/views/search.js` | `tests/unit/http.test.js` : getJson, helpers<br>`tests/unit/services.test.js` : companies api, geo api<br>`tests/unit/company.test.js` : TVA, labels, statut<br>`tests/unit/infra.test.js` : rate limiter |
| ET-DATA-01 à ET-DATA-08 | RG-RGPD-05, RG-FAV-12, RG-HIST-03 | CA-FAV-03, CA-FAV-08, CA-HIST-04 | `src/core/schema.js`, `src/services/storage.js`, `src/app.js`, `src/state/store.js`, `src/core/export.js`, `src/core/favorites-io.js` | `tests/unit/schema.test.js` : schema, migration v1 → v2<br>`tests/unit/services.test.js` : storage<br>`tests/unit/csv-export.test.js` : export |
| ET-SEC-01 à ET-SEC-06 | RG-EXP-04 | CA-EXP-01 | `src/ui/dom.js`, `src/core/csv.js`, `src/core/schema.js`, `src/ui/render.js`, `.github/workflows/ci.yml` | `tests/integration/search.test.js` : sécurité<br>`tests/integration/shell.test.js` : sélecteurs v1.1.1 conservés |
| ET-QA-01 à ET-QA-08 | RG-QA-01 à RG-QA-04 | CA-QA-01, CA-QA-02, CA-QA-03 | `src/main.js`, `src/qa-lab/index.js` | `tests/unit/qa-lab.test.js` : toutes les suites<br>`tests/integration/shell.test.js` : sélecteurs v1.1.1 conservés |
| ET-CI-01 à ET-CI-05 | Aucune | Réussite de la CI | `src/core/`, `vitest.config.js`, `.github/workflows/ci.yml`, `scripts/build-site.mjs` | Aucun, contrôlé par l'exécution de la CI |

### Exigences sans test automatisé dédié

| Élément | Test à ajouter |
|---|---|
| RG-FAV-01 | Refus du 101e favori |
| RG-FAV-10 | Fusion des notes lors d'un import |
| RG-ANA-02 | Entreprise présente sur deux pages analysées |
| RG-HIST-04 | Effacement de l'historique sans toucher aux recherches sauvegardées |
| RG-RES-09, RG-PREF-03 | Comportements d'EC-04 et EC-06 |
| RG-FICHE-15, RG-FICHE-16 | Réponse de l'API hors ligne et à l'impression |
| RG-A11Y-10 | Parcours avec NVDA, JAWS ou VoiceOver |
| RG-A11Y-13 | Boutons actifs en thème sombre |
| ET-API-02 | Contrat avec l'API réelle |

## 7. Suites possibles

Idées d'exercices plus larges, à réaliser dans le dépôt Playwright quand l'envie s'en présente :

1. Un test de contrat contre l'API réelle, qui détecterait EC-07 et toute évolution de l'API.
2. Un audit d'accessibilité automatisé avec axe-core.
3. Le test de fumée sur Firefox et WebKit.
4. L'automatisation des critères Gherkin des spécifications fonctionnelles, en commençant par un domaine.
