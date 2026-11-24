/**
 * OMDb ne propose pas d'endpoint « tendances » : la sélection est donc
 * éditorialisée par le cinéma, via une liste d'identifiants IMDb.
 * Les détails de chaque film sont ensuite récupérés depuis l'API.
 */
export const TRENDING_MOVIE_IDS = [
  'tt15239678', // Dune: Part Two
  'tt1517268', // Barbie
  'tt15398776', // Oppenheimer
  'tt9362722', // Spider-Man: Across the Spider-Verse
  'tt6791350', // Guardians of the Galaxy Vol. 3
  'tt1745960', // Top Gun: Maverick
  'tt1877830', // The Batman
  'tt6710474', // Everything Everywhere All at Once
  'tt10872600', // Spider-Man: No Way Home
  'tt1160419', // Dune
  'tt4154796', // Avengers: Endgame
  'tt1375666', // Inception
  'tt0816692', // Interstellar
  'tt2015381', // Guardians of the Galaxy
  'tt0468569', // The Dark Knight
  'tt6751668', // Parasite
  'tt0245429', // Spirited Away
  'tt2380307', // Coco
  'tt4633694', // Spider-Man: Into the Spider-Verse
  'tt0133093', // The Matrix
  'tt0110912', // Pulp Fiction
  'tt0111161', // The Shawshank Redemption
  'tt0109830', // Forrest Gump
  'tt0120737', // The Lord of the Rings: The Fellowship of the Ring
];
