# Spécifications fonctionnelles : French Companies Explorer

| Élément | Valeur |
|---|---|
| Version de l'application | 2.3.0 |
| Base analysée | Commit `78b8ec8` et évolutions 2.3.0 |
| Date | 27/12/2026 |
| Statut | Brouillon à valider |

> Ce document décrit l'application **telle qu'elle fonctionne**, écarts compris. Les écarts (`EC-nn`) sont détaillés dans [ECARTS_ET_QUESTIONS.md](ECARTS_ET_QUESTIONS.md), les mécanismes (`ET-…`) dans [SPECIFICATIONS_TECHNIQUES.md](SPECIFICATIONS_TECHNIQUES.md).

**Sommaire**

- [1. Présentation](#1-présentation)
- [2. Glossaire](#2-glossaire)
- [3. Carte des écrans](#3-carte-des-écrans)
- [4. Fonctionnalités](#4-fonctionnalités)
  - [4.1 Recherche](#41-recherche)
    - [EF-RECH-01 : Rechercher une entreprise](#ef-rech-01--rechercher-une-entreprise)
    - [EF-RECH-02 : Obtenir des suggestions d'entreprises](#ef-rech-02--obtenir-des-suggestions-dentreprises)
    - [EF-RECH-03 : Lancer une recherche d'exemple depuis l'accueil](#ef-rech-03--lancer-une-recherche-dexemple-depuis-laccueil)
  - [4.2 Filtres](#42-filtres)
    - [EF-FILT-01 : Filtrer une recherche](#ef-filt-01--filtrer-une-recherche)
    - [EF-FILT-02 : Voir et retirer les filtres actifs](#ef-filt-02--voir-et-retirer-les-filtres-actifs)
  - [4.3 Résultats](#43-résultats)
    - [EF-RES-01 : Consulter les résultats](#ef-res-01--consulter-les-résultats)
    - [EF-RES-02 : Trier et filtrer la page affichée](#ef-res-02--trier-et-filtrer-la-page-affichée)
    - [EF-RES-03 : Parcourir les pages](#ef-res-03--parcourir-les-pages)
    - [EF-RES-04 : Partager une recherche](#ef-res-04--partager-une-recherche)
    - [EF-RES-05 : Ajouter plusieurs résultats aux favoris](#ef-res-05--ajouter-plusieurs-résultats-aux-favoris)
  - [4.4 Analyse graphique](#44-analyse-graphique)
    - [EF-ANA-01 : Analyser la répartition des résultats](#ef-ana-01--analyser-la-répartition-des-résultats)
  - [4.5 Fiche entreprise](#45-fiche-entreprise)
    - [EF-FICHE-01 : Consulter la fiche d'une entreprise](#ef-fiche-01--consulter-la-fiche-dune-entreprise)
    - [EF-FICHE-02 : Consulter les établissements](#ef-fiche-02--consulter-les-établissements)
    - [EF-FICHE-03 : Consulter la réponse de l'API](#ef-fiche-03--consulter-la-réponse-de-lapi)
  - [4.6 Favoris](#46-favoris)
    - [EF-FAV-01 : Ajouter et retirer un favori](#ef-fav-01--ajouter-et-retirer-un-favori)
    - [EF-FAV-02 : Organiser ses favoris](#ef-fav-02--organiser-ses-favoris)
    - [EF-FAV-03 : Exporter et importer ses favoris](#ef-fav-03--exporter-et-importer-ses-favoris)
    - [EF-FAV-04 : Suivre les changements d'un favori](#ef-fav-04--suivre-les-changements-dun-favori)
    - [EF-FAV-05 : Annuler une suppression](#ef-fav-05--annuler-une-suppression)
  - [4.7 Comparaison](#47-comparaison)
    - [EF-COMP-01 : Comparer des entreprises](#ef-comp-01--comparer-des-entreprises)
    - [EF-COMP-02 : Comparer l'évolution financière](#ef-comp-02--comparer-lévolution-financière)
  - [4.8 Historique](#48-historique)
    - [EF-HIST-01 : Retrouver ses recherches récentes](#ef-hist-01--retrouver-ses-recherches-récentes)
    - [EF-HIST-02 : Sauvegarder une recherche](#ef-hist-02--sauvegarder-une-recherche)
  - [4.9 Proximité](#49-proximité)
    - [EF-PROX-01 : Chercher autour d'un point](#ef-prox-01--chercher-autour-dun-point)
  - [4.10 Export](#410-export)
    - [EF-EXP-01 : Exporter des entreprises](#ef-exp-01--exporter-des-entreprises)
  - [4.11 Confidentialité](#411-confidentialité)
    - [EF-RGPD-01 : Consulter, exporter et effacer ses données](#ef-rgpd-01--consulter-exporter-et-effacer-ses-données)
    - [EF-RGPD-02 : Limiter la conservation et les données personnelles](#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles)
  - [4.12 Préférences](#412-préférences)
    - [EF-PREF-01 : Adapter l'affichage et la langue](#ef-pref-01--adapter-laffichage-et-la-langue)
    - [EF-PREF-02 : Utiliser les raccourcis clavier](#ef-pref-02--utiliser-les-raccourcis-clavier)
  - [4.13 Application installable](#413-application-installable)
    - [EF-PWA-01 : Installer l'application et l'utiliser hors ligne](#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne)
  - [4.14 Labo QA](#414-labo-qa)
    - [EF-QA-01 : Simuler des situations difficiles](#ef-qa-01--simuler-des-situations-difficiles)
    - [EF-QA-02 : Suivre des exercices QA](#ef-qa-02--suivre-des-exercices-qa)
  - [4.15 À propos](#415-à-propos)
    - [EF-APROP-01 : Connaître la version et l'état des API](#ef-aprop-01--connaître-la-version-et-létat-des-api)
    - [EF-APROP-02 : Signaler une anomalie](#ef-aprop-02--signaler-une-anomalie)
  - [4.16 Accessibilité](#416-accessibilité)
    - [EF-A11Y-01 : Utiliser l'application au clavier](#ef-a11y-01--utiliser-lapplication-au-clavier)
    - [EF-A11Y-02 : Comprendre l'application avec un lecteur d'écran](#ef-a11y-02--comprendre-lapplication-avec-un-lecteur-décran)
    - [EF-A11Y-03 : Lire les textes avec un contraste suffisant](#ef-a11y-03--lire-les-textes-avec-un-contraste-suffisant)
    - [EF-A11Y-04 : Consulter la déclaration d'accessibilité](#ef-a11y-04--consulter-la-déclaration-daccessibilité)
- [5. Règles transverses](#5-règles-transverses)
- [6. Catalogue des messages](#6-catalogue-des-messages)
- [7. Confidentialité](#7-confidentialité)
- [8. Exigences non fonctionnelles visibles](#8-exigences-non-fonctionnelles-visibles)

**Marqueurs de preuve**

| Marqueur | Sens |
|---|---|
| `[Vérifié]` | Observé par un test automatisé du dépôt ou par une exécution pendant la rédaction |
| `[Lu dans le code]` | Lu dans le code, non exécuté |
| `[À confirmer]` | Non établi ; repris dans le fichier des écarts |

## 1. Présentation

### 1.1 Objectif

L'application permet de rechercher, consulter, suivre, comparer et exporter des informations publiques sur les entreprises françaises. Elle sert de **terrain d'entraînement QA** : ses parcours, ses erreurs simulables et ses sélecteurs stables sont conçus pour être testés.

### 1.2 Utilisateurs et besoins

| Profil | Besoin |
|---|---|
| Visiteur | Trouver une entreprise et consulter ses informations publiques |
| Testeur QA manuel | Exécuter des parcours variés sur des données réelles ou fictives |
| Automaticien QA | Piloter l'application par des sélecteurs, des URL et des scénarios stables |
| Testeur d'API | Comparer la réponse de l'API à ce qui est affiché |

Il n'existe ni compte, ni authentification, ni rôle : tous les utilisateurs ont les mêmes droits.

### 1.3 Périmètre

| Inclus | Exclu |
|---|---|
| Recherche, filtres, tri, analyse, fiche | Modification des données d'entreprise |
| Favoris, comparaison, historique, export | Synchronisation entre navigateurs ou appareils |
| Recherche à proximité | Carte interactive |
| Gestion des données locales (RGPD) | Compte utilisateur et sauvegarde sur serveur |
| Labo QA | Tests Playwright (dépôt séparé) |

## 2. Glossaire

| Terme | Définition |
|---|---|
| **SIREN** | Identifiant d'une entreprise : 9 chiffres |
| **SIRET** | Identifiant d'un établissement : 14 chiffres, dont les 9 premiers sont le SIREN |
| **Clé de Luhn** | Calcul de contrôle qui détecte une faute de frappe dans un SIREN ou un SIRET |
| **Établissement** | Lieu où l'entreprise exerce son activité. Le siège en est un |
| **Code NAF** | Code d'activité au format `56.10A` |
| **Section NAF** | Grand secteur d'activité, désigné par une lettre de A à U |
| **Code INSEE de commune** | Identifiant officiel d'une commune, différent du code postal |
| **Tranche d'effectif** | Fourchette du nombre de salariés |
| **PME, ETI, GE** | Petite ou moyenne entreprise, entreprise de taille intermédiaire, grande entreprise |
| **CA** | Chiffre d'affaires |
| **Entrepreneur individuel** | Entreprise dont le nom est celui d'une personne physique |
| **Diffusion partielle** | Statut d'une personne qui s'est opposée à la diffusion de certaines de ses données auprès de l'INSEE |
| **Instantané** | Copie réduite des informations d'une entreprise, enregistrée dans le navigateur |
| **Minimisation** | Retrait du nom, de l'adresse et des autres données qui identifient une personne avant l'enregistrement |
| **Veille** | Comparaison entre l'instantané d'un favori et les données actuelles |
| **Toast** | Message temporaire affiché en bas de l'écran |
| **Puce** | Étiquette qui représente un filtre actif et permet de le retirer |
| **Labo QA** | Mode qui simule des erreurs, de la latence et des données fictives |

## 3. Carte des écrans

```mermaid
flowchart LR
  home["Accueil"] --> search["Recherche"]
  search --> detail["Fiche entreprise"]
  nearby["À proximité"] --> detail
  favorites["Favoris"] --> detail
  compare["Comparaison"] --> detail
  history["Historique"] --> search
  detail --> search
  search --> compare
  detail --> compare
  exercises["Exercices"] --> search
  about["À propos"] --> privacy["Confidentialité"]
```

La barre de navigation donne accès à Recherche, À proximité, Favoris, Comparer, Historique, Exercices et À propos depuis tous les écrans.

| Vue | Rôle | URL | Accès |
|---|---|---|---|
| Accueil | Présenter l'application et lancer un exemple | sans paramètre | Logo, `g` puis `o` |
| Recherche | Chercher et exploiter des résultats | `?q=…` ou `?view=search` | Menu, `/`, `g` puis `s` |
| Fiche entreprise | Afficher le détail d'une entreprise | `?view=detail&siren=…` | Bouton « Voir la fiche » |
| Favoris | Gérer les entreprises suivies | `?view=favorites` | Menu, `g` puis `f` |
| Comparaison | Comparer des entreprises | `?view=compare&sirens=…` | Menu, `g` puis `c` |
| Historique | Relancer une recherche passée ou sauvegardée | `?view=history` | Menu, `g` puis `h` |
| À proximité | Chercher autour d'un point | `?view=nearby&lat=…&lon=…` | Menu, `g` puis `n` |
| Exercices | S'entraîner avec le Labo QA | `?view=exercises` | Menu |
| À propos | Version, état des API, nouveautés | `?view=about` | Menu, pied de page, `g` puis `a` |
| Accessibilité | Déclaration d'accessibilité | `?view=accessibility` | Pied de page |
| Confidentialité | Gérer ses données locales | `?view=privacy` | Pied de page, À propos, `g` puis `p` |

## 4. Fonctionnalités

### 4.1 Recherche

#### EF-RECH-01 : Rechercher une entreprise

**Besoin.** En tant que visiteur, je veux chercher une entreprise par nom, mot-clé, SIREN ou SIRET afin de la retrouver rapidement.
**Accès.** Vue Recherche, `?q=<texte>`, raccourci `/`.
**Préconditions.** Aucune.

**Parcours nominal**

1. L'utilisateur saisit un texte. Une aide sous le champ indique le type de saisie détecté.
2. Il valide avec le bouton « Rechercher » ou la touche Entrée.
3. Le système affiche « Recherche en cours… », puis les résultats, leur nombre total et les statistiques de la page.
4. Le système met à jour l'URL et ajoute la recherche à l'historique.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Champ vide | Validation sans texte | Aucun appel | « Entre un terme de recherche. » |
| Mauvaise longueur | Chiffres seuls, ni 9 ni 14 | Aucun appel | « Identifiant invalide : un SIREN contient 9 chiffres et un SIRET 14 chiffres » |
| Clé SIREN incorrecte | 9 chiffres, clé invalide | Avertissement, recherche autorisée | « Format SIREN correct mais clé de contrôle invalide : vérifie la saisie (la recherche reste possible). » |
| Clé SIRET incorrecte | 14 chiffres, clé invalide | Avertissement, recherche autorisée | « Format SIRET correct mais clé de contrôle invalide : vérifie la saisie (la recherche reste possible). » |
| Texte trop long | Plus de 100 caractères | Aucun appel | « Recherche trop longue (100 caractères maximum). » |
| Aucun résultat | Réponse vide | État vide | « Aucune entreprise ne correspond à cette recherche. » |
| Erreur d'API | Voir section 5.1 | Message et bouton « Réessayer » | Selon l'erreur |

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Recherche d'entreprise | Oui | Texte, 100 caractères au maximum | Vide | À la saisie et à la validation |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RECH-01 | Les espaces multiples sont réduits. Une saisie composée de chiffres et d'espaces est lue sans espaces : `356 000 000` devient `356000000` | `src/core/query.js`, `normalizeQuery` | [Vérifié] |
| RG-RECH-02 | 9 chiffres sont traités comme un SIREN, 14 chiffres comme un SIRET, tout autre nombre est refusé | `src/core/query.js`, `detectQueryType` | [Vérifié] |
| RG-RECH-03 | Une saisie de plus de 100 caractères (`queryMaxLength`) est refusée. Le champ accepte la frappe jusqu'à 120 caractères | `src/config.js`, `LIMITS` | [Vérifié] |
| RG-RECH-04 | Une clé de Luhn incorrecte produit un avertissement sans bloquer la recherche | `src/core/query.js`, `detectQueryType` | [Vérifié] |
| RG-RECH-05 | Un SIRET de La Poste (SIREN `356000000`) est valide si la somme de ses 14 chiffres est un multiple de 5 | `src/core/luhn.js`, `isValidSiret` | [À confirmer] auprès de l'INSEE |
| RG-RECH-06 | Une recherche par SIREN ou SIRET ignore tous les filtres. L'avertissement « Recherche par identifiant : les filtres sont ignorés par l'API. » s'affiche si un filtre est actif | `src/ui/views/search.js`, `renderHint` | [Vérifié] |
| RG-RECH-07 | Une seule recherche est active. Une réponse devenue obsolète est ignorée | `src/ui/views/search.js`, `run` | [Vérifié] |
| RG-RECH-08 | Le compteur accorde « résultat » au singulier et au pluriel | `src/core/i18n.js`, `createTranslator` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RECH-01 (RG-RECH-01, RG-RECH-02)
Étant donné que le Labo QA sert les données fictives
Quand je recherche "900 000 001"
Alors la carte "BOULANGERIE DES TESTS" s'affiche
Et le compteur indique "1 résultat"

# CA-RECH-02 (RG-RECH-02)
Étant donné que je suis sur la vue Recherche
Quand je recherche "12345678"
Alors le message « Identifiant invalide : un SIREN contient 9 chiffres et un SIRET 14 chiffres » s'affiche
Et aucun appel n'est envoyé à l'API

# CA-RECH-03 (RG-RECH-04)
Étant donné que je suis sur la vue Recherche
Quand je saisis "123456789"
Alors le message « Format SIREN correct mais clé de contrôle invalide : vérifie la saisie (la recherche reste possible). » s'affiche
Et je peux quand même lancer la recherche

# CA-RECH-04 (RG-RECH-03)
Étant donné une saisie de 100 caractères
Quand je lance la recherche
Alors un appel est envoyé à l'API
Et avec 101 caractères, le message « Recherche trop longue (100 caractères maximum). » s'affiche sans appel
```

**Sélecteurs de test** : `search-form`, `query-input`, `query-hint`, `identifier-warning`, `search-button`, `search-state`, `error-retry`, `results-grid`, `company-card-<siren>`

#### EF-RECH-02 : Obtenir des suggestions d'entreprises

**Besoin.** En tant que visiteur, je veux des suggestions pendant la saisie afin d'éviter les fautes et de gagner du temps.
**Accès.** Champ de recherche.
**Préconditions.** La saisie contient au moins 3 caractères et n'est pas composée uniquement de chiffres.

**Parcours nominal**

1. L'utilisateur saisit au moins 3 caractères.
2. Le système affiche « Chargement des suggestions… », puis 5 suggestions au maximum.
3. L'utilisateur choisit une suggestion à la souris, ou avec les flèches et Entrée.
4. Le système lance la recherche sur le nom choisi.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Aucune suggestion | Réponse vide | Message dans la liste | « Aucune suggestion. » |
| Erreur | Échec de l'appel | La recherche classique reste utilisable | « Suggestions indisponibles. La recherche classique reste disponible. » |
| Fermeture | Échap ou clic extérieur | La liste se ferme | Aucun |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RECH-09 | L'appel part 300 ms après la dernière frappe (`autocompleteDelayMs`), à partir de 3 caractères | `src/ui/views/search.js`, `createSearchView` | [Vérifié] |
| RG-RECH-10 | Une saisie composée uniquement de chiffres et d'espaces ne déclenche aucune suggestion | `src/ui/views/search.js`, `createSearchView` | [Vérifié] |
| RG-RECH-11 | Les flèches parcourent la liste en boucle. Chaque liste garde sa propre position | `src/ui/autocomplete.js`, `createAutocomplete` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RECH-05 (RG-RECH-09, RG-RECH-11)
Étant donné que le Labo QA sert les données fictives
Quand je saisis "caf", puis que je presse Flèche bas et Entrée
Alors la recherche se lance sur "CAFÉ DES ASSERTIONS"

# CA-RECH-06 (RG-RECH-09)
Étant donné que la vue Recherche est affichée
Quand je saisis 2 caractères
Alors aucune liste de suggestions ne s'affiche

# CA-RECH-07 (EF-RECH-02)
Étant donné que l'API répond en erreur
Quand je saisis "boulangerie"
Alors le message « Suggestions indisponibles. La recherche classique reste disponible. » s'affiche
```

**Sélecteurs de test** : `query-input`, et les identifiants HTML `companySuggestions`, `company-option-<n>`

#### EF-RECH-03 : Lancer une recherche d'exemple depuis l'accueil

**Besoin.** En tant que nouvel utilisateur, je veux lancer un exemple afin de découvrir l'application sans savoir quoi chercher.
**Accès.** Vue Accueil.

**Parcours nominal**

1. L'utilisateur choisit une des quatre suggestions, ou « Voir un exemple ».
2. Le système ouvre la vue Recherche avec les résultats et ajoute la recherche à l'historique.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RECH-12 | Les exemples sont « La Poste », « Renault », « Université de Strasbourg » et « API Restauration ». « Voir un exemple » en tire un au hasard | `src/config.js`, `DEMO_QUERIES` | [Vérifié] |
| RG-RECH-13 | Un exemple se lance sans aucun filtre, même si le formulaire en contenait | `src/app.js`, `init` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-RECH-08 (RG-RECH-12)
Étant donné que je suis sur l'accueil
Quand je clique sur "La Poste"
Alors la vue Recherche s'ouvre avec "q=La+Poste" dans l'URL

# CA-RECH-09 (EF-RECH-03)
Étant donné que l'API est injoignable
Quand je clique sur "Renault"
Alors le message « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » s'affiche avec le bouton "Réessayer"
```

**Sélecteurs de test** : attribut `data-query`, identifiant `randomDemoBtn`

### 4.2 Filtres

#### EF-FILT-01 : Filtrer une recherche

**Besoin.** En tant qu'utilisateur, je veux affiner ma recherche afin d'obtenir une liste plus courte et plus pertinente.
**Accès.** Vue Recherche, section « Filtres avancés ».
**Préconditions.** Un texte de recherche est saisi : les filtres seuls ne suffisent pas.

**Parcours nominal**

1. L'utilisateur ouvre « Filtres avancés » et renseigne un ou plusieurs critères.
2. Un compteur indique le nombre de filtres actifs.
3. Il lance la recherche. Le système contrôle les critères, puis affiche les résultats filtrés.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Commune saisie sans suggestion | Validation | Le système cherche la commune : « Validation de la commune… » | « Commune introuvable. Sélectionne une suggestion valide. » si elle n'existe pas |
| Format invalide | Validation | Aucun appel de recherche | Voir le tableau des champs |

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle : règle et message exact |
|---|---|---|---|---|
| Code postal | Non | Un ou plusieurs codes de 5 chiffres, séparés par des virgules | Vide | RG-FILT-01 : « Le code postal doit contenir 5 chiffres. » |
| Commune | Non | Texte, 80 caractères au maximum | Vide | RG-FILT-02 : « Le code commune (INSEE) est invalide. » |
| Code NAF | Non | `56.10A` | Vide | RG-FILT-03 : « Le code NAF attendu suit le format 56.10A. » |
| Département | Non | 2 chiffres, `97x`, `2A` ou `2B` | Vide | RG-FILT-04 : « Le code département est invalide. » |
| Région | Non | 2 chiffres | Vide | RG-FILT-05 : « Le code région doit contenir 2 chiffres. » |
| Tranche d'effectif | Non | Liste de 16 tranches | Toutes | Liste fermée |
| État | Non | Tous, En activité, Cessée | Tous | Liste fermée |
| Catégorie | Non | PME, ETI, Grande entreprise | Toutes | Liste fermée |
| Forme juridique | Non | Liste de 11 formes | Toutes | RG-FILT-06 : « La forme juridique doit être un code INSEE à 4 chiffres. » |
| Secteur (section NAF) | Non | Lettre de A à U | Tous | Liste fermée |
| CA min et max | Non | Nombre entier positif ou nul | Vide | RG-FILT-07, RG-FILT-08, RG-FILT-09 |
| Résultat net min et max | Non | Nombre entier, négatif accepté | Vide | RG-FILT-07, RG-FILT-10 |
| Nom et prénom(s) du dirigeant | Non | Lettres, espaces, apostrophes, tirets ; 60 caractères | Vide | RG-FILT-11 : « Le nom du dirigeant ne doit contenir que des lettres, espaces, apostrophes ou tirets. » |
| Labels et statuts | Non | 8 cases à cocher | Aucune | Liste fermée |
| Résultats par page | Non | 10, 20 ou 25 | 20 | Liste fermée |

Les 8 labels filtrables sont : ESS, RGE, Bio, Qualiopi, SIAE, Société à mission, Association, Entrepreneur individuel.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FILT-01 | Le code postal contient un ou plusieurs groupes de 5 chiffres séparés par des virgules. Les espaces sont retirés | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-02 | La commune est convertie en code INSEE : 5 chiffres, ou `2A` ou `2B` suivi de 3 chiffres | `src/services/geo-api.js`, `resolveCity` | [Vérifié] |
| RG-FILT-03 | Le code NAF suit le format 2 chiffres, un point, 2 chiffres, une lettre. Les minuscules sont acceptées | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-04 | Le département accepte 2 chiffres, `97` suivi d'un chiffre, `2A` ou `2B`. Des codes inexistants passent le contrôle (EC-05) | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-05 | La région est un code de 2 chiffres | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-06 | La forme juridique est un code de 4 chiffres | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-07 | Un montant est un entier de 15 chiffres au maximum. Sinon : « Les montants doivent être des nombres entiers. » | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-08 | Un CA négatif est refusé : « Le chiffre d’affaires ne peut pas être négatif. » | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-09 | Le CA minimum ne dépasse pas le CA maximum : « Le CA minimum doit être inférieur ou égal au CA maximum. » | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-10 | Le résultat net minimum ne dépasse pas le maximum : « Le résultat net minimum doit être inférieur ou égal au maximum. » | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-11 | Le nom et les prénoms du dirigeant ne contiennent que des lettres, espaces, apostrophes et tirets, sur 60 caractères (`personNameMax`) | `src/core/criteria.js`, `validateCriteria` | [Vérifié] |
| RG-FILT-12 | Une valeur hors liste fermée, dans l'URL ou dans le stockage, est ignorée | `src/core/criteria.js`, `sanitizeCriteria` | [Vérifié] |
| RG-FILT-13 | Le compteur additionne les critères renseignés. Chaque label compte pour un | `src/core/criteria.js`, `countActiveFilters` | [Vérifié] |
| RG-FILT-14 | Changer le nombre de résultats par page relance la recherche, sans l'ajouter à l'historique | `src/ui/views/search.js`, `createSearchView` | [Vérifié] |
| RG-FILT-15 | Les suggestions de communes apparaissent 250 ms après la dernière frappe (`cityAutocompleteDelayMs`), dès 2 caractères, 8 au maximum | `src/services/geo-api.js`, `searchCities` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FILT-01 (RG-FILT-13)
Étant donné une recherche "paris" sur les données fictives
Quand je coche "ESS" et que je relance la recherche
Alors seules les entreprises portant ce label s'affichent
Et le compteur indique "1 actif"

# CA-FILT-02 (RG-FILT-09)
Étant donné un CA min de 500 et un CA max de 100
Quand je lance la recherche
Alors le message « Le CA minimum doit être inférieur ou égal au CA maximum. » s'affiche
Et aucun appel n'est envoyé

# CA-FILT-03 (RG-FILT-08)
Étant donné un CA min de 0
Quand je lance la recherche
Alors la valeur est acceptée
Et avec -1, le message « Le chiffre d’affaires ne peut pas être négatif. » s'affiche

# CA-FILT-04 (RG-FILT-02)
Étant donné la commune "Atlantide" saisie sans choisir de suggestion
Quand je lance la recherche
Alors le message « Commune introuvable. Sélectionne une suggestion valide. » s'affiche
```

**Sélecteurs de test** : `advanced-filters-count`, `filter-category`, `filter-legal-form`, `filter-section`, `filter-labels`, `filter-label-<clé>`, `filter-revenue-min`, `filter-revenue-max`, `filter-net-min`, `filter-net-max`, `filter-person`, `filter-person-first-names`

#### EF-FILT-02 : Voir et retirer les filtres actifs

**Besoin.** En tant qu'utilisateur, je veux voir les filtres appliqués et les retirer un par un afin de comprendre mes résultats.
**Accès.** Vue Recherche, au-dessus des résultats.

**Parcours nominal**

1. Le système affiche une puce par critère actif.
2. L'utilisateur clique sur « × ». Le système retire le critère et relance la recherche.
3. Le bouton « Effacer tous les filtres » retire tous les critères et conserve le texte recherché.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FILT-16 | Une taille de page différente de 20 et un tri différent de « Pertinence » ont aussi leur puce | `src/ui/views/search.js`, `renderActiveFilters` | [Vérifié] |
| RG-FILT-17 | « Réinitialiser » efface le texte, les filtres, le tri, le filtre local et les résultats | `src/ui/views/search.js`, `reset` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FILT-05 (EF-FILT-02)
Étant donné une recherche avec le filtre "État : En activité"
Quand je clique sur "×" de cette puce
Alors la puce disparaît et la recherche est relancée

# CA-FILT-06 (RG-FILT-17)
Étant donné une recherche avec trois filtres
Quand je clique sur "Réinitialiser"
Alors le champ de recherche est vide et aucune puce ne reste

# CA-FILT-07 (EF-FILT-02)
Étant donné que l'API répond en erreur 500
Quand je retire un filtre
Alors le message « L’API rencontre un problème (5xx). Réessaie dans quelques instants. » s'affiche et la puce reste retirée
```

**Sélecteurs de test** : `active-filters`, attribut `data-remove-filter`, identifiants `resetActiveFilters` et `clearSearchBtn`

### 4.3 Résultats

#### EF-RES-01 : Consulter les résultats

**Besoin.** En tant qu'utilisateur, je veux lire les résultats sous forme de cartes ou de tableau afin de repérer l'entreprise voulue.
**Accès.** Vue Recherche après une recherche réussie.

**Parcours nominal**

1. Le système affiche une carte par entreprise : statut, nom, SIREN, activité, siège, date de création.
2. Quatre statistiques résument la page : entreprises affichées, en activité, communes distinctes, effectif renseigné.
3. Le bouton « Vue tableau » bascule vers un tableau. Le choix est mémorisé.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-01 | Une donnée absente s'affiche « Non renseigné », jamais vide ni technique | `src/ui/render.js`, `valueOrMissing` | [Vérifié] |
| RG-RES-02 | Les statistiques portent sur les entreprises affichées, après filtre local, et non sur le total | `src/ui/views/search.js`, `render` | [Vérifié] |
| RG-RES-03 | L'activité s'affiche avec son libellé si l'API le fournit, sinon avec son code seul. L'API réelle ne le fournit pas (EC-07) | `src/ui/render.js`, `activityText` | [Vérifié] |
| RG-RES-04 | Une entreprise minimisée s'affiche « Entrepreneur individuel (SIREN {siren}) » ou « Diffusion partielle (SIREN {siren}) » | `src/ui/render.js`, `displayName` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RES-01 (EF-RES-01)
Étant donné une recherche "paris" réussie
Quand je clique sur "Vue tableau"
Alors un tableau de 6 colonnes remplace les cartes
Et ce choix est conservé après rechargement

# CA-RES-02 (RG-RES-01)
Étant donné une entreprise sans date de création
Quand sa carte s'affiche
Alors la création indique "Non renseigné"

# CA-RES-03 (EF-RES-01)
Étant donné une recherche en erreur
Quand la vue s'affiche
Alors ni carte, ni statistique, ni pagination ne sont visibles
```

**Sélecteurs de test** : `results-grid`, `results-table`, `results-stats`, `view-toggle`, `company-card-<siren>`, `favorite-toggle`

#### EF-RES-02 : Trier et filtrer la page affichée

**Besoin.** En tant qu'utilisateur, je veux trier et filtrer la page courante sans attendre un nouvel appel.
**Accès.** Barre d'outils des résultats, en-têtes du tableau.

**Parcours nominal**

1. L'utilisateur choisit un tri ou saisit un texte dans « Filtrer dans ces résultats ».
2. Le système réorganise la page immédiatement.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-05 | Six tris sont proposés : Pertinence, Nom A → Z, Nom Z → A, Création récente, Création ancienne, Statut | `src/core/sort.js`, `sortCompanies` | [Vérifié] |
| RG-RES-06 | Le tri et le filtre local agissent sur la page courante seulement, sans appel à l'API | `src/ui/views/search.js`, `visibleCompanies` | [Vérifié] |
| RG-RES-07 | Une valeur manquante est classée en dernier, dans les deux sens de tri | `src/core/sort.js`, `missingLast` | [Vérifié] |
| RG-RES-08 | Le filtre local cherche dans le nom, le SIREN, la ville et l'activité, sans tenir compte des majuscules mais en tenant compte des accents | `src/ui/views/search.js`, `visibleCompanies` | [Vérifié] |
| RG-RES-09 | Le filtre local reste actif lors d'une nouvelle recherche ou d'un changement de page (EC-04) | `src/ui/views/search.js`, `run` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RES-04 (RG-RES-07)
Étant donné une page contenant une entreprise sans date de création
Quand je trie par "Création récente", puis par "Création ancienne"
Alors cette entreprise est la dernière dans les deux cas

# CA-RES-05 (RG-RES-08)
Étant donné une recherche "paris" réussie
Quand je saisis "zzz" dans le filtre local
Alors le message « Aucune entreprise de cette page ne correspond au filtre local. » s'affiche
Et aucun appel n'est envoyé à l'API
```

**Sélecteurs de test** : `sort-select`, `local-filter`, `results-table`

#### EF-RES-03 : Parcourir les pages

**Besoin.** En tant qu'utilisateur, je veux parcourir les pages de résultats afin d'accéder à toutes les entreprises trouvées.
**Accès.** Bas de la vue Recherche, paramètre `page`.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-10 | La pagination s'affiche à partir de 2 pages. « Précédent » est inactif sur la première, « Suivant » sur la dernière | `src/ui/views/search.js`, `render` | [Vérifié] |
| RG-RES-11 | Un changement de page modifie l'URL, crée une étape dans l'historique du navigateur et n'ajoute rien à l'historique de l'application | `src/ui/views/search.js`, `createSearchView` | [Vérifié] |
| RG-RES-12 | Un numéro de page invalide dans l'URL (`0`, `-1`, `1.5`, texte) vaut 1 | `src/core/url-state.js`, `positiveInt` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RES-06 (RG-RES-10, RG-RES-11)
Étant donné les données fictives et l'URL "?q=*&size=10"
Quand je clique sur "Suivant →"
Alors le libellé indique "Page 2 / 2" et l'URL contient "page=2"
Et "Suivant →" est inactif

# CA-RES-07 (RG-RES-12)
Étant donné l'URL "?q=paris&page=-1"
Quand la page se charge
Alors la page 1 s'affiche

# CA-RES-08 (EF-RES-03)
Étant donné l'URL "?q=paris&page=99" et une seule page de résultats
Quand la page se charge
Alors le message « Aucune entreprise ne correspond à cette recherche. » s'affiche
```

**Sélecteurs de test** : identifiants `pagination`, `prevPage`, `pageLabel`, `nextPage`

#### EF-RES-04 : Partager une recherche

**Besoin.** En tant qu'utilisateur, je veux copier un lien afin de retrouver ou de transmettre la même recherche.
**Accès.** Bouton « Copier le lien de cette recherche ».

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-13 | Le lien contient le texte, les filtres, le tri, la taille de page et la page. Les valeurs par défaut sont omises | `src/core/url-state.js`, `stateToParams` | [Vérifié] |
| RG-RES-14 | Le lien contient aussi le nom de dirigeant recherché, s'il est saisi | `src/core/url-state.js`, `stateToParams` | [Vérifié] |
| RG-RES-15 | Ouvrir un lien partagé relance la recherche sans l'ajouter à l'historique | `src/ui/views/search.js`, `show` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RES-09 (RG-RES-13, RG-RES-15)
Étant donné une recherche "paris" filtrée sur "En activité"
Quand je copie le lien puis que je l'ouvre dans un autre onglet
Alors la même recherche s'affiche avec le même filtre

# CA-RES-10 (EF-RES-04)
Étant donné que le navigateur refuse l'accès au presse-papiers
Quand je copie le lien
Alors le message « Copie impossible : copie l’adresse depuis la barre du navigateur. » s'affiche
```

**Sélecteurs de test** : identifiant `shareSearchBtn`

#### EF-RES-05 : Ajouter plusieurs résultats aux favoris

**Besoin.** En tant qu'utilisateur, je veux sélectionner plusieurs résultats afin de les ajouter aux favoris en une fois.
**Accès.** Vue Recherche, après une recherche réussie. Cartes et tableau.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-28 | « Tout sélectionner » porte sur les entreprises visibles après le filtre local. Une entreprise cochée puis masquée par ce filtre reste sélectionnée, et le compteur le précise | `src/ui/views/search.js`, `renderSelection` | [Vérifié] |
| RG-RES-29 | L'ajout respecte la limite de 100 favoris. Un toast compte les entreprises ajoutées, déjà présentes et refusées | `src/app.js`, `addFavorites` | [Vérifié] |
| RG-RES-30 | La sélection est vidée après l'ajout, à chaque nouvelle recherche et au changement de page | `src/ui/views/search.js`, `render` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RES-11 (RG-RES-29)
Étant donné la boulangerie 900000001 déjà en favori
Quand je sélectionne 900000001 et 900000019, puis "Ajouter aux favoris"
Alors le message « 1 ajoutée aux favoris. 1 déjà présente. » s'affiche

# CA-RES-12 (RG-RES-29)
Étant donné 99 favoris et 3 autres entreprises sélectionnées
Quand je clique sur "Ajouter aux favoris"
Alors le message « 1 ajoutée aux favoris. 2 refusées : limite de 100 favoris. » s'affiche
```

**Sélecteurs de test** : `selection-bar`, `select-all`, `select-<siren>`, `selection-count`, `selection-add`, `selection-clear`

### 4.4 Analyse graphique

#### EF-ANA-01 : Analyser la répartition des résultats

**Besoin.** En tant qu'utilisateur, je veux visualiser la répartition des entreprises trouvées afin de comprendre leur profil.
**Accès.** Bouton « Analyser » de la vue Recherche.
**Préconditions.** Une recherche a réussi.

**Parcours nominal**

1. L'utilisateur ouvre le panneau, choisit 1 à 4 pages, puis clique sur « Lancer l’analyse ».
2. Le système affiche la progression, puis 5 graphiques en barres : statut, catégorie, effectif, département, secteur.
3. Sous chaque graphique, « Voir les données en tableau » donne les mêmes valeurs.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Pas de recherche | Lancement sans résultat | Aucun graphique | « Lance d’abord une recherche. » |
| Annulation | Bouton « Annuler » | Arrêt des appels | « Analyse annulée. » |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-ANA-01 | L'analyse porte sur les premières pages, 4 au maximum (`analyticsMaxPages`), sans dépasser le nombre de pages existantes | `src/ui/views/search.js`, `runAnalytics` | [Vérifié] |
| RG-ANA-02 | Une entreprise présente sur plusieurs pages compte une seule fois | `src/ui/views/search.js`, `dedupe` | [Lu dans le code] |
| RG-ANA-03 | Un graphique affiche 10 barres au maximum. Le reste est regroupé sous « Autres » | `src/core/aggregate.js`, `limitBuckets` | [Vérifié] |
| RG-ANA-04 | Les valeurs absentes sont regroupées sous « Non renseigné », classé en dernier | `src/core/aggregate.js`, `groupCount` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-ANA-01 (RG-ANA-01)
Étant donné une recherche "paris" réussie sur les données fictives
Quand je lance l'analyse sur 1 page
Alors 5 graphiques et leurs 5 tableaux sont disponibles

# CA-ANA-02 (EF-ANA-01)
Étant donné qu'aucune recherche n'a été lancée
Quand je lance l'analyse
Alors le message « Lance d’abord une recherche. » s'affiche

# CA-ANA-03 (RG-ANA-01)
Étant donné une recherche d'une seule page
Quand je demande 4 pages
Alors une seule page est analysée
```

**Sélecteurs de test** : `analytics-toggle`, `analytics-panel`, `analytics-pages`, `analytics-cancel`, `analytics-progress`, `analytics-chart-<axe>`, `analytics-table-<axe>`

### 4.5 Fiche entreprise

#### EF-FICHE-01 : Consulter la fiche d'une entreprise

**Besoin.** En tant qu'utilisateur, je veux voir toutes les informations publiques d'une entreprise afin de l'évaluer.
**Accès.** Bouton « Voir la fiche », `?view=detail&siren=<9 chiffres>`.

**Parcours nominal**

1. Le système affiche « Chargement de la fiche… », puis la fiche.
2. La fiche présente : identifiants et TVA, siège, structure, création, labels, finances, dirigeants, établissements.
3. L'utilisateur peut l'ajouter aux favoris ou à la comparaison, copier le SIREN ou la TVA, imprimer, ou ouvrir l'Annuaire des Entreprises.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| SIREN inconnu | Aucun résultat exact | Pas de fiche | « Entreprise introuvable. » |
| API indisponible, entreprise enregistrée | Erreur réseau et favori ou comparaison existants | Fiche partielle issue de l'instantané | « API indisponible : affichage des données enregistrées localement (dirigeants et établissements non disponibles). » |
| API indisponible, entreprise inconnue | Erreur réseau | Pas de fiche | Message d'erreur de la section 5.1 |
| Diffusion partielle | Statut `P` | Bandeau d'information | « Diffusion partielle : cette personne s’est opposée à la diffusion de certaines de ses données auprès de l’INSEE. Elle n’est jamais enregistrée avec son nom dans ce navigateur. » |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FICHE-01 | La fiche n'est affichée que si le SIREN reçu est exactement celui demandé | `src/services/companies-api.js`, `getBySiren` | [Vérifié] |
| RG-FICHE-02 | Une entreprise déjà reçue pendant la session s'affiche sans nouvel appel | `src/ui/views/detail.js`, `show` | [Vérifié] |
| RG-FICHE-03 | Le numéro de TVA vient de l'API. À défaut, il est calculé et suivi de la mention « calculé à partir du SIREN » | `src/core/company.js`, `computeVatNumber` | [Vérifié] |
| RG-FICHE-04 | Les exercices sont triés du plus ancien au plus récent, avec la variation du CA. Sans CA de référence, la variation est « — » | `src/core/finances.js`, `normalizeFinances` | [Vérifié] |
| RG-FICHE-05 | Sans donnée financière, la fiche affiche « Aucune donnée financière publiée. » et aucun graphique | `src/ui/views/detail.js`, `financesSection` | [Vérifié] |
| RG-FICHE-06 | Un dirigeant qui est une société affiche son SIREN, cliquable vers sa fiche | `src/ui/views/detail.js`, `directorsSection` | [Vérifié] |
| RG-FICHE-07 | Les dirigeants sont affichés mais jamais enregistrés. Depuis un instantané : « Les dirigeants ne sont jamais enregistrés localement. » | `src/core/company.js`, `toSnapshot` | [Vérifié] |
| RG-FICHE-08 | Une fiche servie par le cache hors ligne affiche « Aucun dirigeant publié. » même si l'entreprise a des dirigeants (EC-03) | `src/ui/views/detail.js`, `directorsSection` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FICHE-01 (RG-FICHE-04, RG-FICHE-06)
Étant donné les données fictives
Quand j'ouvre la fiche 900000001
Alors les exercices 2021, 2022 et 2023 s'affichent dans cet ordre
Et le dirigeant "HOLDING ASSERTION" renvoie vers la fiche 900000019

# CA-FICHE-02 (RG-FICHE-01)
Étant donné les données fictives
Quand j'ouvre la fiche 999999999
Alors le message « Entreprise introuvable. » s'affiche

# CA-FICHE-03 (EF-FICHE-01)
Étant donné que 900000001 est en favori et que l'API est en erreur
Quand j'ouvre sa fiche
Alors le bandeau « API indisponible : affichage des données enregistrées localement (dirigeants et établissements non disponibles). » s'affiche
```

**Sélecteurs de test** : `detail-state`, `detail-cached`, `detail-partial-diffusion`, `detail-vat`, `copy-vat`, `detail-labels`, `detail-finances-table`, `detail-finances-chart`, `detail-finances-empty`, `detail-directors`, `print-detail`, identifiants `detailFav`, `detailCompare`, `copySiren`

#### EF-FICHE-02 : Consulter les établissements

**Besoin.** En tant qu'utilisateur, je veux voir les établissements d'une entreprise afin de connaître ses implantations.
**Accès.** Bas de la fiche entreprise.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FICHE-09 | Trois filtres sont proposés : Tous, Actifs, Fermés | `src/ui/views/detail.js`, `establishmentsSection` | [Vérifié] |
| RG-FICHE-10 | La liste affiche 10 établissements par page (`establishmentsPageSize`) | `src/ui/views/detail.js`, `establishmentsSection` | [Vérifié] |
| RG-FICHE-11 | Le système demande 100 établissements au maximum (`detailEstablishmentsLimit`) | `src/services/companies-api.js`, `getBySiren` | [Vérifié] |
| RG-FICHE-12 | L'API ne fournit aucun établissement pour une fiche ouverte par son SIREN. La fiche affiche alors « L’API ne fournit pas la liste des établissements pour cette fiche. Consulte l’Annuaire des Entreprises pour la liste complète. » | `src/ui/views/detail.js`, `establishmentsSection` | [Vérifié] |
| RG-FICHE-13 | Une fiche ouverte depuis des résultats affiche les établissements liés à cette recherche, 10 au maximum | `src/ui/views/detail.js`, `show` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FICHE-04 (RG-FICHE-09)
Étant donné la recherche fictive "paris"
Et la fiche 900000001 ouverte depuis ces résultats, avec 3 établissements dont 1 fermé
Quand je clique sur "Fermés"
Alors 1 établissement s'affiche

# CA-FICHE-05 (RG-FICHE-10)
Étant donné une fiche avec 11 établissements chargés
Quand elle s'affiche
Alors 10 établissements sont visibles et la pagination indique "Page 1 / 2"

# CA-FICHE-07 (RG-FICHE-12)
Étant donné l'URL "?view=detail&siren=900000001" sur les données fictives
Quand la fiche s'affiche
Alors le message « L’API ne fournit pas la liste des établissements pour cette fiche. Consulte l’Annuaire des Entreprises pour la liste complète. » s'affiche
Et le résumé indique 2 établissements ouverts sur 3 au total

# CA-FICHE-06 (EF-FICHE-02)
Étant donné une fiche dont aucun établissement chargé n'est fermé
Quand je clique sur "Fermés"
Alors le message « Aucun établissement pour ce filtre. » s'affiche
```

**Sélecteurs de test** : `establishments-summary`, `establishments-unavailable`, `establishments-pagination`, attribut `data-est-filter`, identifiant `establishmentList`

#### EF-FICHE-03 : Consulter la réponse de l'API

**Besoin.** En tant que testeur d'API, je veux voir le JSON reçu afin de le comparer à la fiche affichée.
**Accès.** Fiche entreprise, « Afficher la réponse ».

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Erreur d'API | Appel en échec | Message et bouton « Réessayer » | Selon l'erreur |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FICHE-14 | Le clic lance un nouvel appel. L'adresse appelée et le JSON complet s'affichent sans transformation | `src/ui/raw-panel.js`, `createRawPanel` | [Vérifié] |
| RG-FICHE-15 | La vue n'enregistre pas la réponse. Hors ligne, la réponse vient du cache minimisé (RG-RGPD-08) | `src/ui/raw-panel.js`, `sw.js` | [Lu dans le code] |
| RG-FICHE-16 | Le JSON peut être copié ou masqué. Il est masqué quand on ouvre une autre fiche, et absent de l'impression | `src/ui/raw-panel.js`, `styles.css` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-FICHE-08 (RG-FICHE-14)
Étant donné la fiche 900000001 en données fictives
Quand je clique sur "Afficher la réponse"
Alors le JSON contient "nom_complet": "BOULANGERIE DES TESTS"
```

**Sélecteurs de test** : `raw-response`, `raw-load`, `raw-url`, `raw-json`, `raw-copy`, `raw-hide`, `raw-error`

### 4.6 Favoris

#### EF-FAV-01 : Ajouter et retirer un favori

**Besoin.** En tant qu'utilisateur, je veux marquer des entreprises afin de les retrouver facilement.
**Accès.** Bouton ♥ des cartes et de la fiche, vue Favoris.

**Parcours nominal**

1. L'utilisateur clique sur ♥. Le système enregistre l'entreprise et affiche « Ajouté aux favoris. ».
2. Un second clic la retire et affiche « Retiré des favoris. ».

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FAV-01 | La liste contient 100 favoris au maximum (`favoritesMax`). Au-delà : « Limite de {max} favoris atteinte. » | `src/app.js`, `init` | [Lu dans le code] |
| RG-FAV-02 | Retirer un favori supprime aussi sa note et ses tags | `src/app.js`, `init` | [Vérifié] |
| RG-FAV-03 | « Tout supprimer » efface tous les favoris, notes et tags **immédiatement, sans confirmation** | `src/ui/views/favorites.js`, `createFavoritesView` | [Vérifié] |
| RG-FAV-04 | L'ajout applique la minimisation des données personnelles (RG-RGPD-07, RG-RGPD-08) | `src/app.js`, `storedSnapshot` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FAV-01 (EF-FAV-01)
Étant donné une recherche "paris" réussie
Quand je clique sur ♥ de 900000001 puis que je recharge la page
Alors l'entreprise figure dans mes favoris

# CA-FAV-02 (RG-FAV-01)
Étant donné 100 favoris enregistrés
Quand j'en ajoute un autre
Alors "Limite de 100 favoris atteinte." s'affiche et la liste reste à 100

# CA-FAV-03 (EF-FAV-01)
Étant donné le Labo QA avec "qaStorage=quota"
Quand j'ajoute un favori
Alors le message « Stockage du navigateur plein : les dernières modifications n’ont pas été enregistrées. » s'affiche
```

**Sélecteurs de test** : `favorite-toggle`, `favorite-card-<siren>`, `favorite-minimized`, identifiant `clearFavoritesBtn`

#### EF-FAV-02 : Organiser ses favoris

**Besoin.** En tant qu'utilisateur, je veux annoter, étiqueter et trier mes favoris afin de les organiser.
**Accès.** Vue Favoris.

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Note personnelle | Non | Texte, 500 caractères | Vide | RG-FAV-05 |
| Tags | Non | Mots séparés par des virgules | Vide | RG-FAV-06 |
| Rechercher | Non | Texte, 60 caractères | Vide | Aucun |
| Tag | Non | Liste des tags existants | Tous les tags | Liste fermée |
| Trier | Non | Date d'ajout, Nom, Modifiés d'abord | Date d'ajout | Liste fermée |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FAV-05 | Une note contient 500 caractères au maximum (`noteMax`). Le surplus est coupé | `src/ui/views/favorites.js`, `saveMeta` | [Vérifié] |
| RG-FAV-06 | Un favori porte 8 tags au maximum (`tagsMax`) de 30 caractères (`tagLength`). Doublons et tags vides sont retirés | `src/core/schema.js`, `normalizeTags` | [Vérifié] |
| RG-FAV-07 | La recherche porte sur le nom affiché, le SIREN, la ville, la note et les tags | `src/ui/views/favorites.js`, `visible` | [Vérifié] |
| RG-FAV-08 | Le tri par date d'ajout présente le plus récent en premier | `src/ui/views/favorites.js`, `visible` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-FAV-04 (RG-FAV-06, RG-FAV-07)
Étant donné un favori
Quand j'enregistre les tags "client, vip"
Alors le message « Notes et tags enregistrés. » s'affiche
Et le filtre "Tag" propose "client" et "vip"

# CA-FAV-05 (RG-FAV-06)
Étant donné un favori
Quand j'enregistre 9 tags différents
Alors les 8 premiers sont conservés

# CA-FAV-06 (EF-FAV-02)
Étant donné des favoris
Quand ma recherche ne correspond à aucun
Alors le message « Aucun favori ne correspond à ces filtres. » s'affiche
```

**Sélecteurs de test** : `favorite-note`, `favorite-tags`, `favorite-save-meta`, `favorites-search`, `favorites-tag-filter`, `favorites-sort`

#### EF-FAV-03 : Exporter et importer ses favoris

**Besoin.** En tant qu'utilisateur, je veux transférer mes favoris vers un autre navigateur.
**Accès.** Vue Favoris, « Exporter (JSON) » et « Importer… ».

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Fichier trop lourd | Plus de 1 Mo | Import refusé | « Fichier trop volumineux (1 Mo maximum). » |
| Fichier illisible | JSON invalide | Import refusé | « Fichier illisible : JSON invalide. » |
| Autre fichier | Format non reconnu | Import refusé | « Ce fichier n’est pas un export de favoris French Companies Explorer. » |
| Version trop récente | Version supérieure à 2 | Import refusé | « Version de fichier non prise en charge. » |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FAV-09 | Le fichier exporté contient les favoris, notes et tags. Il s'appelle `favoris-fce-AAAA-MM-JJ.json` | `src/ui/views/favorites.js`, `exportFavorites` | [Vérifié] |
| RG-FAV-10 | « Fusionner » ajoute les nouveaux favoris et garde l'instantané des favoris existants. Leurs notes et tags sont remplacés par ceux du fichier s'il en contient | `src/ui/views/favorites.js`, `importFile` | [Lu dans le code] |
| RG-FAV-11 | « Remplacer » supprime la liste actuelle **sans confirmation**, puis charge le fichier | `src/core/favorites-io.js`, `mergeFavorites` | [Vérifié] |
| RG-FAV-12 | Un fichier de plus de 1 Mo (`importMaxBytes`) est refusé avant lecture. Une entrée invalide ou en double est ignorée et comptée | `src/core/favorites-io.js`, `parseFavoritesFile` | [Vérifié] |
| RG-FAV-13 | L'import n'applique pas la minimisation : un nom d'entrepreneur individuel présent dans le fichier est enregistré (EC-08) | `src/ui/views/favorites.js`, `importFile` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FAV-07 (RG-FAV-09, RG-FAV-10)
Étant donné 2 favoris exportés
Quand j'en supprime un puis que j'importe le fichier en mode "Fusionner"
Alors "1 favori(s) importé(s), 1 ignoré(s)." s'affiche

# CA-FAV-08 (RG-FAV-12)
Étant donné un fichier contenant "oops"
Quand je l'importe
Alors le message « Fichier illisible : JSON invalide. » s'affiche et mes favoris sont intacts

# CA-FAV-09 (RG-FAV-12)
Étant donné un fichier de 1 048 577 octets
Quand je l'importe
Alors le message « Fichier trop volumineux (1 Mo maximum). » s'affiche
```

**Sélecteurs de test** : `favorites-export`, `favorites-import`, `favorites-import-mode`

#### EF-FAV-04 : Suivre les changements d'un favori

**Besoin.** En tant qu'utilisateur, je veux savoir si une entreprise suivie a changé afin de réagir.
**Accès.** Vue Favoris, « Actualiser » ou « Actualiser tout ».

**Parcours nominal**

1. Le système recharge chaque favori et le compare à l'instantané enregistré.
2. Un favori modifié porte le badge « Modifié » avec l'ancienne et la nouvelle valeur.
3. « Marquer comme vu » retire le badge.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FAV-14 | Les champs surveillés sont le nom, le statut, l'adresse, le code postal, la ville, l'effectif, l'activité et la catégorie | `src/core/diff.js`, `WATCHED_FIELDS` | [Vérifié] |
| RG-FAV-15 | L'actualisation est **manuelle**. L'application n'envoie aucune notification | `src/ui/views/favorites.js`, `refresh` | [Lu dans le code] |
| RG-FAV-16 | « Annuler » arrête l'actualisation groupée. Les favoris déjà traités sont conservés | `src/ui/views/favorites.js`, `refresh` | [Vérifié] |
| RG-FAV-17 | Hors ligne, un favori enregistré avec son nom n'est pas remplacé par la version minimisée du cache | `src/ui/views/favorites.js`, `refresh` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FAV-10 (RG-FAV-14)
Étant donné un favori enregistré "En activité" et devenu "Cessée"
Quand je clique sur "Actualiser"
Alors le badge "Modifié" et le détail du changement s'affichent

# CA-FAV-11 (EF-FAV-04)
Étant donné que l'API est en erreur
Quand j'actualise un favori
Alors le message d'erreur s'affiche et le favori reste inchangé

# CA-FAV-12 (RG-FAV-16)
Étant donné une actualisation de plusieurs favoris en cours
Quand je clique sur "Annuler"
Alors un message commençant par "Actualisation annulée après" s'affiche
```

**Sélecteurs de test** : `favorite-refresh`, `favorites-refresh`, `favorites-refresh-cancel`, `favorites-progress`, `favorite-changed-badge`, `favorite-changes`, `favorite-ack`

#### EF-FAV-05 : Annuler une suppression

**Besoin.** En tant qu'utilisateur, je veux annuler une suppression afin de ne pas perdre mes notes et mes tags.
**Accès.** Barre « Annuler », après le retrait d'un favori ou « Tout supprimer ».

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-FAV-18 | La barre reste affichée 10 secondes (`undoDurationMs`). Le délai s'arrête au survol et tant que le bouton a le focus | `src/ui/undo-bar.js`, `createUndoBar` | [Vérifié] |
| RG-FAV-19 | L'annulation remet chaque favori à sa place, avec sa note, ses tags, sa date d'ajout et ses changements. Les favoris ajoutés entre-temps sont conservés, dans la limite de 100 | `src/core/favorites-undo.js`, `restoreFavorites` | [Vérifié] |
| RG-FAV-20 | Seule la dernière suppression peut être annulée. La copie reste en mémoire et n'est jamais enregistrée | `src/app.js`, `offerUndo` | [Vérifié] |
| RG-FAV-21 | Un effacement depuis la page Confidentialité est définitif : il fait aussi disparaître la barre | `src/ui/views/privacy.js`, `eraseCategory` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-FAV-13 (RG-FAV-19)
Étant donné un favori avec la note "à relancer"
Quand je le retire, puis clique sur "Annuler"
Alors il retrouve sa place et sa note

# CA-FAV-14 (RG-FAV-21)
Étant donné la barre « Annuler » affichée
Quand j'efface la catégorie Favoris dans Confidentialité
Alors la barre disparaît et le favori n'est pas restauré
```

**Sélecteurs de test** : `undo-bar`, `undo-message`, `undo-button`

### 4.7 Comparaison

#### EF-COMP-01 : Comparer des entreprises

**Besoin.** En tant qu'utilisateur, je veux comparer des entreprises côte à côte afin de voir leurs différences.
**Accès.** Bouton « Comparer », `?view=compare&sirens=<liste>`.

**Parcours nominal**

1. L'utilisateur ajoute des entreprises depuis les résultats, la fiche ou les favoris.
2. À partir de 2 entreprises, un tableau de 12 critères s'affiche. Les lignes différentes portent « ≠ ».
3. Il peut n'afficher que les différences, changer l'ordre, retirer une entreprise ou copier le lien.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Liste vide | Aucune entreprise | État vide | « Ajoute jusqu’à {max} entreprises pour les comparer. » |
| Une seule entreprise | 1 entreprise | Pas de tableau | « Ajoute une seconde entreprise. » |
| Doublon | Entreprise déjà présente | Ouverture de la vue | « Déjà dans la comparaison. » |
| Limite atteinte | 4e entreprise | Ouverture de la vue, ajout refusé | « La comparaison est limitée à {max} entreprises. » |
| Partage impossible | Moins de 2 entreprises | Aucun lien copié | « Ajoute au moins deux entreprises pour partager une comparaison. » |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-COMP-01 | La comparaison contient 3 entreprises au maximum (`compareMax`), sans doublon | `src/core/compare.js`, `addToCompare` | [Vérifié] |
| RG-COMP-02 | Une valeur absente est affichée « Non renseigné » et compte comme différente d'une valeur renseignée | `src/core/compare.js`, `valuesDiffer` | [Vérifié] |
| RG-COMP-03 | Ouvrir un lien partagé **remplace** la comparaison enregistrée | `src/ui/views/compare.js`, `show` | [Vérifié] |
| RG-COMP-04 | Dans un lien partagé, un SIREN introuvable est ignoré. Le message indique le nombre d'entreprises chargées, sans nommer celles qui manquent | `src/ui/views/compare.js`, `show` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-COMP-01 (EF-COMP-01)
Étant donné l'URL "?view=compare&sirens=900000001,900000019" sur les données fictives
Quand la page se charge
Alors le tableau compare les 2 entreprises

# CA-COMP-02 (RG-COMP-01)
Étant donné 3 entreprises dans la comparaison
Quand j'en ajoute une quatrième
Alors "La comparaison est limitée à 3 entreprises." s'affiche

# CA-COMP-03 (EF-COMP-01)
Étant donné que l'API est en erreur
Quand j'ouvre un lien de comparaison
Alors le message d'erreur s'affiche et la comparaison enregistrée n'est pas modifiée
```

**Sélecteurs de test** : `compare-table`, `compare-panel-<siren>`, `compare-diff-only`, `compare-share`, `compare-move-left`, `compare-move-right`

#### EF-COMP-02 : Comparer l'évolution financière

**Besoin.** En tant qu'utilisateur, je veux voir les finances de plusieurs entreprises par exercice afin de comparer leur tendance.
**Accès.** Vue Comparaison, à partir de 2 entreprises, « Afficher l'évolution financière ».

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Aucune donnée | Aucune entreprise ne publie ses finances | Pas de graphique | « Aucune donnée financière publiée pour ces entreprises. » |
| Un seul exercice | Une année au plus par entreprise | Valeurs affichées avec un avertissement | « Un seul exercice est publié par entreprise : les valeurs s’affichent, mais il n’y a pas d’évolution à tracer. » |
| Erreur d'API | Appel en échec | Message et bouton « Réessayer » | Selon l'erreur |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-COMP-05 | Chiffre d'affaires et résultat net ont chacun leur graphique et leur tableau. Une année non publiée laisse un trou dans la courbe et « Non publié » dans le tableau | `src/core/finance-series.js`, `buildSeries` | [Vérifié] |
| RG-COMP-06 | L'indice 100 est proposé pour le chiffre d'affaires si toutes les entreprises qui publient leurs finances ont une année commune positive. Le tableau garde les montants | `src/core/finance-series.js`, `toIndex` | [Vérifié] |
| RG-COMP-07 | Chaque entreprise garde sa couleur et sa forme de point quand l'ordre change | `src/ui/finance-evolution.js`, `assignSlots` | [Vérifié] |
| RG-COMP-08 | L'API réelle publie en général un seul exercice par entreprise : la courbe apparaît surtout avec les données fictives. Constaté sur une réponse réelle (SIREN 356000000) | Réponse de l'API | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-COMP-04 (RG-COMP-05)
Étant donné la comparaison de 900000001 et 900000019 en données fictives
Quand je clique sur "Afficher l'évolution financière"
Alors deux graphiques couvrent 2021 à 2023

# CA-COMP-05 (EF-COMP-02)
Étant donné la comparaison de 900000050 et 900000035
Quand j'affiche l'évolution financière
Alors l'avertissement sur l'exercice unique s'affiche
```

**Sélecteurs de test** : `finance-evolution`, `evolution-show`, `evolution-index`, `evolution-empty`, `evolution-single-year`, `evolution-error`, `evolution-retry`, `finance-chart-<grandeur>`, `finance-table-<grandeur>`, `finance-readout-<grandeur>`

### 4.8 Historique

#### EF-HIST-01 : Retrouver ses recherches récentes

**Besoin.** En tant qu'utilisateur, je veux relancer une recherche récente sans la ressaisir.
**Accès.** Vue Historique.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-HIST-01 | L'historique garde les 12 dernières recherches réussies (`historyMax`), la plus récente en premier | `src/core/history.js`, `addHistoryEntry` | [Vérifié] |
| RG-HIST-02 | Une recherche identique remonte en tête sans doublon. Majuscules et tri ne comptent pas | `src/core/criteria.js`, `searchIdentity` | [Vérifié] |
| RG-HIST-03 | Le nom et les prénoms de dirigeant ne sont jamais enregistrés. Relancer la recherche ne réapplique donc pas ce filtre | `src/core/criteria.js`, `withoutPerson` | [Vérifié] |
| RG-HIST-04 | « Effacer » vide l'historique immédiatement, sans confirmation. Les recherches sauvegardées sont conservées | `src/ui/views/history.js`, `createHistoryView` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-HIST-01 (RG-HIST-01)
Étant donné une recherche "paris" réussie
Quand j'ouvre l'historique et que je clique sur "Relancer"
Alors la recherche "paris" s'affiche à nouveau

# CA-HIST-02 (RG-HIST-01)
Étant donné 12 recherches différentes dans l'historique
Quand j'en lance une treizième
Alors la plus ancienne disparaît

# CA-HIST-03 (EF-HIST-01)
Étant donné une recherche qui échoue
Quand j'ouvre l'historique
Alors cette recherche n'y figure pas

# CA-HIST-04 (RG-HIST-03)
Étant donné une recherche "paris" avec le dirigeant "TESTEUR"
Quand j'inspecte le stockage du navigateur
Alors "TESTEUR" n'y figure pas
```

**Sélecteurs de test** : `history-item`, attribut `data-h`, identifiant `clearHistoryBtn`

#### EF-HIST-02 : Sauvegarder une recherche

**Besoin.** En tant qu'utilisateur, je veux nommer et garder une recherche afin de la relancer plus tard.
**Accès.** Bouton « Sauvegarder la recherche », puis vue Historique.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Rien à sauvegarder | Champ de recherche vide | Pas de fenêtre | « Aucune recherche à sauvegarder. » |
| Nom vide | Validation sans nom | La fenêtre reste ouverte | « Le nom de la recherche ne peut pas être vide. » |
| Recherche déjà sauvegardée | Mêmes critères | Le nom est mis à jour | « Recherche sauvegardée mise à jour. » |
| Dirigeant saisi | Filtre dirigeant actif | Sauvegarde sans ce nom | « Recherche sauvegardée. » suivi de « Le nom du dirigeant n’est pas enregistré. » |

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Nom de la recherche | Oui | Texte, 80 caractères (`savedNameMax`) | Texte recherché | Non vide |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-HIST-05 | 12 recherches sont conservées au maximum (`savedMax`). La treizième supprime la plus ancienne **sans avertissement** | `src/core/history.js`, `upsertSavedSearch` | [Vérifié] |
| RG-HIST-06 | Une recherche sauvegardée n'expire jamais | `src/app.js`, `init` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-HIST-05 (EF-HIST-02)
Étant donné une recherche "paris"
Quand je la sauvegarde sous "Ma recherche"
Alors elle figure dans la vue Historique et peut être relancée

# CA-HIST-06 (EF-HIST-02)
Étant donné la fenêtre de sauvegarde
Quand je valide un nom vide
Alors le message « Le nom de la recherche ne peut pas être vide. » s'affiche

# CA-HIST-07 (RG-HIST-05)
Étant donné 12 recherches sauvegardées
Quand j'en sauvegarde une nouvelle
Alors la liste contient toujours 12 recherches
```

**Sélecteurs de test** : `save-search-dialog`, `save-search-name`, `save-search-confirm`, `saved-search-item`

### 4.9 Proximité

#### EF-PROX-01 : Chercher autour d'un point

**Besoin.** En tant qu'utilisateur, je veux trouver les entreprises autour d'une commune ou de ma position.
**Accès.** Vue À proximité.
**Préconditions.** Un point de référence est choisi.

**Parcours nominal**

1. L'utilisateur choisit une commune, ou clique sur « Utiliser ma position » et accepte la demande du navigateur.
2. Il règle le rayon, et au besoin le secteur ou le code NAF.
3. Le système affiche les entreprises avec leur distance et un lien vers OpenStreetMap.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Pas de point | Lancement direct | Aucun appel | « Choisis une commune ou utilise ta position, puis lance la recherche. » |
| Position refusée | Refus de l'utilisateur | Choix d'une commune proposé | « Géolocalisation refusée : choisis une commune de référence. » |
| Position indisponible | Échec ou délai de 10 s dépassé | Choix d'une commune proposé | « Position indisponible : choisis une commune de référence. » |
| Navigateur incompatible | Fonction absente | Choix d'une commune proposé | « Ton navigateur ne permet pas la géolocalisation : choisis une commune. » |
| Code NAF invalide | Lancement | Aucun appel | « Le code NAF attendu suit le format 56.10A. » |
| Aucun résultat | Réponse vide | État vide | « Aucune entreprise dans ce rayon. » |

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Commune de référence | Oui, sauf position | Choix dans les suggestions | Vide | Choix obligatoire dans la liste |
| Rayon (km) | Oui | Entier de 1 à 50 | 5 | RG-PROX-01 |
| Secteur | Non | Lettre de A à U | Tous | Liste fermée |
| Code NAF | Non | `56.10A` | Vide | Même format que RG-FILT-03 |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-PROX-01 | Le rayon va de 1 (`radiusMin`) à 50 km (`radiusMax`). Une valeur hors limites est ramenée à la limite la plus proche | `src/core/url-state.js`, `sanitizeNearby` | [Vérifié] |
| RG-PROX-02 | Un rayon de 5 km (`radiusDefault`) est omis de l'URL. Un rayon absent de l'URL ou un champ vide vaut 5 km | `src/core/url-state.js`, `sanitizeNearby` | [Vérifié] |
| RG-PROX-03 | La position n'est demandée qu'au clic. Elle est arrondie à 2 décimales (`geolocationDecimals`), soit environ 1 km, et jamais enregistrée | `src/ui/views/nearby.js`, `locate` | [Vérifié] |
| RG-PROX-04 | Chaque page contient 25 entreprises, triées par distance **au sein de la page** | `src/ui/views/nearby.js`, `run` | [Vérifié] |
| RG-PROX-05 | Le numéro de page n'est pas dans l'URL : un rechargement revient à la page 1 | `src/ui/views/nearby.js`, `createNearbyView` | [Lu dans le code] |
| RG-PROX-06 | Une distance inférieure à 1 km s'affiche en mètres | `src/core/geo.js`, `formatDistance` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PROX-01 (RG-PROX-04)
Étant donné les données fictives et la commune "Paris"
Quand je clique sur "Chercher autour"
Alors les entreprises s'affichent de la plus proche à la plus éloignée

# CA-PROX-02 (EF-PROX-01)
Étant donné que je refuse la géolocalisation
Quand je clique sur "Utiliser ma position"
Alors le message « Géolocalisation refusée : choisis une commune de référence. » s'affiche

# CA-PROX-03 (RG-PROX-01)
Étant donné un rayon saisi de 51
Quand je lance la recherche
Alors la recherche porte sur 50 km

# CA-PROX-04 (RG-PROX-02)
Étant donné une recherche à 5 km autour de Paris
Quand je recharge la page
Alors le rayon est toujours de 5 km
```

**Sélecteurs de test** : `nearby-form`, `nearby-place`, `nearby-use-location`, `nearby-point`, `nearby-radius`, `nearby-submit`, `nearby-state`, `nearby-grid`, `result-distance`, `result-osm-link`

### 4.10 Export

#### EF-EXP-01 : Exporter des entreprises

**Besoin.** En tant qu'utilisateur, je veux télécharger des données afin de les exploiter dans un tableur ou un autre outil.
**Accès.** Bouton « Configurer l’export » de la vue Recherche.

**Parcours nominal**

1. L'utilisateur choisit le format, le périmètre et les colonnes.
2. Le système indique le nombre de lignes prêtes.
3. Il clique sur « Télécharger ». Le fichier est créé et un message le confirme.

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Rien à exporter | Périmètre vide | Bouton inactif | « Aucune donnée à exporter pour ce périmètre. » |
| Aucune colonne | Toutes décochées | Bouton inactif | Aucun |
| Colonne « Dirigeants » | Case cochée | Avertissement | « Attention : la colonne « Dirigeants » contient des données personnelles. N’exporte ces données que pour un usage légitime et ne les conserve pas plus que nécessaire. » |

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Format | Oui | CSV, JSON | CSV | Liste fermée |
| Périmètre | Oui | Page courante, toutes les pages, entreprises comparées, favoris | Page courante | Au moins une ligne |
| Colonnes | Oui | 20 colonnes, dont 8 cochées | Voir RG-EXP-02 | Au moins une |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-EXP-01 | « Toutes les pages » exporte 500 lignes au maximum (`exportMaxRows`). Le tri et le filtre local ne s'y appliquent pas | `src/ui/export-dialog.js`, `collect` | [Vérifié] |
| RG-EXP-02 | Colonnes cochées par défaut : SIREN, Nom, Statut, Code activité, Ville, Code postal, Création, SIRET du siège | `src/core/export.js`, `EXPORT_COLUMNS` | [Vérifié] |
| RG-EXP-03 | « Page courante » exporte les lignes visibles, avec le tri et le filtre local | `src/ui/export-dialog.js`, `collect` | [Vérifié] |
| RG-EXP-04 | Dans un CSV, un **texte** commençant par `=`, `+`, `-`, `@`, une tabulation ou un retour chariot est précédé d'une apostrophe | `src/core/csv.js`, `neutralizeCsvFormula` | [Vérifié] |
| RG-EXP-05 | Un **nombre** négatif reste un nombre : `-12000` | `src/core/csv.js`, `neutralizeCsvFormula` | [Vérifié] |
| RG-EXP-06 | La colonne « Dirigeants » est décochée par défaut. Elle est toujours vide pour les favoris et la comparaison | `src/core/company.js`, `fromSnapshot` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-EXP-01 (RG-EXP-02, RG-EXP-04)
Étant donné la recherche fictive de l'entreprise 900000084
Quand j'exporte la page courante en CSV
Alors son nom commence par une apostrophe dans le fichier

# CA-EXP-02 (RG-EXP-05)
Étant donné l'entreprise 900000001, dont le dernier résultat net est de -12 000 €
Quand j'exporte la colonne "Dernier résultat net" en CSV
Alors la valeur est -12000

# CA-EXP-03 (RG-EXP-01)
Étant donné une recherche de 800 résultats
Quand j'exporte toutes les pages
Alors le fichier contient 500 lignes de données

# CA-EXP-04 (EF-EXP-01)
Étant donné qu'aucune recherche n'a abouti
Quand j'ouvre la fenêtre d'export
Alors le message « Aucune donnée à exporter pour ce périmètre. » s'affiche et "Télécharger" est inactif
```

**Sélecteurs de test** : `export-columns`, `export-column-<id>`, `export-progress`, `export-confirm`, identifiants `openExportBtn`, `exportFormat`, `exportScope`, `exportHelp`

### 4.11 Confidentialité

#### EF-RGPD-01 : Consulter, exporter et effacer ses données

**Besoin.** En tant qu'utilisateur, je veux voir et supprimer ce que l'application garde dans mon navigateur.
**Accès.** Vue Confidentialité.

**Parcours nominal**

1. Le système affiche un inventaire : 8 catégories, nombre d'éléments et taille.
2. L'utilisateur exporte ses données, efface une catégorie, ou efface tout.
3. Pour tout effacer, il coche « Je comprends que cette action est définitive. » puis confirme.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RGPD-01 | L'inventaire liste : favoris, notes et tags, comparaison, historique, recherches sauvegardées, préférences, anciennes données de la version 1 | `src/core/privacy.js`, `buildInventory` | [Vérifié] |
| RG-RGPD-02 | L'export produit `mes-donnees-fce-AAAA-MM-JJ.json` avec 6 catégories de données | `src/core/privacy.js`, `buildPersonalDataExport` | [Vérifié] |
| RG-RGPD-03 | Effacer une catégorie est immédiat, sans confirmation. Le bouton est inactif si elle est vide | `src/ui/views/privacy.js`, `eraseCategory` | [Vérifié] |
| RG-RGPD-04 | « Tout effacer » reste inactif tant que la case n'est pas cochée | `src/ui/views/privacy.js`, `createPrivacyView` | [Vérifié] |
| RG-RGPD-05 | L'effacement total couvre le stockage local, la session et le cache hors ligne. Les données d'autres applications du même site sont conservées | `src/services/storage.js`, `eraseAppData` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RGPD-01 (RG-RGPD-01, RG-RGPD-03)
Étant donné 1 favori et 1 entreprise comparée
Quand j'efface la catégorie "Favoris"
Alors le compteur des favoris indique 0 et celui de la comparaison indique 1

# CA-RGPD-02 (RG-RGPD-04)
Étant donné la fenêtre d'effacement total
Quand la case n'est pas cochée
Alors "Tout effacer" est inactif

# CA-RGPD-03 (RG-RGPD-05)
Étant donné des favoris et une donnée d'une autre application du même site
Quand je confirme l'effacement total
Alors aucune donnée de l'application ne reste
Et la donnée de l'autre application est conservée
```

**Sélecteurs de test** : `privacy-summary`, `privacy-inventory`, `privacy-count-<cat>`, `privacy-erase-<cat>`, `privacy-total-size`, `privacy-export`, `privacy-erase-all`, `privacy-status`, `erase-dialog`, `erase-ack`, `erase-confirm`, `erase-cancel`

#### EF-RGPD-02 : Limiter la conservation et les données personnelles

**Besoin.** En tant qu'utilisateur, je veux que l'application conserve le moins de données personnelles possible.
**Accès.** Vue Confidentialité, « Réglages ».

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Durée de conservation de l'historique | Oui | 30, 90, 365 jours, sans limite | 90 jours | Liste fermée |
| Ne pas enregistrer le nom des entrepreneurs individuels | Oui | Oui ou non | Oui | Case à cocher |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RGPD-06 | L'historique plus ancien que la durée choisie est supprimé à chaque chargement et dès que la durée change | `src/core/privacy.js`, `applyRetention` | [Vérifié] |
| RG-RGPD-07 | Si l'option est active, un entrepreneur individuel est enregistré sans nom, adresse, code postal, SIRET ni coordonnées. Le SIREN et la commune restent | `src/core/privacy.js`, `minimizeSnapshot` | [Vérifié] |
| RG-RGPD-08 | Une entreprise en diffusion partielle est toujours minimisée, quelle que soit l'option | `src/core/privacy.js`, `minimizationReason` | [Vérifié] |
| RG-RGPD-09 | Réactiver l'option minimise aussi les favoris et la comparaison déjà enregistrés | `src/ui/views/privacy.js`, `createPrivacyView` | [Vérifié] |
| RG-RGPD-10 | Le cache hors ligne ne contient jamais les dirigeants, ni le nom ou l'adresse d'un entrepreneur individuel ou d'une entreprise en diffusion partielle, **quelle que soit l'option** | `src/core/privacy.js`, `minimizeRawCompany` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-RGPD-04 (RG-RGPD-07)
Étant donné l'option active
Quand j'ajoute l'entreprise fictive 900000043 aux favoris
Alors sa carte affiche "Entrepreneur individuel (SIREN 900000043)"
Et le stockage ne contient pas "CAFÉ DES ASSERTIONS"

# CA-RGPD-05 (RG-RGPD-06)
Étant donné une recherche vieille de 91 jours et une de 89 jours
Quand je charge l'application avec la durée par défaut
Alors seule la seconde reste

# CA-RGPD-06 (RG-RGPD-10)
Étant donné l'option désactivée et une recherche "cafe" mise en cache
Quand j'inspecte le cache hors ligne
Alors "CAFÉ DES ASSERTIONS" n'y figure pas

# CA-RGPD-07 (RG-RGPD-08)
Étant donné l'option désactivée
Quand j'ajoute l'entreprise fictive 900000118 aux favoris
Alors elle est enregistrée sans nom
```

**Sélecteurs de test** : `privacy-retention`, `privacy-minimize`, `privacy-recipients`, `privacy-legal`, `privacy-license-link`, `favorite-minimized`

### 4.12 Préférences

#### EF-PREF-01 : Adapter l'affichage et la langue

**Besoin.** En tant qu'utilisateur, je veux adapter l'interface à ma vue et à mes habitudes.
**Accès.** Boutons ⚙, ☾ ou ☀, et EN ou FR.

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Thème | Oui | Système, Clair, Sombre | Système | Liste fermée |
| Contraste | Oui | Normal, Renforcé | Normal | Liste fermée |
| Densité | Oui | Confortable, Compacte | Confortable | Liste fermée |
| Animations | Oui | Système, Réduites | Système | Liste fermée |
| Taille du texte | Oui | 100 %, 112 %, 125 % | 100 % | Liste fermée |
| Langue | Oui | Par défaut (français), Français, English | Par défaut | Liste fermée |
| Raccourcis clavier | Oui | Actifs ou non | Actifs | Case à cocher |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-PREF-01 | Un choix s'applique et s'enregistre immédiatement, sans validation | `src/ui/preferences.js`, `createPreferences` | [Vérifié] |
| RG-PREF-02 | Le français est la langue par défaut, même si le navigateur est dans une autre langue | `src/app.js`, `init` | [Vérifié] |
| RG-PREF-03 | Le paramètre `lang` de l'URL a priorité sur la préférence enregistrée (EC-06) | `src/app.js`, `init` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PREF-01 (RG-PREF-01)
Étant donné la fenêtre des préférences
Quand je choisis le thème "Sombre"
Alors l'interface devient sombre et le reste après rechargement

# CA-PREF-02 (RG-PREF-02)
Étant donné un navigateur en anglais et aucune préférence
Quand j'ouvre l'application
Alors l'interface est en français

# CA-PREF-03 (EF-PREF-01)
Étant donné une préférence enregistrée avec le thème "rose"
Quand j'ouvre l'application
Alors le thème "Système" s'applique
```

**Sélecteurs de test** : `preferences-open`, `preferences-dialog`, `pref-theme`, `pref-contrast`, `pref-density`, `pref-motion`, `pref-font-scale`, `pref-lang`, `lang-switch`, identifiant `themeToggle`

#### EF-PREF-02 : Utiliser les raccourcis clavier

**Besoin.** En tant qu'utilisateur au clavier, je veux accéder vite aux écrans.
**Accès.** Partout, sauf dans un champ de saisie.

| Touche | Action |
|---|---|
| `/` | « Aller au champ de recherche » |
| `?` | « Afficher cette aide » |
| `g` puis `s`, `f`, `c`, `h`, `n`, `a`, `p` ou `o` | Recherche, favoris, comparaison, historique, proximité, à propos, confidentialité, accueil |
| `z` | « Annuler la dernière suppression de favoris, tant que la barre « Annuler » est affichée » |
| Échap | « Fermer une fenêtre ou une liste de suggestions » |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-PREF-04 | Les raccourcis sont inactifs dans un champ, dans une fenêtre ouverte et avec Ctrl, Cmd ou Alt | `src/core/shortcuts.js`, `resolveShortcut` | [Vérifié] |
| RG-PREF-05 | Les raccourcis à une touche peuvent être désactivés | `src/core/shortcuts.js`, `resolveShortcut` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PREF-04 (EF-PREF-02)
Étant donné que je suis sur l'accueil, hors de tout champ
Quand je presse "g" puis "f"
Alors la vue Favoris s'affiche

# CA-PREF-05 (RG-PREF-04, RG-PREF-05)
Étant donné les raccourcis désactivés, ou le curseur dans un champ
Quand je presse "?"
Alors l'aide ne s'ouvre pas
```

**Sélecteurs de test** : `shortcuts-dialog`, `pref-shortcuts`

### 4.13 Application installable

#### EF-PWA-01 : Installer l'application et l'utiliser hors ligne

**Besoin.** En tant qu'utilisateur, je veux ouvrir l'application et relire mes dernières recherches sans connexion.
**Accès.** Installation proposée par le navigateur.
**Préconditions.** Site ouvert au moins une fois en ligne, navigateur compatible.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-PWA-01 | Sans connexion, le bandeau « Hors ligne : les dernières données consultées restent disponibles. » s'affiche | `src/app.js`, `renderOnline` | [Vérifié] |
| RG-PWA-02 | Une recherche déjà faite depuis moins de 24 h reste consultable hors ligne | `src/core/cache-strategy.js`, `isFresh` | [Vérifié] |
| RG-PWA-03 | Les recherches à proximité, celles filtrées par dirigeant et les suggestions ne sont jamais disponibles hors ligne | `src/core/cache-strategy.js`, `strategyFor` | [Vérifié] |
| RG-PWA-04 | Une nouvelle version est signalée par « Une nouvelle version est disponible. ». Elle s'applique quand l'utilisateur clique sur « Recharger » | `src/pwa.js`, `registerServiceWorker` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-PWA-01 (RG-PWA-02)
Étant donné une recherche "renault" faite en ligne il y a moins de 24 h
Quand je coupe la connexion et que je recharge la page
Alors les résultats s'affichent

# CA-PWA-02 (RG-PWA-03)
Étant donné une recherche à proximité faite en ligne
Quand je coupe la connexion et que je recharge la page
Alors le message « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » s'affiche

# CA-PWA-03 (RG-PWA-02)
Étant donné une recherche mise en cache il y a plus de 24 h
Quand je la relance hors ligne
Alors le message « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » s'affiche
```

**Sélecteurs de test** : `offline-banner`, `update-available`

### 4.14 Labo QA

#### EF-QA-01 : Simuler des situations difficiles

**Besoin.** En tant que testeur, je veux provoquer des erreurs et utiliser des données stables afin de tester des cas rares.
**Accès.** `?qa=1`.

**Champs**

| Champ | Obligatoire | Format et valeurs | Défaut | Contrôle |
|---|---|---|---|---|
| Scénario | Oui | `none`, `fixtures`, `400`, `404`, `429`, `500`, `timeout`, `invalid-json`, `empty`, `offline` | `none` | Liste fermée |
| Latence (ms) | Oui | De 0 à 10 000 | 0 | Ramenée dans les limites |
| Stockage | Oui | `normal`, `blocked`, `quota` | `normal` | Liste fermée, recharge la page |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-QA-01 | Le Labo n'est chargé que si l'URL contient `qa=1`. Un bandeau reste visible tant qu'il est actif | `src/main.js` | [Vérifié] |
| RG-QA-02 | Le scénario `fixtures` n'envoie aucun appel réseau et sert 12 entreprises et 7 communes fictives | `src/qa-lab/fixtures.js`, `respondWithFixtures` | [Vérifié] |
| RG-QA-03 | Les réglages valent pour l'onglet. L'URL a priorité sur les réglages de l'onglet | `src/qa-lab/index.js`, `readQaConfig` | [Vérifié] |
| RG-QA-04 | Les données fictives appliquent tous les filtres. Nom et prénom(s) doivent désigner le même dirigeant. Les établissements suivent la règle de l'API : aucun pour un SIREN, un seul pour un SIRET | `src/qa-lab/fixtures.js`, `matchesFilters` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-01 (RG-QA-02)
Étant donné l'URL "?qa=1&qaScenario=fixtures&q=paris"
Quand la page est prête
Alors la carte 900000001 s'affiche sans appel réseau externe

# CA-QA-02 (EF-QA-01)
Étant donné l'URL "?qa=1&qaScenario=429&q=paris"
Quand les relances automatiques sont épuisées
Alors le message « Trop de requêtes (429) : l’API limite le débit. Réessaie dans quelques secondes. » s'affiche

# CA-QA-03 (EF-QA-01)
Étant donné une latence saisie de 20 000
Quand je valide
Alors la valeur devient 10 000
```

**Sélecteurs de test** : `qa-lab-banner`, `qa-lab-panel`, `qa-lab-scenario`, `qa-lab-latency`, `qa-lab-storage`

#### EF-QA-02 : Suivre des exercices QA

**Besoin.** En tant que testeur en formation, je veux des exercices guidés afin de progresser sans quitter l'application.
**Accès.** Menu « Exercices », `?view=exercises`.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-QA-05 | 8 exercices sur 3 niveaux. Chacun donne un objectif, 3 étapes, une question et un indice à dévoiler, jamais la réponse | `src/core/exercises.js`, `EXERCISES` | [Vérifié] |
| RG-QA-06 | « Commencer » ouvre l'application en Labo QA. Le lien fixe le scénario, la latence et le stockage, quel que soit l'exercice précédent | `src/core/exercises.js`, `EXERCISES` | [Vérifié] |
| RG-QA-07 | Les exercices marqués « Terminé » sont enregistrés dans le navigateur. Ils figurent dans l'inventaire, l'export et l'effacement de la page Confidentialité | `src/ui/views/exercises.js`, `setDone` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-QA-04 (RG-QA-07)
Étant donné la vue Exercices
Quand je coche "Terminé" sur un exercice
Alors le compteur affiche « 1 sur 8 terminés », y compris après un rechargement
```

**Sélecteurs de test** : `nav-exercises`, `exercises-status`, `exercises-list`, `exercise-<id>`, `exercise-start`, `exercise-hint`, `exercise-done`

### 4.15 À propos

#### EF-APROP-01 : Connaître la version et l'état des API

**Besoin.** En tant que testeur, je veux connaître la version et savoir si les API répondent avant de déclarer une anomalie.
**Accès.** Vue À propos.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-APROP-01 | La page affiche la version, la date de construction et le commit. À défaut, elle affiche la version embarquée et « — » | `src/ui/views/about.js`, `loadVersion` | [Vérifié] |
| RG-APROP-02 | « Tester les API » interroge les deux API une fois chacune et affiche « OK » avec la durée, ou « Erreur » avec la raison | `src/ui/views/about.js`, `checkApis` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-APROP-01 (RG-APROP-01)
Étant donné la vue À propos
Quand elle s'affiche
Alors la version 2.3.0 est visible

# CA-APROP-02 (RG-APROP-02)
Étant donné que l'API de recherche est en erreur
Quand je clique sur "Tester les API"
Alors sa ligne indique "Erreur" et la raison
```

**Sélecteurs de test** : `nav-about`, `about-version`, `about-api-status`

#### EF-APROP-02 : Signaler une anomalie

**Besoin.** En tant que testeur, je veux un ticket prérempli afin de signaler une anomalie sans oublier le contexte.
**Accès.** Pied de page, « Signaler une anomalie ».

**Parcours alternatifs et erreurs**

| Cas | Déclencheur | Comportement attendu | Message exact |
|---|---|---|---|
| Titre absent | Copie ou ouverture sans titre | Action bloquée, focus sur le titre | « Donne un titre au ticket. » |

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-APROP-03 | Le ticket contient la gravité, les étapes, les résultats attendu et obtenu, la version, l'URL, la date, le navigateur, la fenêtre, la langue, le scénario du Labo QA et le dernier message d'erreur | `src/core/bug-report.js`, `buildReport` | [Vérifié] |
| RG-APROP-04 | Le nom et les prénoms de dirigeant, la commune et la position sont retirés de l'URL. Le ticket signale les paramètres retirés. Les autres critères y restent, dont le texte recherché : un avertissement demande de relire le ticket | `src/core/bug-report.js`, `publicUrl` | [Vérifié] |
| RG-APROP-05 | L'application n'envoie rien : le ticket est copié en Markdown ou ouvert dans GitHub, où l'utilisateur le publie lui-même | `src/ui/report-dialog.js`, `createReportDialog` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-APROP-03 (RG-APROP-04)
Étant donné l'URL "?q=paris&person=DUPONT"
Quand je prépare un ticket
Alors son texte ne contient pas "DUPONT"
```

**Sélecteurs de test** : `report-open`, `report-dialog`, `report-title`, `report-severity`, `report-steps`, `report-expected`, `report-actual`, `report-preview`, `report-copy`, `report-github`, `report-close`

### 4.16 Accessibilité

Niveau visé : WCAG 2.2 AA. L'application n'a pas fait l'objet d'un audit RGAA.

#### EF-A11Y-01 : Utiliser l'application au clavier

**Besoin.** En tant qu'utilisateur sans souris, je veux tout faire au clavier.
**Accès.** Partout : Tab, Entrée, Espace, flèches, Échap et raccourcis.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-A11Y-01 | Toutes les commandes sont atteintes avec Tab. Le focus est visible et n'est jamais caché sous l'en-tête | `styles.css` | [Vérifié] |
| RG-A11Y-02 | Quand une zone est reconstruite, le focus revient sur le même bouton. À défaut, il va sur un autre bouton de la carte, puis sur l'élément voisin | `src/ui/focus-keeper.js`, `keepFocus` | [Vérifié] |
| RG-A11Y-03 | Si l'élément activé disparaît sans équivalent, le focus va sur le titre de la vue | `src/app.js`, `focusView` | [Vérifié] |
| RG-A11Y-04 | La touche `z` annule la dernière suppression de favoris tant que la barre « Annuler » est affichée | `src/core/shortcuts.js`, `resolveShortcut` | [Vérifié] |
| RG-A11Y-05 | Échap ferme le menu mobile et rend le focus à son bouton. Tab ferme la liste de suggestions | `src/app.js`, `src/ui/autocomplete.js` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-A11Y-01 (RG-A11Y-02)
Étant donné une carte de résultat
Quand j'active son bouton ♥ avec Entrée
Alors le favori est ajouté et le focus reste sur ce bouton

# CA-A11Y-02 (RG-A11Y-04)
Étant donné un favori que je viens de retirer
Quand j'appuie sur z
Alors il est restauré et le focus ne bouge pas
```

**Sélecteurs de test** : `undo-bar`, `menu-toggle`, `favorite-toggle`

#### EF-A11Y-02 : Comprendre l'application avec un lecteur d'écran

**Besoin.** En tant qu'utilisateur d'un lecteur d'écran, je veux comprendre la page et être informé de ce qui change.
**Accès.** Partout.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-A11Y-06 | Chaque vue a un seul titre de niveau 1. Les blocs de la fiche, de la confidentialité, de l'historique et de la page À propos ont un titre de niveau 2 | `index.html`, `src/ui/views/detail.js` | [Vérifié] |
| RG-A11Y-07 | Sont annoncés : le changement de vue, le nombre de résultats et de suggestions, la fiche chargée, les erreurs, les messages temporaires et la possibilité d'annuler | `src/app.js`, `src/ui/autocomplete.js`, `src/ui/views/detail.js` | [Vérifié] |
| RG-A11Y-08 | Chaque zone défilante a un nom et peut recevoir le focus | `index.html`, `src/ui/line-chart.js` | [Vérifié] |
| RG-A11Y-09 | Le bouton ♥ indique toujours l'état réel du favori, y compris dans « À proximité » | `src/ui/views/nearby.js`, `render` | [Vérifié] |
| RG-A11Y-10 | Aucun essai n'a été fait avec un lecteur d'écran réel. La structure a été contrôlée dans le code et avec axe-core | Aucune | [À confirmer] |

**Critères d'acceptation**

```gherkin
# CA-A11Y-03 (RG-A11Y-07)
Étant donné une fiche ouverte par son URL
Quand elle est chargée
Alors « Fiche chargée : BOULANGERIE DES TESTS » est annoncé

# CA-A11Y-04 (RG-A11Y-09)
Étant donné les résultats à proximité
Quand j'active le bouton ♥ d'une carte
Alors son attribut aria-pressed vaut "true"
```

**Sélecteurs de test** : `detail-directors`, `raw-response`, `finance-evolution`, `results-table`, `nearby-grid`

#### EF-A11Y-03 : Lire les textes avec un contraste suffisant

**Besoin.** En tant que personne malvoyante, je veux des textes contrastés dans les deux thèmes.
**Accès.** Partout, en thème clair ou sombre, avec contraste normal ou renforcé.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-A11Y-11 | Le contraste des textes est d'au moins 4,5:1 (WCAG 1.4.3) | `styles.css` | [Vérifié] |
| RG-A11Y-12 | Le contraste des bordures de champ est d'au moins 3:1 (WCAG 1.4.11) | `styles.css` | [Vérifié] |
| RG-A11Y-13 | En thème sombre, un bouton actif (♥ ou filtre d'établissements) se distingue d'un bouton inactif | `styles.css` | [Lu dans le code] |

**Critères d'acceptation**

```gherkin
# CA-A11Y-05 (RG-A11Y-11)
Étant donné chacun des 4 affichages (clair ou sombre, contraste normal ou renforcé)
Quand axe-core analyse une page
Alors aucune erreur "color-contrast" n'est signalée
```

**Sélecteurs de test** : `pref-theme`, `pref-contrast`

#### EF-A11Y-04 : Consulter la déclaration d'accessibilité

**Besoin.** En tant qu'utilisateur, je veux savoir ce qui est accessible, ce qui ne l'est pas et comment signaler un problème.
**Accès.** Pied de page, « Accessibilité : non auditée », `?view=accessibility`.

**Règles de gestion**

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-A11Y-14 | La page indique « Non auditée » et ne revendique aucune conformité | `index.html` | [Vérifié] |
| RG-A11Y-15 | Elle liste ce qui a été vérifié, 4 limites connues et ce qui reste à vérifier | `index.html` | [Vérifié] |
| RG-A11Y-16 | « Signaler une anomalie » ouvre le ticket prérempli (EF-APROP-02) | `src/ui/report-dialog.js`, `createReportDialog` | [Vérifié] |

**Critères d'acceptation**

```gherkin
# CA-A11Y-06 (RG-A11Y-14)
Étant donné l'accueil
Quand je clique sur "Accessibilité : non auditée"
Alors la déclaration s'affiche avec l'état "Non auditée"
```

**Sélecteurs de test** : `footer-accessibility`, `accessibility-statement`, `accessibility-status`, `accessibility-checks`, `accessibility-limits`, `accessibility-report`

## 5. Règles transverses

### 5.1 États et erreurs

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-16 | Une vue de données a quatre états distincts : attente, chargement, succès, erreur | `src/ui/app-context.js` | [Vérifié] |
| RG-RES-17 | Le bouton « Réessayer » apparaît après une erreur de recherche et relance la même page | `src/ui/views/search.js`, `render` | [Vérifié] |
| RG-RES-18 | Avant d'afficher une erreur 429, 5xx, réseau ou de délai, le système réessaie 2 fois | `src/services/http.js`, `getJson` | [Vérifié] |

| Situation | Message exact |
|---|---|
| Requête refusée (400, 422) | « Requête refusée par l’API (400) : vérifie les critères saisis. » |
| Ressource absente (404) | « Ressource introuvable (404). » |
| Trop de requêtes (429) | « Trop de requêtes (429) : l’API limite le débit. Réessaie dans quelques secondes. » |
| Panne de l'API (5xx) | « L’API rencontre un problème (5xx). Réessaie dans quelques instants. » |
| API injoignable | « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » |
| Délai dépassé | « L’API met trop de temps à répondre (délai dépassé). Réessaie. » |
| Réponse illisible | « Réponse de l’API illisible. » |
| Autre code HTTP | « Erreur HTTP inattendue. » |

### 5.2 Notifications et confirmations

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-19 | Un toast reste affiché 2,6 secondes (`toastDurationMs`). Un nouveau toast remplace le précédent | `src/ui/toast.js`, `createToaster` | [Vérifié] |
| RG-RES-20 | Seul l'effacement total demande une confirmation. « Tout supprimer » (favoris), « Effacer » (historique ou catégorie) et l'import en mode « Remplacer » agissent immédiatement. Une suppression de favoris peut être annulée (EF-FAV-05) | `src/ui/views/privacy.js`, `createPrivacyView` | [Vérifié] |

### 5.3 Navigation

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-21 | Le bouton Précédent du navigateur revient à la vue précédente | `src/ui/router.js`, `createRouter` | [Vérifié] |
| RG-RES-22 | Le titre de l'onglet suit la vue, par exemple « Favoris · French Companies Explorer » | `src/app.js`, `updateTitle` | [Vérifié] |

## 6. Catalogue des messages

Messages de validation, d'erreur, d'état vide et de confirmation. Les accolades désignent une valeur variable.

### 6.1 Recherche

| Clé | Texte français exact | Condition |
|---|---|---|
| `search.prompt` | Saisis un nom, un SIREN ou un mot-clé. | Vue ouverte sans recherche |
| `search.enterQuery` | Entre un terme de recherche. | Validation d'un champ vide |
| `search.cityNotFound` | Commune introuvable. Sélectionne une suggestion valide. | Commune inconnue de l'API |
| `query.empty` | Saisis un nom, un mot-clé, un SIREN ou un SIRET | Aide sous le champ vide |
| `query.text` | Recherche textuelle | Aide : texte |
| `query.siren` | SIREN détecté (clé de contrôle valide) | Aide : SIREN valide |
| `query.siret` | SIRET détecté (clé de contrôle valide) | Aide : SIRET valide |
| `query.sirenChecksum` | Format SIREN correct mais clé de contrôle invalide : vérifie la saisie (la recherche reste possible). | Clé de SIREN incorrecte |
| `query.siretChecksum` | Format SIRET correct mais clé de contrôle invalide : vérifie la saisie (la recherche reste possible). | Clé de SIRET incorrecte |
| `query.invalidLength` | Identifiant invalide : un SIREN contient 9 chiffres et un SIRET 14 chiffres | Nombre de chiffres incorrect |
| `query.tooLong` | Recherche trop longue (100 caractères maximum). | Plus de 100 caractères |
| `search.identifierWarning` | Recherche par identifiant : les filtres sont ignorés par l'API. | Recherche par identifiant avec des filtres actifs |
| `results.empty` | Aucune entreprise ne correspond à cette recherche. | Aucun résultat |
| `results.localEmpty` | Aucune entreprise de cette page ne correspond au filtre local. | Filtre local sans correspondance |
| `results.apiError` | Erreur API | Compteur après une erreur |
| `autocomplete.empty` | Aucune suggestion. | Aucune suggestion d'entreprise |
| `autocomplete.noCity` | Aucune commune trouvée. | Aucune suggestion de commune |
| `autocomplete.error` | Suggestions indisponibles. La recherche classique reste disponible. | Échec des suggestions |

### 6.2 Validation des filtres

| Clé | Texte français exact | Condition |
|---|---|---|
| `validation.queryTooLong` | La recherche ne doit pas dépasser 100 caractères. | Jamais affiché (EC-13) |
| `validation.postalCode` | Le code postal doit contenir 5 chiffres. | RG-FILT-01 |
| `validation.cityCode` | Le code commune (INSEE) est invalide. | RG-FILT-02, code invalide dans l'URL |
| `validation.naf` | Le code NAF attendu suit le format 56.10A. | RG-FILT-03 |
| `validation.department` | Le code département est invalide. | RG-FILT-04 |
| `validation.region` | Le code région doit contenir 2 chiffres. | RG-FILT-05 |
| `validation.legalForm` | La forme juridique doit être un code INSEE à 4 chiffres. | RG-FILT-06, code invalide dans l'URL |
| `validation.amount` | Les montants doivent être des nombres entiers. | RG-FILT-07 |
| `validation.revenueNegative` | Le chiffre d’affaires ne peut pas être négatif. | RG-FILT-08 |
| `validation.revenueRange` | Le CA minimum doit être inférieur ou égal au CA maximum. | RG-FILT-09 |
| `validation.netRange` | Le résultat net minimum doit être inférieur ou égal au maximum. | RG-FILT-10 |
| `validation.person` | Le nom du dirigeant ne doit contenir que des lettres, espaces, apostrophes ou tirets. | RG-FILT-11 |

### 6.3 Erreurs réseau et stockage

| Clé | Texte français exact | Condition |
|---|---|---|
| `error.validation` | Requête refusée par l’API (400) : vérifie les critères saisis. | Code 400 ou 422 |
| `error.not-found` | Ressource introuvable (404). | Code 404 |
| `error.rate-limit` | Trop de requêtes (429) : l’API limite le débit. Réessaie dans quelques secondes. | Code 429 |
| `error.server` | L’API rencontre un problème (5xx). Réessaie dans quelques instants. | Code 500 et plus |
| `error.network` | Impossible de joindre l’API. Vérifie ta connexion puis réessaie. | Connexion impossible |
| `error.timeout` | L’API met trop de temps à répondre (délai dépassé). Réessaie. | Délai de 8 s dépassé |
| `error.invalid-response` | Réponse de l’API illisible. | Réponse illisible |
| `error.http` | Erreur HTTP inattendue. | Autre code HTTP |
| `storage.quota` | Stockage du navigateur plein : les dernières modifications n’ont pas été enregistrées. | Stockage plein |
| `storage.unavailable` | Stockage du navigateur indisponible : les données ne seront pas conservées. | Stockage bloqué |
| `pwa.offline` | Hors ligne : les dernières données consultées restent disponibles. | Navigateur hors ligne |

### 6.4 Fiche entreprise

| Clé | Texte français exact | Condition |
|---|---|---|
| `detail.notFound` | Entreprise introuvable. | SIREN introuvable |
| `detail.fromSnapshot` | API indisponible : affichage des données enregistrées localement (dirigeants et établissements non disponibles). | Fiche affichée depuis l'instantané |
| `detail.noLabels` | Aucun label déclaré. | Aucun label |
| `detail.noFinances` | Aucune donnée financière publiée. | Aucun exercice |
| `detail.noDirectors` | Aucun dirigeant publié. | Aucun dirigeant reçu |
| `detail.directorsNotStored` | Les dirigeants ne sont jamais enregistrés localement. | Fiche issue d'un instantané |
| `detail.estNone` | Aucun établissement pour ce filtre. | Aucun établissement pour le filtre |
| `detail.estUnavailable` | L’API ne fournit pas la liste des établissements pour cette fiche. Consulte l’Annuaire des Entreprises pour la liste complète. | Aucun établissement reçu de l'API |
| `detail.noAddress` | Adresse non renseignée | Adresse absente |
| `detail.noSiret` | SIRET non renseigné | SIRET absent |
| `detail.sirenCopied` | SIREN copié. | SIREN copié |
| `detail.vatCopied` | Numéro de TVA copié. | TVA copiée |
| `privacy.partialDiffusion` | Diffusion partielle : cette personne s’est opposée à la diffusion de certaines de ses données auprès de l’INSEE. Elle n’est jamais enregistrée avec son nom dans ce navigateur. | Entreprise en diffusion partielle |

### 6.5 Favoris

| Clé | Texte français exact | Condition |
|---|---|---|
| `favorite.added` | Ajouté aux favoris. | Ajout |
| `favorite.removed` | Retiré des favoris. | Retrait |
| `favorite.unknown` | Recherche d’abord cette entreprise. | Entreprise non chargée |
| `favorite.full` | Limite de {max} favoris atteinte. | Limite atteinte |
| `favorites.empty` | Aucun favori pour le moment. | Aucun favori |
| `favorites.noMatch` | Aucun favori ne correspond à ces filtres. | Filtres sans correspondance |
| `favorites.cleared` | Favoris supprimés. | Suppression de tous les favoris |
| `favorites.metaSaved` | Notes et tags enregistrés. | Note ou tags enregistrés |
| `favorites.refreshDone` | {updated} actualisé(s), {changed} modifié(s), {missing} introuvable(s). | Fin de l'actualisation |
| `favorites.refreshCancelled` | Actualisation annulée après {updated} favori(s). | Actualisation annulée |
| `favorites.exported` | {count} favori(s) exporté(s). | Export terminé |
| `favorites.imported` | {added} favori(s) importé(s), {skipped} ignoré(s). | Import terminé |
| `import.tooLarge` | Fichier trop volumineux (1 Mo maximum). | Fichier de plus de 1 Mo |
| `import.invalidJson` | Fichier illisible : JSON invalide. | JSON invalide |
| `import.invalidSchema` | Ce fichier n’est pas un export de favoris French Companies Explorer. | Autre type de fichier |
| `import.unsupportedVersion` | Version de fichier non prise en charge. | Version trop récente |

### 6.6 Comparaison

| Clé | Texte français exact | Condition |
|---|---|---|
| `compare.empty` | Ajoute jusqu’à {max} entreprises pour les comparer. | Aucune entreprise |
| `compare.addSecond` | Ajoute une seconde entreprise. | Une seule entreprise |
| `compare.added` | Ajoutée à la comparaison. | Ajout |
| `compare.duplicate` | Déjà dans la comparaison. | Doublon |
| `compare.full` | La comparaison est limitée à {max} entreprises. | Quatrième entreprise |
| `compare.unknown` | Recherche d’abord cette entreprise. | Entreprise non chargée |
| `compare.noDiff` | Aucune différence sur les critères comparés. | Différences seules, sans différence |
| `compare.shareNeedTwo` | Ajoute au moins deux entreprises pour partager une comparaison. | Partage avec moins de 2 entreprises |
| `compare.loaded` | {count} entreprise(s) chargée(s) dans la comparaison. | Lien partagé ouvert |

### 6.7 Historique et partage

| Clé | Texte français exact | Condition |
|---|---|---|
| `history.empty` | Aucune recherche enregistrée. | Historique vide |
| `history.noSaved` | Aucune recherche sauvegardée. | Aucune recherche sauvegardée |
| `save.nothing` | Aucune recherche à sauvegarder. | Champ de recherche vide |
| `save.empty` | Le nom de la recherche ne peut pas être vide. | Nom vide |
| `save.done` | Recherche sauvegardée. | Sauvegarde |
| `save.updated` | Recherche sauvegardée mise à jour. | Recherche déjà sauvegardée |
| `save.personOmitted` | Le nom du dirigeant n’est pas enregistré. | Dirigeant saisi |
| `share.copied` | Lien copié. | Lien copié |
| `share.failed` | Copie impossible : copie l’adresse depuis la barre du navigateur. | Presse-papiers refusé |

### 6.8 Export et analyse

| Clé | Texte français exact | Condition |
|---|---|---|
| `export.ready` | {count} ligne(s) prête(s) à être exportée(s). | Lignes disponibles |
| `export.nothing` | Aucune donnée à exporter pour ce périmètre. | Périmètre vide |
| `export.personalWarning` | Attention : la colonne « Dirigeants » contient des données personnelles. N’exporte ces données que pour un usage légitime et ne les conserve pas plus que nécessaire. | Colonne « Dirigeants » cochée |
| `export.done` | Export {format} téléchargé ({count} lignes). | Export terminé |
| `export.cancelled` | Export annulé. | Export annulé |
| `analytics.needResults` | Lance d’abord une recherche. | Aucune recherche réussie |
| `analytics.done` | Analyse de {count} entreprise(s). | Analyse terminée |
| `analytics.cancelled` | Analyse annulée. | Analyse annulée |

### 6.9 Proximité

| Clé | Texte français exact | Condition |
|---|---|---|
| `nearby.intro` | Choisis une commune ou utilise ta position, puis lance la recherche. | Aucun point choisi |
| `nearby.noPoint` | Aucun point de référence choisi. | Aucun point choisi, sous le champ |
| `nearby.needPoint` | Choisis d’abord une commune ou utilise ta position. | Jamais affiché (EC-13) |
| `nearby.located` | Position obtenue (arrondie à environ 1 km). | Position obtenue |
| `nearby.geoDenied` | Géolocalisation refusée : choisis une commune de référence. | Position refusée |
| `nearby.geoFailed` | Position indisponible : choisis une commune de référence. | Position indisponible |
| `nearby.geoUnsupported` | Ton navigateur ne permet pas la géolocalisation : choisis une commune. | Navigateur incompatible |
| `nearby.noCentre` | Coordonnées de la commune indisponibles. | Commune sans coordonnées |
| `nearby.empty` | Aucune entreprise dans ce rayon. | Aucun résultat |

### 6.10 Confidentialité et mise à jour

| Clé | Texte français exact | Condition |
|---|---|---|
| `privacy.erasedCategory` | Données effacées : {category}. | Catégorie effacée |
| `privacy.exported` | Export de tes données téléchargé. | Export terminé |
| `privacy.eraseTitle` | Effacer toutes mes données ? | Titre de la confirmation |
| `privacy.eraseText` | Favoris, notes, tags, comparaison, historique, recherches sauvegardées, préférences, données de la version 1 et cache hors ligne seront supprimés de ce navigateur. Cette action est irréversible. | Texte de la confirmation |
| `privacy.eraseAck` | Je comprends que cette action est définitive. | Case à cocher |
| `privacy.erasedAll` | Toutes tes données locales ont été effacées ({keys} entrée(s) de stockage, {caches} cache(s)). | Effacement total terminé |
| `pwa.update` | Une nouvelle version est disponible. | Nouvelle version disponible |

## 7. Confidentialité

L'application n'a ni compte, ni cookie, ni traceur. Les données restent dans le navigateur.

| Donnée | Durée | Effacement | Minimisation |
|---|---|---|---|
| Favoris | Jusqu'à suppression | Favoris, Confidentialité | RG-RGPD-07, RG-RGPD-08 |
| Notes et tags | Jusqu'à suppression | Avec le favori, Confidentialité | Aucune : texte libre |
| Comparaison | Jusqu'à suppression | Comparaison, Confidentialité | RG-RGPD-07, RG-RGPD-08 |
| Historique | 90 jours par défaut | Historique, Confidentialité | RG-HIST-03 |
| Recherches sauvegardées | Jusqu'à suppression | Historique, Confidentialité | RG-HIST-03 |
| Préférences | Jusqu'à suppression | Confidentialité | Sans objet |
| Cache hors ligne | 24 h pour les réponses de l'API | Effacement total | RG-RGPD-10 |
| Réglages du Labo QA | Durée de l'onglet | Fermeture de l'onglet, effacement total | Sans objet |

Droits proposés : accès et portabilité (export), effacement (par catégorie ou total), information sur la réclamation auprès de la CNIL.

Trois limites sont à connaître :

- le nom de dirigeant et la position arrondie figurent dans l'URL, donc dans l'historique du navigateur et les liens partagés ;
- un nom de personne tapé dans le champ de recherche principal est conservé dans l'historique, comme tout mot-clé ;
- la règle de minimisation ne couvre pas l'import de favoris (EC-08).

## 8. Exigences non fonctionnelles visibles

| ID | Règle | Source | Preuve |
|---|---|---|---|
| RG-RES-23 | Toutes les commandes sont utilisables au clavier, avec un indicateur de focus visible (EF-A11Y-01) | `styles.css` | [Vérifié] |
| RG-RES-24 | Les nombres de résultats, les messages et les changements de vue sont annoncés aux lecteurs d'écran | `index.html` | [Lu dans le code] |
| RG-RES-25 | Chaque graphique a une description textuelle. Les graphiques de l'analyse ont en plus un tableau équivalent, celui des finances un tableau voisin | `src/ui/charts.js`, `barChart` | [Vérifié] |
| RG-RES-26 | Sous 930 pixels de large, la navigation passe dans un bouton « Menu » | `styles.css` | [Vérifié] |
| RG-RES-27 | Sans JavaScript, la page affiche « Cette application nécessite JavaScript. » | `index.html` | [Lu dans le code] |

Le niveau de conformité WCAG ou RGAA n'est pas établi : seuls des contrôles automatiques et un parcours au clavier ont été faits (EF-A11Y-04) [À confirmer].
