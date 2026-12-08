let apiKeyPromise;

/**
 * Renvoie la clé OMDb, lue dans src/js/env.js.
 * Ce fichier est généré à partir de .env par « node scripts/generate-env.mjs ».
 * L'import est dynamique pour afficher un message clair si le fichier manque.
 */
export function getApiKey() {
  apiKeyPromise ??= import('../env.js')
    .catch(() => {
      throw new Error('clé OMDb introuvable : lancez « node scripts/generate-env.mjs ».');
    })
    .then(({ OMDB_API_KEY }) => {
      if (!OMDB_API_KEY) {
        throw new Error('clé OMDb vide : vérifiez le fichier .env puis relancez « node scripts/generate-env.mjs ».');
      }
      return OMDB_API_KEY;
    });

  return apiKeyPromise;
}
