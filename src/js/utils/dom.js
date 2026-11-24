/**
 * Petit utilitaire de création d'éléments.
 * Le texte passe toujours par textContent (jamais innerHTML) : les données
 * venant de l'API ne peuvent donc pas injecter de HTML/JS (protection XSS).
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

/** Valeur OMDb utilisable ? (l'API renvoie « N/A » pour les champs vides) */
export function hasValue(value) {
  return Boolean(value) && value !== 'N/A';
}
