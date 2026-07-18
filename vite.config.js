import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build path-relative, so it works on GitHub Pages
// regardless of the repository name.
export default defineConfig({
  plugins: [react()],
  base: './',
  // Honor the PORT env var so preview tooling can assign a free port.
  server: { port: process.env.PORT ? Number(process.env.PORT) : undefined },
})
