import { searchMovies } from '../api/omdb.js';
import { SEARCH_DEBOUNCE_DELAY, SEARCH_MIN_LENGTH } from '../config.js';
import { initHeader } from '../components/header.js';
import { createMovieCard } from '../components/movieCard.js';
import { createStatus, setButtonLoading } from '../components/status.js';
import { debounce } from '../utils/debounce.js';

const LOAD_MORE_LABEL = 'Charger plus de résultats';
const RESULTS_PER_PAGE = 10; // fixé par OMDb

const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const resultsList = document.getElementById('search-results');
const loadMoreButton = document.getElementById('search-load-more');
const status = createStatus(document.getElementById('search-status'));

const state = {
  query: '',
  page: 0,
  total: 0,
  requestId: 0, // permet d'ignorer les réponses arrivées trop tard
};

/** Garde la recherche dans l'adresse (?q=…) sans recharger la page. */
function updateUrl(query) {
  const url = new URL(window.location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  window.history.replaceState(null, '', url);
}

function resetResults() {
  resultsList.replaceChildren();
  loadMoreButton.hidden = true;
  state.page = 0;
  state.total = 0;
}

/** Lance une nouvelle recherche (page 1). */
async function startSearch(rawQuery) {
  const query = rawQuery.trim();
  const requestId = ++state.requestId;
  state.query = query;
  updateUrl(query);
  resetResults();

  if (query.length === 0) {
    status.clear();
    return;
  }
  if (query.length < SEARCH_MIN_LENGTH) {
    status.show(`Saisissez au moins ${SEARCH_MIN_LENGTH} caractères.`);
    return;
  }

  status.show('Recherche en cours…');
  await loadPage(1, requestId);
}

/** Charge une page de résultats et l'ajoute à la liste. */
async function loadPage(page, requestId) {
  try {
    const data = await searchMovies(state.query, page);
    if (requestId !== state.requestId) return; // une recherche plus récente a été lancée

    state.page = page;
    state.total = Number(data.totalResults) || 0;
    resultsList.append(...data.Search.map(createMovieCard));

    const plural = state.total > 1 ? 's' : '';
    status.show(`${state.total} résultat${plural} pour « ${state.query} ».`);
    loadMoreButton.hidden = state.page * RESULTS_PER_PAGE >= state.total;
  } catch (error) {
    if (requestId !== state.requestId) return;
    if (page === 1 && error.notFound) status.show(`Aucun film trouvé pour « ${state.query} ». Essayez le titre original en anglais.`);
    else if (page === 1) status.show(`Recherche impossible : ${error.message}`, 'error');
    else status.show(`Impossible de charger plus de résultats : ${error.message}`, 'error');
  }
}

const debouncedSearch = debounce(startSearch, SEARCH_DEBOUNCE_DELAY);

// Recherche en temps réel pendant la saisie
input.addEventListener('input', () => debouncedSearch(input.value));

// Touche Entrée : recherche immédiate, sans rechargement de la page
form.addEventListener('submit', (event) => {
  event.preventDefault();
  debouncedSearch.cancel();
  startSearch(input.value);
});

loadMoreButton.addEventListener('click', async () => {
  setButtonLoading(loadMoreButton, true, LOAD_MORE_LABEL);
  await loadPage(state.page + 1, state.requestId);
  setButtonLoading(loadMoreButton, false, LOAD_MORE_LABEL);
});

initHeader();

// Retour depuis une fiche film : on relance la recherche gardée dans l'adresse
const initialQuery = new URLSearchParams(window.location.search).get('q');
if (initialQuery) {
  input.value = initialQuery;
  startSearch(initialQuery);
}
