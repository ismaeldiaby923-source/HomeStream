import { getMovieById } from '../api/omdb.js';
import { createPoster } from '../components/poster.js';
import { initHeader } from '../components/header.js';
import { createStatus } from '../components/status.js';
import { createElement, hasValue } from '../utils/dom.js';
import { formatOmdbDateFr } from '../utils/date.js';

const container = document.getElementById('movie-details');
const status = createStatus(document.getElementById('movie-status'));

const IMDB_ID_PATTERN = /^tt\d{7,10}$/;

/** Ligne « terme / définition » d'une liste <dl>. */
function createInfo(label, value) {
  return [
    createElement('dt', { text: label }),
    createElement('dd', { text: value }),
  ];
}

function createRatings(ratings) {
  return createElement('section', { className: 'movie__ratings', attrs: { 'aria-labelledby': 'ratings-title' } }, [
    createElement('h2', { text: 'Notes', attrs: { id: 'ratings-title' } }),
    createElement('ul', { className: 'ratings' }, ratings.map((rating) =>
      createElement('li', { className: 'ratings__item' }, [
        createElement('span', { className: 'ratings__value', text: rating.Value }),
        createElement('span', { className: 'ratings__source', text: rating.Source }),
      ]),
    )),
  ]);
}

function renderMovie(movie) {
  document.title = `${movie.Title} – Ciné Village`;

  const infos = [];
  if (hasValue(movie.Genre)) infos.push(...createInfo('Genre', movie.Genre));
  if (hasValue(movie.Actors)) infos.push(...createInfo('Acteurs', movie.Actors));
  if (hasValue(movie.Director)) infos.push(...createInfo('Réalisation', movie.Director));
  if (hasValue(movie.Runtime)) infos.push(...createInfo('Durée', movie.Runtime));
  const dvdDate = formatOmdbDateFr(movie.DVD);
  infos.push(...createInfo('Sortie DVD', dvdDate ?? 'Non communiquée'));

  const content = createElement('div', { className: 'movie__content' }, [
    createElement('h1', { className: 'movie__title', text: movie.Title }),
    createElement('p', { className: 'movie__meta', text: [movie.Year, movie.Rated, movie.Runtime].filter(hasValue).join(' · ') }),
    createElement('h2', { className: 'visually-hidden', text: 'Résumé' }),
    createElement('p', { className: 'movie__plot', text: hasValue(movie.Plot) ? movie.Plot : 'Résumé indisponible.' }),
    createElement('dl', { className: 'movie__infos' }, infos),
  ]);

  if (movie.Ratings?.length) content.append(createRatings(movie.Ratings));

  container.replaceChildren(
    createPoster(movie, { className: 'movie__poster', lazy: false }),
    content,
  );
  container.setAttribute('aria-busy', 'false');
  status.clear();
}

/** Le lien « Retour » renvoie vers la page précédente du site (avec sa recherche ?q=…). */
function initBackLink() {
  const link = document.getElementById('back-link');
  if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
    link.href = document.referrer;
  }
}

async function init() {
  initHeader();
  initBackLink();
  const id = new URLSearchParams(window.location.search).get('id');

  // Validation de l'entrée utilisateur avant de l'envoyer à l'API
  if (!id || !IMDB_ID_PATTERN.test(id)) {
    status.show('Aucun film sélectionné ou identifiant invalide.', 'error');
    container.setAttribute('aria-busy', 'false');
    return;
  }

  try {
    renderMovie(await getMovieById(id, 'full'));
  } catch (error) {
    status.show(`Impossible d'afficher ce film : ${error.message}`, 'error');
    container.setAttribute('aria-busy', 'false');
  }
}

init();
