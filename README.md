# Olympic Games App

Application Angular qui présente des statistiques olympiques par pays : un tableau de bord général et une page de détail avec les participations, les médailles et les athlètes.

Les données de démonstration sont chargées depuis `src/assets/mock/olympic.json`. Le chargement et le calcul des statistiques sont centralisés dans `OlympicService`, afin de pouvoir remplacer ultérieurement le fichier local par une API.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Technologies et prérequis](#technologies-et-prérequis)
- [Installation et lancement](#installation-et-lancement)
- [Tests](#tests)
- [Navigation et gestion des erreurs](#navigation-et-gestion-des-erreurs)
- [Responsive et vérifications manuelles](#responsive-et-vérifications-manuelles)
- [Structure du projet](#structure-du-projet)
- [Architecture](#architecture)

## Fonctionnalités

- Tableau de bord présentant le nombre de pays, le nombre d’éditions olympiques et les médailles par pays.
- Graphique circulaire interactif : sélectionner un pays ouvre sa page de détail.
- Page de détail présentant le nombre de participations, le total de médailles, le nombre d’athlètes et l’évolution des médailles par édition.
- Liens de navigation entre la page d’accueil et les pages pays.
- Messages destinés à l’utilisateur lorsque les données ne peuvent pas être chargées.
- Page dédiée aux URL et pays introuvables.

## Technologies et prérequis

- Node.js compatible avec Angular 18 (par exemple Node 18.19.1+ ou Node 20.11.1+).
- npm, installé avec Node.js.
- Mozilla Firefox installé pour exécuter les tests avec le lanceur `FirefoxHeadless`.

Le projet utilise Angular 18, TypeScript, RxJS, Chart.js, Jasmine et Karma. Angular CLI est inclus dans les dépendances du projet : il n’est pas nécessaire de l’installer globalement.

## Installation et lancement

Depuis la racine du dépôt :

```bash
npm ci
npx ng serve
```

Ouvrir ensuite [http://localhost:4200](http://localhost:4200).

`npm start` lance la même commande (`ng serve`), via le script défini dans `package.json`.

Pour créer une version de production :

```bash
npm run build
```

Les fichiers générés se trouvent dans `dist/`.

## Tests

Lancer les tests unitaires avec :

```bash
npm test -- --watch=false
```

La commande `test` de `package.json` utilise Angular CLI et Karma avec Firefox en mode sans interface graphique. Les tests couvrent notamment les calculs du service, les données vides, les pays inconnus et les erreurs HTTP/réseau simulées.

## Navigation et gestion des erreurs

Les routes de l’application sont déclarées dans `src/app/app-routing.module.ts` :

| URL | Page |
| --- | --- |
| `/` | Tableau de bord |
| `/country/:countryName` | Détail du pays demandé |
| `/not-found` | Page introuvable |
| Toute autre URL | Page introuvable |

Une URL inconnue ou un pays absent des données mène à la page « Page introuvable ». Une erreur de chargement ou des données absentes ne sont pas assimilées à une page introuvable : l’application affiche un message explicatif sur la page concernée, sans exposer le détail technique de l’erreur.

## Responsive et vérifications manuelles

Les composants de graphique s’adaptent à la largeur disponible et sont centrés, avec une largeur maximale sur les grands écrans. La hauteur du graphique linéaire est également bornée pour rester lisible sur mobile.

Vérifications manuelles réalisées dans le navigateur, sur desktop et mobile :

- [x] La page d’accueil et le graphique circulaire restent lisibles sur desktop et mobile.
- [x] Les liens et le clic sur un pays ouvrent la bonne page de détail.
- [x] Les statistiques et le graphique linéaire du pays restent lisibles sur desktop et mobile.
- [x] Une URL inconnue et un pays absent affichent la page introuvable.

## Structure du projet

```text
src/
├── app/
│   ├── components/       # Éléments d’affichage réutilisables et graphiques
│   ├── models/           # Interfaces des données et statistiques
│   ├── pages/            # Pages d’accueil, pays et page introuvable
│   ├── services/         # Chargement et calcul des données olympiques
│   ├── app-routing.module.ts
│   └── app.module.ts
└── assets/
    ├── images/
    └── mock/olympic.json # Données locales de démonstration
```

Les pages coordonnent l’affichage et la navigation. `OlympicService` charge et transforme les données; les composants réutilisables reçoivent des valeurs typées et gèrent leur présentation.

## Architecture

Pour une description détaillée des responsabilités des pages, composants, modèles et service, consulter [ARCHITECTURE.md](./ARCHITECTURE.md).
