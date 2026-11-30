// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // La dirección donde se publicará el sitio, en GitHub Pages: https:// y tu usuario de GitHub.
  // Con ella Astro escribe las direcciones completas del mapa del sitio y de Open Graph.
  // La «base», el nombre del repositorio, se agrega en la semana 8, al publicar.
  site: 'https://nilosalvador.github.io',
  // Solo para las capturas del vídeo: el sitio compilado dentro de su carpeta, como lo sirve GitHub Pages.
  outDir: './dist/diseno-web-ijam',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});