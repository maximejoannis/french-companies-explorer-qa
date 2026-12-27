# Changelog

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [2.3.0] — 2026-12-27

### Ajouté
- **Clavier** (US-72) : le focus reste en place après chaque action, au lieu de revenir en haut de page. Touche `z` pour annuler une suppression de favoris, Échap pour fermer le menu mobile.
- **Lecteurs d'écran** (US-73) : titres structurés dans chaque vue, zones défilantes nommées, annonces pour les suggestions, la fiche chargée, les erreurs et les messages temporaires.
- **Contrastes** (US-74) : textes à 4,5:1 au moins et bordures de champ à 3:1 au moins, dans les deux thèmes. Un test automatique contrôle les couleurs.
- **Déclaration d'accessibilité** (US-76) : page `?view=accessibility`, depuis le pied de page. Aucune conformité n'est revendiquée.

### Corrigé
- À proximité : le bouton ♥ gardait son ancien état après un clic.
- Thème sombre : un favori actif ne se distinguait pas d'un favori inactif.

### Limites connues
- Aucun audit RGAA complet et aucun essai avec un lecteur d'écran réel.
- Sur mobile, la fiche entreprise et la page Confidentialité débordent en largeur.

## [2.2.0] — 2026-12-27

### Ajouté
- **Réponse de l'API** (US-62) : la fiche affiche au clic l'adresse appelée et le JSON reçu, avec copie.
- **Exercices QA** (US-63) : page `?view=exercises`, 8 exercices sur 3 niveaux avec indice, lien vers le Labo QA et suivi local.
- **Signaler une anomalie** (US-64) : ticket prérempli, à copier en Markdown ou à ouvrir dans GitHub. Le nom de dirigeant et la position sont retirés de l'URL.
- **Annuler** (US-65) : un favori retiré, ou toute la liste, peut être restauré pendant 10 secondes, avec notes et tags.
- **Évolution financière** (US-67) : chiffre d'affaires et résultat net par exercice pour les entreprises comparées, avec tableaux et indice 100.
- **Sélection multiple** (US-68) : ajout de plusieurs résultats aux favoris en une fois.
- Nouvelle clé `fce:v2:exercises`, présente dans l'inventaire, l'export et l'effacement de la page Confidentialité.

### Limite connue
- L'API publie en général un seul exercice par entreprise. Avec des données réelles, l'évolution financière affiche alors les valeurs et le signale.

## [2.1.2] — 2026-12-26

### Corrigé
- #32 — À proximité : un rayon de 5 km, omis de l'URL, devenait 1 km au rechargement ou dans un lien partagé.
- #33 — Labo QA : les données fictives renvoyaient les établissements pour une recherche par SIREN, alors que l'API réelle n'en renvoie jamais. Elles sont alignées sur l'API, et la fiche explique désormais pourquoi la liste est vide.
- #34 — Labo QA : les filtres région, résultat net et prénom(s) du dirigeant étaient ignorés par les données fictives.

## [2.1.1] — 2026-12-26

### Corrigé
- #28 — Le nom et les prénoms de dirigeant saisis dans les filtres étaient enregistrés dans l'historique et les recherches sauvegardées. Ils ne le sont plus, et ceux déjà enregistrés sont effacés au chargement. Ils restent dans l'URL pour le partage de lien.
- #29 — Le cache hors ligne conservait le nom et l'adresse des entrepreneurs individuels et des unités en diffusion partielle, ainsi que des adresses de requête contenant un nom de dirigeant ou une position. Le cache est désormais minimisé et l'ancien est supprimé à la mise à jour.
- #30 — Export CSV : un nombre négatif (résultat net) était précédé d'une apostrophe et devenait du texte. Les textes commençant par `-` restent neutralisés.

### Modifié
- Hors ligne, les recherches à proximité et celles filtrées par dirigeant ne sont plus disponibles (jamais mises en cache).

### Sécurité
- Dépendances de développement (`cross-spawn`, `parse5`, `undici`, `vite`) mises à jour dans `package-lock.json` : `npm audit --audit-level=high` repasse au vert.

## [2.1.0] — 2026-10-11

