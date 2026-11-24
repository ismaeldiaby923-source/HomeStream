# 🎬 Ciné Village

Application web permettant aux clients d'un cinéma de village de consulter les films
à l'affiche, de rechercher un film et d'en afficher les détails.
Les données proviennent de l'API [OMDb](https://www.omdbapi.com/).

**Dépôt GitHub :** https://github.com/VOTRE-PSEUDO/cinema-village  <!-- à remplacer -->

## Pages

| Page          | Rôle                                                                 |
|---------------|----------------------------------------------------------------------|
| `index.html`  | Films tendances (affiche, titre, résumé, lien) + bouton « Charger plus » |
| `search.html` | Recherche en temps réel, sans rechargement, + « Charger plus de résultats » |
| `movie.html`  | Détails : titre, affiche, résumé complet, genre, acteurs, notes, sortie DVD (jj/mm/aaaa) |

## Installation

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
cp .env.example .env   # puis renseigner VITE_OMDB_API_KEY dans .env
npm start              # serveur de développement : http://localhost:5173
```

Build de production (un bundle JS par page dans `dist/`) :

```bash
npm run build
npm run preview
```

## Organisation du code

```
├── index.html / search.html / movie.html
├── public/                 # fichiers statiques (favicon, affiche par défaut)
├── src/
│   ├── css/                # base (variables, reset), layout, components, pages
│   └── js/
│       ├── config.js       # clé API (.env) et constantes
│       ├── api/omdb.js     # tous les appels à l'API OMDb
│       ├── data/           # sélection des films tendances (identifiants IMDb)
│       ├── components/     # carte de film, affiche, en-tête, messages d'état
│       ├── utils/          # debounce, formatage de date, création d'éléments DOM
│       └── pages/          # un point d'entrée par page (home, search, movie)
└── vite.config.js          # build multi-pages
```

## Choix techniques

- **Vite** comme bundler : chaque page HTML a son propre point d'entrée JS.
- **Recherche en temps réel** : `debounce` (400 ms) + `AbortController` pour annuler
  les requêtes obsolètes ; `preventDefault()` sur le formulaire, donc aucun rechargement.
- **Sécurité** : les données de l'API sont insérées avec `textContent` (pas d'`innerHTML`)
  afin d'éviter les injections XSS ; la clé API est dans `.env`, qui n'est pas versionné ;
  l'identifiant reçu dans l'URL de `movie.html` est validé par une expression régulière.
- **Accessibilité** : HTML sémantique, lien d'évitement, `aria-current`, `aria-live` pour
  les résultats, textes alternatifs, focus visible, contrastes AA, `prefers-reduced-motion`.
- **Responsive** : CSS mobile-first (grille de 2 colonnes puis 4 sur desktop).

## Git

- `main` : version stable rendue ;
- `develop` : branche d'intégration ;
- `feature/*` : une branche par fonctionnalité, fusionnée dans `develop` (`--no-ff`).

Messages de commit au format [Conventional Commits](https://www.conventionalcommits.org/fr/)
(`feat:`, `fix:`, `style:`, `docs:`, `chore:`…).
