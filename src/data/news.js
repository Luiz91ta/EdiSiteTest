import { publicAsset } from '../utils/publicAsset'

/*
 * Archivio centralizzato delle notizie.
 *
 * Proprietà obbligatorie:
 * - slug: identificativo univoco usato nell'URL
 * - title: titolo principale
 * - longDescription: testo completo dell'articolo, suddiviso in paragrafi
 *
 * Proprietà opzionali:
 * - image: percorso locale (/images/...) oppure URL esterno
 * - subtitle: sottotitolo editoriale
 * - shortDescription: anteprima mostrata nella pagina News
 * - date: data editoriale mostrata solo quando valorizzata
 * - sourceUrl: se presente, la card apre la fonte esterna; se assente,
 *   viene generata automaticamente la pagina interna /news/:slug
 *
 * Tutte le notizie alimentano l'archivio: le prime tre sono visibili subito e
 * il comando "Leggi altre notizie" ne aggiunge fino a sei per volta. Le prime
 * quattro, nello stesso ordine, alimentano anche la gallery automatica delle
 * ultime notizie. Inserire un nuovo record all'inizio dell'array lo rende la
 * notizia più recente senza rimuoverla dall'archivio.
 *
 * Per aggiungere o rimuovere una notizia è sufficiente modificare questo array.
 * Per nascondere un contenuto opzionale basta eliminare la relativa proprietà.
 */
