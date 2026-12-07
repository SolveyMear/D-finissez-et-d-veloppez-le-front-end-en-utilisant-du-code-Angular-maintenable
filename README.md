# Olympic Games App

Application Angular de consultation des statistiques des Jeux Olympiques. Les données sont chargées depuis un fichier JSON local et présentées sous forme de tableau de bord et de fiches par pays.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Prérequis](#prérequis)
- [Installation et lancement](#installation-et-lancement)
- [Tests et production](#tests-et-production)
- [Structure du projet](#structure-du-projet)
- [Captures d'écran](#captures-décran)
- [Documentation complémentaire](#documentation-complémentaire)

## Fonctionnalités

- Tableau de bord avec le nombre de pays, le nombre d'éditions et un graphique des médailles par pays.
- Navigation vers une fiche pays avec ses statistiques et son évolution par édition.
- Page dédiée aux routes inconnues et redirection vers cette page lorsqu'un pays n'existe pas.
- Messages visibles lorsque le chargement des données échoue.
- Mise en page adaptée aux écrans desktop et mobiles.

## Prérequis

- Node.js 18.19.1 ou supérieur dans la branche 18, ou Node.js 20.11.1 ou supérieur.
- npm (fourni avec Node.js).
- Firefox ou Google Chrome/Chromium pour exécuter les tests unitaires avec Karma.

Angular CLI est inclus dans les dépendances du projet : il n'est pas nécessaire de l'installer globalement.

## Installation et lancement

Depuis la racine du dépôt :

```bash
npm install
npm start
```

Ouvrir ensuite [http://localhost:4200](http://localhost:4200). Le serveur de développement recharge l'application après les modifications de fichiers.

## Tests et production

Lancer les tests unitaires :

```bash
npm test
```

En local, Karma détecte Firefox via `FIREFOX_BIN`, les chemins Windows standards ou le `PATH` et le privilégie s'il est installé. Sinon, il utilise ChromeHeadless. En intégration continue (`CI` défini), ChromeHeadless est utilisé par défaut. Pour forcer le navigateur, définissez `KARMA_BROWSER` ou passez `--browsers=Firefox` ou `--browsers=ChromeHeadless` à `ng test`, par exemple :

```bash
npx ng test --watch=false --browsers=ChromeHeadless
```

Générer la version de production :

```bash
npm run build
```

Les fichiers générés sont placés dans `dist/`.

## Structure du projet

```text
src/
├── app/
│   ├── components/       # En-têtes, statistiques et graphiques réutilisables
│   ├── models/           # Modèles TypeScript des données et statistiques
│   ├── pages/            # Tableau de bord, fiche pays et page introuvable
│   ├── services/         # Chargement et calcul des statistiques olympiques
│   ├── app-routing.module.ts
│   └── app.module.ts
├── assets/mock/          # Données olympiques locales
├── environments/         # Configuration des environnements Angular
├── index.html
└── styles.scss
```

## Captures d'écran

Les captures d'écran desktop et mobile seront ajoutées dans le dossier `screenshots/`.

## Documentation complémentaire

- [Architecture de l'application](ARCHITECTURE.md)
- [Notes d'architecture et audit](notes-architecture.md)
