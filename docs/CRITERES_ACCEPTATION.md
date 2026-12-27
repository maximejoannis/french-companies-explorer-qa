# Critères d'acceptation : French Companies Explorer

Critères d'acceptation des 71 user stories livrées du [Product Backlog](PRODUCT_BACKLOG.md), soit 294 scénarios.

- **Version de référence :** 2.3.0
- **Date :** 27/12/2026

## Conventions

- **Point de départ.** Sauf mention contraire, un scénario commence avec un navigateur vierge, l'interface en français et les données fictives du Labo QA (`?qa=1&qaScenario=fixtures`). Ces données sont toujours les mêmes : 12 entreprises et 7 communes.
- **Tout voir.** Avec les données fictives, la recherche « * » renvoie les 12 entreprises.
- **API en panne.** Choisissez le scénario voulu dans le panneau du Labo QA : `500`, `429`, `404`, `400`, `invalid-json`, `timeout` ou `offline`.
- **Hors ligne.** Les scénarios des US-17 (S4), US-53, US-54 et US-55 se jouent sans le Labo QA, qui ne passe pas par le réseau.
- **Identifiant.** Chaque scénario a un identifiant stable, comme `US-02-S3`, à reprendre dans un test automatisé.
- **Écart connu.** Le scénario décrit le comportement attendu, mais l'application se comporte autrement. L'écart est gardé pour l'entraînement : voir [Écarts et questions](specs/ECARTS_ET_QUESTIONS.md).

## Sommaire

