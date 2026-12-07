import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** @see https://vite.dev/config/ */
export default defineConfig({
  plugins: [react()],
  resolve: {
    /** Aliases are taken from `paths` in tsconfig.app.json */
    tsconfigPaths: true,
  },
})
