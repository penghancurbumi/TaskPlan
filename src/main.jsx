import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Temporal } from "@js-temporal/polyfill"
import { ThemeProvider } from './features/dashboard/context/ThemeContext.jsx'
import { UserProvider } from './features/dashboard/context/userContext.jsx'
import './main.css'
import 'cally';

if (!globalThis.Temporal) {
  globalThis.Temporal = Temporal;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <ThemeProvider>
        <BrowserRouter>
          <UserProvider>
              <App />
          </UserProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
 
)
