import { siteMedia } from './media'

/*
 * Unica fonte dati del team.
 *
 * Per aggiungere o rimuovere un componente è sufficiente modificare questo
 * array: home, pagina Team e pagina Contatti si aggiornano automaticamente.
 */
export const teamMembers = [
  {
    id: 'egidia-taurino',
    given: 'Egidia',
    family: 'Taurino',
    role: 'Fondatrice e Amministratrice',
    expertise: 'Direzione dello studio · Gestione immobiliare · Consulenza condominiale',
    description:
      'Guida lo Studio dal 1999 con competenza, trasparenza e una visione moderna dell’amministrazione. Coordina ogni incarico con attenzione normativa e cura dei rapporti tra le persone.',
    image: siteMedia.team.egidia,
    featured: true,
  },
  {
    id: 'alessandra-carlucci',
    given: 'Alessandra',
    family: 'Carlucci',
    role: 'Area amministrativa e contabile',
    expertise: 'Contabilità condominiale · Rendiconti · Rapporti con i fornitori',
    description:
      'Segue con precisione la gestione amministrativa quotidiana, la documentazione contabile e la predisposizione dei rendiconti, assicurando chiarezza e puntualità in ogni pratica.',
    image: siteMedia.team.alessandra,
  },
  {
    id: 'alessia-pacifico',
    given: 'Alessia',
    family: 'Pacifico',
    role: 'Gestione clienti e assemblee',
    expertise: 'Assistenza ai condomini · Convocazioni · Gestione documentale',
    description:
      'È un punto di riferimento per i condomini e cura le attività organizzative legate alle assemblee, con un approccio disponibile, ordinato e orientato alla soluzione.',
    image: siteMedia.team.alessia,
  },
  {
    id: 'maria-vita-stasi',
    given: 'Maria Vita',
    family: 'Stasi',
    role: 'Coordinamento tecnico e manutenzioni',
    expertise: 'Interventi tecnici · Manutenzioni · Gestione delle urgenze',
    description:
      'Coordina sopralluoghi e interventi manutentivi, dialogando con tecnici e fornitori per garantire tempi certi, controllo dei lavori e continuità dei servizi condominiali.',
    image: siteMedia.team.maria,
  },
  {
    id: 'simona-cutugno',
    given: 'Simona',
    family: 'Cutugno',
    role: 'Segreteria e assistenza condomini',
    expertise: 'Front office · Pratiche amministrative · Supporto operativo',
    description:
      'Accoglie e organizza le richieste dei condomini, segue le pratiche operative e facilita una comunicazione diretta e puntuale tra lo Studio, i residenti e i fornitori.',
    image: siteMedia.team.simona,
  },
]

export const defaultTeamMemberIndex = Math.max(
  0,
  teamMembers.findIndex((member) => member.featured),
)
