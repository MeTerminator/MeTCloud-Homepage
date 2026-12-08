import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    rolldownOptions: {
      input: {
        index: fileURLToPath(new URL("./index.html", import.meta.url)),
        "image-cache": fileURLToPath(new URL("./image-cache.ts", import.meta.url)),
      },
      output: {
        entryFileNames: ({ name }) =>
          name === "image-cache" ? "image-cache.js" : "assets/[name]-[hash].js",
      },
    },
  },
})
