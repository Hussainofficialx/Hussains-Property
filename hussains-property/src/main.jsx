import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

import { AuthProvider } from './context/AuthContext'
import { PropertyProvider } from './context/PropertyContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <PropertyProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PropertyProvider>
    </AuthProvider>
  </StrictMode>,
)
