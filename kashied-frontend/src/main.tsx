import { StrictMode } from 'react'
import { MotionConfig } from 'framer-motion'
import { createRoot } from 'react-dom/client'
import '@/styles/index.css'
import '@/styles/glass.css'
import '@/styles/contact-glass.css'
import '@/styles/upskill-glass.css'
import App from '@/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)
