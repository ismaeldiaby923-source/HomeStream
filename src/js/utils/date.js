const MONTHS = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

/**
 * Convertit une date OMDb (« 31 Mar 2015 ») au format français jj/mm/aaaa.
 * Renvoie null si la date est absente ou illisible.
 */
export function formatOmdbDateFr(value) {
  const match = /^(\d{1,2}) ([A-Z][a-z]{2}) (\d{4})$/.exec(value ?? '');
  if (!match || !(match[2] in MONTHS)) return null;

  const [, day, month, year] = match;
  const date = new Date(Date.UTC(Number(year), MONTHS[month], Number(day)));
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
