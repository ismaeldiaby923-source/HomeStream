/**
 * Zone de message (chargement, erreur, aucun résultat).
 * Le HTML porte role="status" et aria-live : les lecteurs d'écran l'annoncent.
 */
export function createStatus(element) {
  return {
    show(message, type = 'info') {
      element.textContent = message;
      element.dataset.type = type;
      element.hidden = false;
    },
    clear() {
      element.textContent = '';
      element.hidden = true;
    },
  };
}

/** Met un bouton « Charger plus » en état de chargement, puis le rétablit. */
export function setButtonLoading(button, isLoading, idleLabel) {
  button.disabled = isLoading;
  button.setAttribute('aria-busy', String(isLoading));
  button.textContent = isLoading ? 'Chargement…' : idleLabel;
}
