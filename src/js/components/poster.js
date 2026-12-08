import { POSTER_PLACEHOLDER_URL } from '../config.js';
import { hasValue } from '../utils/dom.js';

/**
 * Image d'affiche d'un film, remplacée par une image neutre
 * si l'affiche est absente ou ne se charge pas.
 */
export function createPoster(movie, { className, lazy = true } = {}) {
  const img = document.createElement('img');
  if (className) img.className = className;
  img.alt = `Affiche du film ${movie.Title}`;
  img.width = 300;
  img.height = 444;
  if (lazy) img.loading = 'lazy';

  img.addEventListener('error', () => { img.src = POSTER_PLACEHOLDER_URL; }, { once: true });
  img.src = hasValue(movie.Poster) ? movie.Poster : POSTER_PLACEHOLDER_URL;
  return img;
}
