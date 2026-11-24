const MONTHS = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

/**
 * Convertit une date OMDb (« 15 Nov 2017 ») au format français jj/mm/aaaa.
 * Retourne null si la date est absente (« N/A ») ou invalide.
 */
export function formatOmdbDateFr(omdbDate) {
  const match = /^(\d{1,2}) ([A-Z][a-z]{2}) (\d{4})$/.exec(omdbDate ?? '');
  if (!match || !(match[2] in MONTHS)) return null;

  const [, day, month, year] = match;
  // Date.UTC + timeZone UTC : pas de décalage d'un jour selon le fuseau
  const date = new Date(Date.UTC(Number(year), MONTHS[month], Number(day)));
  return date.toLocaleDateString('fr-FR', { timeZone: 'UTC' });
}
