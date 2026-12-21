import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AudioProvider } from './context/AudioContext'
import { readSaved } from './storage'

// The class picked on an earlier visit. Set before the first paint, so the colours don't jump.
document.documentElement.dataset.theme = readSaved('portfolio-class') ?? 'warrior'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AudioProvider>
      <App />
    </AudioProvider>
  </StrictMode>,
)
