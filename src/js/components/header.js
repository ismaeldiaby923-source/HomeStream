/**
 * Menu de navigation mobile : ouverture au clic, fermeture avec Échap
 * (le focus revient alors sur le bouton).
 */
export function initHeader() {
  const toggle = document.querySelector('.nav-toggle');
  if (!toggle) return;

  const setOpen = (isOpen) => toggle.setAttribute('aria-expanded', String(isOpen));
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
}
