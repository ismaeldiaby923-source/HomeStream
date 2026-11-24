import { searchMovies } from '../api/omdb.js';
import { SEARCH_DEBOUNCE_DELAY, SEARCH_MIN_LENGTH } from '../config.js';
import { createMovieCard } from '../components/movieCard.js';
import { initHeader } from '../components/header.js';
import { createStatus, setButtonLoading } from '../components/status.js';
import { debounce } from '../utils/debounce.js';

const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const list = document.getElementById('search-results');
const loadMoreButton = document.getElementById('search-load-more');
const status = createStatus(document.getElementById('search-status'));

const LOAD_MORE_LABEL = 'Charger plus de résultats';

/** État courant de la recherche. */
const state = {
  query: '',
  page: 1,
  total: 0,
  controller: null, // AbortController de la requête en cours
};

/** Garde la recherche dans l'URL (?q=…) sans recharger la page. */
function updateUrl(query) {
  const url = new URL(window.location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  window.history.replaceState(null, '', url);
}

function resetResults() {
  list.replaceChildren();
  loadMoreButton.hidden = true;
  state.page = 1;
  state.total = 0;
}

/**
 * Lance (ou poursuit avec `append`) la recherche pour `state.query`.
 * Toute requête précédente encore en cours est annulée pour éviter
 * qu'une réponse lente n'écrase des résultats plus récents.
 */
async function runSearch({ append = false } = {}) {
  state.controller?.abort();
  state.controller = new AbortController();
  const { signal } = state.controller;

  if (append) setButtonLoading(loadMoreButton, true, LOAD_MORE_LABEL);
  else status.show('Recherche en cours…');
  list.setAttribute('aria-busy', 'true');

  try {
    const { movies, total } = await searchMovies(state.query, state.page, signal);
    if (!append) list.replaceChildren();
    list.append(...movies.map(createMovieCard));
    state.total = total;

    const shown = list.children.length;
    status.show(`${total} résultat${total > 1 ? 's' : ''} pour « ${state.query} » (${shown} affiché${shown > 1 ? 's' : ''}).`);
    loadMoreButton.hidden = shown >= total;
  } catch (error) {
    if (error.name === 'AbortError') return; // requête remplacée : rien à afficher
    if (!append) resetResults();
    const message = error.message === 'Movie not found!' ? `Aucun film trouvé pour « ${state.query} ».` : error.message;
    status.show(message, 'error');
  } finally {
    if (!signal.aborted) {
      list.setAttribute('aria-busy', 'false');
      setButtonLoading(loadMoreButton, false, LOAD_MORE_LABEL);
    }
  }
}

/** Réagit à la saisie : nouvelle recherche depuis la page 1. */
function handleQueryChange() {
  const query = input.value.trim();
  if (query === state.query) return;

  state.query = query;
  updateUrl(query);
  state.controller?.abort();
  resetResults();

  if (query.length === 0) {
    status.clear();
  } else if (query.length < SEARCH_MIN_LENGTH) {
    status.show(`Saisissez au moins ${SEARCH_MIN_LENGTH} caractères.`);
  } else {
    runSearch();
  }
}

initHeader();

// Recherche en temps réel, après une courte pause dans la frappe
input.addEventListener('input', debounce(handleQueryChange, SEARCH_DEBOUNCE_DELAY));

// Touche Entrée : on bloque l'envoi du formulaire (= pas de rechargement)
form.addEventListener('submit', (event) => {
  event.preventDefault();
  handleQueryChange();
});

loadMoreButton.addEventListener('click', () => {
  state.page += 1;
  runSearch({ append: true });
});

// Recherche pré-remplie si l'URL contient ?q=… (ex. retour depuis movie.html)
const initialQuery = new URLSearchParams(window.location.search).get('q');
if (initialQuery) {
  input.value = initialQuery;
  handleQueryChange();
}
