import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Configuration multi-pages : Vite produit un bundle JS distinct par page HTML.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        search: resolve(import.meta.dirname, 'search.html'),
        movie: resolve(import.meta.dirname, 'movie.html'),
      },
    },
  },
});
