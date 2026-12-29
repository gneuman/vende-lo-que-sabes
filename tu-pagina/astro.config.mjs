import { defineConfig } from 'astro/config'
import sitio from './src/data/sitio.json' with { type: 'json' }

// Página estática: cero JavaScript en el navegador. Cloudflare la sirve tal cual.
export default defineConfig({
  site: sitio.dominio,
  trailingSlash: 'always',
})
