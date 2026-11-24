import { hasValue } from '../utils/dom.js';
// Les fichiers du dossier public/ sont servis à la racine du site
const placeholderUrl = `${import.meta.env.BASE_URL}poster-placeholder.svg`;

/**
 * Crée l'image d'affiche d'un film, avec une image de remplacement
 * si l'affiche est absente ou ne se charge pas.
 */
export function createPoster(movie, { className = 'poster', lazy = true } = {}) {
  const img = document.createElement('img');
  img.className = className;
  img.alt = `Affiche du film ${movie.Title}`;
  img.width = 300;
  img.height = 444;
  if (lazy) img.loading = 'lazy';
  img.src = hasValue(movie.Poster) ? movie.Poster : placeholderUrl;
  img.addEventListener('error', () => { img.src = placeholderUrl; }, { once: true });
  return img;
}
