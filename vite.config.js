import {handleFeedback} from './server/feedback/service.js'

import { handleAssistant } from './server/assistant/service.js'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({mode}) => ({
  plugins: [
    {name:'laib-assistant-dev',configureServer(server){const env={...loadEnv(mode,process.cwd(),''),...process.env};server.middlewares.use('/api/laib-feedback',(req,res)=>handleFeedback(req,res,env));server.middlewares.use('/api/laib-assistant',(req,res)=>handleAssistant(req,res,env))}},
    react(),
    tailwindcss(),
  ],
}))
