import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './i18n'
import './fonts.css'
import './styles.css'

// GitHub Pages e alcuni browser ripristinano la vecchia posizione prima che
// React monti la route. La gestione manuale evita che la Home compaia a meta
// pagina durante il primo rendering.
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
)
