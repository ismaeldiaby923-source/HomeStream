import { getMovieById } from '../api/omdb.js';
import { TRENDING_PAGE_SIZE } from '../config.js';
import { TRENDING_MOVIE_IDS } from '../data/trending.js';
import { createMovieCard } from '../components/movieCard.js';
import { initHeader } from '../components/header.js';
import { createStatus, setButtonLoading } from '../components/status.js';

const list = document.getElementById('trending-list');
const loadMoreButton = document.getElementById('trending-load-more');
const status = createStatus(document.getElementById('trending-status'));

let nextIndex = 0;

/** Charge le lot de films suivant et l'ajoute à la grille. */
async function loadNextMovies() {
  const ids = TRENDING_MOVIE_IDS.slice(nextIndex, nextIndex + TRENDING_PAGE_SIZE);
  setButtonLoading(loadMoreButton, true);
  status.clear();

  // Requêtes lancées en parallèle ; allSettled : un échec n'annule pas les autres
  const results = await Promise.allSettled(ids.map((id) => getMovieById(id)));
  const movies = results.filter((r) => r.status === 'fulfilled').map((r) => r.value);

  if (movies.length === 0) {
    status.show(`Impossible de charger les films. ${results[0]?.reason?.message ?? ''}`, 'error');
  }

  list.append(...movies.map(createMovieCard));
  nextIndex += ids.length;
  setButtonLoading(loadMoreButton, false);

  // Plus rien à charger : on masque le bouton
  loadMoreButton.hidden = nextIndex >= TRENDING_MOVIE_IDS.length;
}

initHeader();
loadMoreButton.addEventListener('click', loadNextMovies);
loadNextMovies();
