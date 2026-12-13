import { readFile, writeFile } from 'node:fs/promises';

const ENV_FILE = new URL('../.env', import.meta.url);
const OUTPUT_FILE = new URL('../src/js/env.js', import.meta.url);
const KEY_NAMES = ['OMDB_API_KEY', 'VITE_OMDB_API_KEY']; // l'ancien nom reste accepté

/** Transforme le texte d'un .env en objet { NOM: 'valeur' }. */
function parseEnv(text) {
  const values = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || !line.includes('=')) continue;

    const separator = line.indexOf('=');
    const name = line.slice(0, separator).trim();
    values[name] = line.slice(separator + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return values;
}

let text;
try {
  text = await readFile(ENV_FILE, 'utf8');
} catch {
  console.error('Fichier .env introuvable : copiez .env.example en .env puis ajoutez votre clé.');
  process.exit(1);
}

const env = parseEnv(text);
const apiKey = KEY_NAMES.map((name) => env[name]).find(Boolean);

if (!apiKey || apiKey === 'votre_cle_ici') {
  console.error('Clé absente du fichier .env : ajoutez la ligne OMDB_API_KEY=votre_cle');
  process.exit(1);
}

const content = `// Fichier généré par scripts/generate-env.mjs à partir de .env : ne pas modifier.
// Exclu de Git (.gitignore).
export const OMDB_API_KEY = ${JSON.stringify(apiKey)};
`;

await writeFile(OUTPUT_FILE, content, 'utf8');
console.log('Clé OMDb copiée dans src/js/env.js');
