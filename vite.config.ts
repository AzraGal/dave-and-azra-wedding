import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { pages } from "./src/content/pages.ts"

/** Writes an HTML file per page so direct links like /logistics work on GitHub Pages. */
function htmlPerPage(): Plugin {
  return {
    name: "html-per-page",
    apply: "build",
    closeBundle() {
      const dist = fileURLToPath(new URL("./dist", import.meta.url))
      const html = readFileSync(`${dist}/index.html`, "utf8")
      for (const { path, title } of Object.values(pages)) {
        if (path === "/") continue
        mkdirSync(dist + path, { recursive: true })
        writeFileSync(`${dist}${path}/index.html`, html.replaceAll(pages.home.title, title))
      }
      // GitHub Pages serves this for unknown addresses; the router then sends people Home.
      writeFileSync(`${dist}/404.html`, html)
    },
  }
}

export default defineConfig({
  // GitHub Pages serves the site from /<repo name>/. Change to "/" if you add a custom domain.
  base: "/dave-and-azra-wedding/",
  plugins: [react(), tailwindcss(), htmlPerPage()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
})