- [P1 : indispensable](#p1--indispensable)
  - [US-01 : Réaliser une recherche simple par nom ou mot-clé](#us-01--réaliser-une-recherche-simple-par-nom-ou-mot-clé)
  - [US-02 : Rechercher une entreprise par SIREN ou SIRET](#us-02--rechercher-une-entreprise-par-siren-ou-siret)
  - [US-03 : Consulter la liste des résultats](#us-03--consulter-la-liste-des-résultats)
  - [US-04 : Consulter la fiche d'une entreprise](#us-04--consulter-la-fiche-dune-entreprise)
  - [US-05 : Parcourir les pages de résultats](#us-05--parcourir-les-pages-de-résultats)
  - [US-06 : Filtrer les résultats par localisation (commune, code postal, département, région)](#us-06--filtrer-les-résultats-par-localisation-commune-code-postal-département-région)
  - [US-07 : Filtrer les résultats par activité, état et taille d'entreprise](#us-07--filtrer-les-résultats-par-activité-état-et-taille-dentreprise)
  - [US-08 : Être informé d'une erreur et relancer la recherche](#us-08--être-informé-dune-erreur-et-relancer-la-recherche)
- [P2 : importante](#p2--importante)
  - [US-09 : Voir et retirer les filtres actifs](#us-09--voir-et-retirer-les-filtres-actifs)
  - [US-10 : Obtenir des suggestions pendant la saisie](#us-10--obtenir-des-suggestions-pendant-la-saisie)
  - [US-11 : Être alerté d'un numéro SIREN ou SIRET mal saisi](#us-11--être-alerté-dun-numéro-siren-ou-siret-mal-saisi)
  - [US-12 : Trier les résultats](#us-12--trier-les-résultats)
  - [US-13 : Filtrer les résultats par forme juridique et par label](#us-13--filtrer-les-résultats-par-forme-juridique-et-par-label)
  - [US-14 : Filtrer les résultats par chiffre d'affaires et résultat net](#us-14--filtrer-les-résultats-par-chiffre-daffaires-et-résultat-net)
  - [US-15 : Rechercher les entreprises d'un dirigeant](#us-15--rechercher-les-entreprises-dun-dirigeant)
  - [US-16 : Consulter les finances d'une entreprise](#us-16--consulter-les-finances-dune-entreprise)
  - [US-17 : Consulter les dirigeants d'une entreprise](#us-17--consulter-les-dirigeants-dune-entreprise)
  - [US-18 : Consulter les établissements d'une entreprise](#us-18--consulter-les-établissements-dune-entreprise)
  - [US-19 : Ajouter une entreprise à ses favoris](#us-19--ajouter-une-entreprise-à-ses-favoris)
  - [US-20 : Retirer un ou tous ses favoris](#us-20--retirer-un-ou-tous-ses-favoris)
  - [US-21 : Ajouter des notes et des tags à un favori](#us-21--ajouter-des-notes-et-des-tags-à-un-favori)
  - [US-22 : Rechercher, trier et filtrer ses favoris](#us-22--rechercher-trier-et-filtrer-ses-favoris)
  - [US-23 : Comparer jusqu'à trois entreprises](#us-23--comparer-jusquà-trois-entreprises)
  - [US-24 : Consulter et relancer ses recherches récentes](#us-24--consulter-et-relancer-ses-recherches-récentes)
  - [US-25 : Sauvegarder, relancer et supprimer une recherche](#us-25--sauvegarder-relancer-et-supprimer-une-recherche)
  - [US-26 : Partager une recherche par un lien](#us-26--partager-une-recherche-par-un-lien)
  - [US-27 : Exporter des entreprises en CSV ou JSON](#us-27--exporter-des-entreprises-en-csv-ou-json)
  - [US-28 : Choisir les colonnes et les entreprises à exporter](#us-28--choisir-les-colonnes-et-les-entreprises-à-exporter)
  - [US-29 : Consulter et exporter les données enregistrées dans son navigateur](#us-29--consulter-et-exporter-les-données-enregistrées-dans-son-navigateur)
  - [US-30 : Effacer tout ou partie de ses données](#us-30--effacer-tout-ou-partie-de-ses-données)
  - [US-31 : Choisir la durée de conservation de son historique](#us-31--choisir-la-durée-de-conservation-de-son-historique)
  - [US-32 : Choisir d'enregistrer ou non le nom des entrepreneurs individuels](#us-32--choisir-denregistrer-ou-non-le-nom-des-entrepreneurs-individuels)
  - [US-33 : S'informer sur l'usage de ses données et sur ses droits](#us-33--sinformer-sur-lusage-de-ses-données-et-sur-ses-droits)
  - [US-34 : Simuler des erreurs et des lenteurs avec le Labo QA](#us-34--simuler-des-erreurs-et-des-lenteurs-avec-le-labo-qa)
  - [US-35 : Utiliser des données fictives stables avec le Labo QA](#us-35--utiliser-des-données-fictives-stables-avec-le-labo-qa)
  - [US-62 : Consulter la réponse brute de l'API pour une entreprise](#us-62--consulter-la-réponse-brute-de-lapi-pour-une-entreprise)
  - [US-63 : Suivre des exercices QA guidés dans l'application](#us-63--suivre-des-exercices-qa-guidés-dans-lapplication)
  - [US-64 : Signaler une anomalie avec un ticket prérempli](#us-64--signaler-une-anomalie-avec-un-ticket-prérempli)
  - [US-65 : Annuler la suppression d'un favori](#us-65--annuler-la-suppression-dun-favori)
  - [US-72 : Utiliser toute l'application au clavier, sans souris](#us-72--utiliser-toute-lapplication-au-clavier-sans-souris)
  - [US-73 : Comprendre les pages, résultats et messages avec un lecteur d'écran](#us-73--comprendre-les-pages-résultats-et-messages-avec-un-lecteur-décran)
  - [US-74 : Lire tous les textes avec un contraste suffisant, en thème clair et sombre](#us-74--lire-tous-les-textes-avec-un-contraste-suffisant-en-thème-clair-et-sombre)
- [P3 : confort](#p3--confort)
  - [US-36 : Rechercher des entreprises autour d'une commune](#us-36--rechercher-des-entreprises-autour-dune-commune)
  - [US-37 : Rechercher des entreprises autour de sa position](#us-37--rechercher-des-entreprises-autour-de-sa-position)
  - [US-38 : Situer une entreprise proche sur OpenStreetMap](#us-38--situer-une-entreprise-proche-sur-openstreetmap)
  - [US-39 : Filtrer les entreprises de la page affichée](#us-39--filtrer-les-entreprises-de-la-page-affichée)
  - [US-40 : Suivre les changements d'une entreprise en favoris](#us-40--suivre-les-changements-dune-entreprise-en-favoris)
  - [US-41 : Exporter et importer ses favoris](#us-41--exporter-et-importer-ses-favoris)
  - [US-42 : N'afficher que les différences entre les entreprises comparées](#us-42--nafficher-que-les-différences-entre-les-entreprises-comparées)
  - [US-43 : Changer l'ordre des entreprises comparées](#us-43--changer-lordre-des-entreprises-comparées)
  - [US-44 : Partager une comparaison par un lien](#us-44--partager-une-comparaison-par-un-lien)
  - [US-45 : Copier le SIREN ou le numéro de TVA d'une entreprise](#us-45--copier-le-siren-ou-le-numéro-de-tva-dune-entreprise)
  - [US-46 : Ouvrir une entreprise sur l'Annuaire des Entreprises](#us-46--ouvrir-une-entreprise-sur-lannuaire-des-entreprises)
  - [US-47 : Ouvrir la fiche d'une société dirigeante](#us-47--ouvrir-la-fiche-dune-société-dirigeante)
  - [US-48 : Imprimer une fiche entreprise ou l'enregistrer en PDF](#us-48--imprimer-une-fiche-entreprise-ou-lenregistrer-en-pdf)
  - [US-49 : Afficher les résultats sous forme de tableau](#us-49--afficher-les-résultats-sous-forme-de-tableau)
  - [US-50 : Consulter les statistiques de la page de résultats](#us-50--consulter-les-statistiques-de-la-page-de-résultats)
  - [US-51 : Analyser les résultats avec des graphiques](#us-51--analyser-les-résultats-avec-des-graphiques)
  - [US-52 : Effacer ses recherches récentes](#us-52--effacer-ses-recherches-récentes)
  - [US-53 : Consulter ses dernières recherches hors ligne](#us-53--consulter-ses-dernières-recherches-hors-ligne)
  - [US-54 : Installer l'application sur son appareil](#us-54--installer-lapplication-sur-son-appareil)
  - [US-55 : Être averti d'une nouvelle version de l'application](#us-55--être-averti-dune-nouvelle-version-de-lapplication)
  - [US-56 : Personnaliser l'affichage (thème, contraste, densité, animations, taille du texte)](#us-56--personnaliser-laffichage-thème-contraste-densité-animations-taille-du-texte)
  - [US-57 : Changer la langue de l'interface (français, anglais)](#us-57--changer-la-langue-de-linterface-français-anglais)
  - [US-58 : Utiliser des raccourcis clavier](#us-58--utiliser-des-raccourcis-clavier)
  - [US-59 : Lancer une recherche d'exemple depuis l'accueil](#us-59--lancer-une-recherche-dexemple-depuis-laccueil)
  - [US-60 : Vérifier l'état des API](#us-60--vérifier-létat-des-api)
  - [US-61 : Consulter la version et les nouveautés](#us-61--consulter-la-version-et-les-nouveautés)
  - [US-67 : Comparer l'évolution financière de plusieurs entreprises](#us-67--comparer-lévolution-financière-de-plusieurs-entreprises)
  - [US-68 : Ajouter plusieurs entreprises aux favoris en une fois](#us-68--ajouter-plusieurs-entreprises-aux-favoris-en-une-fois)
  - [US-76 : Consulter une déclaration d'accessibilité](#us-76--consulter-une-déclaration-daccessibilité)
- [Récapitulatif](#récapitulatif)

## P1 : indispensable

### US-01 : Réaliser une recherche simple par nom ou mot-clé

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite réaliser une recherche simple par nom ou mot-clé\
Afin de trouver une entreprise sans connaître son numéro.

**Description**

- La recherche porte sur un nom, une marque ou un mot-clé.
- Le texte est obligatoire : les filtres seuls ne suffisent pas.
- Les espaces en trop sont retirés.
- La recherche est ajoutée à l'historique et à l'adresse de la page.

**Détail des champs**

- **Recherche d'entreprise :** texte, obligatoire, 100 caractères au maximum, vide par défaut.

**Affichage**

- Une aide sous le champ indique le type de saisie détecté, par exemple « Recherche textuelle ».
- « Recherche en cours… » s'affiche, puis le nombre de résultats et les entreprises.

**Critères d'acceptation**

**Scénario 1 – Recherche par mot-clé** (`US-01-S1`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « paris »\
ALORS « 4 résultats » s'affiche\
ET 4 cartes d'entreprise sont visibles

**Scénario 2 – Recherche sans accent ni majuscule** (`US-01-S2`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « cafe »\
ALORS « 1 résultat » s'affiche, au singulier\
ET la carte « CAFÉ DES ASSERTIONS » est visible

**Scénario 3 – Champ vide** (`US-01-S3`)

ÉTANT DONNÉ un visiteur sur la page Recherche, champ vide\
QUAND il clique sur « Rechercher »\
ALORS « Entre un terme de recherche. » s'affiche

**Scénario 4 – Aucun résultat** (`US-01-S4`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « zzz »\
ALORS « Aucune entreprise ne correspond à cette recherche. » s'affiche\
ET aucune carte n'est visible

**Scénario 5 – Texte trop long** (`US-01-S5`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche un texte de 101 caractères\
ALORS « Recherche trop longue (100 caractères maximum). » s'affiche\
ET la recherche ne part pas

**Scénario 6 – Texte à la limite** (`US-01-S6`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche un texte de 100 caractères\
ALORS la recherche part\
ET « Aucune entreprise ne correspond à cette recherche. » s'affiche

**Référence :** [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise), règles `RG-RECH-01`, `RG-RECH-03`, `RG-RECH-07`, `RG-RECH-08`

### US-02 : Rechercher une entreprise par SIREN ou SIRET

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite rechercher une entreprise par SIREN ou SIRET\
Afin de retrouver une entreprise précise.

**Description**

- 9 chiffres sont lus comme un SIREN et 14 chiffres comme un SIRET. Les espaces sont acceptés.
- Tout autre nombre est refusé.
- Une recherche par numéro ignore tous les filtres.

**Détail des champs**

- **Recherche d'entreprise :** 9 ou 14 chiffres, avec ou sans espaces.

**Affichage**

- L'aide sous le champ indique « SIREN détecté (clé de contrôle valide) » ou « SIRET détecté (clé de contrôle valide) ».

**Critères d'acceptation**

**Scénario 1 – Recherche par SIREN avec des espaces** (`US-02-S1`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « 900 000 001 »\
ALORS « 1 résultat » s'affiche\
ET la carte « BOULANGERIE DES TESTS » est visible

**Scénario 2 – Recherche par SIRET** (`US-02-S2`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « 90000000100009 »\
ALORS la carte « BOULANGERIE DES TESTS » est visible

**Scénario 3 – Mauvais nombre de chiffres** (`US-02-S3`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « 12345678 », de 8 chiffres\
ALORS « Identifiant invalide : un SIREN contient 9 chiffres et un SIRET 14 chiffres » s'affiche\
ET la recherche ne part pas

**Scénario 4 – Numéro et filtre** (`US-02-S4`)

ÉTANT DONNÉ un visiteur qui a choisi l'état « Cessée »\
QUAND il cherche « 900000001 », une entreprise en activité\
ALORS « Recherche par identifiant : les filtres sont ignorés par l'API. » s'affiche\
ET la carte « BOULANGERIE DES TESTS » est visible

**Référence :** [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise), règles `RG-RECH-01`, `RG-RECH-02`, `RG-RECH-06`

### US-03 : Consulter la liste des résultats

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite consulter la liste des résultats\
Afin de repérer l'entreprise voulue.

**Description**

- Chaque entreprise trouvée a sa carte.
- Une donnée absente est signalée par « Non renseigné », jamais par un espace vide.

**Affichage**

- Une carte montre le statut, le nom, le SIREN, l'activité, la ville du siège et la date de création.
- Elle propose les boutons ♥, « Comparer » et « Voir la fiche ».

**Critères d'acceptation**

**Scénario 1 – Contenu d'une carte** (`US-03-S1`)

ÉTANT DONNÉ un visiteur qui a cherché « 900000001 »\
QUAND les résultats s'affichent\
ALORS la carte montre « En activité », « BOULANGERIE DES TESTS », la ville « PARIS » et la création « 2012-03-14 »

**Scénario 2 – Donnée absente** (`US-03-S2`)

ÉTANT DONNÉ l'entreprise « CAFÉ DES ASSERTIONS », sans date de création\
QUAND le visiteur la cherche\
ALORS la création affiche « Non renseigné »

**Scénario 3 – Nom avec du code HTML** (`US-03-S3`)

ÉTANT DONNÉ l'entreprise fictive 900000076, dont le nom contient une balise HTML\
QUAND le visiteur la cherche\
ALORS le nom s'affiche comme du texte, sans être interprété

**Scénario 4 – Résultats après une erreur** (`US-03-S4`)

ÉTANT DONNÉ une recherche qui échoue\
QUAND le message d'erreur s'affiche\
ALORS aucune carte, aucune statistique et aucune pagination ne sont visibles

**Scénario 5 – Activité en clair** (`US-03-S5`)

ÉTANT DONNÉ l'entreprise « BOULANGERIE DES TESTS », de code d'activité `10.71C`\
QUAND le visiteur voit sa carte\
ALORS le libellé de l'activité est affiché, pas seulement son code\
_Écart connu : EC-07_

**Référence :** [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats), règles `RG-RES-01`, `RG-RES-03`, `RG-RES-04`

### US-04 : Consulter la fiche d'une entreprise

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite consulter la fiche d'une entreprise\
Afin de connaître toutes ses informations publiques.

**Description**

- La fiche regroupe les identifiants, le siège, la structure, les labels, les finances, les dirigeants et les établissements.
- Elle s'ouvre depuis une carte ou par son adresse, avec un SIREN de 9 chiffres.
- Si l'API ne répond pas, une entreprise en favori ou comparée s'affiche avec les données enregistrées.

**Affichage**

- « Chargement de la fiche… » s'affiche, puis la fiche.
- « ← Retour aux résultats » ramène à la recherche.

**Critères d'acceptation**

**Scénario 1 – Ouvrir une fiche depuis les résultats** (`US-04-S1`)

ÉTANT DONNÉ un visiteur qui a cherché « paris »\
QUAND il clique sur « Voir la fiche » pour « BOULANGERIE DES TESTS »\
ALORS la fiche affiche le SIREN 900000001, la catégorie « PME » et la nature juridique « SARL »

**Scénario 2 – SIREN inconnu** (`US-04-S2`)

ÉTANT DONNÉ un visiteur\
QUAND il ouvre la fiche du SIREN 999999999\
ALORS « Entreprise introuvable. » s'affiche

**Scénario 3 – API indisponible, entreprise en favori** (`US-04-S3`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » en favori et une API en panne\
QUAND le visiteur ouvre sa fiche\
ALORS « API indisponible : affichage des données enregistrées localement (dirigeants et établissements non disponibles). » s'affiche

**Scénario 4 – API indisponible, entreprise inconnue** (`US-04-S4`)

ÉTANT DONNÉ une entreprise non enregistrée et une API en panne\
QUAND le visiteur ouvre sa fiche\
ALORS le message d'erreur de l'API s'affiche, sans fiche

**Scénario 5 – Diffusion partielle** (`US-04-S5`)

ÉTANT DONNÉ l'entreprise fictive 900000118, en diffusion partielle\
QUAND le visiteur ouvre sa fiche\
ALORS un bandeau explique que cette personne s'est opposée à la diffusion de certaines de ses données

**Scénario 6 – Retour aux résultats** (`US-04-S6`)

ÉTANT DONNÉ une fiche ouverte depuis la recherche « paris »\
QUAND le visiteur clique sur « ← Retour aux résultats »\
ALORS les 4 résultats s'affichent à nouveau

**Référence :** [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise), règles `RG-FICHE-01`, `RG-FICHE-02`, `RG-RGPD-08`

### US-05 : Parcourir les pages de résultats

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite parcourir les pages de résultats\
Afin de voir toutes les entreprises trouvées.

**Description**

- Une page contient 10, 20 ou 25 entreprises. La valeur de départ est 20.
- La pagination apparaît à partir de 2 pages.
- Changer de page modifie l'adresse et n'ajoute rien à l'historique des recherches.

**Détail des champs**

- **Résultats / page :** liste, obligatoire, 10, 20 ou 25, 20 par défaut.

**Affichage**

- Le bas de la page montre « ← Précédent », le numéro de page et « Suivant → ».

**Critères d'acceptation**

**Scénario 1 – Page suivante** (`US-05-S1`)

ÉTANT DONNÉ une recherche « * » de 12 résultats, avec 10 résultats par page\
QUAND le visiteur clique sur « Suivant → »\
ALORS « Page 2 / 2 » s'affiche avec les 2 dernières entreprises\
ET « Suivant → » est inactif

**Scénario 2 – Première page** (`US-05-S2`)

ÉTANT DONNÉ la même recherche\
QUAND la première page s'affiche\
ALORS « ← Précédent » est inactif

**Scénario 3 – Une seule page** (`US-05-S3`)

ÉTANT DONNÉ une recherche « paris » de 4 résultats\
QUAND les résultats s'affichent\
ALORS aucune pagination n'est proposée

**Scénario 4 – Retour du navigateur** (`US-05-S4`)

ÉTANT DONNÉ un visiteur sur la page 2\
QUAND il utilise le bouton « Précédent » du navigateur\
ALORS « Page 1 / 2 » s'affiche

**Scénario 5 – Numéro de page invalide** (`US-05-S5`)

ÉTANT DONNÉ l'adresse d'une recherche « paris », avec `page=-1`\
QUAND le visiteur l'ouvre\
ALORS la première page s'affiche, avec 4 résultats

**Scénario 6 – Page qui n'existe pas** (`US-05-S6`)

ÉTANT DONNÉ l'adresse d'une recherche « paris », avec `page=99`\
QUAND le visiteur l'ouvre\
ALORS « Aucune entreprise ne correspond à cette recherche. » s'affiche

**Référence :** [EF-RES-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-03--parcourir-les-pages), règles `RG-RES-10`, `RG-RES-11`, `RG-RES-12`, `RG-FILT-14`

### US-06 : Filtrer les résultats par localisation (commune, code postal, département, région)

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite filtrer les résultats par localisation (commune, code postal, département, région)\
Afin de limiter la recherche à un lieu.

**Description**

- Chaque filtre est facultatif. Un filtre vide ne retire aucune entreprise.
- Les filtres se combinent entre eux et avec le texte recherché.
- La commune se choisit dans une liste de suggestions, proposée dès 2 caractères.
- Une valeur invalide bloque la recherche.

**Détail des champs**

- **Code postal :** un ou plusieurs codes de 5 chiffres, séparés par des virgules.
- **Commune :** texte, 80 caractères au maximum, avec suggestions.
- **Département :** 2 chiffres, `2A`, `2B` ou `97` suivi d'un chiffre.
- **Région :** code de 2 chiffres.

**Affichage**

- Le nombre de filtres actifs s'affiche à côté de « Filtres avancés ».

**Critères d'acceptation**

**Scénario 1 – Filtrer par département** (`US-06-S1`)

ÉTANT DONNÉ une recherche « * » de 12 résultats\
QUAND le visiteur ajoute le département 69 et relance la recherche\
ALORS 2 entreprises de Lyon s'affichent\
ET « 1 actif » s'affiche

**Scénario 2 – Filtrer par commune** (`US-06-S2`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit « Lyon », choisit la suggestion et lance la recherche\
ALORS 2 entreprises de Lyon s'affichent

**Scénario 3 – Plusieurs codes postaux** (`US-06-S3`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit « 75015, 75011 » comme code postal et lance la recherche\
ALORS 2 entreprises s'affichent : « BOULANGERIE DES TESTS » et « CAFÉ DES ASSERTIONS »

**Scénario 4 – Code postal invalide** (`US-06-S4`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit le code postal « 7501 » et lance la recherche\
ALORS « Le code postal doit contenir 5 chiffres. » s'affiche

**Scénario 5 – Commune inconnue** (`US-06-S5`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit la commune « Atlantide » et lance la recherche\
ALORS « Commune introuvable. Sélectionne une suggestion valide. » s'affiche

**Scénario 6 – Région** (`US-06-S6`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit la région 11, l'Île-de-France, et lance la recherche\
ALORS les 4 entreprises de Paris s'affichent

**Scénario 7 – Département qui n'existe pas** (`US-06-S7`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit le département « 00 » et lance la recherche\
ALORS « Le code département est invalide. » s'affiche\
_Écart connu : EC-05_

**Référence :** [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche), règles `RG-FILT-01`, `RG-FILT-02`, `RG-FILT-04`, `RG-FILT-05`, `RG-FILT-15`

### US-07 : Filtrer les résultats par activité, état et taille d'entreprise

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite filtrer les résultats par activité, état et taille d'entreprise\
Afin de trouver les entreprises d'un certain profil.

**Description**

- L'activité se filtre par secteur (21 secteurs) ou par code NAF précis.
- La taille se filtre par catégorie d'entreprise ou par tranche d'effectif.
- Les filtres se combinent : une entreprise doit respecter tous les critères.

**Détail des champs**

- **Code NAF :** format `56.10A`, majuscule ou minuscule.
- **Secteur (section NAF) :** liste, « Tous » par défaut.
- **État :** liste, « Tous » par défaut, « En activité » ou « Cessée ».
- **Catégorie :** liste, PME, ETI ou grande entreprise.
- **Tranche d'effectif :** liste de 16 tranches.

**Affichage**

- Chaque filtre actif s'affiche au-dessus des résultats (voir US-09).

**Critères d'acceptation**

**Scénario 1 – Entreprises cessées** (`US-07-S1`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il choisit l'état « Cessée » et lance la recherche\
ALORS une seule entreprise s'affiche : « ANCIENNE FABRIQUE DE BUGS »

**Scénario 2 – Code NAF en minuscules** (`US-07-S2`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit le code NAF « 56.10a » et lance la recherche\
ALORS « RESTAURANT LE FLAKY » s'affiche

**Scénario 3 – Secteur et catégorie** (`US-07-S3`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il choisit le secteur « Hébergement et restauration » et la catégorie « PME », puis lance la recherche\
ALORS 2 entreprises s'affichent\
ET « 2 actifs » s'affiche

**Scénario 4 – Code NAF invalide** (`US-07-S4`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit le code NAF « 5610 » et lance la recherche\
ALORS « Le code NAF attendu suit le format 56.10A. » s'affiche

**Scénario 5 – Tranche d'effectif** (`US-07-S5`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il choisit la tranche « 1 000–1 999 » et lance la recherche\
ALORS « TRANSPORTS ASYNC » s'affiche

**Scénario 6 – Aucune entreprise** (`US-07-S6`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il choisit l'état « Cessée » et la catégorie « Grande entreprise », puis lance la recherche\
ALORS « Aucune entreprise ne correspond à cette recherche. » s'affiche

**Référence :** [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche), règles `RG-FILT-03`, `RG-FILT-12`, `RG-FILT-13`

### US-08 : Être informé d'une erreur et relancer la recherche

**Priorité :** P1

**Résumé**

En tant que visiteur,\
Je souhaite être informé d'une erreur et relancer la recherche\
Afin de comprendre le problème et de continuer.

**Description**

- Chaque type d'erreur a son message.
- L'application réessaie seule 2 fois avant d'afficher une erreur temporaire : trop de requêtes, panne, réseau ou délai dépassé.
- « Réessayer » relance la même recherche, sur la même page.

**Affichage**

- Le message remplace les résultats, avec le bouton « Réessayer ».

**Critères d'acceptation**

**Scénario 1 – Panne de l'API** (`US-08-S1`)

ÉTANT DONNÉ une API qui répond en erreur 500\
QUAND le visiteur lance une recherche\
ALORS « L’API rencontre un problème (5xx). Réessaie dans quelques instants. » s'affiche\
ET le bouton « Réessayer » est proposé

**Scénario 2 – Trop de requêtes** (`US-08-S2`)

ÉTANT DONNÉ une API qui répond en erreur 429\
QUAND le visiteur lance une recherche\
ALORS « Trop de requêtes (429) : l’API limite le débit. Réessaie dans quelques secondes. » s'affiche

**Scénario 3 – Pas de connexion** (`US-08-S3`)

ÉTANT DONNÉ une API injoignable\
QUAND le visiteur lance une recherche\
ALORS « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » s'affiche

**Scénario 4 – Réponse illisible** (`US-08-S4`)

ÉTANT DONNÉ une API qui envoie une réponse illisible\
QUAND le visiteur lance une recherche\
ALORS « Réponse de l’API illisible. » s'affiche

**Scénario 5 – Requête refusée** (`US-08-S5`)

ÉTANT DONNÉ une API qui répond en erreur 400\
QUAND le visiteur lance une recherche\
ALORS « Requête refusée par l’API (400) : vérifie les critères saisis. » s'affiche

**Scénario 6 – Réessayer après une panne** (`US-08-S6`)

ÉTANT DONNÉ une recherche « paris » en erreur, puis une API rétablie\
QUAND le visiteur clique sur « Réessayer »\
ALORS « 4 résultats » s'affiche

**Référence :** [Section 5.1](specs/SPECIFICATIONS_FONCTIONNELLES.md#51-états-et-erreurs), règles `RG-RES-16`, `RG-RES-17`, `RG-RES-18`

## P2 : importante

### US-09 : Voir et retirer les filtres actifs

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite voir et retirer les filtres actifs\
Afin de comprendre et élargir mes résultats.

**Description**

- Chaque critère actif a sa propre étiquette, qui permet de le retirer.
- Une taille de page et un tri différents de ceux de départ ont aussi leur étiquette.
- « Réinitialiser » efface aussi le texte recherché et les résultats.

**Affichage**

- Les étiquettes sont au-dessus des résultats, avec le bouton « Effacer tous les filtres ».

**Critères d'acceptation**

**Scénario 1 – Retirer un filtre** (`US-09-S1`)

ÉTANT DONNÉ une recherche « * » avec l'état « Cessée »\
QUAND le visiteur clique sur « × » de l'étiquette « État »\
ALORS l'étiquette disparaît\
ET la recherche est relancée et « 12 résultats » s'affiche

**Scénario 2 – Effacer tous les filtres** (`US-09-S2`)

ÉTANT DONNÉ une recherche « paris » avec 2 filtres\
QUAND le visiteur clique sur « Effacer tous les filtres »\
ALORS aucune étiquette ne reste\
ET le texte « paris » est gardé et 4 résultats s'affichent

**Scénario 3 – Tout réinitialiser** (`US-09-S3`)

ÉTANT DONNÉ une recherche « paris » avec un filtre\
QUAND le visiteur clique sur « Réinitialiser »\
ALORS le champ de recherche est vide\
ET aucun filtre et aucun résultat ne restent

**Scénario 4 – Étiquette du tri** (`US-09-S4`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur choisit le tri « Nom A → Z »\
ALORS une étiquette « Tri » s'affiche

**Référence :** [EF-FILT-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-02--voir-et-retirer-les-filtres-actifs), règles `RG-FILT-16`, `RG-FILT-17`

### US-10 : Obtenir des suggestions pendant la saisie

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite obtenir des suggestions pendant la saisie\
Afin d'éviter les fautes et de gagner du temps.

**Description**

- Les suggestions apparaissent dès 3 caractères, 5 au maximum.
- Une saisie composée seulement de chiffres n'en déclenche aucune.
- Une panne des suggestions n'empêche pas la recherche.

**Affichage**

- Une suggestion se choisit à la souris, ou avec les flèches et Entrée. Échap ferme la liste.

**Critères d'acceptation**

**Scénario 1 – Choisir une suggestion au clavier** (`US-10-S1`)

ÉTANT DONNÉ un visiteur qui a saisi « caf » et qui voit les suggestions\
QUAND il appuie sur Flèche bas, puis sur Entrée\
ALORS la recherche se lance sur « CAFÉ DES ASSERTIONS »

**Scénario 2 – Moins de 3 caractères** (`US-10-S2`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il saisit « ca »\
ALORS aucune suggestion ne s'affiche

**Scénario 3 – Saisie de chiffres** (`US-10-S3`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il saisit « 90000 »\
ALORS aucune suggestion ne s'affiche

**Scénario 4 – Aucune suggestion** (`US-10-S4`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il saisit « zzzz »\
ALORS « Aucune suggestion. » s'affiche

**Scénario 5 – Suggestions en panne** (`US-10-S5`)

ÉTANT DONNÉ une API en erreur\
QUAND le visiteur saisit « boulangerie »\
ALORS « Suggestions indisponibles. La recherche classique reste disponible. » s'affiche

**Scénario 6 – Fermer la liste** (`US-10-S6`)

ÉTANT DONNÉ des suggestions affichées\
QUAND le visiteur appuie sur Échap\
ALORS la liste se ferme\
ET le texte saisi est gardé

**Référence :** [EF-RECH-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-02--obtenir-des-suggestions-dentreprises), règles `RG-RECH-09`, `RG-RECH-10`, `RG-RECH-11`

### US-11 : Être alerté d'un numéro SIREN ou SIRET mal saisi

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite être alerté d'un numéro SIREN ou SIRET mal saisi\
Afin de corriger une faute de frappe.

**Description**

- Un SIREN ou un SIRET contient une clé de contrôle, qui détecte une faute de frappe.
- Une clé incorrecte déclenche un avertissement, mais la recherche reste possible.

**Affichage**

- L'avertissement s'affiche sous le champ pendant la saisie.

**Critères d'acceptation**

**Scénario 1 – Clé de SIREN incorrecte** (`US-11-S1`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il saisit « 123456789 »\
ALORS « Format SIREN correct mais clé de contrôle invalide : vérifie la saisie (la recherche reste possible). » s'affiche

**Scénario 2 – Clé de SIRET incorrecte** (`US-11-S2`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il saisit « 90000000100001 »\
ALORS « Format SIRET correct mais clé de contrôle invalide : vérifie la saisie (la recherche reste possible). » s'affiche

**Scénario 3 – Recherche malgré l'avertissement** (`US-11-S3`)

ÉTANT DONNÉ l'avertissement affiché pour « 123456789 »\
QUAND le visiteur clique sur « Rechercher »\
ALORS la recherche part\
ET « Aucune entreprise ne correspond à cette recherche. » s'affiche

**Scénario 4 – Clé correcte** (`US-11-S4`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il saisit « 900000001 »\
ALORS « SIREN détecté (clé de contrôle valide) » s'affiche

**Référence :** [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise), règles `RG-RECH-02`, `RG-RECH-04`

### US-12 : Trier les résultats

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite trier les résultats\
Afin de lire les résultats dans l'ordre qui m'intéresse.

**Description**

- 6 tris existent : « Pertinence », « Nom A → Z », « Nom Z → A », « Création récente », « Création ancienne » et « Statut ».
- Le tri agit seulement sur la page affichée.
- Une entreprise sans la donnée triée est toujours en dernier.

**Détail des champs**

- **Trier par :** liste, « Pertinence » par défaut.

**Affichage**

- En vue tableau, un clic sur l'en-tête d'une colonne trie aussi les résultats.

**Critères d'acceptation**

**Scénario 1 – Tri par nom** (`US-12-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur choisit « Nom A → Z »\
ALORS « BOULANGERIE DES TESTS » est en premier et « RESTAURANT LE FLAKY » en dernier

**Scénario 2 – Création récente** (`US-12-S2`)

ÉTANT DONNÉ une recherche « paris », dont « CAFÉ DES ASSERTIONS » n'a pas de date de création\
QUAND le visiteur choisit « Création récente »\
ALORS « BOULANGERIE DES TESTS » est en premier\
ET « CAFÉ DES ASSERTIONS » est en dernier

**Scénario 3 – Création ancienne** (`US-12-S3`)

ÉTANT DONNÉ la même recherche\
QUAND le visiteur choisit « Création ancienne »\
ALORS « RESTAURANT LE FLAKY » est en premier\
ET « CAFÉ DES ASSERTIONS » est encore en dernier

**Scénario 4 – Tri par statut** (`US-12-S4`)

ÉTANT DONNÉ une recherche « * » qui contient une entreprise cessée\
QUAND le visiteur choisit « Statut »\
ALORS les entreprises en activité sont placées avant l'entreprise cessée

**Scénario 5 – Tri inconnu dans l'adresse** (`US-12-S5`)

ÉTANT DONNÉ l'adresse d'une recherche « paris », avec `sort=distance`\
QUAND le visiteur l'ouvre\
ALORS la liste « Trier par » affiche un des 6 tris proposés\
_Écart connu : EC-12_

**Référence :** [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée), règles `RG-RES-05`, `RG-RES-06`, `RG-RES-07`

### US-13 : Filtrer les résultats par forme juridique et par label

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite filtrer les résultats par forme juridique et par label\
Afin de trouver des entreprises d'un statut précis.

**Description**

- 11 formes juridiques sont proposées, dont SARL, SAS et association déclarée.
- 8 labels sont proposés : ESS, RGE, Bio, Qualiopi, SIAE, Société à mission, Association et Entrepreneur individuel.
- Une entreprise doit porter tous les labels cochés.

**Détail des champs**

- **Forme juridique :** liste, « Toutes » par défaut.
- **Labels et statuts :** 8 cases, non cochées par défaut.

**Affichage**

- Chaque label coché compte pour un filtre actif.

**Critères d'acceptation**

**Scénario 1 – Filtrer par label** (`US-13-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur coche « ESS » et relance la recherche\
ALORS « RESTAURANT LE FLAKY » est la seule entreprise affichée\
ET « 1 actif » s'affiche

**Scénario 2 – Deux labels** (`US-13-S2`)

ÉTANT DONNÉ une recherche « * »\
QUAND le visiteur coche « ESS » et « Bio », puis relance la recherche\
ALORS « COOPÉRATIVE CI VERTE » est la seule entreprise affichée\
ET « 2 actifs » s'affiche

**Scénario 3 – Filtrer par forme juridique** (`US-13-S3`)

ÉTANT DONNÉ une recherche « * »\
QUAND le visiteur choisit « Association déclarée » et relance la recherche\
ALORS « ÉCOLE DES TESTEURS » est la seule entreprise affichée

**Scénario 4 – Forme juridique invalide dans l'adresse** (`US-13-S4`)

ÉTANT DONNÉ l'adresse d'une recherche « paris », avec `legal=12`\
QUAND le visiteur l'ouvre\
ALORS « La forme juridique doit être un code INSEE à 4 chiffres. » s'affiche

**Référence :** [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche), règles `RG-FILT-06`, `RG-FILT-12`, `RG-FILT-13`

### US-14 : Filtrer les résultats par chiffre d'affaires et résultat net

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite filtrer les résultats par chiffre d'affaires et résultat net\
Afin de cibler des entreprises selon leurs résultats.

**Description**

- Les montants sont en euros, sans décimale.
- Le chiffre d'affaires ne peut pas être négatif. Le résultat net peut l'être.
- Le minimum doit être inférieur ou égal au maximum.

**Détail des champs**

- **CA min (€), CA max (€) :** nombres entiers à partir de 0, facultatifs.
- **Résultat net min (€), Résultat net max (€) :** nombres entiers, négatifs acceptés, facultatifs.

**Affichage**

- Une valeur refusée affiche un message et la recherche ne part pas.

**Critères d'acceptation**

**Scénario 1 – Chiffre d'affaires minimum** (`US-14-S1`)

ÉTANT DONNÉ une recherche « * »\
QUAND le visiteur saisit un CA minimum de 10 000 000 et relance la recherche\
ALORS 2 entreprises s'affichent : « HOLDING ASSERTION » et « TRANSPORTS ASYNC »

**Scénario 2 – Résultat net négatif** (`US-14-S2`)

ÉTANT DONNÉ une recherche « * »\
QUAND le visiteur saisit un résultat net maximum de -1 et relance la recherche\
ALORS seules des entreprises en perte s'affichent

**Scénario 3 – Minimum au-dessus du maximum** (`US-14-S3`)

ÉTANT DONNÉ un CA minimum de 500 et un CA maximum de 100\
QUAND le visiteur lance la recherche\
ALORS « Le CA minimum doit être inférieur ou égal au CA maximum. » s'affiche

**Scénario 4 – Chiffre d'affaires négatif** (`US-14-S4`)

ÉTANT DONNÉ un CA minimum de -1\
QUAND le visiteur lance la recherche\
ALORS « Le chiffre d’affaires ne peut pas être négatif. » s'affiche

**Scénario 5 – Montant décimal** (`US-14-S5`)

ÉTANT DONNÉ un CA minimum de « 10,5 »\
QUAND le visiteur lance la recherche\
ALORS « Les montants doivent être des nombres entiers. » s'affiche

**Référence :** [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche), règles `RG-FILT-07`, `RG-FILT-08`, `RG-FILT-09`, `RG-FILT-10`

### US-15 : Rechercher les entreprises d'un dirigeant

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite rechercher les entreprises d'un dirigeant\
Afin de voir toutes les entreprises qu'une personne dirige.

**Description**

- Le nom et le ou les prénoms désignent la même personne.
- Ce filtre complète un texte de recherche.
- Le nom de la personne n'est jamais enregistré dans l'historique. Il figure dans l'adresse de la page et dans les liens copiés.

**Détail des champs**

- **Nom du dirigeant, Prénom(s) du dirigeant :** lettres, espaces, apostrophes et tirets, 60 caractères au maximum, facultatifs.

**Affichage**

- Le filtre actif a son étiquette « Dirigeant ».

**Critères d'acceptation**

**Scénario 1 – Recherche par nom de dirigeant** (`US-15-S1`)

ÉTANT DONNÉ une recherche « * »\
QUAND le visiteur saisit le nom « TESTEUR » et relance la recherche\
ALORS « BOULANGERIE DES TESTS » est la seule entreprise affichée

**Scénario 2 – Nom et prénom de deux personnes différentes** (`US-15-S2`)

ÉTANT DONNÉ une recherche « * »\
QUAND le visiteur saisit le nom « TESTEUR » et le prénom « Bruno », puis relance la recherche\
ALORS « Aucune entreprise ne correspond à cette recherche. » s'affiche

**Scénario 3 – Nom invalide** (`US-15-S3`)

ÉTANT DONNÉ un visiteur qui cherche « * »\
QUAND il saisit le nom « DUPONT3 » et lance la recherche\
ALORS « Le nom du dirigeant ne doit contenir que des lettres, espaces, apostrophes ou tirets. » s'affiche

**Scénario 4 – Nom absent de l'historique** (`US-15-S4`)

ÉTANT DONNÉ une recherche faite avec le dirigeant « TESTEUR »\
QUAND le visiteur ouvre « Historique »\
ALORS la recherche y figure, sans le nom « TESTEUR »

**Référence :** [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche), règles `RG-FILT-11`, `RG-HIST-03`, `RG-RES-14`

### US-16 : Consulter les finances d'une entreprise

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite consulter les finances d'une entreprise\
Afin de juger sa santé financière.

**Description**

- Les exercices vont du plus ancien au plus récent.
- La variation du chiffre d'affaires est calculée par rapport à l'exercice précédent.
- Toutes les entreprises ne publient pas leurs comptes.

**Affichage**

- La partie « FINANCES » de la fiche montre un graphique et un tableau : exercice, chiffre d'affaires, résultat net et variation.

**Critères d'acceptation**

**Scénario 1 – Trois exercices** (`US-16-S1`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS », avec 3 exercices publiés\
QUAND le visiteur ouvre sa fiche\
ALORS les exercices 2021, 2022 et 2023 s'affichent dans cet ordre\
ET la variation de 2022 est « +10,4 % » et celle de 2023 « -2,8 % »

**Scénario 2 – Premier exercice** (`US-16-S2`)

ÉTANT DONNÉ la même fiche\
QUAND le visiteur lit la ligne 2021\
ALORS la variation affiche « — », car il n'y a pas d'année de référence

**Scénario 3 – Résultat net négatif** (`US-16-S3`)

ÉTANT DONNÉ la même fiche\
QUAND le visiteur lit la ligne 2023\
ALORS le résultat net affiche « -12 000 € »

**Scénario 4 – Aucune donnée** (`US-16-S4`)

ÉTANT DONNÉ « ATELIER PLAYWRIGHT », sans comptes publiés\
QUAND le visiteur ouvre sa fiche\
ALORS « Aucune donnée financière publiée. » s'affiche, sans graphique

**Référence :** [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise), règles `RG-FICHE-04`, `RG-FICHE-05`

### US-17 : Consulter les dirigeants d'une entreprise

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite consulter les dirigeants d'une entreprise\
Afin de savoir qui dirige l'entreprise.

**Description**

- Un dirigeant est une personne ou une société (voir US-47).
- Les dirigeants sont affichés, mais jamais enregistrés dans le navigateur.

**Affichage**

- Chaque dirigeant est présenté avec son nom et sa fonction. La source des données est indiquée.

**Critères d'acceptation**

**Scénario 1 – Liste des dirigeants** (`US-17-S1`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS »\
QUAND le visiteur ouvre sa fiche\
ALORS « TESTEUR Alice » s'affiche avec la fonction « Gérant »\
ET « HOLDING ASSERTION » s'affiche avec la fonction « Associé »

**Scénario 2 – Aucun dirigeant** (`US-17-S2`)

ÉTANT DONNÉ « ATELIER PLAYWRIGHT », sans dirigeant publié\
QUAND le visiteur ouvre sa fiche\
ALORS « Aucun dirigeant publié. » s'affiche

**Scénario 3 – Fiche affichée sans l'API** (`US-17-S3`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » en favori et une API en panne\
QUAND le visiteur ouvre sa fiche\
ALORS « Les dirigeants ne sont jamais enregistrés localement. » s'affiche

**Scénario 4 – Fiche consultée hors ligne** (`US-17-S4`)

ÉTANT DONNÉ une fiche avec des dirigeants, déjà ouverte en ligne\
QUAND le visiteur l'ouvre à nouveau sans connexion\
ALORS l'application indique que les dirigeants ne sont pas disponibles hors ligne\
_Écart connu : EC-03_

**Référence :** [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise), règles `RG-FICHE-06`, `RG-FICHE-07`, `RG-FICHE-08`

### US-18 : Consulter les établissements d'une entreprise

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite consulter les établissements d'une entreprise\
Afin de connaître ses implantations.

**Description**

- Une fiche ouverte depuis des résultats montre les établissements liés à cette recherche.
- Une fiche ouverte par son adresse n'en montre aucun, car l'API ne les fournit pas. Un message l'explique.
- La liste se filtre : tous, actifs ou fermés.

**Affichage**

- Un résumé indique le nombre d'établissements ouverts et le total.
- Les établissements sont affichés par pages de 10.

**Critères d'acceptation**

**Scénario 1 – Fiche ouverte depuis des résultats** (`US-18-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur ouvre la fiche « BOULANGERIE DES TESTS »\
ALORS 3 établissements s'affichent\
ET le résumé indique 2 établissements ouverts sur 3

**Scénario 2 – Établissements fermés** (`US-18-S2`)

ÉTANT DONNÉ la même fiche\
QUAND le visiteur clique sur « Fermés »\
ALORS 1 établissement s'affiche

**Scénario 3 – Fiche ouverte par son adresse** (`US-18-S3`)

ÉTANT DONNÉ l'adresse de la fiche 900000001\
QUAND le visiteur l'ouvre\
ALORS « L’API ne fournit pas la liste des établissements pour cette fiche. Consulte l’Annuaire des Entreprises pour la liste complète. » s'affiche

**Scénario 4 – Aucun établissement pour le filtre** (`US-18-S4`)

ÉTANT DONNÉ la fiche « RESTAURANT LE FLAKY », ouverte depuis des résultats, sans établissement fermé\
QUAND le visiteur clique sur « Fermés »\
ALORS « Aucun établissement pour ce filtre. » s'affiche

**Référence :** [EF-FICHE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-02--consulter-les-établissements), règles `RG-FICHE-09` à `RG-FICHE-13`

### US-19 : Ajouter une entreprise à ses favoris

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite ajouter une entreprise à mes favoris\
Afin de la retrouver facilement.

**Description**

- Les favoris sont gardés dans le navigateur, sans compte.
- La liste contient 100 favoris au maximum.
- Le nom d'un entrepreneur individuel n'est pas enregistré, sauf si l'utilisateur le demande (voir US-32).

**Affichage**

- Le bouton ♥ est sur les cartes et sur la fiche. Il indique si l'entreprise est déjà en favori.

**Critères d'acceptation**

**Scénario 1 – Ajouter un favori** (`US-19-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur clique sur ♥ pour « BOULANGERIE DES TESTS »\
ALORS « Ajouté aux favoris. » s'affiche\
ET l'entreprise est dans la page « Favoris », même après un rechargement

**Scénario 2 – Limite de 100 favoris** (`US-19-S2`)

ÉTANT DONNÉ 100 favoris enregistrés\
QUAND le visiteur en ajoute un autre\
ALORS « Limite de 100 favoris atteinte. » s'affiche\
ET la liste contient toujours 100 favoris

**Scénario 3 – Ajout depuis la fiche** (`US-19-S3`)

ÉTANT DONNÉ la fiche « HOLDING ASSERTION »\
QUAND le visiteur clique sur ♥\
ALORS l'entreprise est dans la page « Favoris »

**Scénario 4 – Stockage plein** (`US-19-S4`)

ÉTANT DONNÉ un navigateur dont le stockage est plein\
QUAND le visiteur ajoute un favori\
ALORS « Stockage du navigateur plein : les dernières modifications n’ont pas été enregistrées. » s'affiche

**Scénario 5 – Aucun favori** (`US-19-S5`)

ÉTANT DONNÉ un visiteur sans favori\
QUAND il ouvre « Favoris »\
ALORS « Aucun favori pour le moment. » s'affiche

**Référence :** [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--ajouter-et-retirer-un-favori), règles `RG-FAV-01`, `RG-FAV-04`, `RG-A11Y-09`

### US-20 : Retirer un ou tous ses favoris

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite retirer un ou tous mes favoris\
Afin de garder une liste utile.

**Description**

- Retirer un favori supprime aussi sa note et ses tags.
- Aucune confirmation n'est demandée. La suppression peut être annulée pendant 10 secondes (US-65).

**Affichage**

- Le bouton ♥ retire un favori. « Tout supprimer » vide la liste.

**Critères d'acceptation**

**Scénario 1 – Retirer un favori** (`US-20-S1`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » en favori\
QUAND le visiteur clique sur ♥ de cette entreprise\
ALORS elle n'est plus dans la page « Favoris »\
ET « Favori retiré. » s'affiche avec le bouton « Annuler »

**Scénario 2 – Tout supprimer** (`US-20-S2`)

ÉTANT DONNÉ 2 favoris\
QUAND le visiteur clique sur « Tout supprimer »\
ALORS « Aucun favori pour le moment. » s'affiche\
ET « 2 favoris retirés. » s'affiche avec le bouton « Annuler »

**Scénario 3 – Note supprimée avec le favori** (`US-20-S3`)

ÉTANT DONNÉ un favori avec une note, retiré depuis plus de 10 secondes\
QUAND le visiteur ajoute à nouveau l'entreprise aux favoris\
ALORS la note est vide

**Référence :** [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--ajouter-et-retirer-un-favori), règles `RG-FAV-02`, `RG-FAV-03`, `RG-RES-20`

### US-21 : Ajouter des notes et des tags à un favori

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite ajouter des notes et des tags à un favori\
Afin d'organiser mon suivi.

**Description**

- La note et les tags sont facultatifs et restent dans le navigateur.
- Les tags en double et les tags vides sont retirés.

**Détail des champs**

- **Note personnelle :** texte, facultatif, 500 caractères au maximum.
- **Tags :** mots séparés par des virgules, facultatifs, 8 tags au maximum, de 30 caractères chacun.

**Affichage**

- Les champs sont sur la carte du favori, dans « Notes et tags ».

**Critères d'acceptation**

**Scénario 1 – Enregistrer une note et des tags** (`US-21-S1`)

ÉTANT DONNÉ un favori\
QUAND le visiteur saisit une note et les tags « client, vip », puis clique sur « Enregistrer »\
ALORS « Notes et tags enregistrés. » s'affiche\
ET la note et les tags sont encore là après un rechargement

**Scénario 2 – Neuf tags** (`US-21-S2`)

ÉTANT DONNÉ un favori\
QUAND le visiteur enregistre 9 tags différents\
ALORS les 8 premiers sont gardés

**Scénario 3 – Tags en double** (`US-21-S3`)

ÉTANT DONNÉ un favori\
QUAND le visiteur enregistre les tags « client, client, , vip »\
ALORS seuls « client » et « vip » sont gardés

**Scénario 4 – Note de 500 caractères** (`US-21-S4`)

ÉTANT DONNÉ un favori\
QUAND le visiteur enregistre une note de 500 caractères\
ALORS la note est gardée en entier

**Référence :** [EF-FAV-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-02--organiser-ses-favoris), règles `RG-FAV-05`, `RG-FAV-06`

### US-22 : Rechercher, trier et filtrer ses favoris

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite rechercher, trier et filtrer mes favoris\
Afin de retrouver vite un favori.

**Description**

- La recherche porte sur le nom, le SIREN, la ville, la note et les tags.
- La recherche, le tag et le tri se combinent.

**Détail des champs**

- **Rechercher :** texte, facultatif, 60 caractères au maximum.
- **Tag :** liste des tags existants, « Tous les tags » par défaut.
- **Trier :** « Date d’ajout » par défaut, « Nom » ou « Modifiés d’abord ».

**Affichage**

- La liste se met à jour pendant la saisie.

**Critères d'acceptation**

**Scénario 1 – Rechercher par ville** (`US-22-S1`)

ÉTANT DONNÉ les favoris « BOULANGERIE DES TESTS » à Paris et « HOLDING ASSERTION » à Lyon\
QUAND le visiteur saisit « lyon »\
ALORS seul « HOLDING ASSERTION » s'affiche

**Scénario 2 – Filtrer par tag** (`US-22-S2`)

ÉTANT DONNÉ un favori avec le tag « client » et un autre sans tag\
QUAND le visiteur choisit le tag « client »\
ALORS seul le premier s'affiche

**Scénario 3 – Tri par nom** (`US-22-S3`)

ÉTANT DONNÉ « HOLDING ASSERTION » ajouté avant « BOULANGERIE DES TESTS »\
QUAND le visiteur choisit le tri « Nom »\
ALORS « BOULANGERIE DES TESTS » est en premier

**Scénario 4 – Tri par date d'ajout** (`US-22-S4`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » ajouté avant « HOLDING ASSERTION »\
QUAND le visiteur ouvre « Favoris »\
ALORS « HOLDING ASSERTION », ajouté en dernier, est en premier

**Scénario 5 – Aucun favori trouvé** (`US-22-S5`)

ÉTANT DONNÉ des favoris\
QUAND le visiteur saisit « zzz »\
ALORS « Aucun favori ne correspond à ces filtres. » s'affiche

**Référence :** [EF-FAV-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-02--organiser-ses-favoris), règles `RG-FAV-07`, `RG-FAV-08`

### US-23 : Comparer jusqu'à trois entreprises

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite comparer jusqu'à trois entreprises\
Afin de voir leurs différences.

**Description**

- La comparaison accepte 3 entreprises au maximum, sans doublon.
- Le tableau apparaît à partir de 2 entreprises, avec 12 critères.
- Une entreprise s'ajoute depuis les résultats, la fiche ou les favoris.

**Affichage**

- Les lignes dont les valeurs diffèrent portent le signe « ≠ ».

**Critères d'acceptation**

**Scénario 1 – Comparer deux entreprises** (`US-23-S1`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » et « HOLDING ASSERTION » dans la comparaison\
QUAND le visiteur ouvre « Comparer »\
ALORS le tableau affiche les 2 entreprises\
ET la ligne « Ville » porte le signe « ≠ » et la ligne « Statut » ne le porte pas

**Scénario 2 – Une seule entreprise** (`US-23-S2`)

ÉTANT DONNÉ 1 entreprise dans la comparaison\
QUAND le visiteur ouvre « Comparer »\
ALORS « Ajoute une seconde entreprise. » s'affiche, sans tableau

**Scénario 3 – Quatrième entreprise** (`US-23-S3`)

ÉTANT DONNÉ 3 entreprises dans la comparaison\
QUAND le visiteur en ajoute une quatrième\
ALORS « La comparaison est limitée à 3 entreprises. » s'affiche

**Scénario 4 – Entreprise déjà présente** (`US-23-S4`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » dans la comparaison\
QUAND le visiteur l'ajoute à nouveau\
ALORS « Déjà dans la comparaison. » s'affiche

**Scénario 5 – Comparaison vide** (`US-23-S5`)

ÉTANT DONNÉ aucune entreprise choisie\
QUAND le visiteur ouvre « Comparer »\
ALORS « Ajoute jusqu’à 3 entreprises pour les comparer. » s'affiche

**Scénario 6 – Retirer une entreprise** (`US-23-S6`)

ÉTANT DONNÉ 2 entreprises dans la comparaison\
QUAND le visiteur clique sur « Retirer » pour l'une d'elles\
ALORS « Ajoute une seconde entreprise. » s'affiche

**Référence :** [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises), règles `RG-COMP-01`, `RG-COMP-02`

### US-24 : Consulter et relancer ses recherches récentes

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite consulter et relancer mes recherches récentes\
Afin de ne pas ressaisir une recherche.

**Description**

- L'historique garde les 12 dernières recherches réussies, la plus récente en premier.
- Une recherche identique remonte en tête, sans doublon. Les majuscules ne comptent pas.
- Les filtres sont gardés, sauf le nom du dirigeant.

**Affichage**

- Chaque recherche a un bouton « Relancer ».

**Critères d'acceptation**

**Scénario 1 – Relancer une recherche** (`US-24-S1`)

ÉTANT DONNÉ une recherche « paris » déjà faite\
QUAND le visiteur ouvre « Historique » et clique sur « Relancer »\
ALORS « 4 résultats » s'affiche pour « paris »

**Scénario 2 – Recherche identique** (`US-24-S2`)

ÉTANT DONNÉ les recherches « paris » puis « lyon » dans l'historique\
QUAND le visiteur cherche « PARIS »\
ALORS l'historique contient 2 recherches, avec « PARIS » en premier

**Scénario 3 – Treizième recherche** (`US-24-S3`)

ÉTANT DONNÉ 12 recherches différentes dans l'historique\
QUAND le visiteur en lance une treizième\
ALORS l'historique contient 12 recherches\
ET la plus ancienne a disparu

**Scénario 4 – Recherche en erreur** (`US-24-S4`)

ÉTANT DONNÉ une recherche qui a échoué\
QUAND le visiteur ouvre « Historique »\
ALORS « Aucune recherche enregistrée. » s'affiche

**Référence :** [EF-HIST-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-01--retrouver-ses-recherches-récentes), règles `RG-HIST-01`, `RG-HIST-02`, `RG-HIST-03`

### US-25 : Sauvegarder, relancer et supprimer une recherche

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite sauvegarder, relancer et supprimer une recherche\
Afin de refaire souvent la même recherche.

**Description**

- Une recherche est sauvegardée avec son texte, ses filtres et un nom.
- 12 recherches sont gardées au maximum. La treizième remplace la plus ancienne, sans avertissement.
- Le nom d'un dirigeant n'est jamais sauvegardé.

**Détail des champs**

- **Nom de la recherche :** texte, obligatoire, 80 caractères au maximum, prérempli avec le texte recherché.

**Affichage**

- Les recherches sauvegardées sont dans la page « Historique », avec un bouton « Lancer » et un bouton de suppression.

**Critères d'acceptation**

**Scénario 1 – Sauvegarder** (`US-25-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur la sauvegarde sous le nom « Ma recherche »\
ALORS « Recherche sauvegardée. » s'affiche\
ET « Ma recherche » figure dans la page « Historique »

**Scénario 2 – Lancer une recherche sauvegardée** (`US-25-S2`)

ÉTANT DONNÉ « Ma recherche » sauvegardée pour « paris »\
QUAND le visiteur clique sur « Lancer »\
ALORS « 4 résultats » s'affiche

**Scénario 3 – Nom vide** (`US-25-S3`)

ÉTANT DONNÉ la fenêtre de sauvegarde ouverte\
QUAND le visiteur vide le nom et clique sur « Enregistrer »\
ALORS « Le nom de la recherche ne peut pas être vide. » s'affiche\
ET la fenêtre reste ouverte

**Scénario 4 – Rien à sauvegarder** (`US-25-S4`)

ÉTANT DONNÉ un champ de recherche vide\
QUAND le visiteur clique sur « Sauvegarder la recherche »\
ALORS « Aucune recherche à sauvegarder. » s'affiche

**Scénario 5 – Même recherche** (`US-25-S5`)

ÉTANT DONNÉ une recherche « paris » déjà sauvegardée\
QUAND le visiteur la sauvegarde sous un autre nom\
ALORS « Recherche sauvegardée mise à jour. » s'affiche\
ET une seule recherche sauvegardée existe, avec le nouveau nom

**Scénario 6 – Supprimer** (`US-25-S6`)

ÉTANT DONNÉ une recherche sauvegardée\
QUAND le visiteur la supprime\
ALORS « Aucune recherche sauvegardée. » s'affiche

**Référence :** [EF-HIST-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-02--sauvegarder-une-recherche), règles `RG-HIST-05`, `RG-HIST-06`

### US-26 : Partager une recherche par un lien

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite partager une recherche par un lien\
Afin de montrer mes résultats à quelqu'un.

**Description**

- Le lien contient le texte, les filtres, le tri, la taille de page et la page.
- Il contient aussi le nom du dirigeant recherché, s'il y en a un.
- Ouvrir un lien relance la recherche, sans l'ajouter à l'historique.

**Affichage**

- Le bouton « Copier le lien de cette recherche » est au-dessus des résultats.

**Critères d'acceptation**

**Scénario 1 – Copier et ouvrir un lien** (`US-26-S1`)

ÉTANT DONNÉ une recherche « * » avec l'état « Cessée »\
QUAND le visiteur copie le lien et l'ouvre dans un autre onglet\
ALORS la même entreprise s'affiche, avec le même filtre

**Scénario 2 – Confirmation de la copie** (`US-26-S2`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur clique sur « Copier le lien de cette recherche »\
ALORS « Lien copié. » s'affiche

**Scénario 3 – Copie refusée** (`US-26-S3`)

ÉTANT DONNÉ un navigateur qui refuse la copie\
QUAND le visiteur clique sur « Copier le lien de cette recherche »\
ALORS « Copie impossible : copie l’adresse depuis la barre du navigateur. » s'affiche

**Scénario 4 – Historique inchangé** (`US-26-S4`)

ÉTANT DONNÉ un historique vide\
QUAND le visiteur ouvre le lien d'une recherche « paris »\
ALORS les résultats s'affichent\
ET l'historique reste vide

**Référence :** [EF-RES-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-04--partager-une-recherche), règles `RG-RES-13`, `RG-RES-14`, `RG-RES-15`

### US-27 : Exporter des entreprises en CSV ou JSON

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite exporter des entreprises en CSV ou JSON\
Afin d'utiliser les données dans un tableur ou un autre outil.

**Description**

- 4 périmètres existent : la page affichée, toutes les pages (500 lignes au maximum), la comparaison et les favoris.
- La page affichée est exportée avec son tri et son filtre local.
- Dans un CSV, un texte qui ressemble à une formule est neutralisé par une apostrophe.

**Détail des champs**

- **Format :** liste, CSV par défaut, ou JSON.
- **Périmètre :** liste, « Résultats de la page courante » par défaut.

**Affichage**

- La fenêtre indique le nombre de lignes prêtes. Le fichier se télécharge après un clic sur « Télécharger ».

**Critères d'acceptation**

**Scénario 1 – Exporter la page en CSV** (`US-27-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur ouvre « Configurer l’export » et clique sur « Télécharger »\
ALORS « Export CSV téléchargé (4 lignes). » s'affiche\
ET le fichier contient une ligne de titres et 4 entreprises

**Scénario 2 – Exporter en JSON** (`US-27-S2`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur choisit le format JSON et clique sur « Télécharger »\
ALORS le fichier contient 4 entreprises au format JSON

**Scénario 3 – Toutes les pages** (`US-27-S3`)

ÉTANT DONNÉ une recherche « * » de 12 résultats, avec 10 résultats par page\
QUAND le visiteur exporte « Toutes les pages (500 lignes max) »\
ALORS le fichier contient 12 entreprises

**Scénario 4 – Nom qui ressemble à une formule** (`US-27-S4`)

ÉTANT DONNÉ l'entreprise fictive 900000084, dont le nom commence par « = »\
QUAND le visiteur l'exporte en CSV\
ALORS son nom commence par une apostrophe dans le fichier

**Scénario 5 – Rien à exporter** (`US-27-S5`)

ÉTANT DONNÉ aucune recherche réussie\
QUAND le visiteur ouvre « Configurer l’export »\
ALORS « Aucune donnée à exporter pour ce périmètre. » s'affiche\
ET « Télécharger » est inactif

**Référence :** [EF-EXP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-exp-01--exporter-des-entreprises), règles `RG-EXP-01`, `RG-EXP-03`, `RG-EXP-04`, `RG-EXP-05`

### US-28 : Choisir les colonnes et les entreprises à exporter

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite choisir les colonnes et les entreprises à exporter\
Afin d'obtenir un fichier sans information inutile.

**Description**

- 20 colonnes sont proposées. 8 sont cochées au départ : SIREN, nom, statut, code activité, ville, code postal, création et SIRET du siège.
- Les dirigeants sont décochés au départ, car ce sont des données personnelles.
- Le choix des entreprises se fait avec le périmètre et le filtre local.

**Détail des champs**

- **Colonnes :** 20 cases, au moins une cochée.

**Affichage**

- Cocher « Dirigeants » affiche un avertissement.

**Critères d'acceptation**

**Scénario 1 – Colonnes de départ** (`US-28-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur ouvre « Configurer l’export »\
ALORS 8 colonnes sont cochées

**Scénario 2 – Choisir une seule colonne** (`US-28-S2`)

ÉTANT DONNÉ la fenêtre d'export ouverte\
QUAND le visiteur garde seulement « SIREN » et télécharge le CSV\
ALORS le fichier contient une seule colonne

**Scénario 3 – Aucune colonne** (`US-28-S3`)

ÉTANT DONNÉ la fenêtre d'export ouverte\
QUAND le visiteur décoche toutes les colonnes\
ALORS « Télécharger » est inactif

**Scénario 4 – Données personnelles** (`US-28-S4`)

ÉTANT DONNÉ la fenêtre d'export ouverte\
QUAND le visiteur coche « Dirigeants »\
ALORS un avertissement sur les données personnelles s'affiche

**Scénario 5 – Exporter les favoris** (`US-28-S5`)

ÉTANT DONNÉ 1 favori enregistré\
QUAND le visiteur choisit le périmètre « Favoris (avec notes et tags) » et télécharge\
ALORS le fichier contient ce favori

**Scénario 6 – Exporter une partie de la page** (`US-28-S6`)

ÉTANT DONNÉ une recherche « paris » avec le filtre local « boulangerie »\
QUAND le visiteur exporte la page courante\
ALORS le fichier contient 1 entreprise

**Scénario 7 – Colonne Distance** (`US-28-S7`)

ÉTANT DONNÉ la fenêtre d'export ouverte après une recherche\
QUAND le visiteur coche « Distance » et télécharge\
ALORS la distance est remplie, ou la colonne n'est pas proposée\
_Écart connu : EC-10_

**Référence :** [EF-EXP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-exp-01--exporter-des-entreprises), règles `RG-EXP-02`, `RG-EXP-06`, `RG-EXP-03`

### US-29 : Consulter et exporter les données enregistrées dans son navigateur

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite consulter et exporter les données enregistrées dans mon navigateur\
Afin de savoir ce que l'application garde sur moi.

**Description**

- Les données restent dans le navigateur : aucune copie n'existe sur un serveur.
- L'inventaire a 8 catégories, dont les favoris, l'historique, les préférences et les exercices terminés.

**Affichage**

- Chaque catégorie montre le nombre d'éléments et la taille. L'inventaire se met à jour en temps réel.

**Critères d'acceptation**

**Scénario 1 – Consulter l'inventaire** (`US-29-S1`)

ÉTANT DONNÉ 1 favori enregistré\
QUAND le visiteur ouvre « Confidentialité »\
ALORS 8 catégories s'affichent\
ET la catégorie des favoris indique 1 élément

**Scénario 2 – Exporter ses données** (`US-29-S2`)

ÉTANT DONNÉ 1 favori enregistré\
QUAND le visiteur clique sur « Exporter mes données (JSON) »\
ALORS « Export de tes données téléchargé. » s'affiche\
ET le fichier contient le favori et son nom commence par « mes-donnees-fce- »

**Scénario 3 – Aucune donnée** (`US-29-S3`)

ÉTANT DONNÉ un navigateur vierge\
QUAND le visiteur ouvre « Confidentialité »\
ALORS les favoris, l'historique et la comparaison indiquent 0

**Référence :** [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données), règles `RG-RGPD-01`, `RG-RGPD-02`

### US-30 : Effacer tout ou partie de ses données

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite effacer tout ou partie de mes données\
Afin de ne laisser aucune trace.

**Description**

- Effacer une catégorie est immédiat et définitif, sans confirmation.
- Tout effacer demande une confirmation.
- L'effacement total couvre aussi le cache hors ligne. Les données d'autres applications du même site sont gardées.

**Détail des champs**

- **Je comprends que cette action est définitive. :** case obligatoire pour tout effacer.

**Affichage**

- Le bouton d'une catégorie vide est inactif.

**Critères d'acceptation**

**Scénario 1 – Effacer une catégorie** (`US-30-S1`)

ÉTANT DONNÉ 1 favori et 1 entreprise dans la comparaison\
QUAND le visiteur clique sur « Effacer » pour les favoris\
ALORS les favoris indiquent 0\
ET la comparaison indique toujours 1

**Scénario 2 – Confirmation obligatoire** (`US-30-S2`)

ÉTANT DONNÉ le visiteur qui a cliqué sur « Effacer toutes mes données »\
QUAND la fenêtre s'ouvre, case non cochée\
ALORS « Tout effacer » est inactif

**Scénario 3 – Tout effacer** (`US-30-S3`)

ÉTANT DONNÉ des favoris et un historique, et la case de confirmation cochée\
QUAND le visiteur clique sur « Tout effacer »\
ALORS toutes les catégories de données de l'utilisateur indiquent 0

**Scénario 4 – Données d'une autre application** (`US-30-S4`)

ÉTANT DONNÉ une donnée enregistrée par une autre application du même site\
QUAND le visiteur efface toutes ses données\
ALORS la donnée de l'autre application est encore présente

**Scénario 5 – Annuler l'effacement** (`US-30-S5`)

ÉTANT DONNÉ la fenêtre de confirmation ouverte et 1 favori\
QUAND le visiteur clique sur « Annuler »\
ALORS le favori est toujours enregistré

**Référence :** [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données), règles `RG-RGPD-03`, `RG-RGPD-04`, `RG-RGPD-05`, `RG-FAV-21`

### US-31 : Choisir la durée de conservation de son historique

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite choisir la durée de conservation de mon historique\
Afin de ne pas garder d'anciennes recherches.

**Description**

- Les recherches plus anciennes que la durée choisie sont supprimées à chaque chargement et dès que la durée change.
- Les recherches sauvegardées ne sont pas concernées.

**Détail des champs**

- **Durée de conservation de l'historique :** liste, 30, 90 ou 365 jours, ou sans limite, 90 jours par défaut.

**Affichage**

- Le réglage est dans la page « Confidentialité » et s'applique aussitôt.

**Critères d'acceptation**

**Scénario 1 – Durée de départ** (`US-31-S1`)

ÉTANT DONNÉ une recherche faite il y a 91 jours et une autre il y a 89 jours\
QUAND le visiteur ouvre l'application\
ALORS seule la seconde reste dans l'historique

**Scénario 2 – Réduire la durée** (`US-31-S2`)

ÉTANT DONNÉ une recherche faite il y a 40 jours\
QUAND le visiteur choisit « 30 jours »\
ALORS la recherche est supprimée de l'historique

**Scénario 3 – Sans limite** (`US-31-S3`)

ÉTANT DONNÉ la durée « Sans limite » et une recherche faite il y a 400 jours\
QUAND le visiteur ouvre l'application\
ALORS la recherche est toujours dans l'historique

**Référence :** [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles), règle `RG-RGPD-06`

### US-32 : Choisir d'enregistrer ou non le nom des entrepreneurs individuels

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite choisir d'enregistrer ou non le nom des entrepreneurs individuels\
Afin de limiter les données personnelles enregistrées.

**Description**

- L'option est active au départ : le nom et l'adresse d'un entrepreneur individuel ne sont pas enregistrés.
- Une entreprise en diffusion partielle n'est jamais enregistrée avec son nom, même si l'option est désactivée.
- Réactiver l'option retire aussi les noms déjà enregistrés.

**Détail des champs**

- **Ne pas enregistrer le nom et l'adresse des entrepreneurs individuels :** case, cochée par défaut.

**Affichage**

- Un favori sans nom s'affiche « Entrepreneur individuel » suivi de son SIREN.

**Critères d'acceptation**

**Scénario 1 – Option active** (`US-32-S1`)

ÉTANT DONNÉ l'option active\
QUAND le visiteur ajoute « CAFÉ DES ASSERTIONS », un entrepreneur individuel, à ses favoris\
ALORS la page « Favoris » affiche « Entrepreneur individuel (SIREN 900000043) »

**Scénario 2 – Option désactivée** (`US-32-S2`)

ÉTANT DONNÉ l'option désactivée\
QUAND le visiteur ajoute « CAFÉ DES ASSERTIONS » à ses favoris\
ALORS la page « Favoris » affiche « CAFÉ DES ASSERTIONS »

**Scénario 3 – Réactiver l'option** (`US-32-S3`)

ÉTANT DONNÉ « CAFÉ DES ASSERTIONS » en favori avec son nom\
QUAND le visiteur réactive l'option\
ALORS le favori s'affiche sans son nom

**Scénario 4 – Diffusion partielle** (`US-32-S4`)

ÉTANT DONNÉ l'option désactivée\
QUAND le visiteur ajoute l'entreprise fictive 900000118 à ses favoris\
ALORS la page « Favoris » affiche « Diffusion partielle (SIREN 900000118) »

**Référence :** [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles), règles `RG-RGPD-07` à `RG-RGPD-10`

### US-33 : S'informer sur l'usage de ses données et sur ses droits

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite m'informer sur l'usage de mes données et sur mes droits\
Afin de comprendre ce que deviennent mes données.

**Description**

- L'application n'a ni compte, ni cookie, ni traceur.
- La page indique ce qui est enregistré, à qui les recherches sont envoyées et comment exercer ses droits.

**Affichage**

- La page « Confidentialité » est accessible par le pied de page et par « À propos ».

**Critères d'acceptation**

**Scénario 1 – Ouvrir la page** (`US-33-S1`)

ÉTANT DONNÉ un visiteur sur l'accueil\
QUAND il clique sur « Confidentialité » dans le pied de page\
ALORS la page affiche le résumé, les données enregistrées, les réglages et les droits

**Scénario 2 – Destinataires des données** (`US-33-S2`)

ÉTANT DONNÉ la page « Confidentialité »\
QUAND le visiteur lit « DONNÉES TRANSMISES »\
ALORS 4 destinataires s'affichent, avec les données envoyées et le moment

**Scénario 3 – Réclamation** (`US-33-S3`)

ÉTANT DONNÉ la page « Confidentialité »\
QUAND le visiteur lit « TES DROITS »\
ALORS la possibilité de saisir la CNIL est indiquée

**Référence :** [Section 7](specs/SPECIFICATIONS_FONCTIONNELLES.md#7-confidentialité), règle `RG-RES-19`

### US-34 : Simuler des erreurs et des lenteurs avec le Labo QA

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite simuler des erreurs et des lenteurs avec le Labo QA\
Afin de tester des cas rares.

**Description**

- Le Labo QA s'active avec `?qa=1` dans l'adresse. Un bandeau reste visible tant qu'il est actif.
- 10 scénarios existent, dont les erreurs 400, 404, 429 et 500, le délai dépassé et le mode hors ligne.
- Les réglages valent pour l'onglet. L'adresse a priorité sur eux.

**Détail des champs**

- **Scénario :** liste de 10 valeurs, `none` par défaut.
- **Latence (ms) :** nombre, de 0 à 10 000, 0 par défaut.
- **Stockage :** liste, `normal`, `blocked` ou `quota`.

**Affichage**

- Les réglages se font dans le panneau du bandeau, ou dans l'adresse avec `qaScenario`, `qaLatency` et `qaStorage`.

**Critères d'acceptation**

**Scénario 1 – Activer le Labo QA** (`US-34-S1`)

ÉTANT DONNÉ un testeur\
QUAND il ouvre l'application avec `?qa=1`\
ALORS le bandeau du Labo QA s'affiche

**Scénario 2 – Labo QA inactif** (`US-34-S2`)

ÉTANT DONNÉ un testeur\
QUAND il ouvre l'application sans `qa=1`\
ALORS aucun bandeau ne s'affiche

**Scénario 3 – Simuler une erreur** (`US-34-S3`)

ÉTANT DONNÉ un testeur\
QUAND il ouvre `?qa=1&qaScenario=404&q=paris`\
ALORS « Ressource introuvable (404). » s'affiche

**Scénario 4 – Latence au-dessus du maximum** (`US-34-S4`)

ÉTANT DONNÉ le panneau du Labo QA\
QUAND le testeur saisit une latence de 20 000\
ALORS la valeur devient 10 000

**Scénario 5 – Stockage bloqué** (`US-34-S5`)

ÉTANT DONNÉ l'application ouverte avec `?qa=1&qaScenario=fixtures&qaStorage=blocked`\
QUAND le testeur cherche « paris »\
ALORS « Stockage du navigateur indisponible : les données ne seront pas conservées. » s'affiche

**Référence :** [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--simuler-des-situations-difficiles), règles `RG-QA-01`, `RG-QA-03`

### US-35 : Utiliser des données fictives stables avec le Labo QA

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite utiliser des données fictives stables avec le Labo QA\
Afin d'obtenir toujours les mêmes résultats.

**Description**

- Le scénario `fixtures` sert 12 entreprises et 7 communes fictives.
- Aucun appel ne part vers les vraies API.
- Les filtres fonctionnent sur ces données comme sur l'API réelle.

**Affichage**

- Le bandeau du Labo QA indique le scénario actif.

**Critères d'acceptation**

**Scénario 1 – Recherche sur les données fictives** (`US-35-S1`)

ÉTANT DONNÉ l'application ouverte avec `?qa=1&qaScenario=fixtures`\
QUAND le testeur cherche « * »\
ALORS « 12 résultats » s'affiche

**Scénario 2 – Aucun appel extérieur** (`US-35-S2`)

ÉTANT DONNÉ le même scénario\
QUAND le testeur cherche « paris »\
ALORS aucune requête n'est envoyée aux API publiques

**Scénario 3 – Résultat identique après un rechargement** (`US-35-S3`)

ÉTANT DONNÉ une recherche « paris » sur les données fictives\
QUAND le testeur recharge la page\
ALORS les 4 mêmes entreprises s'affichent dans le même ordre

**Référence :** [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--simuler-des-situations-difficiles), règles `RG-QA-02`, `RG-QA-04`

### US-62 : Consulter la réponse brute de l'API pour une entreprise

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite consulter la réponse brute de l'API pour une entreprise\
Afin de comparer les données reçues et affichées.

**Description**

- L'adresse appelée et la réponse complète s'affichent sans transformation.
- La réponse n'est pas enregistrée. Elle n'est pas imprimée avec la fiche.

**Affichage**

- « Afficher la réponse » est en bas de la fiche. La réponse peut être copiée ou masquée.

**Critères d'acceptation**

**Scénario 1 – Afficher la réponse** (`US-62-S1`)

ÉTANT DONNÉ la fiche « BOULANGERIE DES TESTS »\
QUAND le testeur clique sur « Afficher la réponse »\
ALORS l'adresse appelée s'affiche\
ET la réponse contient le champ `nom_complet` avec « BOULANGERIE DES TESTS »

**Scénario 2 – Copier la réponse** (`US-62-S2`)

ÉTANT DONNÉ une réponse affichée\
QUAND le testeur clique sur « Copier le JSON »\
ALORS « JSON copié. » s'affiche

**Scénario 3 – Masquer la réponse** (`US-62-S3`)

ÉTANT DONNÉ une réponse affichée\
QUAND le testeur clique sur « Masquer »\
ALORS la réponse n'est plus visible

**Scénario 4 – Erreur de l'API** (`US-62-S4`)

ÉTANT DONNÉ une fiche ouverte et une API en panne\
QUAND le testeur clique sur « Afficher la réponse »\
ALORS le message d'erreur s'affiche avec le bouton « Réessayer »

**Référence :** [EF-FICHE-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-03--consulter-la-réponse-de-lapi), règles `RG-FICHE-14`, `RG-FICHE-15`, `RG-FICHE-16`

### US-63 : Suivre des exercices QA guidés dans l'application

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite suivre des exercices QA guidés dans l'application\
Afin de progresser sans quitter l'application.

**Description**

- 8 exercices sont proposés, en 3 niveaux : débutant, intermédiaire et avancé.
- Chacun donne un objectif, 3 étapes, une question et un indice. La réponse n'est jamais donnée.
- La progression est gardée dans le navigateur et peut être effacée dans « Confidentialité ».

**Détail des champs**

- **Terminé :** une case par exercice, non cochée par défaut.

**Affichage**

- Le nombre d'exercices terminés s'affiche en haut de la page.

**Critères d'acceptation**

**Scénario 1 – Voir les exercices** (`US-63-S1`)

ÉTANT DONNÉ un testeur\
QUAND il clique sur « Exercices » dans le menu\
ALORS 8 exercices s'affichent\
ET « 0 sur 8 terminés » s'affiche

**Scénario 2 – Garder la progression** (`US-63-S2`)

ÉTANT DONNÉ la page « Exercices »\
QUAND le testeur coche « Terminé » pour un exercice, puis recharge la page\
ALORS « 1 sur 8 terminés » s'affiche

**Scénario 3 – Commencer un exercice** (`US-63-S3`)

ÉTANT DONNÉ la page « Exercices »\
QUAND le testeur clique sur « Commencer » pour le premier exercice\
ALORS l'application s'ouvre avec le bandeau du Labo QA

**Scénario 4 – Indice** (`US-63-S4`)

ÉTANT DONNÉ un exercice dont l'indice est masqué\
QUAND le testeur clique sur « Voir un indice »\
ALORS l'indice s'affiche

**Référence :** [EF-QA-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-02--suivre-des-exercices-qa), règles `RG-QA-05`, `RG-QA-06`, `RG-QA-07`

### US-64 : Signaler une anomalie avec un ticket prérempli

**Priorité :** P2

**Résumé**

En tant que testeur,\
Je souhaite signaler une anomalie avec un ticket prérempli\
Afin de ne rien oublier dans ma fiche d'anomalie.

**Description**

- Le ticket reprend la version, l'adresse, la date, le navigateur, la taille de la fenêtre, la langue, le scénario du Labo QA et le dernier message d'erreur.
- Le nom d'un dirigeant, la commune et la position sont retirés de l'adresse.
- L'application n'envoie rien : le testeur copie le ticket ou l'ouvre dans GitHub, puis le publie lui-même.

**Détail des champs**

- **Titre :** texte, obligatoire.
- **Gravité :** liste, « Bloquante », « Majeure », « Mineure » ou « Cosmétique ».
- **Étapes pour reproduire, Résultat attendu, Résultat obtenu :** textes, facultatifs.

**Affichage**

- L'aperçu du ticket se met à jour pendant la saisie. Un avertissement rappelle que le ticket est public.

**Critères d'acceptation**

**Scénario 1 – Préparer un ticket** (`US-64-S1`)

ÉTANT DONNÉ un testeur sur la page Recherche\
QUAND il clique sur « Signaler une anomalie »\
ALORS l'aperçu contient la version 2.3.0 et l'adresse de la page

**Scénario 2 – Titre absent** (`US-64-S2`)

ÉTANT DONNÉ la fenêtre ouverte, sans titre\
QUAND le testeur clique sur « Copier en Markdown »\
ALORS « Donne un titre au ticket. » s'affiche

**Scénario 3 – Copier le ticket** (`US-64-S3`)

ÉTANT DONNÉ un ticket avec un titre\
QUAND le testeur clique sur « Copier en Markdown »\
ALORS « Ticket copié. » s'affiche

**Scénario 4 – Donnée personnelle retirée** (`US-64-S4`)

ÉTANT DONNÉ une recherche avec le nom de dirigeant « DUPONT »\
QUAND le testeur ouvre « Signaler une anomalie »\
ALORS l'aperçu ne contient pas « DUPONT »\
ET il signale qu'un paramètre a été retiré de l'adresse

**Référence :** [EF-APROP-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-02--signaler-une-anomalie), règles `RG-APROP-03`, `RG-APROP-04`, `RG-APROP-05`

### US-65 : Annuler la suppression d'un favori

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite annuler la suppression d'un favori\
Afin de corriger une erreur sans perdre mes notes.

**Description**

- La suppression d'un favori, ou de tous, peut être annulée pendant 10 secondes.
- Le délai s'arrête quand la souris survole la barre ou quand le bouton est actif au clavier.
- Le favori retrouve sa place, sa note, ses tags et sa date d'ajout.
- Seule la dernière suppression peut être annulée.

**Affichage**

- Une barre avec le bouton « Annuler » s'affiche en bas de la page.

**Critères d'acceptation**

**Scénario 1 – Annuler un retrait** (`US-65-S1`)

ÉTANT DONNÉ un favori avec la note « à relancer », que le visiteur vient de retirer\
QUAND il clique sur « Annuler »\
ALORS « Favori restauré. » s'affiche\
ET le favori est revenu avec sa note

**Scénario 2 – Annuler « Tout supprimer »** (`US-65-S2`)

ÉTANT DONNÉ 2 favoris que le visiteur vient de supprimer\
QUAND il clique sur « Annuler »\
ALORS les 2 favoris sont revenus, dans le même ordre

**Scénario 3 – Délai dépassé** (`US-65-S3`)

ÉTANT DONNÉ un favori retiré\
QUAND 10 secondes passent, sans souris sur la barre\
ALORS la barre disparaît

**Scénario 4 – Effacement depuis Confidentialité** (`US-65-S4`)

ÉTANT DONNÉ 2 favoris, dont un vient d'être retiré, et la barre « Annuler » affichée\
QUAND le visiteur efface la catégorie Favoris dans « Confidentialité »\
ALORS la barre disparaît

**Référence :** [EF-FAV-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-05--annuler-une-suppression), règles `RG-FAV-18`, `RG-FAV-19`, `RG-FAV-20`, `RG-FAV-21`

### US-72 : Utiliser toute l'application au clavier, sans souris

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite utiliser toute l'application au clavier, sans souris\
Afin de m'en servir même si je n'ai pas de souris ou ne peux pas l'utiliser.

**Description**

- Toutes les commandes sont accessibles avec Tab, Entrée, Espace et les flèches.
- L'élément actif a un contour visible. Il n'est jamais caché sous l'en-tête.
- Après une action, le même bouton reste actif, ou un élément voisin s'il a disparu.

**Affichage**

- Le premier élément de la page est le lien « Aller au contenu ».

**Critères d'acceptation**

**Scénario 1 – Parcourir la page** (`US-72-S1`)

ÉTANT DONNÉ un visiteur sur les résultats de « paris »\
QUAND il parcourt la page avec Tab\
ALORS chaque élément atteint a un contour visible

**Scénario 2 – Aller au contenu** (`US-72-S2`)

ÉTANT DONNÉ un visiteur qui vient d'ouvrir l'accueil\
QUAND il appuie sur Tab, puis sur Entrée\
ALORS le contenu principal devient l'élément actif

**Scénario 3 – Ajouter un favori au clavier** (`US-72-S3`)

ÉTANT DONNÉ le bouton ♥ d'une carte, atteint au clavier\
QUAND le visiteur appuie sur Entrée\
ALORS l'entreprise est ajoutée aux favoris\
ET le bouton ♥ reste l'élément actif

**Scénario 4 – Annuler une suppression au clavier** (`US-72-S4`)

ÉTANT DONNÉ un favori que le visiteur vient de retirer\
QUAND il appuie sur la touche Z\
ALORS le favori est restauré

**Scénario 5 – Fermer le menu mobile** (`US-72-S5`)

ÉTANT DONNÉ un écran de 600 pixels de large, avec le menu ouvert\
QUAND le visiteur appuie sur Échap\
ALORS le menu se ferme\
ET le bouton « Menu » devient l'élément actif

**Référence :** [EF-A11Y-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-01--utiliser-lapplication-au-clavier), règles `RG-A11Y-01` à `RG-A11Y-05`

### US-73 : Comprendre les pages, résultats et messages avec un lecteur d'écran

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite comprendre les pages, résultats et messages avec un lecteur d'écran\
Afin de comprendre ce qui s'affiche et ce qui change.

**Description**

- Chaque page a un seul titre principal.
- Sont annoncés : le changement de page, le nombre de résultats, la fiche chargée, les erreurs et les messages temporaires.
- Le bouton ♥ annonce si l'entreprise est en favori.

**Affichage**

- Le titre de l'onglet suit la page ouverte.

**Critères d'acceptation**

**Scénario 1 – Titre principal** (`US-73-S1`)

ÉTANT DONNÉ un visiteur sur chaque page de l'application\
QUAND la page est affichée\
ALORS elle contient un seul titre de niveau 1

**Scénario 2 – Changement de page** (`US-73-S2`)

ÉTANT DONNÉ un visiteur sur l'accueil\
QUAND il ouvre « Favoris »\
ALORS « Page : Favoris » est annoncé\
ET le titre de l'onglet contient « Favoris »

**Scénario 3 – Fiche chargée** (`US-73-S3`)

ÉTANT DONNÉ un visiteur\
QUAND il ouvre la fiche « BOULANGERIE DES TESTS » par son adresse\
ALORS « Fiche chargée : BOULANGERIE DES TESTS » est annoncé

**Scénario 4 – État d'un favori** (`US-73-S4`)

ÉTANT DONNÉ une carte dont l'entreprise n'est pas en favori\
QUAND le visiteur active le bouton ♥\
ALORS le bouton est annoncé comme activé

**Référence :** [EF-A11Y-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-02--comprendre-lapplication-avec-un-lecteur-décran), règles `RG-A11Y-06` à `RG-A11Y-10`

### US-74 : Lire tous les textes avec un contraste suffisant, en thème clair et sombre

**Priorité :** P2

**Résumé**

En tant que visiteur,\
Je souhaite lire tous les textes avec un contraste suffisant, en thème clair et sombre\
Afin de lire sans effort.

**Description**

- Le contraste des textes est d'au moins 4,5:1. Celui des bordures de champ est d'au moins 3:1.
- La règle vaut pour les 4 affichages : clair ou sombre, avec contraste normal ou renforcé.

**Affichage**

- Le thème et le contraste se choisissent dans les préférences (US-56).

**Critères d'acceptation**

**Scénario 1 – Thème clair** (`US-74-S1`)

ÉTANT DONNÉ l'application en thème clair\
QUAND un outil d'analyse contrôle la recherche, la fiche et les favoris\
ALORS aucun texte n'a un contraste inférieur à 4,5:1

**Scénario 2 – Thème sombre** (`US-74-S2`)

ÉTANT DONNÉ l'application en thème sombre\
QUAND un outil d'analyse contrôle les mêmes pages\
ALORS aucun texte n'a un contraste inférieur à 4,5:1

**Scénario 3 – Contraste renforcé** (`US-74-S3`)

ÉTANT DONNÉ le contraste « Renforcé », en thème clair puis en thème sombre\
QUAND un outil d'analyse contrôle les mêmes pages\
ALORS aucun texte n'a un contraste inférieur à 4,5:1

**Référence :** [EF-A11Y-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-03--lire-les-textes-avec-un-contraste-suffisant), règles `RG-A11Y-11`, `RG-A11Y-12`, `RG-A11Y-13`

## P3 : confort

### US-36 : Rechercher des entreprises autour d'une commune

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite rechercher des entreprises autour d'une commune\
Afin de connaître les entreprises d'un quartier ou d'une ville.

**Description**

- La recherche part d'une commune choisie dans les suggestions.
- Le rayon va de 1 à 50 km. Une valeur hors limites est ramenée à la limite la plus proche.
- Les résultats de chaque page vont du plus proche au plus éloigné, par pages de 25.

**Détail des champs**

- **Commune de référence :** texte, 80 caractères au maximum, à choisir dans la liste.
- **Rayon (km) :** nombre entier de 1 à 50, 5 par défaut.
- **Secteur (section NAF) :** liste, « Tous » par défaut. **Code NAF :** format `56.10A`, facultatif.

**Affichage**

- Chaque carte montre la distance, en mètres sous 1 km.

**Critères d'acceptation**

**Scénario 1 – Chercher autour d'une commune** (`US-36-S1`)

ÉTANT DONNÉ la commune « Paris » choisie, avec un rayon de 5 km\
QUAND le visiteur clique sur « Chercher autour »\
ALORS 4 entreprises s'affichent, de la plus proche à la plus éloignée

**Scénario 2 – Aucun point choisi** (`US-36-S2`)

ÉTANT DONNÉ la page « À proximité », sans commune\
QUAND le visiteur clique sur « Chercher autour »\
ALORS « Choisis une commune ou utilise ta position, puis lance la recherche. » s'affiche

**Scénario 3 – Rayon au-dessus du maximum** (`US-36-S3`)

ÉTANT DONNÉ la commune « Paris » choisie et un rayon de 51 km\
QUAND le visiteur clique sur « Chercher autour »\
ALORS la recherche porte sur 50 km

**Scénario 4 – Aucune entreprise** (`US-36-S4`)

ÉTANT DONNÉ la commune « Marseille » choisie et le secteur « Construction »\
QUAND le visiteur clique sur « Chercher autour »\
ALORS « Aucune entreprise dans ce rayon. » s'affiche

**Scénario 5 – Code NAF invalide** (`US-36-S5`)

ÉTANT DONNÉ la commune « Paris » choisie et le code NAF « 5610 »\
QUAND le visiteur clique sur « Chercher autour »\
ALORS « Le code NAF attendu suit le format 56.10A. » s'affiche

**Référence :** [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point), règles `RG-PROX-01`, `RG-PROX-02`, `RG-PROX-04`, `RG-PROX-06`

### US-37 : Rechercher des entreprises autour de sa position

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite rechercher des entreprises autour de ma position\
Afin de connaître les entreprises près de moi.

**Description**

- La position est demandée seulement après un clic.
- Elle est arrondie à environ 1 km et n'est jamais enregistrée. Elle figure dans l'adresse de la page.
- En cas de refus ou d'échec, une commune peut être choisie à la place.

**Affichage**

- Le point utilisé s'affiche à côté du bouton « Utiliser ma position ».

**Critères d'acceptation**

**Scénario 1 – Position acceptée** (`US-37-S1`)

ÉTANT DONNÉ un visiteur situé à Paris\
QUAND il clique sur « Utiliser ma position » et accepte la demande du navigateur\
ALORS « Position obtenue (arrondie à environ 1 km). » s'affiche\
ET les coordonnées affichées ont 2 décimales

**Scénario 2 – Position refusée** (`US-37-S2`)

ÉTANT DONNÉ un visiteur sur « À proximité »\
QUAND il clique sur « Utiliser ma position » et refuse la demande du navigateur\
ALORS « Géolocalisation refusée : choisis une commune de référence. » s'affiche

**Scénario 3 – Aucune demande sans clic** (`US-37-S3`)

ÉTANT DONNÉ un visiteur\
QUAND il ouvre « À proximité »\
ALORS le navigateur ne demande pas sa position

**Scénario 4 – Position non enregistrée** (`US-37-S4`)

ÉTANT DONNÉ une recherche faite avec la position du visiteur\
QUAND il ouvre « Historique »\
ALORS la recherche n'y figure pas

**Référence :** [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point), règle `RG-PROX-03`

### US-38 : Situer une entreprise proche sur OpenStreetMap

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite situer une entreprise proche sur OpenStreetMap\
Afin de voir où elle se trouve.

**Description**

- Le lien est proposé pour chaque entreprise trouvée à proximité dont la position est connue.
- OpenStreetMap s'ouvre dans un nouvel onglet.

**Affichage**

- Le lien « Voir sur OpenStreetMap » est sur la carte de l'entreprise, sous la distance.

**Critères d'acceptation**

**Scénario 1 – Ouvrir la carte** (`US-38-S1`)

ÉTANT DONNÉ une recherche autour de Paris\
QUAND le visiteur clique sur « Voir sur OpenStreetMap » pour une entreprise\
ALORS OpenStreetMap s'ouvre dans un nouvel onglet, sur la position de l'entreprise

**Scénario 2 – Résultats d'une recherche classique** (`US-38-S2`)

ÉTANT DONNÉ une recherche « paris » depuis la page Recherche\
QUAND les résultats s'affichent\
ALORS aucun lien vers OpenStreetMap n'est proposé

**Référence :** [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point)

### US-39 : Filtrer les entreprises de la page affichée

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite filtrer les entreprises de la page affichée\
Afin de retrouver une entreprise sans relancer la recherche.

**Description**

- Le filtre cherche dans le nom, le SIREN, la ville et l'activité.
- Il ne tient pas compte des majuscules, mais il tient compte des accents.
- Il agit seulement sur la page affichée, sans nouvel appel à l'API.

**Détail des champs**

- **Filtrer dans ces résultats :** texte, facultatif, 60 caractères au maximum.

**Affichage**

- Les cartes et les statistiques se mettent à jour pendant la saisie. Le nombre total de résultats ne change pas.

**Critères d'acceptation**

**Scénario 1 – Filtrer par nom** (`US-39-S1`)

ÉTANT DONNÉ une recherche « paris » de 4 résultats\
QUAND le visiteur saisit « flaky »\
ALORS seule la carte « RESTAURANT LE FLAKY » s'affiche\
ET « 4 résultats » est toujours affiché

**Scénario 2 – Aucune correspondance** (`US-39-S2`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur saisit « zzz »\
ALORS « Aucune entreprise de cette page ne correspond au filtre local. » s'affiche

**Scénario 3 – Accents** (`US-39-S3`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur saisit « cafe », sans accent\
ALORS « CAFÉ DES ASSERTIONS » n'est pas affiché

**Scénario 4 – Nouvelle recherche** (`US-39-S4`)

ÉTANT DONNÉ le filtre « café » actif sur les résultats de « paris »\
QUAND le visiteur cherche « lyon »\
ALORS les 2 entreprises de Lyon s'affichent\
_Écart connu : EC-04_

**Référence :** [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée), règles `RG-RES-06`, `RG-RES-08`, `RG-RES-09`

### US-40 : Suivre les changements d'une entreprise en favoris

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite suivre les changements d'une entreprise en favoris\
Afin d'être informé quand une entreprise évolue.

**Description**

- L'actualisation est manuelle, pour un favori ou pour tous.
- 8 informations sont surveillées : le nom, le statut, l'adresse, le code postal, la ville, l'effectif, l'activité et la catégorie.
- « Annuler » arrête une actualisation groupée. Les favoris déjà traités sont gardés.

**Affichage**

- Un favori modifié porte la mention « Modifié », avec l'ancienne et la nouvelle valeur.

**Critères d'acceptation**

**Scénario 1 – Entreprise modifiée** (`US-40-S1`)

ÉTANT DONNÉ un favori enregistré « Cessée », dont l'entreprise est maintenant « En activité »\
QUAND le visiteur clique sur « Actualiser »\
ALORS la mention « Modifié » s'affiche\
ET l'ancien statut se lit « Cessée » et le nouveau « En activité »\
_Écart connu : EC-17_

**Scénario 2 – Marquer comme vu** (`US-40-S2`)

ÉTANT DONNÉ un favori avec la mention « Modifié »\
QUAND le visiteur clique sur « Marquer comme vu »\
ALORS la mention disparaît

**Scénario 3 – Aucun changement** (`US-40-S3`)

ÉTANT DONNÉ 2 favoris dont les informations n'ont pas changé\
QUAND le visiteur clique sur « Actualiser tout »\
ALORS « 2 actualisé(s), 0 modifié(s), 0 introuvable(s). » s'affiche

**Scénario 4 – API en panne** (`US-40-S4`)

ÉTANT DONNÉ un favori et une API en panne\
QUAND le visiteur clique sur « Actualiser »\
ALORS le message d'erreur s'affiche\
ET le favori est inchangé

**Référence :** [EF-FAV-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-04--suivre-les-changements-dun-favori), règles `RG-FAV-14`, `RG-FAV-15`, `RG-FAV-16`

### US-41 : Exporter et importer ses favoris

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite exporter et importer mes favoris\
Afin de les transférer vers un autre navigateur.

**Description**

- Le fichier contient les favoris, les notes et les tags.
- « Fusionner » ajoute les nouveaux favoris à la liste. « Remplacer » efface d'abord la liste, sans confirmation.
- Une entrée invalide ou en double est ignorée et comptée.

**Détail des champs**

- **Mode d'import :** liste, « Fusionner » par défaut, ou « Remplacer ».
- **Fichier :** JSON exporté par l'application, 1 Mo au maximum.

**Affichage**

- Un message donne le nombre de favoris importés et ignorés.

**Critères d'acceptation**

**Scénario 1 – Exporter** (`US-41-S1`)

ÉTANT DONNÉ 2 favoris\
QUAND le visiteur clique sur « Exporter (JSON) »\
ALORS « 2 favori(s) exporté(s). » s'affiche\
ET le nom du fichier commence par « favoris-fce- »

**Scénario 2 – Fusionner** (`US-41-S2`)

ÉTANT DONNÉ un fichier de 2 favoris, dont un est déjà dans la liste\
QUAND le visiteur l'importe en mode « Fusionner »\
ALORS « 1 favori(s) importé(s), 1 ignoré(s). » s'affiche

**Scénario 3 – Remplacer** (`US-41-S3`)

ÉTANT DONNÉ 1 favori dans la liste et un fichier de 2 autres favoris\
QUAND le visiteur importe le fichier en mode « Remplacer »\
ALORS la liste contient seulement les 2 favoris du fichier

**Scénario 4 – Fichier illisible** (`US-41-S4`)

ÉTANT DONNÉ un fichier qui n'est pas du JSON\
QUAND le visiteur l'importe\
ALORS « Fichier illisible : JSON invalide. » s'affiche\
ET les favoris ne changent pas

**Scénario 5 – Mauvais fichier** (`US-41-S5`)

ÉTANT DONNÉ un fichier JSON qui ne vient pas de l'application\
QUAND le visiteur l'importe\
ALORS « Ce fichier n’est pas un export de favoris French Companies Explorer. » s'affiche

**Scénario 6 – Fichier trop lourd** (`US-41-S6`)

ÉTANT DONNÉ un fichier de 1 048 577 octets\
QUAND le visiteur l'importe\
ALORS « Fichier trop volumineux (1 Mo maximum). » s'affiche

**Scénario 7 – Nom d'un entrepreneur individuel** (`US-41-S7`)

ÉTANT DONNÉ l'option de protection des noms active, et un fichier qui contient « CAFÉ DES ASSERTIONS », un entrepreneur individuel\
QUAND le visiteur l'importe\
ALORS le favori est enregistré sans son nom\
_Écart connu : EC-08_

**Référence :** [EF-FAV-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-03--exporter-et-importer-ses-favoris), règles `RG-FAV-09` à `RG-FAV-13`

### US-42 : N'afficher que les différences entre les entreprises comparées

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite n'afficher que les différences entre les entreprises comparées\
Afin de voir seulement ce qui distingue les entreprises.

**Description**

- Une valeur absente compte comme différente d'une valeur renseignée.

**Détail des champs**

- **Afficher uniquement les différences :** case, non cochée par défaut.

**Affichage**

- Les lignes identiques sont masquées tant que la case est cochée.

**Critères d'acceptation**

**Scénario 1 – Masquer les lignes identiques** (`US-42-S1`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » et « HOLDING ASSERTION » comparées, toutes les deux « En activité »\
QUAND le visiteur coche « Afficher uniquement les différences »\
ALORS la ligne « Statut » n'est plus affichée\
ET la ligne « Ville » est toujours affichée

**Scénario 2 – Afficher à nouveau toutes les lignes** (`US-42-S2`)

ÉTANT DONNÉ la case cochée\
QUAND le visiteur la décoche\
ALORS les 12 lignes s'affichent

**Référence :** [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises), règle `RG-COMP-02`

### US-43 : Changer l'ordre des entreprises comparées

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite changer l'ordre des entreprises comparées\
Afin de rapprocher deux entreprises dans le tableau.

**Description**

- L'ordre se change avec les flèches ← et → de chaque entreprise.
- L'ordre est gardé dans le navigateur.

**Affichage**

- La première entreprise ne peut pas aller plus à gauche, ni la dernière plus à droite.

**Critères d'acceptation**

**Scénario 1 – Déplacer une entreprise** (`US-43-S1`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » puis « HOLDING ASSERTION » dans la comparaison\
QUAND le visiteur clique sur → pour « BOULANGERIE DES TESTS »\
ALORS « HOLDING ASSERTION » est maintenant en première position

**Scénario 2 – Bord du tableau** (`US-43-S2`)

ÉTANT DONNÉ la même comparaison\
QUAND le visiteur regarde la première entreprise\
ALORS sa flèche ← est inactive

**Scénario 3 – Ordre gardé** (`US-43-S3`)

ÉTANT DONNÉ un ordre modifié par le visiteur\
QUAND il recharge la page\
ALORS l'ordre est le même

**Référence :** [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises), règle `RG-COMP-07`

### US-44 : Partager une comparaison par un lien

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite partager une comparaison par un lien\
Afin de montrer ma comparaison à quelqu'un.

**Description**

- Le lien contient les SIREN des entreprises comparées.
- Ouvrir un lien remplace la comparaison enregistrée dans le navigateur.
- Un SIREN introuvable est ignoré.

**Affichage**

- Le bouton « Copier le lien de la comparaison » est en haut de la page « Comparer ».

**Critères d'acceptation**

**Scénario 1 – Copier le lien** (`US-44-S1`)

ÉTANT DONNÉ 2 entreprises comparées\
QUAND le visiteur clique sur « Copier le lien de la comparaison »\
ALORS « Lien copié. » s'affiche

**Scénario 2 – Ouvrir un lien** (`US-44-S2`)

ÉTANT DONNÉ le lien d'une comparaison de 2 entreprises\
QUAND le visiteur l'ouvre\
ALORS le tableau compare ces 2 entreprises

**Scénario 3 – Moins de deux entreprises** (`US-44-S3`)

ÉTANT DONNÉ 1 entreprise dans la comparaison\
QUAND le visiteur clique sur « Copier le lien de la comparaison »\
ALORS « Ajoute au moins deux entreprises pour partager une comparaison. » s'affiche

**Scénario 4 – SIREN introuvable** (`US-44-S4`)

ÉTANT DONNÉ un lien avec 2 SIREN connus et un SIREN inconnu\
QUAND le visiteur l'ouvre\
ALORS les 2 entreprises connues sont comparées

**Scénario 5 – API en panne** (`US-44-S5`)

ÉTANT DONNÉ 1 entreprise dans la comparaison enregistrée et une API en panne\
QUAND le visiteur ouvre un lien de comparaison\
ALORS le message d'erreur s'affiche\
ET la comparaison enregistrée n'est pas modifiée

**Référence :** [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises), règles `RG-COMP-03`, `RG-COMP-04`

### US-45 : Copier le SIREN ou le numéro de TVA d'une entreprise

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite copier le SIREN ou le numéro de TVA d'une entreprise\
Afin de les coller ailleurs sans faute.

**Description**

- Le numéro de TVA vient de l'API. S'il manque, il est calculé à partir du SIREN et la fiche le précise.

**Affichage**

- « Copier le SIREN » est dans les actions de la fiche. « Copier » est à côté du numéro de TVA.

**Critères d'acceptation**

**Scénario 1 – Copier le SIREN** (`US-45-S1`)

ÉTANT DONNÉ la fiche « BOULANGERIE DES TESTS »\
QUAND le visiteur clique sur « Copier le SIREN »\
ALORS « SIREN copié. » s'affiche\
ET le presse-papiers contient 900000001

**Scénario 2 – Copier le numéro de TVA** (`US-45-S2`)

ÉTANT DONNÉ la même fiche\
QUAND le visiteur clique sur « Copier » à côté de la TVA\
ALORS « Numéro de TVA copié. » s'affiche\
ET le presse-papiers contient « FR68900000001 »

**Scénario 3 – Numéro calculé** (`US-45-S3`)

ÉTANT DONNÉ une entreprise dont l'API ne donne pas le numéro de TVA\
QUAND le visiteur ouvre sa fiche\
ALORS le numéro est suivi de la mention « calculé à partir du SIREN »

**Référence :** [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise), règle `RG-FICHE-03`

### US-46 : Ouvrir une entreprise sur l'Annuaire des Entreprises

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite ouvrir une entreprise sur l'Annuaire des Entreprises\
Afin de vérifier les informations à la source officielle.

**Description**

- L'Annuaire des Entreprises est le site officiel de l'État.
- Il s'ouvre dans un nouvel onglet, sur l'entreprise consultée.

**Affichage**

- Le lien « Voir sur l’Annuaire des Entreprises » est dans les actions de la fiche.

**Critères d'acceptation**

**Scénario 1 – Ouvrir l'Annuaire** (`US-46-S1`)

ÉTANT DONNÉ la fiche « BOULANGERIE DES TESTS »\
QUAND le visiteur clique sur « Voir sur l’Annuaire des Entreprises »\
ALORS l'Annuaire s'ouvre dans un nouvel onglet, pour le SIREN 900000001

**Scénario 2 – Lien sur une fiche enregistrée** (`US-46-S2`)

ÉTANT DONNÉ une entreprise en favori et une API en panne\
QUAND le visiteur ouvre sa fiche\
ALORS le lien vers l'Annuaire est toujours proposé

**Référence :** [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise)

### US-47 : Ouvrir la fiche d'une société dirigeante

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite ouvrir la fiche d'une société dirigeante\
Afin de remonter à la société mère.

**Description**

- Un dirigeant peut être une société. Son SIREN est alors cliquable.
- Une personne n'a pas de lien.

**Affichage**

- Le lien est dans la partie « DIRIGEANTS » de la fiche.

**Critères d'acceptation**

**Scénario 1 – Ouvrir la société dirigeante** (`US-47-S1`)

ÉTANT DONNÉ la fiche « BOULANGERIE DES TESTS », dirigée en partie par « HOLDING ASSERTION »\
QUAND le visiteur clique sur le SIREN 900000019\
ALORS la fiche « HOLDING ASSERTION » s'affiche

**Scénario 2 – Dirigeant personne physique** (`US-47-S2`)

ÉTANT DONNÉ la même fiche\
QUAND le visiteur lit la ligne « TESTEUR Alice »\
ALORS aucun lien vers une fiche n'est proposé

**Scénario 3 – Revenir à la première fiche** (`US-47-S3`)

ÉTANT DONNÉ un visiteur arrivé sur « HOLDING ASSERTION » par ce lien\
QUAND il utilise le bouton « Précédent » du navigateur\
ALORS la fiche « BOULANGERIE DES TESTS » s'affiche

**Référence :** [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise), règle `RG-FICHE-06`

### US-48 : Imprimer une fiche entreprise ou l'enregistrer en PDF

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite imprimer une fiche entreprise ou l'enregistrer en PDF\
Afin de garder une trace de la fiche.

**Description**

- L'enregistrement en PDF se fait dans la fenêtre d'impression du navigateur.
- Le menu, les boutons et la réponse de l'API ne sont pas imprimés.

**Affichage**

- Le bouton « Imprimer / PDF » est dans les actions de la fiche.

**Critères d'acceptation**

**Scénario 1 – Imprimer une fiche** (`US-48-S1`)

ÉTANT DONNÉ une fiche ouverte\
QUAND le visiteur clique sur « Imprimer / PDF »\
ALORS la fenêtre d'impression du navigateur s'ouvre

**Scénario 2 – Contenu imprimé** (`US-48-S2`)

ÉTANT DONNÉ l'aperçu d'impression d'une fiche\
QUAND le visiteur le consulte\
ALORS le nom de l'entreprise est présent\
ET le menu de l'application est absent

**Référence :** [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise), règle `RG-FICHE-16`

### US-49 : Afficher les résultats sous forme de tableau

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite afficher les résultats sous forme de tableau\
Afin de comparer plusieurs lignes d'un coup d'œil.

**Description**

- Le tableau contient les mêmes entreprises que les cartes.
- Le choix est gardé pour les prochaines recherches.

**Affichage**

- Le tableau a 6 colonnes : nom, SIREN, statut, ville, création et activité.
- Le bouton « Vue tableau » devient « Vue cartes ».

**Critères d'acceptation**

**Scénario 1 – Passer en tableau** (`US-49-S1`)

ÉTANT DONNÉ une recherche « paris » affichée en cartes\
QUAND le visiteur clique sur « Vue tableau »\
ALORS un tableau de 4 lignes et 6 colonnes remplace les cartes

**Scénario 2 – Choix gardé** (`US-49-S2`)

ÉTANT DONNÉ la vue tableau active\
QUAND le visiteur recharge la page\
ALORS les résultats s'affichent encore en tableau

**Scénario 3 – Revenir aux cartes** (`US-49-S3`)

ÉTANT DONNÉ la vue tableau active\
QUAND le visiteur clique sur « Vue cartes »\
ALORS les 4 cartes s'affichent

**Scénario 4 – Trier depuis le tableau** (`US-49-S4`)

ÉTANT DONNÉ la vue tableau des résultats de « paris »\
QUAND le visiteur clique sur l'en-tête « Nom »\
ALORS les lignes sont triées par nom

**Référence :** [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats), règle `RG-RES-05`

### US-50 : Consulter les statistiques de la page de résultats

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite consulter les statistiques de la page de résultats\
Afin de résumer les résultats.

**Description**

- Les statistiques portent sur les entreprises affichées, après le filtre local, et non sur le total.

**Affichage**

- 4 chiffres s'affichent : entreprises affichées, en activité, communes distinctes et effectif renseigné.

**Critères d'acceptation**

**Scénario 1 – Statistiques d'une recherche** (`US-50-S1`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « * »\
ALORS les statistiques indiquent 12 entreprises affichées, dont 10 en activité et 1 cessée

**Scénario 2 – Statistiques après un filtre local** (`US-50-S2`)

ÉTANT DONNÉ une recherche « paris » de 4 résultats\
QUAND le visiteur filtre les résultats avec « boulangerie »\
ALORS les statistiques indiquent 1 entreprise affichée

**Scénario 3 – Aucun résultat** (`US-50-S3`)

ÉTANT DONNÉ un visiteur sur la page Recherche\
QUAND il cherche « zzz »\
ALORS aucune statistique n'est affichée

**Référence :** [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats), règle `RG-RES-02`

### US-51 : Analyser les résultats avec des graphiques

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite analyser les résultats avec des graphiques\
Afin de comprendre le profil des entreprises trouvées.

**Description**

- L'analyse porte sur les premières pages de résultats, 4 au maximum.
- 5 graphiques sont produits : statut, catégorie, effectif, département et secteur.
- Un graphique montre 10 barres au maximum. Le reste est regroupé sous « Autres ».

**Détail des champs**

- **Pages analysées :** liste, de 1 à 4, 1 par défaut.

**Affichage**

- Sous chaque graphique, « Voir les données en tableau » donne les mêmes valeurs.

**Critères d'acceptation**

**Scénario 1 – Lancer une analyse** (`US-51-S1`)

ÉTANT DONNÉ une recherche « paris »\
QUAND le visiteur clique sur « Analyser », puis sur « Lancer l’analyse »\
ALORS 5 graphiques s'affichent\
ET « Analyse de 4 entreprise(s). » s'affiche

**Scénario 2 – Sans recherche** (`US-51-S2`)

ÉTANT DONNÉ la page Recherche, sans résultat\
QUAND le visiteur lance l'analyse\
ALORS « Lance d’abord une recherche. » s'affiche

**Scénario 3 – Plus de pages que de résultats** (`US-51-S3`)

ÉTANT DONNÉ une recherche « paris » d'une seule page\
QUAND le visiteur demande l'analyse de 4 pages\
ALORS « Analyse de 4 entreprise(s). » s'affiche, sans erreur

**Scénario 4 – Données en tableau** (`US-51-S4`)

ÉTANT DONNÉ une analyse terminée\
QUAND le visiteur ouvre « Voir les données en tableau » sous un graphique\
ALORS les valeurs du graphique s'affichent dans un tableau

**Référence :** [EF-ANA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-ana-01--analyser-la-répartition-des-résultats), règles `RG-ANA-01`, `RG-ANA-03`, `RG-ANA-04`

### US-52 : Effacer ses recherches récentes

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite effacer mes recherches récentes\
Afin de garder mes recherches privées.

**Description**

- L'effacement est immédiat, sans confirmation.
- Les recherches sauvegardées sont gardées.

**Affichage**

- Le bouton « Effacer » est en haut de la page « Historique ».

**Critères d'acceptation**

**Scénario 1 – Effacer l'historique** (`US-52-S1`)

ÉTANT DONNÉ 2 recherches dans l'historique\
QUAND le visiteur clique sur « Effacer »\
ALORS « Aucune recherche enregistrée. » s'affiche

**Scénario 2 – Recherches sauvegardées gardées** (`US-52-S2`)

ÉTANT DONNÉ 1 recherche récente et 1 recherche sauvegardée\
QUAND le visiteur clique sur « Effacer »\
ALORS la recherche sauvegardée est toujours affichée

**Référence :** [EF-HIST-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-01--retrouver-ses-recherches-récentes), règle `RG-HIST-04`

### US-53 : Consulter ses dernières recherches hors ligne

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite consulter mes dernières recherches hors ligne\
Afin de relire des résultats sans connexion.

**Description**

- Le site doit avoir été ouvert au moins une fois en ligne.
- Une recherche reste disponible 24 heures.
- Les recherches à proximité, les recherches par dirigeant et les suggestions ne sont jamais disponibles hors ligne.

**Affichage**

- Un bandeau signale l'absence de connexion.

**Critères d'acceptation**

**Scénario 1 – Relire une recherche** (`US-53-S1`)

ÉTANT DONNÉ une recherche faite en ligne il y a moins de 24 heures\
QUAND le visiteur coupe sa connexion et recharge la page\
ALORS les résultats s'affichent\
ET « Hors ligne : les dernières données consultées restent disponibles. » s'affiche

**Scénario 2 – Recherche jamais faite** (`US-53-S2`)

ÉTANT DONNÉ un visiteur hors ligne\
QUAND il lance une nouvelle recherche\
ALORS « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » s'affiche

**Scénario 3 – Recherche de plus de 24 heures** (`US-53-S3`)

ÉTANT DONNÉ une recherche faite en ligne il y a plus de 24 heures\
QUAND le visiteur coupe sa connexion et recharge la page\
ALORS « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » s'affiche

**Scénario 4 – Message du bandeau pour la proximité** (`US-53-S4`)

ÉTANT DONNÉ une recherche à proximité faite en ligne, puis une connexion coupée\
QUAND le visiteur recharge la page\
ALORS le bandeau n'annonce pas que ces données restent disponibles\
_Écart connu : EC-11_

**Référence :** [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne), règles `RG-PWA-01`, `RG-PWA-02`, `RG-PWA-03`

### US-54 : Installer l'application sur son appareil

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite installer l'application sur mon appareil\
Afin de l'ouvrir comme une application.

**Description**

- L'installation est proposée par le navigateur, s'il la permet.
- L'application installée s'ouvre dans sa propre fenêtre, sans barre d'adresse.

**Affichage**

- Elle a son propre nom et sa propre icône.

**Critères d'acceptation**

**Scénario 1 – Installation proposée** (`US-54-S1`)

ÉTANT DONNÉ un navigateur compatible, comme Chrome\
QUAND le visiteur ouvre l'application en ligne\
ALORS le navigateur reconnaît l'application comme installable

**Scénario 2 – Ouverture sans connexion** (`US-54-S2`)

ÉTANT DONNÉ une application déjà ouverte en ligne\
QUAND le visiteur la rouvre sans connexion\
ALORS l'accueil s'affiche

**Référence :** [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne)

### US-55 : Être averti d'une nouvelle version de l'application

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite être averti d'une nouvelle version de l'application\
Afin d'utiliser la dernière version.

**Description**

- La nouvelle version n'est pas imposée : elle s'applique quand le visiteur le demande.

**Affichage**

- Un bandeau affiche « Une nouvelle version est disponible. » avec le bouton « Recharger ».

**Critères d'acceptation**

**Scénario 1 – Nouvelle version disponible** (`US-55-S1`)

ÉTANT DONNÉ une application ouverte et une nouvelle version publiée\
QUAND le navigateur a téléchargé cette version\
ALORS « Une nouvelle version est disponible. » s'affiche

**Scénario 2 – Appliquer la nouvelle version** (`US-55-S2`)

ÉTANT DONNÉ le bandeau affiché\
QUAND le visiteur clique sur « Recharger »\
ALORS la page se recharge avec la nouvelle version

**Référence :** [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne), règle `RG-PWA-04`

### US-56 : Personnaliser l'affichage (thème, contraste, densité, animations, taille du texte)

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite personnaliser l'affichage (thème, contraste, densité, animations, taille du texte)\
Afin d'adapter l'écran à ma vue.

**Description**

- Chaque choix s'applique et s'enregistre aussitôt, sans validation.
- Une valeur enregistrée invalide est remplacée par la valeur de départ.

**Détail des champs**

- **Thème :** liste, « Système » par défaut, « Clair » ou « Sombre ».
- **Contraste :** « Normal » par défaut, ou « Renforcé ».
- **Densité :** « Confortable » par défaut, ou « Compacte ».
- **Animations :** « Système » par défaut, ou « Réduites ».
- **Taille du texte :** 100 % par défaut, 112 % ou 125 %.

**Affichage**

- Les réglages sont dans la fenêtre « Préférences d’affichage », ouverte avec ⚙. Le bouton ☾ change aussi le thème.

**Critères d'acceptation**

**Scénario 1 – Thème sombre** (`US-56-S1`)

ÉTANT DONNÉ la fenêtre des préférences ouverte\
QUAND le visiteur choisit le thème « Sombre »\
ALORS l'interface devient sombre aussitôt\
ET elle reste sombre après un rechargement

**Scénario 2 – Taille du texte** (`US-56-S2`)

ÉTANT DONNÉ la fenêtre des préférences ouverte\
QUAND le visiteur choisit 125 %\
ALORS les textes sont plus grands

**Scénario 3 – Bouton du thème** (`US-56-S3`)

ÉTANT DONNÉ l'interface en thème clair\
QUAND le visiteur clique sur ☾\
ALORS l'interface devient sombre

**Scénario 4 – Préférence invalide** (`US-56-S4`)

ÉTANT DONNÉ un thème inconnu enregistré dans le navigateur\
QUAND le visiteur ouvre l'application\
ALORS le thème « Système » s'applique

**Référence :** [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue), règle `RG-PREF-01`

### US-57 : Changer la langue de l'interface (français, anglais)

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite changer la langue de l'interface (français, anglais)\
Afin de lire l'application dans ma langue.

**Description**

- Le français est la langue de départ, même si le navigateur est dans une autre langue.
- Le choix est gardé dans le navigateur.
- Les données des entreprises ne sont pas traduites.

**Détail des champs**

- **Langue :** liste, « Par défaut (français) », « Français » ou « English ».

**Affichage**

- Le bouton EN ou FR du menu change la langue. Elle se choisit aussi dans les préférences et dans l'adresse (`lang=en`).

**Critères d'acceptation**

**Scénario 1 – Passer en anglais** (`US-57-S1`)

ÉTANT DONNÉ l'application en français\
QUAND le visiteur clique sur « EN »\
ALORS les textes de l'interface s'affichent en anglais\
ET ils restent en anglais après un rechargement

**Scénario 2 – Navigateur en anglais** (`US-57-S2`)

ÉTANT DONNÉ un navigateur en anglais, sans choix enregistré\
QUAND le visiteur ouvre l'application\
ALORS l'interface est en français

**Scénario 3 – Langue dans l'adresse** (`US-57-S3`)

ÉTANT DONNÉ un visiteur\
QUAND il ouvre l'application avec `lang=en`\
ALORS l'interface est en anglais

**Scénario 4 – Retour au français depuis une adresse en anglais** (`US-57-S4`)

ÉTANT DONNÉ l'application ouverte avec `lang=en`\
QUAND le visiteur clique sur « FR », puis recharge la page\
ALORS l'interface est en français\
_Écart connu : EC-06_

**Référence :** [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue), règles `RG-PREF-02`, `RG-PREF-03`

### US-58 : Utiliser des raccourcis clavier

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite utiliser des raccourcis clavier\
Afin d'aller plus vite.

**Description**

- `/` ouvre la recherche, `?` affiche l'aide, et `g` suivi d'une lettre ouvre une page, par exemple `g` puis `f` pour les favoris.
- Les raccourcis sont inactifs dans un champ, dans une fenêtre ouverte et avec Ctrl, Cmd ou Alt.

**Détail des champs**

- **Activer les raccourcis clavier à une touche :** case, cochée par défaut.

**Affichage**

- La liste des raccourcis s'affiche dans une fenêtre d'aide.

**Critères d'acceptation**

**Scénario 1 – Ouvrir les favoris** (`US-58-S1`)

ÉTANT DONNÉ un visiteur sur l'accueil, hors de tout champ\
QUAND il appuie sur `g`, puis sur `f`\
ALORS la page « Favoris » s'affiche

**Scénario 2 – Aller à la recherche** (`US-58-S2`)

ÉTANT DONNÉ un visiteur sur l'accueil\
QUAND il appuie sur `/`\
ALORS le champ de recherche devient l'élément actif

**Scénario 3 – Afficher l'aide** (`US-58-S3`)

ÉTANT DONNÉ un visiteur sur l'accueil\
QUAND il appuie sur `?`\
ALORS la fenêtre « Raccourcis clavier » s'ouvre

**Scénario 4 – Raccourci dans un champ** (`US-58-S4`)

ÉTANT DONNÉ le curseur dans le champ de recherche\
QUAND le visiteur tape `?`\
ALORS le caractère est saisi dans le champ, sans ouvrir l'aide

**Scénario 5 – Raccourcis désactivés** (`US-58-S5`)

ÉTANT DONNÉ les raccourcis désactivés dans les préférences\
QUAND le visiteur appuie sur `?`\
ALORS l'aide ne s'ouvre pas

**Référence :** [EF-PREF-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-02--utiliser-les-raccourcis-clavier), règles `RG-PREF-04`, `RG-PREF-05`, `RG-A11Y-04`

### US-59 : Lancer une recherche d'exemple depuis l'accueil

**Priorité :** P3

**Résumé**

En tant que nouveau visiteur,\
Je souhaite lancer une recherche d'exemple depuis l'accueil\
Afin de découvrir l'application sans savoir quoi chercher.

**Description**

- 4 exemples sont proposés : « La Poste », « Renault », « Université de Strasbourg » et « API Restauration ».
- Un exemple se lance sans aucun filtre et s'ajoute à l'historique s'il réussit.

**Affichage**

- Les exemples sont sur l'accueil. « Voir un exemple » en choisit un au hasard.

**Critères d'acceptation**

**Scénario 1 – Choisir un exemple** (`US-59-S1`)

ÉTANT DONNÉ un visiteur sur l'accueil\
QUAND il clique sur « La Poste »\
ALORS la page Recherche s'ouvre avec « La Poste » dans le champ\
ET la recherche est lancée

**Scénario 2 – Exemple au hasard** (`US-59-S2`)

ÉTANT DONNÉ un visiteur sur l'accueil\
QUAND il clique sur « Voir un exemple »\
ALORS la page Recherche s'ouvre avec un des 4 exemples

**Scénario 3 – API injoignable** (`US-59-S3`)

ÉTANT DONNÉ une API injoignable\
QUAND le visiteur clique sur « Renault »\
ALORS « Impossible de joindre l’API. Vérifie ta connexion puis réessaie. » s'affiche\
ET le bouton « Réessayer » est proposé

**Référence :** [EF-RECH-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-03--lancer-une-recherche-dexemple-depuis-laccueil), règles `RG-RECH-12`, `RG-RECH-13`

### US-60 : Vérifier l'état des API

**Priorité :** P3

**Résumé**

En tant que testeur,\
Je souhaite vérifier l'état des API\
Afin de savoir si un problème vient de l'API.

**Description**

- Le test interroge une fois chacune des 2 API : la recherche d'entreprises et les communes.

**Affichage**

- Chaque API affiche « OK » avec la durée de réponse, ou « Erreur » avec la raison.

**Critères d'acceptation**

**Scénario 1 – API disponibles** (`US-60-S1`)

ÉTANT DONNÉ la page « À propos » et des API qui répondent\
QUAND le testeur clique sur « Tester les API »\
ALORS les 2 API affichent « OK » avec une durée

**Scénario 2 – API en panne** (`US-60-S2`)

ÉTANT DONNÉ la page « À propos » et des API en erreur 500\
QUAND le testeur clique sur « Tester les API »\
ALORS « Erreur » s'affiche avec la raison

**Référence :** [EF-APROP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-01--connaître-la-version-et-létat-des-api), règle `RG-APROP-02`

### US-61 : Consulter la version et les nouveautés

**Priorité :** P3

**Résumé**

En tant que testeur,\
Je souhaite consulter la version et les nouveautés\
Afin de citer la bonne version dans une anomalie.

**Description**

- La version, la date de construction et le commit identifient la version en ligne.
- Si ces informations manquent, la page affiche la version de l'application et « — ».

**Affichage**

- La page « À propos » montre aussi les nouveautés, les sources et les licences.

**Critères d'acceptation**

**Scénario 1 – Consulter la version** (`US-61-S1`)

ÉTANT DONNÉ un testeur\
QUAND il ouvre « À propos »\
ALORS la version 2.3.0 s'affiche

**Scénario 2 – Nouveautés** (`US-61-S2`)

ÉTANT DONNÉ la page « À propos »\
QUAND le testeur lit « NOUVEAUTÉS »\
ALORS la liste des principales fonctions ajoutées s'affiche

**Scénario 3 – Informations de version absentes** (`US-61-S3`)

ÉTANT DONNÉ un fichier de version introuvable\
QUAND le testeur ouvre « À propos »\
ALORS la version 2.3.0 s'affiche\
ET le commit affiche « — »

**Référence :** [EF-APROP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-01--connaître-la-version-et-létat-des-api), règle `RG-APROP-01`

### US-67 : Comparer l'évolution financière de plusieurs entreprises

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite comparer l'évolution financière de plusieurs entreprises\
Afin de voir quelle entreprise progresse.

**Description**

- Le chiffre d'affaires et le résultat net ont chacun leur graphique et leur tableau.
- Une année non publiée laisse un trou dans la courbe et affiche « Non publié » dans le tableau.
- Les chiffres d'affaires peuvent être comparés en indice 100, si les entreprises ont une année en commun.

**Affichage**

- « Afficher l’évolution financière » est sous le tableau de comparaison, à partir de 2 entreprises.

**Critères d'acceptation**

**Scénario 1 – Afficher l'évolution** (`US-67-S1`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » et « HOLDING ASSERTION » comparées\
QUAND le visiteur clique sur « Afficher l’évolution financière »\
ALORS 2 graphiques couvrent les années 2021 à 2023\
ET l'année 2021 de « HOLDING ASSERTION » affiche « Non publié »

**Scénario 2 – Un seul exercice publié** (`US-67-S2`)

ÉTANT DONNÉ « RESTAURANT LE FLAKY » et « ANCIENNE FABRIQUE DE BUGS » comparées\
QUAND le visiteur affiche l'évolution financière\
ALORS « Un seul exercice est publié par entreprise : les valeurs s’affichent, mais il n’y a pas d’évolution à tracer. » s'affiche

**Scénario 3 – Aucune donnée** (`US-67-S3`)

ÉTANT DONNÉ « ATELIER PLAYWRIGHT » et « ÉCOLE DES TESTEURS » comparées, sans comptes publiés\
QUAND le visiteur affiche l'évolution financière\
ALORS « Aucune donnée financière publiée pour ces entreprises. » s'affiche

**Scénario 4 – Indice 100** (`US-67-S4`)

ÉTANT DONNÉ l'évolution de « BOULANGERIE DES TESTS » et « HOLDING ASSERTION » affichée\
QUAND le visiteur coche « Comparer les chiffres d’affaires en indice 100 »\
ALORS les 2 courbes valent 100 en 2022, première année commune\
ET le tableau garde les montants en euros

**Scénario 5 – API en panne** (`US-67-S5`)

ÉTANT DONNÉ 2 entreprises gardées dans la comparaison, et une API en panne à l'ouverture de l'application\
QUAND le visiteur affiche l'évolution financière\
ALORS le message d'erreur s'affiche avec le bouton « Réessayer »

**Référence :** [EF-COMP-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-02--comparer-lévolution-financière), règles `RG-COMP-05`, `RG-COMP-06`, `RG-COMP-07`

### US-68 : Ajouter plusieurs entreprises aux favoris en une fois

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite ajouter plusieurs entreprises aux favoris en une fois\
Afin de gagner du temps.

**Description**

- Les entreprises se cochent dans les cartes ou dans le tableau.
- « Tout sélectionner » porte sur les entreprises visibles après le filtre local.
- La limite de 100 favoris s'applique.
- La sélection est vidée après l'ajout, à chaque nouvelle recherche et au changement de page.

**Détail des champs**

- **Sélection :** une case par entreprise, non cochée par défaut.

**Affichage**

- Un compteur indique le nombre d'entreprises sélectionnées.

**Critères d'acceptation**

**Scénario 1 – Ajouter toute la page** (`US-68-S1`)

ÉTANT DONNÉ une recherche « paris » de 4 résultats\
QUAND le visiteur clique sur « Tout sélectionner », puis sur « Ajouter aux favoris »\
ALORS « 4 ajoutées aux favoris. » s'affiche

**Scénario 2 – Entreprise déjà en favori** (`US-68-S2`)

ÉTANT DONNÉ « BOULANGERIE DES TESTS » en favori, sélectionnée avec « RESTAURANT LE FLAKY »\
QUAND le visiteur clique sur « Ajouter aux favoris »\
ALORS « 1 ajoutée aux favoris. 1 déjà présente. » s'affiche

**Scénario 3 – Limite atteinte** (`US-68-S3`)

ÉTANT DONNÉ 99 favoris et 3 autres entreprises sélectionnées\
QUAND le visiteur clique sur « Ajouter aux favoris »\
ALORS « 1 ajoutée aux favoris. 2 refusées : limite de 100 favoris. » s'affiche

**Scénario 4 – Sélection avec un filtre local** (`US-68-S4`)

ÉTANT DONNÉ une recherche « paris » avec le filtre local « flaky »\
QUAND le visiteur clique sur « Tout sélectionner »\
ALORS « 1 sélectionnée » s'affiche

**Scénario 5 – Sélection vidée** (`US-68-S5`)

ÉTANT DONNÉ 2 entreprises sélectionnées\
QUAND le visiteur lance une nouvelle recherche\
ALORS aucune entreprise n'est sélectionnée

**Référence :** [EF-RES-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-05--ajouter-plusieurs-résultats-aux-favoris), règles `RG-RES-28`, `RG-RES-29`, `RG-RES-30`

### US-76 : Consulter une déclaration d'accessibilité

**Priorité :** P3

**Résumé**

En tant que visiteur,\
Je souhaite consulter une déclaration d'accessibilité\
Afin de savoir ce qui est accessible et de signaler un problème.

**Description**

- La déclaration est volontaire. Elle indique que l'application n'a pas été auditée et ne revendique aucune conformité.
- Elle présente ce qui a été vérifié, 4 limites connues et ce qui reste à vérifier.

**Affichage**

- Le lien « Accessibilité : non auditée » est dans le pied de page de toutes les pages.

**Critères d'acceptation**

**Scénario 1 – Ouvrir la déclaration** (`US-76-S1`)

ÉTANT DONNÉ un visiteur sur l'accueil\
QUAND il clique sur « Accessibilité : non auditée »\
ALORS la déclaration s'affiche avec l'état « Non auditée »

**Scénario 2 – Limites connues** (`US-76-S2`)

ÉTANT DONNÉ la déclaration affichée\
QUAND le visiteur lit « LIMITES CONNUES »\
ALORS 4 limites sont décrites

**Scénario 3 – Signaler un problème** (`US-76-S3`)

ÉTANT DONNÉ la déclaration affichée\
QUAND le visiteur clique sur « Signaler une anomalie »\
ALORS la fenêtre du ticket prérempli s'ouvre

**Référence :** [EF-A11Y-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-04--consulter-la-déclaration-daccessibilité), règles `RG-A11Y-14`, `RG-A11Y-15`, `RG-A11Y-16`

## Récapitulatif

| Priorité | User stories | Scénarios |
|---|---|---|
| P1 | 8 | 46 |
| P2 | 34 | 147 |
| P3 | 29 | 101 |
| **Total** | **71** | **294** |

| User story | Priorité | Scénarios | Spécification | Règles | Écarts connus |
|---|---|---|---|---|---|
| US-01 | P1 | 6 | [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise) | `RG-RECH-01`, `RG-RECH-03`, `RG-RECH-07`, `RG-RECH-08` | — |
| US-02 | P1 | 4 | [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise) | `RG-RECH-01`, `RG-RECH-02`, `RG-RECH-06` | — |
| US-03 | P1 | 5 | [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats) | `RG-RES-01`, `RG-RES-03`, `RG-RES-04` | EC-07 |
| US-04 | P1 | 6 | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) | `RG-FICHE-01`, `RG-FICHE-02`, `RG-RGPD-08` | — |
| US-05 | P1 | 6 | [EF-RES-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-03--parcourir-les-pages) | `RG-RES-10`, `RG-RES-11`, `RG-RES-12`, `RG-FILT-14` | — |
| US-06 | P1 | 7 | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) | `RG-FILT-01`, `RG-FILT-02`, `RG-FILT-04`, `RG-FILT-05`, `RG-FILT-15` | EC-05 |
| US-07 | P1 | 6 | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) | `RG-FILT-03`, `RG-FILT-12`, `RG-FILT-13` | — |
| US-08 | P1 | 6 | [Section 5.1](specs/SPECIFICATIONS_FONCTIONNELLES.md#51-états-et-erreurs) | `RG-RES-16`, `RG-RES-17`, `RG-RES-18` | — |
| US-09 | P2 | 4 | [EF-FILT-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-02--voir-et-retirer-les-filtres-actifs) | `RG-FILT-16`, `RG-FILT-17` | — |
| US-10 | P2 | 6 | [EF-RECH-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-02--obtenir-des-suggestions-dentreprises) | `RG-RECH-09`, `RG-RECH-10`, `RG-RECH-11` | — |
| US-11 | P2 | 4 | [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise) | `RG-RECH-02`, `RG-RECH-04` | — |
| US-12 | P2 | 5 | [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée) | `RG-RES-05`, `RG-RES-06`, `RG-RES-07` | EC-12 |
| US-13 | P2 | 4 | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) | `RG-FILT-06`, `RG-FILT-12`, `RG-FILT-13` | — |
| US-14 | P2 | 5 | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) | `RG-FILT-07`, `RG-FILT-08`, `RG-FILT-09`, `RG-FILT-10` | — |
| US-15 | P2 | 4 | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) | `RG-FILT-11`, `RG-HIST-03`, `RG-RES-14` | — |
| US-16 | P2 | 4 | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) | `RG-FICHE-04`, `RG-FICHE-05` | — |
| US-17 | P2 | 4 | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) | `RG-FICHE-06`, `RG-FICHE-07`, `RG-FICHE-08` | EC-03 |
| US-18 | P2 | 4 | [EF-FICHE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-02--consulter-les-établissements) | `RG-FICHE-09` à `RG-FICHE-13` | — |
| US-19 | P2 | 5 | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--ajouter-et-retirer-un-favori) | `RG-FAV-01`, `RG-FAV-04`, `RG-A11Y-09` | — |
| US-20 | P2 | 3 | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--ajouter-et-retirer-un-favori) | `RG-FAV-02`, `RG-FAV-03`, `RG-RES-20` | — |
| US-21 | P2 | 4 | [EF-FAV-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-02--organiser-ses-favoris) | `RG-FAV-05`, `RG-FAV-06` | — |
| US-22 | P2 | 5 | [EF-FAV-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-02--organiser-ses-favoris) | `RG-FAV-07`, `RG-FAV-08` | — |
| US-23 | P2 | 6 | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) | `RG-COMP-01`, `RG-COMP-02` | — |
| US-24 | P2 | 4 | [EF-HIST-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-01--retrouver-ses-recherches-récentes) | `RG-HIST-01`, `RG-HIST-02`, `RG-HIST-03` | — |
| US-25 | P2 | 6 | [EF-HIST-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-02--sauvegarder-une-recherche) | `RG-HIST-05`, `RG-HIST-06` | — |
| US-26 | P2 | 4 | [EF-RES-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-04--partager-une-recherche) | `RG-RES-13`, `RG-RES-14`, `RG-RES-15` | — |
| US-27 | P2 | 5 | [EF-EXP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-exp-01--exporter-des-entreprises) | `RG-EXP-01`, `RG-EXP-03`, `RG-EXP-04`, `RG-EXP-05` | — |
| US-28 | P2 | 7 | [EF-EXP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-exp-01--exporter-des-entreprises) | `RG-EXP-02`, `RG-EXP-06`, `RG-EXP-03` | EC-10 |
| US-29 | P2 | 3 | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données) | `RG-RGPD-01`, `RG-RGPD-02` | — |
| US-30 | P2 | 5 | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données) | `RG-RGPD-03`, `RG-RGPD-04`, `RG-RGPD-05`, `RG-FAV-21` | — |
| US-31 | P2 | 3 | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles) | `RG-RGPD-06` | — |
| US-32 | P2 | 4 | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles) | `RG-RGPD-07` à `RG-RGPD-10` | — |
| US-33 | P2 | 3 | [Section 7](specs/SPECIFICATIONS_FONCTIONNELLES.md#7-confidentialité) | `RG-RES-19` | — |
| US-34 | P2 | 5 | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--simuler-des-situations-difficiles) | `RG-QA-01`, `RG-QA-03` | — |
| US-35 | P2 | 3 | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--simuler-des-situations-difficiles) | `RG-QA-02`, `RG-QA-04` | — |
| US-62 | P2 | 4 | [EF-FICHE-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-03--consulter-la-réponse-de-lapi) | `RG-FICHE-14`, `RG-FICHE-15`, `RG-FICHE-16` | — |
| US-63 | P2 | 4 | [EF-QA-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-02--suivre-des-exercices-qa) | `RG-QA-05`, `RG-QA-06`, `RG-QA-07` | — |
| US-64 | P2 | 4 | [EF-APROP-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-02--signaler-une-anomalie) | `RG-APROP-03`, `RG-APROP-04`, `RG-APROP-05` | — |
| US-65 | P2 | 4 | [EF-FAV-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-05--annuler-une-suppression) | `RG-FAV-18`, `RG-FAV-19`, `RG-FAV-20`, `RG-FAV-21` | — |
| US-72 | P2 | 5 | [EF-A11Y-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-01--utiliser-lapplication-au-clavier) | `RG-A11Y-01` à `RG-A11Y-05` | — |
| US-73 | P2 | 4 | [EF-A11Y-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-02--comprendre-lapplication-avec-un-lecteur-décran) | `RG-A11Y-06` à `RG-A11Y-10` | — |
| US-74 | P2 | 3 | [EF-A11Y-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-03--lire-les-textes-avec-un-contraste-suffisant) | `RG-A11Y-11`, `RG-A11Y-12`, `RG-A11Y-13` | — |
| US-36 | P3 | 5 | [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point) | `RG-PROX-01`, `RG-PROX-02`, `RG-PROX-04`, `RG-PROX-06` | — |
| US-37 | P3 | 4 | [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point) | `RG-PROX-03` | — |
| US-38 | P3 | 2 | [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point) | — | — |
| US-39 | P3 | 4 | [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée) | `RG-RES-06`, `RG-RES-08`, `RG-RES-09` | EC-04 |
| US-40 | P3 | 4 | [EF-FAV-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-04--suivre-les-changements-dun-favori) | `RG-FAV-14`, `RG-FAV-15`, `RG-FAV-16` | EC-17 |
| US-41 | P3 | 7 | [EF-FAV-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-03--exporter-et-importer-ses-favoris) | `RG-FAV-09` à `RG-FAV-13` | EC-08 |
| US-42 | P3 | 2 | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) | `RG-COMP-02` | — |
| US-43 | P3 | 3 | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) | `RG-COMP-07` | — |
| US-44 | P3 | 5 | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) | `RG-COMP-03`, `RG-COMP-04` | — |
| US-45 | P3 | 3 | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) | `RG-FICHE-03` | — |
| US-46 | P3 | 2 | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) | — | — |
| US-47 | P3 | 3 | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) | `RG-FICHE-06` | — |
| US-48 | P3 | 2 | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) | `RG-FICHE-16` | — |
| US-49 | P3 | 4 | [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats) | `RG-RES-05` | — |
| US-50 | P3 | 3 | [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats) | `RG-RES-02` | — |
| US-51 | P3 | 4 | [EF-ANA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-ana-01--analyser-la-répartition-des-résultats) | `RG-ANA-01`, `RG-ANA-03`, `RG-ANA-04` | — |
| US-52 | P3 | 2 | [EF-HIST-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-01--retrouver-ses-recherches-récentes) | `RG-HIST-04` | — |
| US-53 | P3 | 4 | [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne) | `RG-PWA-01`, `RG-PWA-02`, `RG-PWA-03` | EC-11 |
| US-54 | P3 | 2 | [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne) | — | — |
| US-55 | P3 | 2 | [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne) | `RG-PWA-04` | — |
| US-56 | P3 | 4 | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue) | `RG-PREF-01` | — |
| US-57 | P3 | 4 | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue) | `RG-PREF-02`, `RG-PREF-03` | EC-06 |
| US-58 | P3 | 5 | [EF-PREF-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-02--utiliser-les-raccourcis-clavier) | `RG-PREF-04`, `RG-PREF-05`, `RG-A11Y-04` | — |
| US-59 | P3 | 3 | [EF-RECH-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-03--lancer-une-recherche-dexemple-depuis-laccueil) | `RG-RECH-12`, `RG-RECH-13` | — |
| US-60 | P3 | 2 | [EF-APROP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-01--connaître-la-version-et-létat-des-api) | `RG-APROP-02` | — |
| US-61 | P3 | 3 | [EF-APROP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-01--connaître-la-version-et-létat-des-api) | `RG-APROP-01` | — |
| US-67 | P3 | 5 | [EF-COMP-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-02--comparer-lévolution-financière) | `RG-COMP-05`, `RG-COMP-06`, `RG-COMP-07` | — |
| US-68 | P3 | 5 | [EF-RES-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-05--ajouter-plusieurs-résultats-aux-favoris) | `RG-RES-28`, `RG-RES-29`, `RG-RES-30` | — |
| US-76 | P3 | 3 | [EF-A11Y-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-04--consulter-la-déclaration-daccessibilité) | `RG-A11Y-14`, `RG-A11Y-15`, `RG-A11Y-16` | — |
