import { createElement, hasValue } from '../utils/dom.js';
import { createPoster } from './poster.js';

/**
 * Carte d'un film : affiche, titre, année, résumé (optionnel) et lien
 * vers la page de détails (movie.html?id=…).
 * @param {object} movie objet renvoyé par OMDb (Title, Year, Poster, imdbID, Plot?)
 */
export function createMovieCard(movie) {
  const titleId = `title-${movie.imdbID}`;
  const detailsUrl = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;

  const body = createElement('div', { className: 'movie-card__body' }, [
    createElement('h3', { className: 'movie-card__title', text: movie.Title, attrs: { id: titleId } }),
    createElement('p', { className: 'movie-card__year', text: movie.Year }),
  ]);

  if (hasValue(movie.Plot)) {
    body.append(createElement('p', { className: 'movie-card__plot', text: movie.Plot }));
  }

  // aria-describedby : un lecteur d'écran annonce « En savoir plus, <titre> »
  body.append(
    createElement('a', {
      className: 'button button--small movie-card__link',
      text: 'En savoir plus',
      attrs: { href: detailsUrl, 'aria-describedby': titleId },
    }),
  );

  return createElement('li', { className: 'movie-card' }, [
    createElement('article', { className: 'movie-card__inner', attrs: { 'aria-labelledby': titleId } }, [
      createPoster(movie, { className: 'movie-card__poster' }),
      body,
    ]),
  ]);
}
