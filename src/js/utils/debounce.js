/**
 * Retarde l'appel de `callback` jusqu'à ce que `delay` ms se soient écoulées
 * sans nouvel appel (évite une requête à chaque touche tapée).
 */
export function debounce(callback, delay) {
  let timer;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}
