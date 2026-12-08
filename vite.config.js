import {handleTogether} from './server/ai/together.service.js'
import { handleFeedback } from './server/feedback/service.js'
import { handleAssistant } from './server/assistant/service.js'
import { handleExperienceGeneration } from './server/ai/experience.service.js'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  plugins: [
    {
      name: 'laib-api-dev',
      configureServer(server) {
        const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
        server.middlewares.use('/api/together/generate', (req,res)=>handleTogether(req,res,env))
        server.middlewares.use('/api/laib-feedback', (req, res) => handleFeedback(req, res, env))
        server.middlewares.use('/api/laib-assistant', (req, res) => handleAssistant(req, res, env))
        server.middlewares.use('/api/experiences/generate', (req, res) => handleExperienceGeneration(req, res, env))
      },
    },
    react(),
    tailwindcss(),
  ],
}))
