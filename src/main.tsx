import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './app.tsx'

// Dev-preview harness. The real widget runs as a content script
// (src/content/main.tsx) mounted into a shadow root on soundcloud.com.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App host={document.documentElement} alwaysShow />
  </StrictMode>,
)
