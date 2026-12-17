import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RouteP from './RoutePage/RouteP.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouteP/>
  </StrictMode>,
)
