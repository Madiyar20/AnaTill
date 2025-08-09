import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './Project_pages/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
