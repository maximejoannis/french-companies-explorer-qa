# Product Backlog : French Companies Explorer

Liste dynamique et priorisée de ce que l'utilisateur peut faire avec le produit, et des évolutions proposées.

- **Version de référence :** 2.3.0
- **Date :** 27/12/2026

## Légende

| Priorité | Signification |
|---|---|
| **P1** | Indispensable : sans elle, l'utilisateur ne peut plus trouver ni consulter une entreprise |
| **P2** | Importante : elle sert un usage régulier, l'entraînement QA ou la protection des données |
| **P3** | Confort : le produit reste complet et utile sans elle |

| Statut | Signification |
|---|---|
| Livrée | La fonctionnalité existe dans l'application |
| Proposée | Idée à valider par le Product Owner (section « Évolutions proposées, à valider ») |
| À faire | Évolution validée par le Product Owner, pas encore commencée |
| En cours | Évolution validée, en cours de réalisation |

Dans chaque priorité, les fonctionnalités livrées vont de la plus à la moins importante, puis viennent les évolutions à faire. Un numéro ne change jamais, même si la priorité change.

## Synthèse

| Priorité | Livrées | À faire | Proposées |
|---|---|---|---|
| P1 | 8 | 0 | 0 |
| P2 | 34 | 0 | 0 |
| P3 | 29 | 0 | 2 |
| **Total** | **71** | **0** | **2** |

## P1 : indispensable

| ID | User story | Statut | Spécification |
|---|---|---|---|
| US-01 | Réaliser une recherche simple par nom ou mot-clé | Livrée | [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise) |
| US-02 | Rechercher une entreprise par SIREN ou SIRET | Livrée | [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise) |
| US-03 | Consulter la liste des résultats | Livrée | [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats) |
| US-04 | Consulter la fiche d'une entreprise | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-05 | Parcourir les pages de résultats | Livrée | [EF-RES-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-03--parcourir-les-pages) |
| US-06 | Filtrer les résultats par localisation (commune, code postal, département, région) | Livrée | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) |
| US-07 | Filtrer les résultats par activité, état et taille d'entreprise | Livrée | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) |
| US-08 | Être informé d'une erreur et relancer la recherche | Livrée | [Section 5.1](specs/SPECIFICATIONS_FONCTIONNELLES.md#51-états-et-erreurs) |

## P2 : importante

| ID | User story | Statut | Spécification |
|---|---|---|---|
| US-09 | Voir et retirer les filtres actifs | Livrée | [EF-FILT-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-02--voir-et-retirer-les-filtres-actifs) |
| US-10 | Obtenir des suggestions pendant la saisie | Livrée | [EF-RECH-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-02--obtenir-des-suggestions-dentreprises) |
| US-11 | Être alerté d'un numéro SIREN ou SIRET mal saisi | Livrée | [EF-RECH-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-01--rechercher-une-entreprise) |
| US-12 | Trier les résultats | Livrée | [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée) |
| US-13 | Filtrer les résultats par forme juridique et par label | Livrée | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) |
| US-14 | Filtrer les résultats par chiffre d'affaires et résultat net | Livrée | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) |
| US-15 | Rechercher les entreprises d'un dirigeant | Livrée | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) |
| US-16 | Consulter les finances d'une entreprise | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-17 | Consulter les dirigeants d'une entreprise | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-18 | Consulter les établissements d'une entreprise | Livrée | [EF-FICHE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-02--consulter-les-établissements) |
| US-19 | Ajouter une entreprise à ses favoris | Livrée | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--ajouter-et-retirer-un-favori) |
| US-20 | Retirer un ou tous ses favoris | Livrée | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--ajouter-et-retirer-un-favori) |
| US-21 | Ajouter des notes et des tags à un favori | Livrée | [EF-FAV-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-02--organiser-ses-favoris) |
| US-22 | Rechercher, trier et filtrer ses favoris | Livrée | [EF-FAV-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-02--organiser-ses-favoris) |
| US-23 | Comparer jusqu'à trois entreprises | Livrée | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) |
| US-24 | Consulter et relancer ses recherches récentes | Livrée | [EF-HIST-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-01--retrouver-ses-recherches-récentes) |
| US-25 | Sauvegarder, relancer et supprimer une recherche | Livrée | [EF-HIST-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-02--sauvegarder-une-recherche) |
| US-26 | Partager une recherche par un lien | Livrée | [EF-RES-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-04--partager-une-recherche) |
| US-27 | Exporter des entreprises en CSV ou JSON | Livrée | [EF-EXP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-exp-01--exporter-des-entreprises) |
| US-28 | Choisir les colonnes et les entreprises à exporter | Livrée | [EF-EXP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-exp-01--exporter-des-entreprises) |
| US-29 | Consulter et exporter les données enregistrées dans son navigateur | Livrée | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données) |
| US-30 | Effacer tout ou partie de ses données | Livrée | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données) |
| US-31 | Choisir la durée de conservation de son historique | Livrée | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles) |
| US-32 | Choisir d'enregistrer ou non le nom des entrepreneurs individuels | Livrée | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles) |
| US-33 | S'informer sur l'usage de ses données et sur ses droits | Livrée | [Section 7](specs/SPECIFICATIONS_FONCTIONNELLES.md#7-confidentialité) |
| US-34 | Simuler des erreurs et des lenteurs avec le Labo QA | Livrée | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--simuler-des-situations-difficiles) |
| US-35 | Utiliser des données fictives stables avec le Labo QA | Livrée | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--simuler-des-situations-difficiles) |
| US-62 | Consulter la réponse brute de l'API pour une entreprise | Livrée | [EF-FICHE-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-03--consulter-la-réponse-de-lapi) |
| US-63 | Suivre des exercices QA guidés dans l'application | Livrée | [EF-QA-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-02--suivre-des-exercices-qa) |
| US-64 | Signaler une anomalie avec un ticket prérempli | Livrée | [EF-APROP-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-02--signaler-une-anomalie) |
| US-65 | Annuler la suppression d'un favori | Livrée | [EF-FAV-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-05--annuler-une-suppression) |
| US-72 | Utiliser toute l'application au clavier, sans souris | Livrée | [EF-A11Y-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-01--utiliser-lapplication-au-clavier) |
| US-73 | Comprendre les pages, résultats et messages avec un lecteur d'écran | Livrée | [EF-A11Y-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-02--comprendre-lapplication-avec-un-lecteur-décran) |
| US-74 | Lire tous les textes avec un contraste suffisant, en thème clair et sombre | Livrée | [EF-A11Y-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-03--lire-les-textes-avec-un-contraste-suffisant) |

