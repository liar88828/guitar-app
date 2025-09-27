import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main-style.css'
import { RouterProvider } from 'react-router'
import { router } from './main-route.tsx'

createRoot( document.getElementById( 'root' )! ).render(
  <StrictMode>
    <RouterProvider router={ router } />
  </StrictMode>,
)
