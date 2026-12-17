import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { detectShaderSupport } from '@/lib/shaderSupport'

document.documentElement.dataset.shaders = detectShaderSupport() ? 'on' : 'off'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
