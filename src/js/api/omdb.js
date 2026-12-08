import { OMDB_BASE_URL } from '../config.js';
import { getApiKey } from '../utils/apiKey.js';

/**
 * Envoie une requête à OMDb et renvoie la réponse JSON.
 * Lève une erreur lisible si le réseau, le serveur ou OMDb échoue.
 */
async function request(params) {
  const apiKey = await getApiKey();
  const url = new URL(OMDB_BASE_URL);
  url.search = new URLSearchParams({ apikey: apiKey, ...params }).toString();

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('connexion à OMDb impossible, vérifiez votre accès à Internet.');
  }

  if (response.status === 401) {
    throw new Error('clé OMDb refusée, vérifiez le fichier .env.');
  }
  if (!response.ok) {
    throw new Error(`le serveur OMDb a répondu ${response.status}.`);
  }

  const data = await response.json();
  if (data.Response === 'False') {
    const error = new Error(translateOmdbError(data.Error));
    error.notFound = data.Error === 'Movie not found!'; // simple absence de résultat
    throw error;
  }
  return data;
}

/** Traduit les messages d'erreur les plus courants d'OMDb. */
function translateOmdbError(message = '') {
  const translations = {
    'Movie not found!': 'aucun film trouvé.',
    'Too many results.': 'trop de résultats, précisez le titre.',
    'Incorrect IMDb ID.': 'identifiant de film incorrect.',
    'Request limit reached!': 'limite quotidienne de requêtes OMDb atteinte.',
  };
  return translations[message] ?? message ?? 'erreur inconnue.';
}

/** Recherche des films par titre (10 résultats par page). */
export function searchMovies(title, page = 1) {
  return request({ s: title, type: 'movie', page: String(page) });
}

/** Détails d'un film à partir de son identifiant IMDb. */
export function getMovieById(imdbId, plot = 'short') {
  return request({ i: imdbId, plot });
}
