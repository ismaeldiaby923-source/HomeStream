/**
 * Recopie la clé OMDb du fichier .env dans src/js/env.js.
 *
 * Pourquoi ? Live Server refuse de servir les fichiers qui commencent par un point
 * (.env renvoie une erreur 404), le navigateur ne peut donc pas lire .env directement.
 * Les deux fichiers sont exclus de Git : la clé n'est jamais publiée.
 *
 * Utilisation (à relancer après chaque changement de clé) :
 *   node scripts/generate-env.mjs
 */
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
