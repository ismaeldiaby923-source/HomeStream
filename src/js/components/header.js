/**
 * Comportement commun à toutes les pages : menu mobile et lien actif.
 */
export function initHeader() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('main-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });

  // Fermer le menu avec Échap et rendre le focus au bouton
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}
