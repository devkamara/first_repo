import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },

  test: { environment: "jsdom", globals: true, setupFiles: "./src/tests/setup.js" },

  plugins: [react()],
})
