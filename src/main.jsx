import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router'
import { ContactContextProvider } from './Context/ContactContext.jsx'
import { AuthContextProvider } from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthContextProvider>
        <ContactContextProvider>
          <App />
        </ContactContextProvider>
      </AuthContextProvider>
    </BrowserRouter>
  </StrictMode>
)
