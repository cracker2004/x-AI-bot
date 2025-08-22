import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // This ensures local dev server falls back to index.html for SPA routes
    historyApiFallback: true,
  },
  preview: {
    // Ensures vite preview (after build) also handles SPA fallback
    historyApiFallback: true,
  }
})
