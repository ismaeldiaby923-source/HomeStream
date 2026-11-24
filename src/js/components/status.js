/**
 * Gère une zone de message (chargement, erreur, résultats) annoncée
 * aux lecteurs d'écran grâce à role="status" / aria-live dans le HTML.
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

/** Bascule un bouton « Charger plus » en état de chargement. */
export function setButtonLoading(button, isLoading, idleLabel = 'Charger plus de films') {
  button.disabled = isLoading;
  button.setAttribute('aria-busy', String(isLoading));
  button.textContent = isLoading ? 'Chargement…' : idleLabel;
}
