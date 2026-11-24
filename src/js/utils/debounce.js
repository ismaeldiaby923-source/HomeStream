/**
 * Retarde l'exécution de `callback` jusqu'à ce qu'il n'ait plus été appelé
 * pendant `delay` ms. Évite d'envoyer une requête à chaque touche tapée.
 */
export function debounce(callback, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
}
