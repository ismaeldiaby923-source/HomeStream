/**
 * Configuration globale de l'application.
 * La clé est lue depuis le fichier .env (variable VITE_OMDB_API_KEY)
 * pour ne jamais être écrite en dur dans le code versionné.
 */
export const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;
export const OMDB_BASE_URL = 'https://www.omdbapi.com/';

/** Nombre de films ajoutés à chaque clic sur « Charger plus » (accueil). */
export const TRENDING_PAGE_SIZE = 8;

/** Délai (ms) d'attente après la dernière frappe avant de lancer la recherche. */
export const SEARCH_DEBOUNCE_DELAY = 400;

/** OMDb renvoie « Too many results » en dessous de 3 caractères. */
export const SEARCH_MIN_LENGTH = 3;
