# Studio Egidia Taurino — React website

Implementazione responsive del sito “Egidia-site”, realizzata con React, React Router e Vite.

Versione corrente del pacchetto: **v47 — font allineati alla resa Google Fonts**.

## Avvio

```bash
npm install
npm run dev
```

## Pagine

- `/` — Home
- `/chi-siamo` — Storia, approccio, gallery e valori dello Studio
- `/servizi` — Servizi dello Studio
- `/team` — Team
- `/news` — Elenco delle notizie
- `/news/:slug` — Dettaglio interno delle notizie senza fonte esterna
- `/contatti` — Contatti
- `/preventivo` — Richiesta di preventivo personalizzato

I membri del team sono gestiti centralmente in `src/data/team.js`: Egidia Taurino
è il profilo principale e alimenta la hero dedicata alla fondatrice. I contenuti
della Home e della pagina Servizi sono centralizzati in `src/data/services.js`.
Gli altri percorsi di immagini, icone e video sono raccolti in
`src/data/media.js`. Le notizie sono gestite in un unico punto,
`src/data/news.js`. Email, numeri di telefono e collegamenti social sono
centralizzati in `src/data/site.js`. Le pagine visibili nei menu sono raccolte
in `src/data/navigation.js`, mentre apertura dello Studio e disponibilità degli
appuntamenti si modificano da `src/data/schedule.js`.

## Build di produzione

```bash
npm run build
npm run preview
```

## Pubblicazione su GitHub Pages

Questa versione è già configurata per funzionare in un sottopercorso come
`https://username.github.io/nome-repository/`, senza dover conoscere in anticipo
username e nome del repository:

- Vite usa `base: './'` in `vite.config.js`;
- React usa `HashRouter`, quindi le pagine interne hanno URL come
  `#/servizi` e il refresh non genera un errore 404;
- immagini, icone e video locali rispettano automaticamente il base path;
- gli ancoraggi interni restano compatibili con il router;
- la build di Vite viene pubblicata dalla cartella corretta, `dist`.
- Poppins, Playfair Display e Roboto sono inclusi localmente nella build e non
  dipendono dal caricamento di Google Fonts o dai pacchetti `@fontsource`;
- i pesi tipografici corrispondono esattamente a quelli richiesti dalla v43:
  Poppins 300/400/500/600/700, Playfair Display variabile e Roboto 400/500/700.

Dopo aver creato un repository GitHub vuoto, eseguire:

```bash
npm install
git init
git add .
git commit -m "Pubblicazione sito Studio Taurino"
git branch -M main
git remote add origin https://github.com/USERNAME/NOME-REPOSITORY.git
git push -u origin main
npm run deploy
```

Poi aprire **Settings > Pages** nel repository e selezionare:

- **Source:** Deploy from a branch
- **Branch:** `gh-pages`
- **Folder:** `/ (root)`

I deploy successivi richiedono soltanto:

```bash
npm run deploy
```

Non aggiungere il campo `homepage` al `package.json`: è una configurazione di
Create React App e non viene usata da Vite.

## Funzionalità

- layout desktop, tablet e mobile;
- navbar unica su tutte le pagine, con riduzione progressiva allo scroll;
- internazionalizzazione completa italiano/inglese con italiano predefinito,
  selettore desktop con icona globo e switch `IT | ENG` nel menu mobile;
- link desktop centrati sui due assi indipendentemente dal divider animato;
- menu mobile a piena viewport con apertura dall'alto, icona hamburger/X,
  ingresso progressivo delle voci, chiusura inversa, tasto Esc e blocco dello scroll;
- navigazione con scroll fluido;
- pagine dedicate Home, Chi siamo, Servizi, Team, News, Contatti e Preventivo;
- hero Team editoriale con presentazione della fondatrice e aree di competenza
  ricavate automaticamente dal profilo `featured`;
- carosello automatico delle ultime quattro notizie con frecce manuali, swipe touch
  e riavvolgimento ciclico, seguito dall'archivio a tre colonne con caricamento progressivo;
- video hero responsive in loop, sospeso automaticamente quando la sezione non è visibile;
- sezioni, palette e gerarchia coerenti con il frame Figma;
- carosello team infinito con focus progressivo, paginazione, swipe touch e 1–5 card responsive;
- Google Maps condivisa tra Home e Contatti sulla sede di Via Salinella 3 A/B, Taranto;
- calendario unico per richieste di appuntamento, richiamabile dalla Home e dalla pagina Chi siamo, con toast di conferma e riepilogo;
- CTA operative;
- moduli Contatti e Preventivo validati con Yup, invio abilitato solo a dati corretti e toast custom;
- errori dei moduli mostrati soltanto dopo una modifica reale del relativo campo;
- asset fotografici originali del progetto Figma inclusi in `public/images`;
- dati del team centralizzati in `src/data/team.js`;
- servizi e relative immagini centralizzati in `src/data/services.js`;
- catalogo degli altri asset, video e URL esterni in `src/data/media.js`;
- contatti e social globali in `src/data/site.js`;
- navigazione principale, mobile, footer e route centralizzate in `src/data/navigation.js`;
- orari di apertura mostrati in Home, Chi siamo e Contatti, giorni prenotabili e slot del calendario centralizzati in `src/data/schedule.js`;
- CTA testuali della Home con triangolo animato verticalmente e allineato al testo;
- prime sezioni di Servizi, Contatti, Preventivo e Team adattate alla viewport desktop, con altezza naturale di sicurezza quando il contenuto richiede più spazio;
- stile globale e breakpoint in `src/styles.css`.

