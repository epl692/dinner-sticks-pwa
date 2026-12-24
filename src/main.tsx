import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './presentation/theme/fonts.css'
import './index.css'
import './presentation/theme/tokens.css'
import './presentation/theme/globalStyles.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
