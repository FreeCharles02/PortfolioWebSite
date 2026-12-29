import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"
import './index.css'
import App from './App.tsx'
import BlueBlackTheme from './components/BlueBlackTheme.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BlueBlackTheme>
      <App />
    </BlueBlackTheme>
  </StrictMode>,
)
