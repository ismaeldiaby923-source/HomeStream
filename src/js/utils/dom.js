/**
 * Crée un élément HTML.
 * Le texte passe toujours par textContent, jamais par innerHTML :
 * les données de l'API ne peuvent donc pas injecter de code (protection XSS).
 */
export function createElement(tag, { className, text, attrs = {} } = {}, children = []) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  for (const [name, value] of Object.entries(attrs)) {
    element.setAttribute(name, value);
  }
  element.append(...children);
  return element;
}

/** OMDb renvoie « N/A » pour les champs vides. */
export function hasValue(value) {
  return Boolean(value) && value !== 'N/A';
}