## P3 : confort

| ID | User story | Statut | Spécification |
|---|---|---|---|
| US-36 | Rechercher des entreprises autour d'une commune | Livrée | [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point) |
| US-37 | Rechercher des entreprises autour de sa position | Livrée | [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point) |
| US-38 | Situer une entreprise proche sur OpenStreetMap | Livrée | [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point) |
| US-39 | Filtrer les entreprises de la page affichée | Livrée | [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée) |
| US-40 | Suivre les changements d'une entreprise en favoris | Livrée | [EF-FAV-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-04--suivre-les-changements-dun-favori) |
| US-41 | Exporter et importer ses favoris | Livrée | [EF-FAV-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-03--exporter-et-importer-ses-favoris) |
| US-42 | N'afficher que les différences entre les entreprises comparées | Livrée | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) |
| US-43 | Changer l'ordre des entreprises comparées | Livrée | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) |
| US-44 | Partager une comparaison par un lien | Livrée | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) |
| US-45 | Copier le SIREN ou le numéro de TVA d'une entreprise | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-46 | Ouvrir une entreprise sur l'Annuaire des Entreprises | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-47 | Ouvrir la fiche d'une société dirigeante | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-48 | Imprimer une fiche entreprise ou l'enregistrer en PDF | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-49 | Afficher les résultats sous forme de tableau | Livrée | [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats) |
| US-50 | Consulter les statistiques de la page de résultats | Livrée | [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats) |
| US-51 | Analyser les résultats avec des graphiques | Livrée | [EF-ANA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-ana-01--analyser-la-répartition-des-résultats) |
| US-52 | Effacer ses recherches récentes | Livrée | [EF-HIST-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-01--retrouver-ses-recherches-récentes) |
| US-53 | Consulter ses dernières recherches hors ligne | Livrée | [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne) |
| US-54 | Installer l'application sur son appareil | Livrée | [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne) |
| US-55 | Être averti d'une nouvelle version de l'application | Livrée | [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne) |
| US-56 | Personnaliser l'affichage (thème, contraste, densité, animations, taille du texte) | Livrée | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue) |
| US-57 | Changer la langue de l'interface (français, anglais) | Livrée | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue) |
| US-58 | Utiliser des raccourcis clavier | Livrée | [EF-PREF-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-02--utiliser-les-raccourcis-clavier) |
| US-59 | Lancer une recherche d'exemple depuis l'accueil | Livrée | [EF-RECH-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-03--lancer-une-recherche-dexemple-depuis-laccueil) |
| US-60 | Vérifier l'état des API | Livrée | [EF-APROP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-01--connaître-la-version-et-létat-des-api) |
| US-61 | Consulter la version et les nouveautés | Livrée | [EF-APROP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-01--connaître-la-version-et-létat-des-api) |
| US-67 | Comparer l'évolution financière de plusieurs entreprises | Livrée | [EF-COMP-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-02--comparer-lévolution-financière) |
| US-68 | Ajouter plusieurs entreprises aux favoris en une fois | Livrée | [EF-RES-05](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-05--ajouter-plusieurs-résultats-aux-favoris) |
| US-76 | Consulter une déclaration d'accessibilité | Livrée | [EF-A11Y-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-a11y-04--consulter-la-déclaration-daccessibilité) |

## Évolutions proposées, à valider

Ces idées n'existent pas dans l'application et n'ont pas été retenues à ce stade.

| ID | User story | Priorité suggérée | Pourquoi | Faisabilité |
|---|---|---|---|---|
| US-70 | Retrouver ses favoris sur un autre appareil | P3 | Évite l'export et l'import manuels d'un fichier | Demande un serveur |
| US-71 | Recevoir une notification quand un favori change | P3 | Évite d'actualiser ses favoris à la main | Demande un serveur |
