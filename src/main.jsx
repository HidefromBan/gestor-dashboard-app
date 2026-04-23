import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FormQuote } from './components/forms/FormQuote.jsx'
import { QuoteParent } from './components/forms/QuoteParent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>

  </StrictMode>,
)
