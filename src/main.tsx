// Import React
import { StrictMode } from 'react'
// Import React Dom
import { createRoot } from 'react-dom/client'
// Import Component App
import App from './App.tsx'
// Import Styles
import './styles/global.scss'

// Create App In Element Root
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