### Ajouté
- **Page Confidentialité** (`?view=privacy`, pied de page, raccourci `g` puis `p`) : résumé, destinataires des données, droits, mentions légales.
- **Mes données** : inventaire en temps réel du stockage local par catégorie, **export JSON** (portabilité), **effacement par catégorie** et **effacement total** confirmé (localStorage v1/v2, sessionStorage, caches du service worker), sans toucher aux autres applications de la même origine.
- **Durée de conservation** de l'historique réglable (30, 90 — par défaut —, 365 jours ou sans limite), purge automatique au chargement.
- **Minimisation** : nom, adresse, code postal, SIRET et coordonnées des entrepreneurs individuels non enregistrés (option active par défaut, appliquée rétroactivement) ; unités en **diffusion partielle** Sirene (`statut_diffusion = "P"`) jamais enregistrées avec leur nom, bandeau d'information sur la fiche.
- Purge des réponses API de plus de 24 h dans le cache hors ligne.
- Labo QA : stockage simulé `qaStorage=blocked|quota`.
- `LICENSE` (MIT + avis sur les données et le RGPD), `PRIVACY.md`, plan de tests `docs/RGPD-TESTS.md` (24 scénarios), pied de page.

### Corrigé
- #27 — Les clés v1 (`fce_*`) étaient conservées après la migration : un favori supprimé en v2 subsistait en v1. Elles sont désormais supprimées après une migration réussie (et nettoyées sur les installations déjà migrées).

## [2.0.0] — 2026-10-11

### Ajouté
- **Fiche enrichie** : dirigeants, finances (tableau + graphique), labels, TVA intracommunautaire, nombre d'établissements ouverts, établissements paginés, impression/PDF.
- **Filtres étendus** : catégorie, forme juridique, section NAF, labels (`est_*`), CA et résultat net min/max, nom et prénoms de dirigeant ; compteur de filtres actifs ; avertissement « filtres ignorés » pour les recherches par identifiant.
- **Validation SIREN/SIRET** par clé de Luhn (exception La Poste), saisie avec espaces acceptée.
- **Favoris** : notes, tags, recherche, tri, import/export JSON validé (fusion ou remplacement), veille des changements.
- **Mode Labo QA** (`?qa=1`) : latence, erreurs HTTP, timeout, JSON invalide, vide, hors ligne, données fictives déterministes.
- **Recherche à proximité** (`/near_point`) par commune ou géolocalisation arrondie.
- **Analyse** graphique multi-pages (SVG accessibles + tableaux de données).
- **Comparaison** partageable par URL, « différences seules », réordonnancement accessible.
- **Vue tableau** triable et filtre local des résultats.
- **Export** multi-pages (500 lignes max), choix des colonnes, export des favoris.
- **PWA** installable, consultable hors ligne, invitation à recharger lors d'une mise à jour.
- **Raccourcis clavier** désactivables, **préférences d'affichage**, **interface FR/EN**, page **À propos**.
- Menu de navigation pour mobile et tablette.
- Outillage : Vitest + jsdom, couverture V8 avec seuils bloquants, ESLint (`no-unsanitized`), vérification de types JSDoc, Prettier, CI GitHub Actions (lint, types, tests, audit, test de fumée Chromium, déploiement Pages conditionné), Dependabot.

### Modifié
- Refonte complète : `app.js` monolithique remplacé par des modules ES (`src/core` pur, `src/services`, `src/ui`), point d'entrée `init()` aux dépendances injectables.
- URL comme source de vérité (`?view=`, `siren`, `sirens`, proximité), navigation `pushState`.
- Stockage `fce:v2:*` versionné et validé ; migration automatique des données v1.1.1.
- Police Poppins auto-hébergée ; Content-Security-Policy stricte.
- Compteur de résultats au singulier/pluriel ; titres d'onglet par vue.

### Corrigé
- 21 anomalies de l'audit initial et 5 nouvelles (#22 à #26) : XSS par attributs, stockage corrompu, thème non validé, injection CSV, absence de timeout, réponses obsolètes, fiche par SIREN non vérifiée, quota de stockage, autocomplétion, tri des dates, favoris hors résultats, presse-papiers, toasts, deep-linking, `prompt()`, focus initial, codes commune corses, établissements fermés (`F`), navigation mobile, grille des statistiques, codes département. Détail : `docs/AUDIT.md`.

### Sécurité
- Aucun `innerHTML` dynamique (règle de lint bloquante), URLs `href` en liste blanche, CSP, `referrer` restreint, données personnelles jamais persistées.

## 1.1.1 — 2026-09-22

- correction de la régression visuelle du Hero : suppression du contour de focus parasite et adaptation responsive du titre ;
- correction des 14 anomalies QA documentées ;
- filtres NAF, département, région, effectif et commune résolue en code INSEE ;
- autocomplétion accessible et résistante aux réponses obsolètes ;
- partage d’une recherche par URL canonique ;
- comparaison jusqu’à trois entreprises avec valeurs inconnues neutres ;
- export CSV/JSON configurable, protégé pendant le chargement ;
- amélioration des noms accessibles, du focus, des annonces et des animations réduites.