# Versione 45 — Correzione resa online

- Inclusi localmente Poppins, Playfair Display e Roboto con i pesi realmente
  utilizzati dal sito, eliminando i cambi di metrica durante il caricamento.
- Eliminato l'overflow orizzontale causato dalle animazioni di ingresso da
  destra e dalle slide duplicate del carosello Team.
- Resi verticali i reveal delle sezioni, così l'animazione non modifica mai la
  larghezza dipinta della pagina.
- Disattivato lo scorrimento fluido globale e mantenuto quello esplicito delle
  CTA: l'apertura e i cambi di route partono immediatamente dalla posizione
  corretta.
- Impostato il ripristino manuale della posizione per evitare che GitHub Pages
  riapra la Home a metà pagina.
- Ridotto a quattro secondi il fallback del loader video; il poster garantisce
  comunque la resa immediata della hero.
- Rafforzato il comportamento `prefers-reduced-motion` per utenti e dispositivi
  che richiedono animazioni ridotte.

# Versione 46 — Reveal orizzontali e navbar essenziale

- Ripristinati i reveal da sinistra e da destra per tutti gli elementi marcati
  con `data-reveal="left"` e `data-reveal="right"`.
- Conservato il contenimento orizzontale della pagina per impedire alle
  animazioni di generare scrollbar o spostamenti del layout.
- Rimossi telefono ed e-mail dalla navbar desktop e dal menu mobile.
- Conservati telefono ed e-mail nel footer, nella pagina Contatti e nei moduli,
  dove continuano a essere disponibili per l'utente.

# Versione 47 — Font allineati alla v43

- Sostituiti i precedenti font forniti dai pacchetti `@fontsource` con file
  WOFF2 espliciti conservati in `src/assets/fonts`.
- Aggiornato Roboto alla revisione 3.015, la stessa rilevata nella versione
  Google Fonts della v43, per uniformare larghezze e metriche dei testi.
- Ripristinato Playfair Display nel formato variabile usato dalla versione di
  riferimento, inclusi gli assi di peso normali e corsivi.
- Conservate inalterate le correzioni v46: reveal orizzontali contenuti e
  navbar priva di telefono ed e-mail.

## Gestione delle traduzioni

I testi italiani sono raccolti in `src/locales/it.js`; le traduzioni inglesi
sono in `src/locales/en.js`. Le chiavi seguono le aree funzionali del sito
(`common`, `navigation`, `home`, `about`, `servicesPage`, `teamPage`, `news`,
`contact`, `quote`, `forms` e `booking`) e hanno la stessa struttura in entrambe
le lingue. `src/data/localized.js` unisce le traduzioni ai record strutturali di
servizi, team, statistiche e news, lasciando invariati nomi propri, URL, asset e
recapiti. La lingua scelta viene conservata nel browser; in assenza di una
preferenza viene sempre usato l'italiano.

## Gestione delle pagine e della navigazione

Per rinominare, riordinare o rimuovere una pagina intervieni sull’array
`SITE_PAGES` in `src/data/navigation.js`. La modifica aggiorna automaticamente
navbar desktop, menu mobile, footer e route principali. Per aggiungere una pagina
nuova crea il relativo componente, aggiungilo a `routeComponents` in `App.jsx` e
inserisci un solo record in `SITE_PAGES`.

## Gestione degli orari e degli appuntamenti

Gli orari si modificano esclusivamente in `src/data/schedule.js`:

- `STUDIO_OPENING_HOURS` aggiorna il testo degli orari di apertura nella Home, negli overlay di Chi siamo e nella pagina Contatti;
- `APPOINTMENT_HOURS` aggiorna il testo della Home, i giorni selezionabili e gli slot del calendario;
- `APPOINTMENT_SLOT_MINUTES` cambia la durata/intervallo degli slot;
- `APPOINTMENT_CLOSED_DATES` permette di bloccare date specifiche nel formato `AAAA-MM-GG`.

Ogni giorno può contenere una o più fasce orarie, così sono gestibili anche
aperture spezzate tra mattina e pomeriggio.

## Gestione delle immagini

Per sostituire un asset generale modifica soltanto il relativo valore in
`src/data/media.js`. I percorsi che iniziano con `/` puntano a `public` e vengono
adattati automaticamente al sottopercorso di pubblicazione, mentre gli URL
`https://` sono immagini remote. Le immagini dei singoli servizi sono
invece dichiarate accanto ai relativi contenuti in `src/data/services.js`, così
ogni servizio resta un record autonomo e facilmente manutenibile.

