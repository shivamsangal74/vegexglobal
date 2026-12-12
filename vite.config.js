import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { enquiryApi } from './server/enquiry.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      {
        name: 'enquiry-mail',
        configureServer(server) {
          server.middlewares.use(enquiryApi(env))
        },
        configurePreviewServer(server) {
          server.middlewares.use(enquiryApi(env))
        },
      },
    ],
  }
})
