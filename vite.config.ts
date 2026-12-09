import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
// Production (DreamHost) is served at the domain root: base "/".
// The GitHub Pages preview is served at https://xtionace.github.io/biobuilds/,
// so its workflow builds with PAGES_BASE=/biobuilds/.
const isPagesPreview = Boolean(process.env.PAGES_BASE)

export default defineConfig({
  base: process.env.PAGES_BASE ?? "/",
  plugins: [
    react(),
    tailwindcss(),
    {
      // Keep the preview out of search engines; production HTML is untouched.
      name: "pages-preview-noindex",
      transformIndexHtml() {
        if (!isPagesPreview) return []
        return [
          {
            tag: "meta",
            attrs: { name: "robots", content: "noindex, nofollow" },
            injectTo: "head",
          },
        ]
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
