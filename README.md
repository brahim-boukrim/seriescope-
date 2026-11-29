# 🎬 Sériescope

Catalogue de séries TV pour explorer, rechercher et enrichir une bibliothèque de séries.

🔗 **Démo en ligne :** [brahim-boukrim.github.io/seriescope-](https://brahim-boukrim.github.io/seriescope-/)

---

## 📋 Planning Jira

![Planning Jira](image-2.png)

---

## À propos

Sériescope affiche un catalogue de séries récupéré depuis une API. Tu peux chercher une série par son nom, filtrer par genre et par langue, voir les détails d'une série dans une fenêtre pop-up, puis ajouter, modifier et supprimer tes propres séries. Le site est conçu **mobile first** et s'adapte aux écrans plus grands.

## Fonctionnalités

- **Interface mobile first** : une colonne sur mobile, trois colonnes sur desktop.
- **Affichage des séries** : chaque carte montre l'affiche, le nom, les genres (badges) et un résumé.
- **Pop-up de détails** : un clic sur une carte ouvre une fenêtre (`<dialog>`) avec l'affiche, les genres, la langue, le résumé complet et un lien vers TVmaze. Elle se ferme avec la croix, la touche Échap ou un clic à l'extérieur.
- **Ajout d'une série** via un formulaire : nom, genre(s) séparés par des virgules, langue et description.
- **Modification** d'une série avec l'icône crayon : le formulaire se remplit avec les données de la carte.
- **Suppression** d'une série avec l'icône corbeille, après confirmation.
- **Validation du formulaire** : si les champs obligatoires ne sont pas remplis, une alerte s'affiche.
- **Recherche** par nom, en temps réel.
- **Filtres** par genre et par langue. Ils fonctionnent ensemble avec la recherche, et le dernier choix est gardé dans le `localStorage`.
- **Bouton Réinitialiser** pour remettre la recherche et les filtres à zéro.
- **Compteur** du nombre de séries affichées et message quand aucun résultat n'est trouvé.
- **Gestion des erreurs** : chaque appel à l'API est protégé, et une alerte claire s'affiche si le serveur est injoignable, trop lent ou renvoie une erreur (404, 500…).

## Technologies

| Outil | Usage |
|---|---|
| HTML5 | Structure de la page |
| [Tailwind CSS](https://tailwindcss.com/) | Mise en forme (CSS compilé dans `dist/output.css`) |
| JavaScript (vanilla, modules ES6) | Logique de l'application (DOM, `localStorage`) |
| [Axios](https://axios-http.com/) | Appels à l'API |
| [Font Awesome](https://fontawesome.com/) | Icônes |
| Git / GitHub | Versionnement, branches et Pull Requests |

## Structure du projet

```
seriescope-/
├── src/
│   ├── data/
│   │   └── store.js          # État partagé (filtres sauvegardés, mode édition)
│   ├── services/
│   │   ├── api.js            # Instance Axios et messages d'erreur
│   │   └── serieService.js   # Fonctions d'accès à l'API (getAll, create, update, remove…)
│   ├── ui/
│   │   ├── cards.js          # Affichage des cartes, pop-up, modification, suppression
│   │   ├── filters.js        # Génération des filtres genre et langue
│   │   ├── form.js           # Formulaire d'ajout
│   │   └── notify.js
│   └── main.js               # Point d'entrée : chargement, recherche, filtres, reset
├── tailwind/
│   └── input.css             # Fichier source Tailwind
├── dist/
│   └── output.css            # CSS Tailwind compilé
├── index.html                # Page principale
├── tailwind.config.js
├── package.json
└── package-lock.json
```

## Installation

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/brahim-boukrim/seriescope-.git
   cd seriescope-
   ```

2. Installer les dépendances :

   ```bash
   npm install
   ```

3. Compiler le CSS Tailwind (laisse cette commande tourner pendant que tu travailles) :

   ```bash
   npx @tailwindcss/cli -i ./tailwind/input.css -o ./dist/output.css --watch
   ```

4. Lancer un serveur local, par exemple avec l'extension **Live Server** de VS Code. Le projet utilise des modules ES6, donc il ne fonctionne pas en ouvrant `index.html` directement.

Une connexion internet est nécessaire pour appeler l'API et charger les icônes Font Awesome.

## Utilisation

**Voir les détails**

- Cliquer sur une carte pour ouvrir la pop-up.

**Ajouter une série**

1. Remplir le **nom**, le ou les **genres** (séparés par des virgules, par exemple `Drame, Comédie`) et la **langue**.
2. Ajouter une description si tu veux.
3. Cliquer sur **Ajouter la série**.

**Modifier ou supprimer**

- Cliquer sur le crayon d'une carte, changer les champs du formulaire, puis cliquer sur **modifier**.
- Cliquer sur la corbeille et confirmer pour supprimer.

**Rechercher et filtrer**

- Taper dans le champ **Recherche** pour filtrer par nom.
- Choisir un **Genre** et/ou une **Langue** dans les listes déroulantes. Les trois filtres fonctionnent ensemble.
- Cliquer sur **Réinitialiser** pour tout remettre à zéro.

## API

Les données viennent de l'API `https://seriescope-api.vercel.app/api`.

| Méthode | Route | Usage |
|---|---|---|
| GET | `/series` | Liste des séries (paramètres `name`, `genre`, `language`) |
| GET | `/series/:id` | Détail d'une série |
| POST | `/series` | Ajouter une série |
| PATCH | `/series/:id` | Modifier une série |
| DELETE | `/series/:id` | Supprimer une série |
| POST | `/reset` | Remettre les données de départ |

## Workflow Git

Le projet suit un workflow par branches : chaque fonctionnalité est développée dans une branche `feat/...`, fusionnée dans `dev` via une Pull Request, puis `dev` est fusionnée dans `main`.

## Auteur

Projet réalisé par [brahim-boukrim](https://github.com/brahim-boukrim) dans le cadre du Sprint 3 – Brief 1.