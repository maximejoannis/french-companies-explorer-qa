# Product Backlog : French Companies Explorer

Liste dynamique et priorisée des fonctionnalités du produit. L'ordre va du plus au moins prioritaire.

- **Version de référence :** 2.1.2
- **Priorités :** Must (essentiel), Should (important), Could (confort), Won't (pas pour l'instant)
- **Statuts :** À faire, En cours, Livrée
- **Détail de chaque fonctionnalité :** [spécifications fonctionnelles](specs/SPECIFICATIONS_FONCTIONNELLES.md)

## Must : l'essentiel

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

## Should : important

| ID | User story | Statut | Spécification |
|---|---|---|---|
| US-09 | Réaliser une recherche avancée (forme juridique, labels, chiffre d'affaires, résultat net, dirigeant) | Livrée | [EF-FILT-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-01--filtrer-une-recherche) |
| US-10 | Voir et retirer les filtres actifs | Livrée | [EF-FILT-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-filt-02--voir-et-retirer-les-filtres-actifs) |
| US-11 | Trier les résultats | Livrée | [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée) |
| US-12 | Filtrer les entreprises de la page affichée | Livrée | [EF-RES-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-02--trier-et-filtrer-la-page-affichée) |
| US-13 | Obtenir des suggestions pendant la saisie | Livrée | [EF-RECH-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-02--obtenir-des-suggestions-dentreprises) |
| US-14 | Consulter les finances d'une entreprise | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-15 | Consulter les dirigeants d'une entreprise | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-16 | Consulter les établissements d'une entreprise | Livrée | [EF-FICHE-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-02--consulter-les-établissements) |
| US-17 | Mettre une entreprise en favoris | Livrée | [EF-FAV-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-01--ajouter-et-retirer-un-favori) |
| US-18 | Ajouter des notes et des tags à un favori | Livrée | [EF-FAV-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-02--organiser-ses-favoris) |
| US-19 | Comparer jusqu'à trois entreprises | Livrée | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) |
| US-20 | Consulter et relancer ses recherches récentes | Livrée | [EF-HIST-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-01--retrouver-ses-recherches-récentes) |
| US-21 | Sauvegarder une recherche | Livrée | [EF-HIST-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-hist-02--sauvegarder-une-recherche) |
| US-22 | Partager une recherche par un lien | Livrée | [EF-RES-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-04--partager-une-recherche) |
| US-23 | Exporter des entreprises en CSV ou JSON | Livrée | [EF-EXP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-exp-01--exporter-des-entreprises) |
| US-24 | Consulter et exporter ses données personnelles | Livrée | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données) |
| US-25 | Effacer ses données personnelles | Livrée | [EF-RGPD-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-01--consulter-exporter-et-effacer-ses-données) |
| US-26 | Régler la conservation et la minimisation de ses données | Livrée | [EF-RGPD-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rgpd-02--limiter-la-conservation-et-les-données-personnelles) |
| US-27 | Simuler des erreurs et utiliser des données fictives avec le Labo QA | Livrée | [EF-QA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-qa-01--simuler-des-situations-difficiles) |

## Could : confort

| ID | User story | Statut | Spécification |
|---|---|---|---|
| US-28 | Rechercher des entreprises à proximité | Livrée | [EF-PROX-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-prox-01--chercher-autour-dun-point) |
| US-29 | Suivre les changements d'une entreprise en favoris | Livrée | [EF-FAV-04](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-04--suivre-les-changements-dun-favori) |
| US-30 | Exporter et importer ses favoris | Livrée | [EF-FAV-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fav-03--exporter-et-importer-ses-favoris) |
| US-31 | Partager une comparaison par un lien | Livrée | [EF-COMP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-comp-01--comparer-des-entreprises) |
| US-32 | Afficher les résultats sous forme de tableau | Livrée | [EF-RES-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-res-01--consulter-les-résultats) |
| US-33 | Analyser les résultats avec des graphiques | Livrée | [EF-ANA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-ana-01--analyser-la-répartition-des-résultats) |
| US-34 | Imprimer une fiche entreprise ou l'enregistrer en PDF | Livrée | [EF-FICHE-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-fiche-01--consulter-la-fiche-dune-entreprise) |
| US-35 | Personnaliser l'affichage (thème, contraste, taille du texte) | Livrée | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue) |
| US-36 | Changer la langue de l'interface (français, anglais) | Livrée | [EF-PREF-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-01--adapter-laffichage-et-la-langue) |
| US-37 | Utiliser des raccourcis clavier | Livrée | [EF-PREF-02](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pref-02--utiliser-les-raccourcis-clavier) |
| US-38 | Installer l'application et la consulter hors ligne | Livrée | [EF-PWA-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-pwa-01--installer-lapplication-et-lutiliser-hors-ligne) |
| US-39 | Lancer une recherche d'exemple depuis l'accueil | Livrée | [EF-RECH-03](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-rech-03--lancer-une-recherche-dexemple-depuis-laccueil) |
| US-40 | Consulter la version et l'état des API | Livrée | [EF-APROP-01](specs/SPECIFICATIONS_FONCTIONNELLES.md#ef-aprop-01--connaître-la-version-et-létat-des-api) |

## À venir

Ajouter ici les prochaines user stories, à partir de US-41, avec leur priorité et le statut « À faire ».
