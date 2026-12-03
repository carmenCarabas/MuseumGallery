import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// the browser cannot call api.artic.edu directly from localhost,
// so the Vite server forwards every request that starts with /artic-api
const articProxy = {
  '/artic-api': {
    target: 'https://api.artic.edu',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/artic-api/, ''),
    // the API documentation asks for a header with the project name
    headers: { 'AIC-User-Agent': 'museum-gallery (student project)' },
    configure: (proxy) => {
      // the API refuses requests that say they come from another site,
      // so we remove the headers that point to localhost
      proxy.on('proxyReq', (proxyReq) => {
        proxyReq.removeHeader('origin')
        proxyReq.removeHeader('referer')
      })
    },
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy: articProxy },
  preview: { proxy: articProxy },
})