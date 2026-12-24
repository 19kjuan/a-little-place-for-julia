import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// WhatsApp needs an absolute URL for the preview image (og:image).
// On Vercel it is detected automatically; elsewhere set VITE_SITE_URL.
function absoluteOgImage(): Plugin {
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  const siteUrl = (process.env.VITE_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : '')).replace(/\/$/, '')
  return {
    name: 'absolute-og-image',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', siteUrl)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), absoluteOgImage()],
})
