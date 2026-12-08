# 🎬 Ciné Village

Application web permettant aux clients d'un cinéma de village de consulter les films
à l'affiche, de rechercher un film et d'en afficher les détails.
Les données proviennent de l'API [OMDb](https://www.omdbapi.com/).

**Dépôt GitHub :** https://github.com/ismaeldiaby923-source/cinema-village

## Pages

| Page          | Rôle                                                                 |
|---------------|----------------------------------------------------------------------|
| `index.html`  | Films tendances (affiche, titre, résumé, lien) + bouton « Charger plus » |
| `search.html` | Recherche en temps réel, sans rechargement, + « Charger plus de résultats » |
| `movie.html`  | Détails : titre, affiche, résumé complet, genre, acteurs, notes, sortie DVD (jj/mm/aaaa) |

## Lancer le projet

Aucune dépendance à installer (pas de npm ni de bundler) ; Node.js sert uniquement
à recopier la clé.

1. Copier `.env.example` sous le nom `.env`, puis renseigner la clé OMDb :
   ```env
   OMDB_API_KEY=votre_cle_ici
   ```
2. Recopier la clé pour le navigateur (à refaire après chaque changement de clé) :
   ```bash
   node scripts/generate-env.mjs
   ```
   Live Server refuse de servir les fichiers commençant par un point : ce script copie
   donc la clé de `.env` dans `src/js/env.js`. Les deux fichiers sont exclus de Git.
3. Ouvrir le dossier du projet dans VS Code, puis clic droit sur `index.html`
   → **Open with Live Server**.

Un serveur HTTP est obligatoire : les modules JavaScript ne fonctionnent pas en ouvrant
le fichier HTML par double-clic.

## Organisation du code

```
├── index.html / search.html / movie.html
├── assets/                 # favicon, affiche par défaut
├── scripts/generate-env.mjs # copie la clé de .env vers src/js/env.js
├── src/
│   ├── css/                # main (point d'entrée), base, layout, components, pages
│   └── js/
│       ├── config.js       # constantes de l'application
│       ├── env.js          # clé OMDb générée (non versionné)
│       ├── api/omdb.js     # tous les appels à l'API OMDb
│       ├── data/           # sélection des films tendances (identifiants IMDb)
│       ├── components/     # carte de film, affiche, en-tête, messages d'état
│       ├── utils/          # clé API, debounce, date, création d'éléments DOM
│       └── pages/          # un point d'entrée par page (home, search, movie)
└── .env                    # clé OMDb (non versionné)
```

## Choix techniques

- **Modules ES natifs**, sans bundler : chaque page charge son propre script
  (`pages/home.js`, `pages/search.js`, `pages/movie.js`), la logique commune est partagée
  dans `api/`, `components/` et `utils/`.
- **Clé API** : stockée dans `.env`, recopiée dans `src/js/env.js` par
  `scripts/generate-env.mjs`, puis chargée par `utils/apiKey.js` ; jamais écrite dans le
  code versionné (`.env` et `src/js/env.js` sont exclus de Git).
- **Recherche en temps réel** : `debounce` (400 ms) et numéro de requête pour ignorer
  les réponses obsolètes ; `preventDefault()` sur le formulaire, donc aucun rechargement ;
  la recherche est gardée dans l'adresse (`?q=`) avec `history.replaceState`.
- **Sécurité** : les données de l'API sont insérées avec `textContent` (pas d'`innerHTML`)
  afin d'éviter les injections XSS ; l'identifiant reçu dans l'URL de `movie.html` est
  validé par une expression régulière.
- **Accessibilité** : HTML sémantique, lien d'évitement, `aria-current`, `aria-live` pour
  les messages, textes alternatifs, focus visible, contrastes AA, `prefers-reduced-motion`.
- **Responsive** : CSS mobile-first (grille de 2 colonnes puis 4 sur desktop).
- **Design** : thème « festival » (noir, or et rouge), polices Playfair Display et Montserrat.

## Git

- `main` : version stable rendue ;
- `develop` : branche d'intégration ;
- `feature/*`, `refactor/*` : une branche par évolution, fusionnée dans `develop`.

Messages de commit au format [Conventional Commits](https://www.conventionalcommits.org/fr/)
(`feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`…).
