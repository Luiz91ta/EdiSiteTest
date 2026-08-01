/*
 * Configurazione unica delle pagine pubbliche del sito.
 *
 * Per riordinare, rinominare o rimuovere una pagina dalla navigazione è
 * sufficiente modificare questo array: navbar desktop, menu mobile, footer e
 * route principali leggono tutti gli stessi record.
 *
 * Quando si aggiunge una pagina completamente nuova, oltre al record qui sotto
 * va registrato il relativo componente in `routeComponents` dentro App.jsx.
 */
export const SITE_PAGES = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'Chi siamo', path: '/chi-siamo' },
  { id: 'services', label: 'Servizi', path: '/servizi' },
  { id: 'team', label: 'Team', path: '/team' },
  { id: 'news', label: 'News', path: '/news' },
  { id: 'contact', label: 'Contatti', path: '/contatti' },
  { id: 'quote', label: 'Preventivo', path: '/preventivo' },
]
