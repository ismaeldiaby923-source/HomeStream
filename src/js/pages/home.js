import { getMovieById } from '../api/omdb.js';
import { TRENDING_PAGE_SIZE } from '../config.js';
import { TRENDING_MOVIE_IDS } from '../data/trending.js';
import { initHeader } from '../components/header.js';
import { createMovieCard } from '../components/movieCard.js';
import { createStatus, setButtonLoading } from '../components/status.js';

const LOAD_MORE_LABEL = 'Charger plus de films';

const list = document.getElementById('trending-list');
const loadMoreButton = document.getElementById('trending-load-more');
const status = createStatus(document.getElementById('trending-status'));

let nextIndex = 0;

/** Charge le lot de films suivant de la sélection et l'ajoute à la grille. */
async function loadNextMovies() {
  const ids = TRENDING_MOVIE_IDS.slice(nextIndex, nextIndex + TRENDING_PAGE_SIZE);
  setButtonLoading(loadMoreButton, true, LOAD_MORE_LABEL);
  status.clear();

  // Requêtes en parallèle ; allSettled : un film en échec n'empêche pas les autres
  const results = await Promise.allSettled(ids.map((id) => getMovieById(id)));
  const movies = results.filter((result) => result.status === 'fulfilled').map((result) => result.value);

  if (movies.length === 0) {
    const reason = results.find((result) => result.status === 'rejected')?.reason?.message ?? '';
    status.show(`Impossible de charger les films : ${reason}`, 'error');
    setButtonLoading(loadMoreButton, false, LOAD_MORE_LABEL);
    return; // le bouton reste visible pour réessayer
  }

  list.append(...movies.map(createMovieCard));
  nextIndex += ids.length;
  setButtonLoading(loadMoreButton, false, LOAD_MORE_LABEL);
  loadMoreButton.hidden = nextIndex >= TRENDING_MOVIE_IDS.length;
}

initHeader();
loadMoreButton.addEventListener('click', loadNextMovies);
loadNextMovies();
