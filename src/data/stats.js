import { siteMedia } from './media'

/*
 * Dati statistici condivisi tra Home e pagina Servizi.
 *
 * Modificando qui i valori numerici si aggiornano automaticamente entrambe
 * le sezioni. Le etichette possono invece restare specifiche del contesto.
 */
export const SITE_STATS = [
  {
    id: 'managed-buildings',
    value: '60+',
    homeLabel: 'Condomini Amministrati',
    servicesLabel: 'Condomini amministrati',
    icon: siteMedia.icons.stats.buildings,
  },
  {
    id: 'experience-years',
    value: '25+',
    homeLabel: 'Anni di esperienza nel settore',
    servicesLabel: 'Anni di esperienza',
    icon: siteMedia.icons.stats.experience,
  },
  {
    id: 'professionals',
    value: '7+',
    homeLabel: 'Professionisti al Vostro servizio',
    servicesLabel: 'Professionisti al tuo servizio',
    icon: siteMedia.icons.stats.professionals,
  },
]
