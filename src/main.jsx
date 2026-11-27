import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import DevisProfitio from './DevisProfitio.jsx'

const path = window.location.pathname.replace(/\/+$/, '');
const isProfitioQuote = path === '/devis/profitio-dev-2026-004';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isProfitioQuote ? <DevisProfitio /> : <App />}
  </StrictMode>,
)