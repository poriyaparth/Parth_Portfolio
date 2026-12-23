import { activity } from './server/activity.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { contact } from './server/contact.mjs'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'contact',
      configureServer(server) {
        server.middlewares.use('/api/activity', activity)
        server.middlewares.use('/api/contact', contact())
      },
    },
  ],
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/inbox/**'],
    },
  },
})
