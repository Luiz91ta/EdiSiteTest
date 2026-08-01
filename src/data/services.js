import { siteMedia } from './media'
import { publicAsset } from '../utils/publicAsset'

/*
 * Fonte unica dei servizi per Home e pagina Servizi.
 *
 * Per aggiungere, rimuovere o riordinare un servizio basta intervenire su
 * questo array. Immagine, icona, testi e ancoraggio appartengono allo stesso
 * record e si aggiornano automaticamente in tutte le sezioni che lo usano.
 */
export const studioServices = [
  {
    id: 'assemblee',
    number: '01',
    title: 'Assemblee',
    short: 'Decisioni chiare, partecipate e correttamente verbalizzate.',
    description:
      'Pianifichiamo e coordiniamo assemblee ordinarie e straordinarie con un ordine del giorno chiaro, moderazione imparziale e verbali puntuali. Prepariamo la documentazione, facilitiamo il confronto e seguiamo l’esecuzione delle delibere.',
    icon: siteMedia.icons.services.assemblee,
    image: publicAsset('/images/services/assemblee.png'),
    imageAlt: 'Professionisti riuniti durante un’assemblea',
  },
  {
    id: 'rappresentanza',
    number: '02',
    title: 'Rappresentanza',
    short: 'Gli interessi del condominio tutelati in ogni interlocuzione.',
    description:
      'Rappresentiamo attivamente il condominio nei rapporti con enti pubblici, uffici, professionisti e fornitori esterni. Gestiamo comunicazioni e adempimenti con fermezza, trasparenza e attenzione agli interessi comuni.',
    icon: siteMedia.icons.services.rappresentanza,
    image: publicAsset('/images/services/rappresentanza.png'),
    imageAlt: 'Incontro professionale con documenti e dati sul tavolo',
  },
  {
    id: 'consulenze',
    number: '03',
    title: 'Consulenze',
    short: 'Risposte concrete per questioni tecniche, normative ed economiche.',
    description:
      'Offriamo consulenze mirate in presenza o da remoto. Analizziamo ogni caso, verifichiamo il quadro normativo e costruiamo soluzioni pratiche, comprensibili e sostenibili per il condominio e per i singoli proprietari.',
    icon: siteMedia.icons.services.consulenze,
    image: publicAsset('/images/services/consulenze.png'),
    imageAlt: 'Professionisti durante una consulenza tecnica',
  },
  {
    id: 'esecuzione-atti',
    number: '04',
    title: 'Esecuzione atti',
    short: 'Dalle necessità operative alla documentazione corretta.',
    description:
      'Traduciamo le esigenze del condominio in comunicazioni, richieste e atti formalmente corretti. Organizziamo la documentazione necessaria e accompagniamo ogni pratica fino alla sua conclusione.',
    icon: siteMedia.icons.services.esecuzioneAtti,
    image: publicAsset('/images/services/esecuzione-atti.png'),
    imageAlt: 'Documenti contrattuali pronti per essere esaminati e firmati',
  },
  {
    id: 'gestione-contabile',
    number: '05',
    title: 'Gestione contabile',
    short: 'Conti leggibili, tracciabili e sempre a disposizione.',
    description:
      'Gestiamo il conto corrente e la contabilità condominiale, predisponendo preventivi, riparti e rendiconti chiari. Ogni movimento è documentato e consultabile, per offrire ai condomini un quadro economico sempre trasparente.',
    icon: siteMedia.icons.services.gestioneContabile,
    image: publicAsset('/images/services/gestione-contabile.png'),
    imageAlt: 'Calcolatrice digitale utilizzata per la gestione contabile',
  },
  {
    id: 'gestione-manutenzioni',
    number: '06',
    title: 'Gestione manutenzioni',
    short: 'Ogni intervento seguito dalla richiesta alla verifica finale.',
    description:
      'Coordiniamo e supervisioniamo gli interventi di manutenzione dalla chiamata al saldo. Selezioniamo i professionisti, verifichiamo tempi e costi e controlliamo la corretta esecuzione dei lavori.',
    icon: siteMedia.icons.services.gestioneManutenzioni,
    image: publicAsset('/images/services/gestione-manutenzioni.png'),
    imageAlt: 'Tecnico al lavoro su un progetto di manutenzione',
  },
  {
    id: 'gestione-emergenze',
    number: '07',
    title: 'Gestione emergenze',
    short: 'Presenza e coordinamento quando il tempo conta.',
    description:
      'Gestiamo guasti e criticità con una procedura strutturata. Dalla diagnosi al ripristino coordiniamo tecnici, comunicazioni e accessi, mantenendo i condomini informati durante tutte le fasi dell’intervento.',
    icon: siteMedia.icons.services.gestioneEmergenze,
    image: publicAsset('/images/services/gestione-emergenze.png'),
    imageAlt: 'Persona al telefono durante la gestione di un’emergenza',
  },
  {
    id: 'ricognizioni-tecniche',
    number: '08',
    title: 'Ricognizioni tecniche',
    short: 'Conoscere lo stato dell’immobile per intervenire meglio.',
    description:
      'Organizziamo sopralluoghi tecnici sugli immobili e sugli impianti, individuiamo priorità e urgenze e verifichiamo la conformità dei servizi. Le risultanze diventano una base chiara per programmare gli interventi.',
    icon: siteMedia.icons.services.ricognizioniTecniche,
    image: publicAsset('/images/services/ricognizioni-tecniche.png'),
    imageAlt: 'Professionisti durante una ricognizione tecnica in uno stabilimento',
  },
]
