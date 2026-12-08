import { getMovieById } from '../api/omdb.js';
import { initHeader } from '../components/header.js';
import { createPoster } from '../components/poster.js';
import { createStatus } from '../components/status.js';
import { formatOmdbDateFr } from '../utils/date.js';
import { createElement, hasValue } from '../utils/dom.js';

const IMDB_ID_PATTERN = /^tt\d{7,10}$/;

const container = document.getElementById('movie-details');
const backLink = document.getElementById('back-link');
const status = createStatus(document.getElementById('movie-status'));

/** Paire « terme / définition » d'une liste <dl>. */
function createInfo(label, value) {
  return [
    createElement('dt', { text: label }),
    createElement('dd', { text: value }),
  ];
}

function createInfos(movie) {
  const infos = [];
  if (hasValue(movie.Genre)) infos.push(...createInfo('Genre', movie.Genre));
  if (hasValue(movie.Actors)) infos.push(...createInfo('Acteurs', movie.Actors));
  if (hasValue(movie.Director)) infos.push(...createInfo('Réalisation', movie.Director));
  if (hasValue(movie.Released)) infos.push(...createInfo('Sortie en salle', movie.Released));
  infos.push(...createInfo('Sortie DVD', formatOmdbDateFr(movie.DVD) ?? 'Non communiquée'));
  return createElement('dl', { className: 'movie__infos' }, infos);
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

  const meta = [movie.Year, movie.Rated, movie.Runtime].filter(hasValue).join(' · ');
  const content = createElement('div', { className: 'movie__content' }, [
    createElement('h1', { className: 'movie__title', text: movie.Title }),
    createElement('p', { className: 'movie__meta', text: meta }),
    createElement('h2', { className: 'visually-hidden', text: 'Résumé' }),
    createElement('p', { className: 'movie__plot', text: hasValue(movie.Plot) ? movie.Plot : 'Résumé indisponible.' }),
    createInfos(movie),
  ]);

  if (movie.Ratings?.length) content.append(createRatings(movie.Ratings));

  container.replaceChildren(createPoster(movie, { className: 'movie__poster', lazy: false }), content);
}

/** « Retour » ramène à la page précédente du site (avec sa recherche ?q=…). */
function initBackLink() {
  if (!document.referrer) return;
  const previous = new URL(document.referrer);
  if (previous.origin === window.location.origin) backLink.href = previous.href;
}

async function init() {
  initHeader();
  initBackLink();

  const id = new URLSearchParams(window.location.search).get('id');
  if (!id || !IMDB_ID_PATTERN.test(id)) {
    status.show('Aucun film sélectionné ou identifiant invalide.', 'error');
    container.setAttribute('aria-busy', 'false');
    return;
  }

  try {
    renderMovie(await getMovieById(id, 'full'));
    status.clear();
  } catch (error) {
    status.show(`Impossible d'afficher ce film : ${error.message}`, 'error');
  } finally {
    container.setAttribute('aria-busy', 'false');
  }
}

init();
