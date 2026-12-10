import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + HashRouter so it works on GitHub Pages / Vercel / any static host
export default defineConfig({ base: './', plugins: [react()], resolve: { } })
