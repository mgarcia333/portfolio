import type { SiteContent } from "./types";
import { buildProjects, profileShared, socials, stackItemsByCategory } from "./shared";

export const contentCa: SiteContent = {
  profile: {
    ...profileShared,
    role: "Desenvolupador full-stack · Cybersecurity Operator",
  },
  nav: [
    { label: "Feina", href: "/work" },
    { label: "Sobre mi", href: "/about" },
    { label: "Stack", href: "/stack" },
    { label: "Experiència", href: "/experience" },
    { label: "Contacte", href: "/contact" },
  ],
  menuOpen: "Obre el menú",
  menuClose: "Tanca el menú",
  themeToggle: "Canvia el tema",
  ui: {
    skipToContent: "Saltar al contingut",
    visit: "Visitar",
    viewCode: "Codi",
    codeLabel: "Codi de {title} a GitHub",
    opensInNewTab: "s'obre en una pestanya nova",
    copyEmail: "Copiar correu",
    emailCopied: "Copiat!",
    copyFailed: "No s'ha pogut copiar",
    backToTop: "Tornar a dalt",
    language: "Idioma",
    emailMe: "Enviar un correu",
    home: "Inici",
    previewAlt: "Vista prèvia de {title}",
  },
  hero: {
    statement: "Webs completes,\n*de la interfície*\n*al servidor.*",
    tagline:
      "Desenvolupament full-stack en XDRNet, plataforma de ciberseguretat. Interfícies i serveis amb JavaScript, Next.js, Vue i Node, a més de PHP i Java.",
    ctaWork: "Veure projectes",
    ctaContact: "Escriu-me",
  },
  about: {
    title: "Sobre mi",
    bio: [
      "Treballo com a desenvolupador full-stack i Cybersecurity Operator a Seven Sector Technologies, on participo en el desenvolupament d'XDRNet, plataforma de ciberseguretat.",
      "Sóc Tècnic Superior en Desenvolupament d'Aplicacions Web i Multiplataforma. També he desenvolupat webs i aplicacions per a clients particulars, a més de diversos projectes propis.",
    ],
    facts: [
      { label: "Base", value: "Barcelona, ES" },
      { label: "Ara", value: "Seven Sector Technologies" },
      { label: "Estudis", value: "Grau Superior DAW + DAM" },
      { label: "Idiomes", value: "Català i castellà (natius), anglès B1" },
    ],
    viewMore: "Més sobre mi",
  },
  homeWork: {
    title: "Feina destacada",
    description: "Sis projectes publicats i funcionant ara mateix. Pots entrar i provar-los.",
    viewAll: "Veure tots els projectes",
  },
  stack: {
    title: "Amb què treballo",
    description: "El que faig servir a cada capa, de la pantalla al servidor.",
    categories: [
      { id: "frontend", label: "Frontend", items: stackItemsByCategory.frontend },
      { id: "databases", label: "Bases de dades", items: stackItemsByCategory.databases },
      { id: "infra", label: "Infra i DevOps", items: stackItemsByCategory.infra },
      { id: "backend", label: "Backend", items: stackItemsByCategory.backend },
      { id: "tools", label: "Eines", items: stackItemsByCategory.tools },
    ],
    viewMore: "Veure el stack complet",
  },
  experience: {
    title: "Experiència",
    viewMore: "Veure l'experiència completa",
    entries: [
      {
        period: "gen 2026 – actualitat",
        current: true,
        org: "Seven Sector Technologies",
        role: "Desenvolupador full-stack · Cybersecurity Operator",
        place: "Glòries, Barcelona",
        description: "Desenvolupament full-stack d'XDRNet, plataforma de ciberseguretat.",
      },
      {
        period: "maig – jul 2025",
        current: false,
        org: "Reset Soluciones",
        role: "Programador en pràctiques",
        place: "Sarrià, Barcelona",
        description: "Disseny i desenvolupament de webs a mida, en contacte amb els clients.",
      },
      {
        period: "jul 2024 – maig 2025",
        current: false,
        org: "Milenium Control Center",
        role: "Desenvolupador web i tècnic en automatització",
        place: "Sevilla · en remot",
        description: "Responsable de la web de l'empresa i d'aplicacions per automatitzar processos interns.",
      },
      {
        period: "juny 2023 – abr 2024",
        current: false,
        org: "Volkswagen Carhaus",
        role: "Tècnic en manteniment i reparació de vehicles",
        place: "Sant Boi de Llobregat · FP Dual",
        description: "Diagnosi dels sistemes electrònics del vehicle.",
      },
    ],
  },
  contact: {
    title: "Parlem?",
    description: "Estic a Barcelona. Treballo en remot o en persona.",
    emailCta: "Escriu-me",
  },
  work: {
    metaTitle: "Projectes — Moisés García",
    metaDescription:
      "Projectes publicats i funcionant, fets per Moisés García, desenvolupador full-stack a Barcelona.",
    backHome: "Tornar a l'inici",
    title: "Tots els projectes",
    description: "Tot el que tinc publicat. Entra i prova-ho.",
    filterLabel: "Filtrar per tipus",
    filterAll: "Tots",
    countOne: "{n} projecte",
    countMany: "{n} projectes",
    categories: {
      client: "Clients",
      webapp: "Apps web",
      unity: "Videojocs",
      template: "Plantilles",
    },
    tags: {
      client: "Client real",
      webapp: "App web",
      unity: "Videojoc",
      template: "Plantilla",
    },
    projects: buildProjects({
      terapiassandalo: {
        title: "Sándalo Teràpies",
        description:
          "Web a mida per a un centre de teràpies naturals — massatges, osteopatia, acupuntura i rituals — amb compra en línia de sessions i bons, targeta regal i panell propi per al negoci.",
      },
      scenesbeats: {
        title: "ScenesBeats",
        description:
          "Troba què veure segons el que escoltes. Connectes Spotify i Letterboxd i et recomana pel·lícules amb IA a partir dels teus gustos musicals.",
      },
      lastknightofaveron: {
        title: "The Last Knight of Averon",
        description:
          "Action-RPG 2D de fantasia fosca fet amb Unity: combat amb espasa i encanteris de foc, exploració i progrés desat en local. El vaig recuperar d'un build compilat i el vaig publicar en WebGL per jugar-hi al navegador.",
      },
      "sessio-continua": {
        title: "Sessió Contínua",
        description:
          "Tota la cartellera dels cinemes de Barcelona en una sola pàgina: 28 sales, horaris, versió i el preu real de cada sessió. Amb filtres, cercador i plànol de la ciutat.",
      },
      adictalia: {
        title: "Adictalia Control Center",
        description:
          "Web corporativa d'un servei de tractament d'addiccions en línia i suport a la família. Explica el programa, els serveis, els preus i el procés, i permet contactar per telèfon, WhatsApp o formulari.",
      },
      "2kedit": {
        title: "2K Edit",
        description:
          "Un editor de vídeo que funciona sencer al navegador. Retalles clips, hi poses efectes de cinema i exportes a MP4, MOV o WebM, sense instal·lar res. Ja estic treballant en una versió d'escriptori descarregable.",
      },
      nightfallpain: {
        title: "Nightfall Pain",
        description:
          "Shooter 2D cyberpunk fet amb Unity, per a un o dos jugadors en xarxa amb Mirror Networking. El vaig recuperar d'un build compilat i el vaig publicar en WebGL per jugar-hi directament al navegador.",
      },
      mado: {
        title: "Mado",
        description:
          "Una pestanya nova per a Chrome a la teva mida: poses el teu propi fons i quadres amb imatge que obren les teves webs, i els col·loques i redimensiones arrossegant. Sense comptes ni rastreig.",
      },
      updaboxd: {
        title: "Updaboxd",
        description:
          "Una extensió de Chrome per a Letterboxd. Segueixes directors, actors i altres membres de l'equip, t'avisa de les seves pel·lícules noves i pròximes estrenes, i et deixa veure el teu diari en forma de calendari.",
      },
      "chatbot-movies": {
        title: "CineRoulette",
        description:
          "Un chatbot amb estètica de terminal que t'ajuda a decidir què veure. Et pregunta quin estat d'ànim tens i amb qui estàs, i va concretant fins a trobar alguna cosa.",
      },
      "clothes-template": {
        title: "Plantilla Botiga",
        description:
          "Plantilla de botiga en línia de moda minimalista: estètica editorial fosca, botiga en diversos idiomes, pensada per llançar una col·lecció de temporada.",
      },
      "restaurant-template": {
        title: "Plantilla Restaurant",
        description:
          "Web per a un restaurant d'alta cuina experimental: tipografia contundent, mode fosc per defecte, carta, galeria i reserves integrades.",
      },
    }),
  },
  aboutPage: {
    metaTitle: "Sobre mi — Moisés García",
    metaDescription:
      "Desenvolupador full-stack i Cybersecurity Operator a Barcelona. JavaScript, Next.js, Node.js, Vue, PHP i Java.",
    backHome: "Tornar a l'inici",
    title: "Sobre mi",
    intro: [
      "Treballo com a desenvolupador full-stack i Cybersecurity Operator a Seven Sector Technologies, on participo en el desenvolupament d'XDRNet, plataforma de ciberseguretat.",
      "Sóc Tècnic Superior en Desenvolupament d'Aplicacions Web i Multiplataforma. També he desenvolupat webs i aplicacions per a clients particulars, a més de diversos projectes propis.",
      "Prefereixo entendre el problema sencer abans d'escriure la primera línia. Per això em moc igual de còmode entre la interfície, l'API i el servidor que les serveix: veure el sistema complet m'ajuda a trobar els errors ràpid, en lloc de tractar cada capa com una caixa negra.",
    ],
    principles: [
      {
        heading: "Entendre tot el camí",
        body: "Des que algú fa clic fins que el servidor respon: interfície, API, base de dades i desplegament. Veure el sistema complet ajuda a trobar els errors abans.",
      },
      {
        heading: "L'eina la posa el problema",
        body: "JavaScript, Next.js, Vue, Node, PHP o Java, segons el que demani cada projecte. Primer el problema, després l'eina.",
      },
      {
        heading: "El que veus està en marxa",
        body: "Els projectes de la secció Feina estan publicats i funcionant ara mateix.",
      },
    ],
    education: {
      heading: "Formació",
      body: "Grau Superior en Desenvolupament d'Aplicacions Web (2025 – 2026) · Grau Superior en Desenvolupament d'Aplicacions Multiplataforma (2023 – 2025) · Grau Mitjà en Manteniment i Reparació de Vehicles (2021 – 2023).",
    },
  },
  stackPage: {
    metaTitle: "Stack — Moisés García",
    metaDescription:
      "Tecnologies amb què treballo: Next.js, Vue, Node.js, PHP, Java, MySQL, PostgreSQL, MongoDB, Docker, Cloudflare i Google Cloud.",
    backHome: "Tornar a l'inici",
    title: "Amb què treballo",
    description: "El que faig servir a cada capa, de la pantalla al servidor, i per què.",
    categories: [
      {
        id: "frontend",
        label: "Frontend",
        items: stackItemsByCategory.frontend,
        description:
          "On viu l'experiència d'usuari. Next.js, React i Vue per a la interfície, amb Vuetify o Tailwind per donar-li forma, i WordPress quan el projecte ho demana.",
      },
      {
        id: "databases",
        label: "Bases de dades",
        items: stackItemsByCategory.databases,
        description:
          "Trio segons la forma de les dades: MongoDB quan l'esquema és flexible, MySQL o PostgreSQL quan importen les relacions entre entitats.",
      },
      {
        id: "infra",
        label: "Infra i DevOps",
        items: stackItemsByCategory.infra,
        description:
          "Docker per als contenidors, i Cloudflare i Google Cloud per desplegar.",
      },
      {
        id: "backend",
        label: "Backend",
        items: stackItemsByCategory.backend,
        description:
          "Node, PHP i Java per a la lògica de servidor i les APIs REST. Sockets quan cal temps real.",
      },
      {
        id: "tools",
        label: "Eines",
        items: stackItemsByCategory.tools,
        description:
          "Git per al control de versions, Android Studio per a mòbil natiu i Unity quan el projecte demana un motor gràfic.",
      },
    ],
  },
  experiencePage: {
    metaTitle: "Experiència — Moisés García",
    metaDescription:
      "Experiència i formació de Moisés García, desenvolupador full-stack i Cybersecurity Operator a Seven Sector Technologies.",
    backHome: "Tornar a l'inici",
    title: "Experiència completa",
    description: "On he treballat, què hi vaig fer i on m'he format.",
    entries: [
      {
        period: "gen 2026 – actualitat",
        current: true,
        org: "Seven Sector Technologies",
        role: "Desenvolupador full-stack · Cybersecurity Operator",
        place: "Glòries, Barcelona",
        description: "Desenvolupament full-stack d'XDRNet, plataforma de ciberseguretat.",
        highlights: [
          "Desenvolupament full-stack del dashboard XDRNet, plataforma de ciberseguretat.",
          "Disseny i implementació de noves funcionalitats per a la plataforma.",
          "Desenvolupament d'eines internes a mida per a l'equip.",
        ],
      },
      {
        period: "maig – jul 2025",
        current: false,
        org: "Reset Soluciones",
        role: "Programador en pràctiques",
        place: "Sarrià, Barcelona",
        description: "Disseny i desenvolupament de webs a mida, en contacte amb els clients.",
        highlights: [
          "Disseny i desenvolupament de webs a mida per a l'empresa.",
          "Atenció a clients per detectar necessitats i proposar solucions.",
          "Planificació de tasques per lliurar cada projecte a temps.",
        ],
      },
      {
        period: "jul 2024 – maig 2025",
        current: false,
        org: "Milenium Control Center",
        role: "Desenvolupador web i tècnic en automatització",
        place: "Sevilla · en remot",
        description: "Responsable de la web de l'empresa i d'aplicacions per automatitzar processos interns.",
        highlights: [
          "Responsable de la pàgina web de l'empresa: desenvolupament i manteniment.",
          "Desenvolupament d'aplicacions per automatitzar processos interns.",
          "Treball en remot durant tot el període, amb organització autònoma de les tasques.",
        ],
      },
      {
        period: "juny 2023 – abr 2024",
        current: false,
        org: "Volkswagen Carhaus",
        role: "Tècnic en manteniment i reparació de vehicles",
        place: "Sant Boi de Llobregat · FP Dual",
        description: "Diagnosi dels sistemes electrònics del vehicle.",
        highlights: [
          "Diagnosi i resolució d'avaries als sistemes operatius electrònics del vehicle.",
          "Treball en equip per complir els terminis de lliurament amb acabats de qualitat.",
        ],
      },
    ],
    education: {
      heading: "Formació",
      entries: [
        {
          period: "2025 – 2026",
          current: false,
          org: "Institut Pedralbes",
          role: "Grau Superior en Desenvolupament d'Aplicacions Web",
          place: "Barcelona",
        },
        {
          period: "2023 – 2025",
          current: false,
          org: "Escola del Treball i Pedralbes",
          role: "Grau Superior en Desenvolupament d'Aplicacions Multiplataforma",
          place: "Institut Escola del Treball (1r) i Institut Pedralbes (2n), Barcelona",
        },
        {
          period: "2021 – 2023",
          current: false,
          org: "Salesians Sant Vicenç dels Horts",
          role: "Grau Mitjà en Manteniment i Reparació de Vehicles",
          place: "Sant Vicenç dels Horts",
        },
      ],
    },
  },
  contactPage: {
    metaTitle: "Contacte — Moisés García",
    metaDescription:
      "Escriu a Moisés García, desenvolupador full-stack a Barcelona. Treballa en remot o en persona.",
    backHome: "Tornar a l'inici",
    title: "Contacte",
    description:
      "Sóc a Barcelona i treballo en remot o en persona. Escriu-me per correu o troba'm a GitHub i LinkedIn.",
    channels: { email: "Correu", github: "GitHub", linkedin: "LinkedIn", base: "Base" },
    baseValue: "Barcelona, ES · remot o presencial",
  },
  contactForm: {
    title: "Envia'm un missatge",
    description: "Explica'm què necessites. El missatge m'arriba directament al correu.",
    fields: { name: "Nom", email: "Correu", topic: "Motiu", message: "Missatge" },
    placeholders: {
      name: "Com et dius",
      email: "tu@correu.com",
      message: "Explica'm en què et puc ajudar",
    },
    topics: {
      project: "Projecte",
      collaboration: "Col·laboració",
      job: "Oferta de feina",
      other: "Altres",
    },
    counter: "{n} / {max}",
    consent: "Accepto que s'utilitzi el meu correu només per respondre aquest missatge.",
    privacy:
      "El missatge s'envia per correu mitjançant un servei d'enviament. No es desa en aquesta web.",
    submit: "Enviar missatge",
    sending: "Enviant…",
    errors: {
      name: "Escriu el teu nom (mínim 2 lletres).",
      email: "Escriu un correu vàlid.",
      message: "El missatge ha de tenir almenys 10 caràcters.",
      consent: "Necessito que ho acceptis per poder respondre't.",
      summary: "Revisa els camps marcats.",
      generic: "No s'ha pogut enviar el missatge. Torna-ho a provar d'aquí a uns minuts.",
      rate: "Has enviat diversos missatges seguits. Espera uns minuts i torna-ho a provar.",
      unavailable: "El formulari no està disponible ara mateix.",
      network: "No hi ha connexió. Comprova la teva xarxa i torna-ho a provar.",
    },
    fallback: "Si ho prefereixes, escriu-me directament:",
    fallbackCta: "Obrir el meu correu amb el missatge",
    success: {
      title: "Missatge enviat",
      text: "Gràcies, {name}. El teu missatge ha arribat i et contestaré per correu a {email}.",
      again: "Enviar un altre missatge",
    },
  },
  notFound: {
    metaTitle: "Pàgina no trobada — Moisés García",
    title: "Pàgina no trobada",
    description: "L'adreça que busques no existeix o ha canviat de lloc.",
    cta: "Tornar a l'inici",
  },
  seo: {
    title: "Moisés García — Desenvolupador full-stack · Cybersecurity Operator",
    description:
      "Portafoli de Moisés García, desenvolupador full-stack i Cybersecurity Operator a Barcelona. JavaScript, Next.js, Node.js, Vue, PHP i Java.",
  },
  footer: {
    note: "Fet a Barcelona amb Next.js i Tailwind. Desplegat a Cloudflare.",
    top: "Tornar a dalt",
  },
  socials,
};
