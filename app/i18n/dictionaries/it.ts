import type { Dictionary } from "../types";

/**
 * Italiano. Contenuti basati sul protocollo dello studio PATHOS.
 */
export const it: Dictionary = {
  common: {
    skipToContent: "Vai al contenuto principale",
    mainNavigation: "Navigazione principale",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    changeLanguage: "Cambia lingua",
    switchToDarkTheme: "Passa al tema scuro",
    switchToLightTheme: "Passa al tema chiaro",
    breadcrumb: "Percorso di navigazione",
    backToTop: "Torna su",
    externalLink: "(link esterno)",
    comingSoon: "Disponibile a breve",
    onThisPage: "In questa pagina",
  },
  nav: {
    home: "Home",
    about: "Lo studio",
    steeringCommittee: "Comitato",
    healthcareProfessionals: "Professionisti sanitari",
    patientsPublic: "Pazienti e cittadini",
    studyProgress: "Avanzamento",
  },
  footer: {
    tagline:
      "PATHOS – Prophylactic Antibiotics in THOracic trauma, studio osservazionale internazionale sull'uso degli antibiotici negli adulti con fratture costali.",
    contactHeading: "Contatti",
    navigationHeading: "Esplora",
    followHeading: "Seguici",
    rights: "Tutti i diritti riservati.",
  },
  pages: {
    home: {
      seo: {
        title: "Studio PATHOS | Profilassi antibiotica nelle fratture costali",
        description:
          "PATHOS è uno studio osservazionale internazionale sull'uso della profilassi antibiotica negli adulti con fratture costali da trauma toracico chiuso, in 150 centri.",
      },
      hero: {
        eyebrow: "Studio osservazionale internazionale · Raccolta dati 2027",
        title: "Profilassi antibiotica nel trauma toracico chiuso e nelle fratture costali",
        lead: "La polmonite è una delle complicanze più gravi delle fratture costali, ma non esistono prove sull'utilità degli antibiotici preventivi nei pazienti che non necessitano di drenaggio toracico. PATHOS descriverà come vengono usati gli antibiotici per questi pazienti nel mondo.",
        primaryCta: "Partecipa come centro",
        secondaryCta: "Lo studio",
        facts: [
          { value: "150", label: "Centri previsti" },
          { value: "3.000", label: "Pazienti previsti" },
          { value: "30 giorni", label: "Finestra di raccolta dati" },
        ],
      },
      quickLinks: {
        heading: "Esplora PATHOS",
        originalStudies: {
          title: "Documenti originali dello studio",
          description: "Protocollo, schede di raccolta dati e documenti di supporto.",
        },
        readPaper: {
          title: "Leggi l'articolo",
          description: "Protocollo e risultati pubblicati, liberamente accessibili su riviste open access.",
        },
        healthcareProfessionals: {
          title: "Per i professionisti sanitari",
          description: "Eleggibilità, raccolta dati con REDCap e come aderire come centro.",
        },
        patientsPublic: {
          title: "Per pazienti e cittadini",
          description: "Di cosa tratta lo studio e come vengono protette le informazioni.",
        },
        translations: {
          title: "Traduzioni",
          description: "Materiali dello studio in altre lingue.",
        },
      },
      design: {
        heading: "Disegno dello studio",
        intro:
          "Uno studio di coorte prospettico, internazionale e multicentrico su adulti con fratture costali confermate radiologicamente da trauma toracico chiuso.",
        steps: [
          {
            title: "Centri in tutto il mondo",
            description:
              "Ospedali reclutati attraverso le reti traumatologiche esistenti, in diversi continenti, livelli di reddito e sistemi sanitari, con almeno un trauma center maggiore per paese.",
          },
          {
            title: "Pazienti eleggibili",
            description:
              "Adulti (dai 18 anni) che accedono al pronto soccorso con una o più fratture costali confermate radiologicamente, sia dimessi sia ricoverati.",
          },
          {
            title: "Raccolta dati di 30 giorni",
            description:
              "Ogni centro include tutti i pazienti eleggibili in una finestra di 30 giorni tra aprile e dicembre 2027, con follow-up fino alla dimissione, al 30° giorno di ricovero o al decesso.",
          },
          {
            title: "Team locali",
            description:
              "Un referente locale e fino a tre collaboratori per centro inseriscono i dati in REDCap; nei centri selezionati validatori indipendenti controllano il 10% dei casi.",
          },
        ],
      },
      quote: {
        text: "PATHOS fornirà dati di base importanti sulla diffusione e sulla variabilità della profilassi antibiotica in questa popolazione, a supporto del disegno di un futuro studio randomizzato controllato.",
        author: "Comitato direttivo PATHOS",
        role: "Protocollo dello studio",
      },
      institutions: {
        heading: "Istituzioni del comitato direttivo",
        intro:
          "PATHOS è promosso dalla Fondazione IRCCS Policlinico San Matteo di Pavia e guidato da un comitato direttivo multidisciplinare di queste istituzioni. Nel Regno Unito lo studio è condotto tramite [TERN](tern), il Trainee Emergency Research Network.",
        mapAlt: "Mappa del mondo con evidenziati i paesi delle istituzioni del comitato direttivo di PATHOS",
        countriesLabel: "paesi",
        institutionsLabel: "istituzioni",
        europeLabel: "Europa",
      },
    },
    about: {
      seo: {
        title: "Lo studio PATHOS | Antibiotici e fratture costali",
        description:
          "Perché serve PATHOS: il trauma toracico chiuso, la polmonite dopo fratture costali, la mancanza di prove sulla profilassi antibiotica, obiettivi e comitato.",
      },
      eyebrow: "Lo studio",
      title: "Perché serve PATHOS",
      lead: "PATHOS (Prophylactic Antibiotics in THOracic trauma – observational Study) è uno studio di coorte prospettico internazionale che descriverà l'uso degli antibiotici e gli esiti clinici negli adulti con fratture costali da trauma toracico chiuso.",
      sections: [
        {
          heading: "Un problema globale",
          paragraphs: [
            "Il trauma toracico chiuso rappresenta **oltre il 15% di tutti i ricoveri per trauma** dai pronto soccorso nel mondo ed è un **predittore indipendente di mortalità**. Le fratture costali sono la lesione più frequente associata al trauma toracico chiuso.",
            "Il Global Burden of Disease Study 2019 ha stimato **4,1 milioni di nuovi casi** di fratture sternali e costali nel mondo, pari a circa 191.000 anni vissuti con disabilità. Si prevede che il carico complessivo di queste lesioni continui ad aumentare fino al 2030.",
          ],
        },
        {
          heading: "La polmonite dopo le fratture costali",
          paragraphs: [
            "La polmonite è **una delle complicanze più rilevanti** delle fratture costali. Il dolore limita il respiro e la tosse, favorendo il ristagno di secrezioni, il collasso di parti del polmone e la proliferazione batterica.",
            "Nei pazienti con trauma toracico grave che richiedono ventilazione meccanica, la polmonite può svilupparsi **precocemente (entro 48 ore)**, come polmonite comunitaria (detta anche associata al trauma), oppure **dopo il quarto giorno** come polmonite associata alla ventilazione.",
            "La polmonite si osserva anche nei pazienti ricoverati per trauma toracico che non necessitano di ventilazione meccanica, con un'incidenza variabile a seconda del disegno dei diversi studi osservazionali (4,3%–24,5%). In un'ampia analisi su oltre 17.000 pazienti con fratture costali, la polmonite (6%) era associata a un **rischio di morte 3,5 volte maggiore**. **Anziani e persone con malattie polmonari croniche** sono particolarmente a rischio, anche dopo una o due fratture costali.",
          ],
        },
        {
          heading: "La mancanza di prove",
          paragraphs: [
            "Studi randomizzati e una meta-analisi supportano la profilassi antibiotica **solo nel trauma toracico che richiede un drenaggio toracico**, pratica raccomandata dalle linee guida. Molti pazienti con fratture costali **non necessitano né di drenaggio né di intubazione**, ma restano a rischio di polmonite.",
            "**Nessuno studio ha valutato la profilassi antibiotica in questa popolazione più ampia**. La scelta di prescrivere o meno gli antibiotici dipende quindi dalle preferenze del clinico, dalla pratica locale o dai protocolli dell'ospedale. Una recente indagine tra i medici di emergenza in Europa e nel Regno Unito ha mostrato una **notevole variabilità tra paesi**.",
          ],
        },
        {
          heading: "Obiettivi",
          paragraphs: [
            "L'obiettivo primario è determinare **quanto spesso viene usata la profilassi antibiotica** negli adulti con trauma toracico chiuso e fratture costali confermate radiologicamente che non richiedono drenaggio toracico. Gli obiettivi secondari sono:",
          ],
          items: [
            "**Quantificare la variabilità delle prescrizioni** tra paesi, sistemi sanitari, tipi di ospedale e specialità, e le caratteristiche del paziente e della lesione a essa associate.",
            "**Descrivere come vengono usati gli antibiotici**: tempistica, contesto, durata, via di somministrazione, classe ed eventi avversi.",
            "**Descrivere gli esiti**: polmonite e mortalità intraospedaliere, ricovero in terapia intensiva, ventilazione meccanica e durata della degenza.",
            "**Descrivere i percorsi** di cura e le specialità coinvolte, compreso l'uso di protocolli e strumenti predittivi come lo STUMBL score o il RibScore.",
          ],
        },
        {
          heading: "Comitato direttivo",
          paragraphs: [
            "Lo studio è guidato da un **comitato direttivo internazionale e multidisciplinare** che comprende medicina d'urgenza, anestesia e terapia intensiva, fisioterapia, chirurgia e pneumologia. Ne fanno parte anche esperti di antimicrobial stewardship e antibiotico-resistenza, un epidemiologo clinico e un rappresentante dei pazienti. È in costituzione un comitato consultivo internazionale per supportare lo studio nelle diverse regioni.",
            "Membri: **Ilenia Mascherona e Santi Di Pietro** (responsabili congiunti), Ceri Battle, David Metcalfe, Michael Bath, Alex Novak, Grant Waterer, Edward Baker, Joachim Amoako, Jane Barnett, Jeroen Schouten, Eder Caceres, Timothy C Hardcastle, Zhongheng Zhang, Dinesh Bagaria, Luigia Scudeller, Roberta Petrino e Stefano Perlini.",
            "[Conosci il comitato direttivo](steeringCommittee)",
          ],
        },
        {
          heading: "Verso uno studio randomizzato",
          paragraphs: [
            "Essendo uno studio osservazionale, PATHOS non può dimostrare se la profilassi antibiotica prevenga la polmonite. Identificherà però i gruppi di pazienti e i contesti in cui viene prescritta più spesso, fornendo le basi per progettare un **ampio studio randomizzato controllato con placebo**.",
          ],
        },
      ],
    },
    steeringCommittee: {
      seo: {
        title: "Comitato direttivo PATHOS | Membri e istituzioni",
        description:
          "Il comitato direttivo di PATHOS: clinici, ricercatori e un rappresentante dei pazienti alla guida dello studio sugli antibiotici dopo le fratture costali.",
      },
      eyebrow: "Comitato direttivo",
      title: "Le persone dietro PATHOS",
      lead: "PATHOS è guidato da un gruppo multidisciplinare di clinici, ricercatori e un rappresentante dei pazienti, attivo in dieci paesi.",
      about: {
        heading: "Cosa fa il comitato",
        intro: "Il comitato direttivo guida lo studio, dalla progettazione alla pubblicazione dei risultati.",
        tasks: [
          {
            title: "Progetta lo studio",
            description:
              "Ha elaborato il protocollo. Il rappresentante dei pazienti ha contribuito a progettarlo e a scriverlo.",
          },
          {
            title: "Ne supervisiona lo svolgimento",
            description: "Segue lo studio nei paesi partecipanti, dalla fase pilota alla raccolta dei dati.",
          },
          {
            title: "Condivide i risultati",
            description:
              "I risultati saranno interpretati insieme ai pazienti e pubblicati su riviste open access, leggibili gratuitamente da chiunque.",
          },
        ],
      },
      network: {
        heading: "Chi collabora con il comitato",
        items: [
          {
            title: "Comitato consultivo internazionale",
            description: "È in costituzione e supporterà lo studio nelle diverse regioni.",
          },
          {
            title: "Trainee Emergency Research Network",
            description: "[TERN](tern) conduce lo studio nei centri partecipanti del Regno Unito.",
          },
          {
            title: "Team locali",
            description:
              "In ogni centro un referente locale e fino a tre collaboratori raccolgono i dati. [Scopri come partecipare](healthcareProfessionals)",
          },
        ],
      },
      leadsHeading: "Responsabili congiunti",
      membersHeading: "Membri",
      roles: { jointLead: "Co-responsabile", patientRepresentative: "Rappresentante dei pazienti" },
    },
    healthcareProfessionals: {
      seo: {
        title: "Aderisci a PATHOS | Informazioni per clinici e centri",
        description:
          "Come aderire a PATHOS: criteri di inclusione ed esclusione, raccolta dati di 30 giorni in REDCap, ruoli del team locale, classificazione degli antibiotici.",
      },
      eyebrow: "Professionisti sanitari",
      title: "Informazioni per i professionisti sanitari",
      lead: "PATHOS cerca ospedali in tutto il mondo che gestiscono adulti con fratture costali. Ogni centro raccoglie dati di routine su pazienti eleggibili consecutivi in una finestra di 30 giorni nel 2027.",
      sections: [
        {
          heading: "Quali centri possono partecipare",
          paragraphs: [
            "I centri sono reclutati attraverso le reti traumatologiche esistenti per rappresentare paesi di diversi continenti, livelli di reddito secondo la Banca Mondiale e sistemi sanitari. In ogni paese puntiamo a includere diverse tipologie di ospedale, con **almeno un trauma center maggiore**.",
            "Nel Regno Unito lo studio è condotto da [TERN](tern) (Trainee Emergency Research Network). TERN mette a disposizione una rete di centri e di collaboratori che hanno già lavorato insieme in precedenti progetti di ricerca TERN, e conduce lo studio nei centri britannici partecipanti.",
            "I centri devono poter raccogliere dati demografici, anamnesi, reperti di imaging e prescrizioni antibiotiche sia in pronto soccorso sia in reparto. **È preferibile la cartella clinica elettronica**; sono ammesse cartelle cartacee o miste se completezza e qualità dei dati sono garantite.",
          ],
        },
        {
          heading: "Il team locale",
          paragraphs: [],
          items: [
            "**Un referente locale e fino a tre collaboratori** responsabili della raccolta e dell'inserimento dei dati.",
            "Nei centri selezionati, un **validatore indipendente** verifica l'identificazione dei casi per il 10% dei pazienti segnalati.",
            "Il referente locale compila un **questionario sul centro**: contesto ospedaliero, infrastrutture e capacità.",
            "**Una fase pilota** in alcuni centri confermerà la fattibilità; i dati del pilota non entrano nel dataset finale.",
          ],
        },
        {
          heading: "Eleggibilità dei pazienti",
          paragraphs: [
            "Includere **tutti gli adulti (dai 18 anni)** che accedono al pronto soccorso con **una o più fratture costali confermate radiologicamente**, sia dimessi a domicilio sia ricoverati in qualsiasi reparto, terapia intensiva compresa. Escludere i pazienti con:",
          ],
          items: [
            "Fratture costali pregresse o patologiche",
            "Fratture costali da rianimazione cardiopolmonare",
            "Fratture costali da trauma penetrante",
            "Oltre il 30% dei dati richiesti mancanti",
          ],
        },
        {
          heading: "Raccolta dati",
          paragraphs: [
            "Ogni centro sceglie uno o più **periodi di 30 giorni tra il 1° aprile e il 31 dicembre 2027** e include tutti i pazienti eleggibili. I pazienti sono seguiti fino alla dimissione dal pronto soccorso oppure, se ricoverati, fino al 30° giorno di degenza o al decesso.",
            "I dati provengono **solo dalle cartelle cliniche** e sono inseriti in un database REDCap sicuro gestito dal gruppo di studio, oppure registrati su schede cartacee e caricati in seguito. Ogni paziente è identificato da un codice alfanumerico univoco. Tutti i dati vanno inviati **entro 30 giorni dalla fine** del periodo di raccolta del centro.",
            "Le lesioni sono valutate con il miglior imaging disponibile (TC, poi radiografia, poi ecografia). Gli antibiotici dati per altre indicazioni, come fratture esposte o ferite contaminate, vengono registrati, e **i pazienti che necessitano di drenaggio toracico sono analizzati separatamente**.",
          ],
        },
        {
          heading: "Classificazione della terapia antibiotica",
          paragraphs: [
            "Se non è documentata un'altra indicazione, l'antibiotico si considera somministrato per il trauma toracico e viene **classificato come profilattico o terapeutico** in base alle informazioni disponibili alla prima dose. È considerato terapeutico se sono **soddisfatti i criteri di polmonite**:",
          ],
          items: [
            "**Radiologici (almeno uno):** nuovo addensamento alla radiografia del torace, reperti TC o ecografici compatibili con polmonite.",
            "**Clinici (almeno due):** febbre ≥ 38 °C, tosse produttiva con espettorato purulento, peggioramento dei sintomi respiratori, crepitii o rantoli.",
            "**Microbiologici (almeno uno):** colture respiratorie o emocolture positive.",
          ],
        },
        {
          heading: "Autorizzazioni e accesso ai dati",
          paragraphs: [
            "**Lo studio non modifica le cure** e usa solo dati di routine. Il protocollo è sottoposto al comitato etico del promotore, la Fondazione IRCCS Policlinico San Matteo. Ogni altro centro ottiene le autorizzazioni richieste dall'ospedale e dalle norme nazionali, comprese le modalità di consenso, prima di caricare i dati.",
            "Lo studio sarà **pre-registrato su ClinicalTrials.gov** e riportato secondo le linee guida STROBE. I collaboratori possono accedere ai dati del proprio centro per tutta la durata dello studio, e tutti i risultati saranno **pubblicati su riviste open access**.",
          ],
        },
      ],
      dataCollectionCta: "Vai a REDCap",
    },
    patientsPublic: {
      seo: {
        title: "PATHOS per i pazienti | Costole rotte e antibiotici",
        description:
          "Informazioni semplici su PATHOS: perché si studiano gli antibiotici dopo la frattura delle costole, perché le tue cure non cambiano e come sono protetti i dati.",
      },
      eyebrow: "Pazienti e cittadini",
      title: "Informazioni per pazienti e cittadini",
      lead: "Le costole rotte dopo un trauma al torace sono frequenti e possono causare un'infezione polmonare (polmonite). PATHOS studia come i medici nel mondo decidono se dare antibiotici per prevenirla.",
      sections: [
        {
          heading: "Di cosa tratta lo studio?",
          paragraphs: [
            "Quando le costole sono rotte, il dolore può rendere difficile respirare a fondo e tossire. Il muco può così accumularsi nei polmoni e **portare a una polmonite**, soprattutto negli anziani e in chi ha malattie polmonari.",
            "Alcuni medici danno subito antibiotici per cercare di prevenire la polmonite, altri no. Per i pazienti che non hanno bisogno di un drenaggio toracico **non esistono ancora ricerche che dicano quale scelta sia migliore**. PATHOS raccoglierà informazioni su cosa fanno oggi i medici negli ospedali di tutto il mondo.",
          ],
        },
        {
          heading: "Partecipare cambia le mie cure?",
          paragraphs: [
            "No. PATHOS è uno studio osservazionale: i medici **ti cureranno esattamente come farebbero normalmente**. Il gruppo di ricerca non partecipa alle tue cure e non ti contatterà né durante né dopo il ricovero. **Non ci sono rischi clinici per te**.",
          ],
        },
        {
          heading: "Quali informazioni vengono raccolte?",
          paragraphs: [
            "Personale formato dell'ospedale raccoglie un numero limitato di informazioni **dalla tua cartella clinica**, come età, storia clinica, lesioni, eventuali antibiotici ricevuti e decorso in ospedale.",
          ],
          items: [
            "Le informazioni che potrebbero identificarti sono **visibili solo al team dell'ospedale**.",
            "A ogni paziente viene assegnato **un codice al posto del nome**.",
            "I dati vengono **resi anonimi** quando sono caricati in un database di ricerca sicuro (REDCap).",
            "**Solo ricercatori autorizzati** possono accedere all'insieme dei dati.",
          ],
        },
        {
          heading: "Devo dare il consenso?",
          paragraphs: [
            "Lo studio usa solo informazioni già registrate durante le cure e non modifica i trattamenti. Le modalità del consenso sono **stabilite dai comitati etici**: in Italia dal comitato del promotore, la Fondazione IRCCS Policlinico San Matteo di Pavia, e negli altri paesi secondo le regole e le autorizzazioni locali di ciascun ospedale.",
          ],
        },
        {
          heading: "Il coinvolgimento dei pazienti",
          paragraphs: [
            "**Un rappresentante dei pazienti del PPI Rib Fracture Group** di Swansea fa parte del comitato direttivo e ha contribuito a progettare e scrivere lo studio. I pazienti resteranno coinvolti nella conduzione dello studio, nell'interpretazione dei risultati e nella loro diffusione.",
          ],
        },
        {
          heading: "Cosa succede con i risultati?",
          paragraphs: [
            "I risultati saranno pubblicati su riviste open access, **leggibili gratuitamente da chiunque**. Serviranno a pianificare un **futuro studio clinico** per capire se gli antibiotici aiutano davvero le persone con costole rotte.",
          ],
        },
      ],
    },
    studyProgress: {
      seo: {
        title: "Avanzamento dello studio PATHOS | Tempi e reclutamento",
        description:
          "Tempi e reclutamento di PATHOS: pre-registrazione, fase pilota e raccolta dati dal 1° aprile al 31 dicembre 2027, con l'obiettivo di 150 centri e 3.000 pazienti.",
      },
      eyebrow: "Avanzamento",
      title: "Avanzamento dello studio",
      lead: "PATHOS non ha ancora iniziato il reclutamento. La raccolta dati si svolgerà tra il 1° aprile e il 31 dicembre 2027.",
      sections: [
        {
          heading: "Campione previsto",
          paragraphs: [
            "Prevediamo circa 20 pazienti per centro in 150 centri, per un totale di circa 3.000 pazienti. Ipotizzando che il 20% riceva la profilassi antibiotica, questo campione permette di stimare tale proporzione con un margine di errore dell'intervallo di confidenza al 95% di ±1,43 punti percentuali.",
            "I centri saranno raggruppati in base all'Indice di Sviluppo Umano del proprio paese per confrontare l'uso degli antibiotici nei diversi contesti.",
          ],
        },
      ],
      metricsHeading: "Il reclutamento in sintesi",
      lastUpdated: "Ultimo aggiornamento",
      ofTarget: "dell'obiettivo",
      metrics: {
        centres: "Centri partecipanti",
        patients: "Pazienti arruolati",
      },
      metricsPending: "I dati sul reclutamento compariranno qui quando inizierà la raccolta dati, ad aprile 2027.",
      phases: {
        heading: "A che punto siamo",
        intro: "Le tappe principali di PATHOS, dal protocollo alla pubblicazione dei risultati.",
        status: { done: "Completato", current: "In corso", upcoming: "In programma" },
        items: {
          protocol: {
            title: "Protocollo dello studio",
            description: "Protocollo elaborato dal comitato direttivo internazionale e multidisciplinare.",
          },
          ethics: {
            title: "Approvazione etica",
            description:
              "Protocollo sottoposto al comitato etico del promotore, la Fondazione IRCCS Policlinico San Matteo; ogni centro ottiene poi le proprie autorizzazioni locali.",
          },
          registration: {
            title: "Registrazione",
            description: "Pre-registrazione dello studio su ClinicalTrials.gov.",
          },
          pilot: {
            title: "Fase pilota",
            description: "Studio pilota in alcuni centri nel mondo per confermarne la fattibilità.",
          },
          dataCollection: {
            title: "Raccolta dati",
            description: "1° aprile – 31 dicembre 2027: uno o più periodi di 30 giorni per centro.",
          },
          analysis: {
            title: "Analisi e risultati",
            description:
              "Dati inviati entro 30 giorni dalla fine del periodo di ogni centro, poi analisi e pubblicazione open access.",
          },
        },
      },
    },
  },
  notFound: {
    seo: {
      title: "Pagina non trovata | Studio PATHOS",
      description: "La pagina che stai cercando non esiste o è stata spostata.",
    },
    title: "Pagina non trovata",
    lead: "La pagina che stai cercando non esiste o è stata spostata.",
    cta: "Torna alla home",
  },
};