## Gestione dei servizi

Per aggiungere, modificare, riordinare o rimuovere un servizio intervieni
soltanto sull’array `studioServices` in `src/data/services.js`. Ogni record
contiene identificativo, numero, titolo, testi, icona, immagine e testo
alternativo. La modifica viene applicata automaticamente sia alla Home sia alla
pagina Servizi. Le fotografie locali sono raccolte in
`public/images/services`.

## Gestione del team

Per aggiungere, modificare o rimuovere una persona intervieni soltanto sull’array
`teamMembers` in `src/data/team.js`. Nome, ruolo, descrizione, competenze e
immagine verranno aggiornati automaticamente nella home, nella pagina Team e
nella pagina Contatti. Imposta `featured: true` sul profilo della fondatrice da
mostrare nella hero della pagina Team e da selezionare all’apertura del carosello.
Nella hero, le aree di competenza sono generate separando il campo `expertise`
con il carattere `·`, senza richiedere modifiche al componente.

## Gestione delle news

Per aggiungere, modificare o rimuovere una notizia intervieni soltanto sull’array
`newsItems` in `src/data/news.js`. Ogni elemento richiede `slug`, `title` e
`longDescription`. `image`, `subtitle`, `shortDescription`, `date` e `sourceUrl` sono
opzionali:

- senza `image` viene usata l’immagine di default definita in `src/data/media.js`;
- senza `shortDescription` l’anteprima deriva dal primo paragrafo della descrizione;
- senza `date` la data non viene mostrata;
- con `sourceUrl` la card apre la fonte esterna;
- senza `sourceUrl` viene generata la pagina interna `/news/:slug`.

Il primo elemento dell’array è la notizia principale. Gli elementi successivi
alimentano, nello stesso ordine, l'archivio: i primi tre sono visibili subito e
il comando “Leggi altre notizie” ne carica fino a sei per volta. I primi quattro elementi dopo
la notizia principale alimentano anche il carosello continuo delle ultime
notizie: il nastro scorre in modo infinito, può essere mosso con le frecce e
supporta lo swipe sui dispositivi touch. Per rendere una nuova notizia la più
recente, inseriscila subito dopo il primo elemento. La presenza nel carosello
non la rimuove dall'archivio.

## Contatti nell'header

Telefono ed email mostrati nell'angolo della navbar estesa provengono da
`src/data/site.js`, come i riferimenti presenti nella pagina Contatti e nel
footer. La fascia superiore separata non viene più utilizzata; su viewport
intermedie o nello stato compatto allo scroll i contatti rapidi vengono nascosti
per preservare la leggibilità della navigazione. Le stesse informazioni sono
disponibili nella parte finale del menu mobile, insieme al collegamento
“Mio Condominio”.

## Integrazioni da completare per la pubblicazione

Il modulo contatti, il modulo preventivo e la richiesta di appuntamento
gestiscono validazione e conferma lato frontend, ma non trasmettono ancora
dati. Prima della pubblicazione collegare `ContactForm`, `QuoteForm` e
`AppointmentBooking` a un backend o a un servizio email e completare l’informativa
privacy.
### Modificare i numeri condivisi

I valori `60+`, `25+` e `7+` sono definiti una sola volta in
`src/data/stats.js`. Una modifica in questo file aggiorna automaticamente sia
la sezione “Scegli la Professionalità” della Home sia “La cura quotidiana del
tuo condominio” nella pagina Servizi.
# Versione 44 — GitHub Pages

- Sostituito `BrowserRouter` con `HashRouter` per eliminare i 404 al refresh.
- Aggiunta configurazione Vite con base path relativo e indipendente dal nome del repository.
- Resi compatibili con il sottopercorso tutti gli asset locali in `public`.
- Corretti gli ancoraggi interni per la navigazione basata su hash.
- Aggiunti `gh-pages`, gli script `predeploy`/`deploy`, `.nojekyll` e `.gitignore`.
- Documentata la procedura completa di pubblicazione e aggiornamento.

# Versione 43

- Traduzione completa italiano/inglese e lingua italiana predefinita.
- Selettore desktop con globo e menu a tendina; switch `IT | ENG` nel menu mobile.
- Divider mobile spostato subito sotto le pagine e “Mio condominio” nell'angolo inferiore destro.
- Corretto lo stato del menu aperto quando la navbar è già compatta.
- Card dei collaboratori distanziate dai bordi su mobile, senza modificare la hero di Egidia.
- Centratura esatta della News successiva dopo frecce e swipe mobile.
- Errori di validazione dorati in tutti i form.
- Icone dei Servizi animate e dorate all'hover desktop.
- Footer con logo in basso a sinistra e firma più leggibile in basso a destra; logo nascosto su mobile.
