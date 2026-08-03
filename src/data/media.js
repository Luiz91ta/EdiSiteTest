import { publicAsset } from '../utils/publicAsset'

/*
 * Catalogo centralizzato di tutti gli asset visivi del sito.
 *
 * Per sostituire un'immagine, un'icona o un video è sufficiente modificare
 * il relativo valore in questo file. I percorsi che iniziano con "/" puntano
 * alla cartella public; gli URL https possono essere sostituiti con immagini
 * locali senza modificare i componenti.
 */
const siteMediaCatalog = {
  brand: {
    logo: '/images/logo.png',
  },
  hero: {
    poster: '/videos/hero-studio-taurino-poster.jpg',
    videoDesktop: '/videos/hero-studio-taurino.mp4',
    videoMobile: '/videos/hero-studio-taurino-mobile.mp4',
  },
  home: {
    cityPanorama: '/images/taranto.png',
    administrator: '/images/egidia-office.png',
    columns: '/images/columns.png',
    columnsMobile: '/images/colonne-mobile.png',
    appointmentOffice: '/images/office.png',
  },
  about: {
    hero: '/images/about-taranto.jpg',
    gallery: [
      {
        id: 'reception',
        src: '/images/about-reception.png',
        alt: 'Reception dello Studio Taurino',
        caption: 'Accoglienza',
      },
      {
        id: 'taranto',
        src: '/images/about-taranto.jpg',
        alt: 'Vista del Castello Aragonese e del mare di Taranto',
        caption: 'La nostra città',
      },
      {
        id: 'meeting-room',
        src: '/images/about-meeting-room.jpg',
        alt: 'Sala riunioni dello Studio Taurino',
        caption: 'Confronto',
      },
      {
        id: 'office',
        src: '/images/about-office.jpg',
        alt: 'Postazione di lavoro dello Studio Taurino',
        caption: 'Organizzazione',
      },
    ],
  },
  contact: {
    hero: '/images/contact-hero.png',
  },
  news: {
    hero: '/images/news-hero.jpg',
    featuredBook: '/images/quorum-rosa-cover.jpg',
    // Immagine usata automaticamente quando una notizia non dichiara `image`
    // oppure quando una sorgente esterna non è raggiungibile.
    defaultImage: '/images/about-taranto.jpg',
  },
  team: {
    egidia: '/images/team-egidia.png',
    alessandra: '/images/team-alessandra.png',
    alessia: '/images/team-alessia.png',
    maria: '/images/team-maria.png',
    simona: '/images/team-simona.png',
  },
  services: {
    hero: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=86',
  },
  icons: {
    linkTriangle: '/icons/link-triangle.png',
    stats: {
      buildings: '/icons/stat-condomini.png',
      experience: '/icons/stat-esperienza.png',
      professionals: '/icons/stat-professionisti.png',
    },
    services: {
      assemblee: '/icons/service-assemblee.png',
      rappresentanza: '/icons/service-rappresentanza.png',
      consulenze: '/icons/service-consulenze.png',
      esecuzioneAtti: '/icons/service-esecuzione-atti.png',
      gestioneContabile: '/icons/service-gestione-contabile.png',
      gestioneManutenzioni: '/icons/service-gestione-manutenzioni.png',
      gestioneEmergenze: '/icons/service-gestione-emergenze.png',
      ricognizioniTecniche: '/icons/service-sopralluoghi-tecnici.png',
    },
    footer: {
      mail: '/icons/footer/mail.png',
      telephone: '/icons/footer/telephone.png',
      marker: '/icons/footer/marker.png',
      web: '/icons/footer/web.png',
      facebook: '/icons/footer/facebook.png',
      instagram: '/icons/footer/instagram.png',
      linkedin: '/icons/footer/linkedin.png',
      whatsapp: '/icons/footer/whatsapp.png',
    },
  },
}

function resolvePublicPaths(value) {
  if (Array.isArray(value)) return value.map(resolvePublicPaths)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolvePublicPaths(item)]),
    )
  }
  return publicAsset(value)
}

export const siteMedia = resolvePublicPaths(siteMediaCatalog)

export const studioMapEmbedUrl =
  'https://www.google.com/maps?q=Studio%20Consulenza%20e%20Marketing%20di%20Taurino%20Egidia%2C%20Via%20Salinella%203%20A%2FB%2C%2074121%20Taranto%20TA&output=embed'
