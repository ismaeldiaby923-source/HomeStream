import { OMDB_API_KEY, OMDB_BASE_URL } from '../config.js';

/**
 * Erreur métier levée lorsque l'API répond mais signale un problème
 * (film introuvable, clé invalide…).
 */
export class OmdbError extends Error {
  constructor(message) {
    super(message);
    this.name = 'OmdbError';
  }
}

/**
 * Appel générique à l'API OMDb.
 * @param {Record<string, string|number>} params paramètres de la requête
 * @param {AbortSignal} [signal] permet d'annuler une requête devenue inutile
 */
async function request(params, signal) {
  if (!OMDB_API_KEY) {
    throw new OmdbError('Clé API manquante : créez un fichier .env (voir README).');
  }

  // URLSearchParams encode correctement les caractères spéciaux (espaces, &, …)
  const url = new URL(OMDB_BASE_URL);
  url.search = new URLSearchParams({ apikey: OMDB_API_KEY, ...params }).toString();

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new OmdbError(`Erreur réseau (${response.status}).`);
  }

  const data = await response.json();
  // OMDb renvoie toujours HTTP 200 : l'échec est indiqué par Response: "False"
  if (data.Response === 'False') {
    throw new OmdbError(data.Error ?? 'Erreur inconnue.');
  }
  return data;
}

/**
 * Recherche de films par titre (10 résultats par page).
 * @returns {Promise<{ movies: object[], total: number }>}
 */
export async function searchMovies(title, page = 1, signal) {
  const data = await request({ s: title, type: 'movie', page }, signal);
  return { movies: data.Search, total: Number(data.totalResults) };
}

/**
 * Détails d'un film à partir de son identifiant IMDb (ex : tt2015381).
 * @param {'short'|'full'} plot longueur du résumé
 */
export function getMovieById(imdbId, plot = 'short', signal) {
  return request({ i: imdbId, plot }, signal);
}
