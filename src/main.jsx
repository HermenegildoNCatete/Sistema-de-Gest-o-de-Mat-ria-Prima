import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Routing from './router/router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Routing/>
  </StrictMode>,
)
