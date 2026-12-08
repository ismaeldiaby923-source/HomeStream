/**
 * Réglages de l'application.
 * La clé OMDb n'est jamais écrite dans le code : voir utils/apiKey.js.
 */
export const OMDB_BASE_URL = 'https://www.omdbapi.com/';

/** Nombre de films ajoutés à chaque clic sur « Charger plus » (accueil). */
export const TRENDING_PAGE_SIZE = 8;

/** Délai (ms) après la dernière frappe avant de lancer la recherche. */
export const SEARCH_DEBOUNCE_DELAY = 400;

/** OMDb répond « Too many results » en dessous de 3 caractères. */
export const SEARCH_MIN_LENGTH = 3;

/** Image affichée quand un film n'a pas d'affiche. */
export const POSTER_PLACEHOLDER_URL = './assets/poster-placeholder.svg';