export const newsItems = [
  {
    slug: 'bonus-edilizi-2026',
    title: 'Bonus edilizi 2026: cosa cambia per condomìni e proprietari',
    subtitle: 'Detrazioni, interventi e decisioni da programmare con attenzione',
    shortDescription:
      'Una sintesi delle agevolazioni per ristrutturazione, sicurezza ed efficienza energetica che interessano anche gli edifici condominiali.',
    longDescription: [
      'La programmazione dei lavori condominiali richiede una lettura coordinata delle agevolazioni disponibili, delle scadenze e dei requisiti tecnici. Prima di deliberare un intervento è utile verificare quali spese possano essere ammesse, quali documenti debbano essere raccolti e come ripartire correttamente gli importi tra i proprietari.',
      'Per gli interventi sulle parti comuni, l’amministratore svolge un ruolo centrale nel coordinamento tra assemblea, tecnici e imprese. Una valutazione preliminare consente di confrontare i preventivi, definire un quadro economico realistico e ridurre il rischio di variazioni non previste durante i lavori.',
      'Le percentuali e le condizioni fiscali possono cambiare nel tempo. Per questo ogni decisione deve essere verificata sulla normativa vigente e, quando necessario, con il supporto di professionisti fiscali e tecnici qualificati.',
    ],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=84',
    date: '17 dicembre 2025',
    category: 'Normativa e agevolazioni',
    sourceUrl: 'https://www.bassi-gestioni-immobiliari.it/2026-bonus-edilizi-nuovo-anno/',
  },
  {
    slug: 'riscaldamento-condominiale-regole-orari',
    title: 'Riscaldamento condominiale: regole, orari e responsabilità',
    shortDescription:
      'Zone climatiche, limiti di esercizio e controlli: gli aspetti da conoscere prima dell’avvio stagionale degli impianti centralizzati.',
    longDescription: [
      'L’accensione degli impianti termici dipende dalla zona climatica, dal periodo dell’anno e dai limiti giornalieri previsti. Una corretta gestione deve inoltre considerare manutenzione, controlli di efficienza e indicazioni contenute nel regolamento condominiale.',
      'Nel caso di impianto centralizzato, l’amministratore coordina gli adempimenti e comunica ai condomini orari, eventuali deroghe e interventi programmati. La trasparenza sulle impostazioni adottate aiuta a contenere i consumi e a prevenire contestazioni.',
    ],
    image:
      'https://images.unsplash.com/photo-1523413555809-0fb1d4da238d?auto=format&fit=crop&w=1600&q=84',
    date: '28 ottobre 2025',
    category: 'Gestione condominiale',
    sourceUrl: 'https://www.bassi-gestioni-immobiliari.it/accensione-del-riscaldamento-25/',
  },
  {
    slug: 'terreno-intorno-edificio-condominiale',
    title: 'Il terreno intorno all’edificio è sempre condominiale?',
    subtitle: 'Titoli di proprietà, aree comuni e criteri di ripartizione',
    longDescription: [
      'Cortili, giardini e aree che circondano un edificio possono rientrare tra le parti comuni, salvo che un titolo stabilisca espressamente una proprietà esclusiva. La verifica degli atti è quindi il primo passaggio per comprendere diritti, limiti d’uso e responsabilità.',
      'La qualificazione dell’area incide anche sulla manutenzione e sulla ripartizione delle spese. Prima di assumere decisioni è opportuno esaminare regolamento contrattuale, rogiti e documentazione catastale, evitando interpretazioni fondate soltanto sull’uso consolidato degli spazi.',
    ],
    date: '5 ottobre 2025',
    category: 'Parti comuni',
    sourceUrl: 'https://www.bassi-gestioni-immobiliari.it/proprietario-terreno-condominio/',
  },
  {
    slug: 'manutenzione-programmata-parti-comuni',
    title: 'Manutenzione programmata: prevenire costa meno che intervenire',
    subtitle: 'Un metodo pratico per proteggere edificio, sicurezza e bilancio',
    shortDescription:
      'Controlli periodici e priorità condivise trasformano la manutenzione da emergenza imprevedibile a processo gestibile.',
    longDescription: [
      'La manutenzione programmata permette di individuare in anticipo segnali di usura, infiltrazioni, criticità degli impianti e problemi di sicurezza. Un calendario di controlli, aggiornato sulla base delle caratteristiche dello stabile, aiuta a distribuire gli interventi nel tempo e a evitare lavorazioni urgenti più costose.',
      'Il punto di partenza è una ricognizione delle parti comuni e della documentazione disponibile. Da qui si costruisce un elenco di priorità che distingue gli interventi necessari, quelli migliorativi e quelli rinviabili, collegando ogni attività a una stima economica e a responsabilità precise.',
      'Una programmazione leggibile migliora anche il confronto in assemblea: i condomini dispongono di informazioni omogenee, possono valutare alternative e comprendono con maggiore chiarezza le ragioni delle spese proposte.',
    ],
    image: publicAsset('/images/about-meeting-room.jpg'),
    date: '18 settembre 2025',
    category: 'Approfondimenti dello Studio',
  },
  {
    slug: 'bilancio-condominiale-leggibile',
    title: 'Bilancio condominiale: come renderlo davvero leggibile',
    shortDescription:
      'Documenti ordinati, voci comprensibili e possibilità di verifica sono alla base di un rapporto di fiducia tra amministratore e condomini.',
    longDescription: [
      'Il rendiconto condominiale non è soltanto un insieme di numeri. Deve consentire ai condomini di comprendere entrate, uscite, disponibilità e posizioni individuali, collegando ogni movimento alla relativa documentazione.',
      'Una presentazione chiara separa la gestione ordinaria dalle spese straordinarie, evidenzia i criteri di riparto e rende immediatamente riconoscibili eventuali scostamenti rispetto al preventivo approvato. La possibilità di consultare fatture e giustificativi completa il quadro informativo.',
      'Quando il bilancio è organizzato con metodo, l’assemblea può concentrarsi sulle decisioni e non sulla ricostruzione dei dati. Trasparenza e tracciabilità diventano così strumenti concreti di buona amministrazione.',
    ],
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=84',
    date: '26 agosto 2025',
    category: 'Approfondimenti dello Studio',
  },
  {
    slug: 'acqua-in-condominio-controlli',
    title: 'Acqua in condominio: qualità, impianti e controlli',
    longDescription: [
      'La qualità dell’acqua dipende dalla rete pubblica ma anche dalle condizioni dell’impianto interno all’edificio. Serbatoi, autoclavi e tubazioni comuni richiedono controlli e manutenzione coerenti con le caratteristiche dello stabile.',
      'Segnalazioni relative a colore, odore o pressione devono essere raccolte con precisione e verificate coinvolgendo, quando necessario, gestore del servizio e tecnici qualificati. Una comunicazione tempestiva evita allarmismi e permette di individuare più rapidamente l’origine del problema.',
    ],
    image: publicAsset('/images/taranto.png'),
    date: '25 settembre 2025',
    category: 'Gestione condominiale',
    sourceUrl: 'https://www.bassi-gestioni-immobiliari.it/controllo-acqua-in-condominio/',
  },
]

export function getNewsSummary(item, maxLength = 185) {
  const source = item.shortDescription || item.longDescription[0]
  if (source.length <= maxLength) return source
  return `${source.slice(0, maxLength).trimEnd().replace(/[.,;:!?-]*$/, '')}…`
}

export function getNewsHref(item) {
  return item.sourceUrl || `/news/${item.slug}`
}
