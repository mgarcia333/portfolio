import type { SiteContent } from "./types";
import { buildProjects, profileShared, socials, stackItemsByCategory } from "./shared";

export const contentEs: SiteContent = {
  profile: {
    ...profileShared,
    role: "Desarrollador full-stack · Cybersecurity Operator",
  },
  nav: [
    { label: "Trabajo", href: "/work" },
    { label: "Sobre mí", href: "/about" },
    { label: "Stack", href: "/stack" },
    { label: "Experiencia", href: "/experience" },
    { label: "Contacto", href: "/contact" },
  ],
  menuOpen: "Abrir menú",
  menuClose: "Cerrar menú",
  themeToggle: "Cambiar tema",
  ui: {
    skipToContent: "Saltar al contenido",
    visit: "Visitar",
    viewCode: "Código",
    codeLabel: "Código de {title} en GitHub",
    opensInNewTab: "se abre en una pestaña nueva",
    copyEmail: "Copiar email",
    emailCopied: "¡Copiado!",
    copyFailed: "No se pudo copiar",
    backToTop: "Volver arriba",
    language: "Idioma",
    emailMe: "Enviar un correo",
    home: "Inicio",
    previewAlt: "Vista previa de {title}",
  },
  hero: {
    statement: "Webs completas,\n*de la interfaz*\n*al servidor.*",
    tagline:
      "Desarrollo full-stack en XDRNet, plataforma de ciberseguridad. Interfaces y servicios con JavaScript, Next.js, Vue y Node, además de PHP y Java.",
    ctaWork: "Ver proyectos",
    ctaContact: "Escríbeme",
  },
  about: {
    title: "Sobre mí",
    bio: [
      "Trabajo como desarrollador full-stack y Cybersecurity Operator en Seven Sector Technologies, donde participo en el desarrollo de XDRNet, plataforma de ciberseguridad.",
      "Soy Técnico Superior en Desarrollo de Aplicaciones Web y Multiplataforma. También he desarrollado webs y aplicaciones para clientes particulares, además de varios proyectos propios.",
    ],
    facts: [
      { label: "Base", value: "Barcelona, ES" },
      { label: "Ahora", value: "Seven Sector Technologies" },
      { label: "Estudios", value: "Grado Superior DAW + DAM" },
      { label: "Idiomas", value: "Catalán y castellano (nativos), inglés B1" },
    ],
    viewMore: "Más sobre mí",
  },
  homeWork: {
    title: "Trabajos destacados",
    description: "Seis proyectos publicados y funcionando ahora mismo. Puedes entrar y probarlos.",
    viewAll: "Ver todos los proyectos",
  },
  stack: {
    title: "Con qué trabajo",
    description: "Lo que uso en cada capa, de la pantalla al servidor.",
    categories: [
      { id: "frontend", label: "Frontend", items: stackItemsByCategory.frontend },
      { id: "databases", label: "Bases de datos", items: stackItemsByCategory.databases },
      { id: "infra", label: "Infra y DevOps", items: stackItemsByCategory.infra },
      { id: "backend", label: "Backend", items: stackItemsByCategory.backend },
      { id: "tools", label: "Herramientas", items: stackItemsByCategory.tools },
    ],
    viewMore: "Ver el stack completo",
  },
  experience: {
    title: "Experiencia",
    viewMore: "Ver la experiencia completa",
    entries: [
      {
        period: "ene 2026 – actualidad",
        current: true,
        org: "Seven Sector Technologies",
        role: "Desarrollador full-stack · Cybersecurity Operator",
        place: "Glòries, Barcelona",
        description: "Desarrollo full-stack de XDRNet, plataforma de ciberseguridad.",
      },
      {
        period: "may – jul 2025",
        current: false,
        org: "Reset Soluciones",
        role: "Programador en prácticas",
        place: "Sarrià, Barcelona",
        description: "Diseño y desarrollo de webs a medida, en contacto con los clientes.",
      },
      {
        period: "jul 2024 – may 2025",
        current: false,
        org: "Milenium Control Center",
        role: "Desarrollador web y técnico en automatización",
        place: "Sevilla · en remoto",
        description: "Responsable de la web de la empresa y de aplicaciones para automatizar procesos internos.",
      },
      {
        period: "jun 2023 – abr 2024",
        current: false,
        org: "Volkswagen Carhaus",
        role: "Técnico en mantenimiento y reparación de vehículos",
        place: "Sant Boi de Llobregat · FP Dual",
        description: "Diagnosis de los sistemas electrónicos del vehículo.",
      },
    ],
  },
  contact: {
    title: "¿Hablamos?",
    description: "Estoy en Barcelona. Trabajo en remoto o en persona.",
    emailCta: "Escríbeme",
  },
  work: {
    metaTitle: "Proyectos — Moisés García",
    metaDescription:
      "Proyectos publicados y funcionando, hechos por Moisés García, desarrollador full-stack en Barcelona.",
    backHome: "Volver al inicio",
    title: "Todos los proyectos",
    description: "Todo lo que tengo publicado. Entra y pruébalo.",
    filterLabel: "Filtrar por tipo",
    filterAll: "Todos",
    countOne: "{n} proyecto",
    countMany: "{n} proyectos",
    categories: {
      client: "Clientes",
      webapp: "Apps web",
      unity: "Videojuegos",
      template: "Plantillas",
    },
    tags: {
      client: "Cliente real",
      webapp: "App web",
      unity: "Videojuego",
      template: "Plantilla",
    },
    projects: buildProjects({
      terapiassandalo: {
        title: "Sándalo Terapias",
        description:
          "Web a medida para un centro de terapias naturales — masajes, osteopatía, acupuntura y rituales — con compra online de sesiones y bonos, tarjeta regalo y panel propio para el negocio.",
      },
      scenesbeats: {
        title: "ScenesBeats",
        description:
          "Encuentra qué ver según lo que escuchas. Conectas Spotify y Letterboxd y te recomienda películas con IA a partir de tus gustos musicales.",
      },
      lastknightofaveron: {
        title: "The Last Knight of Averon",
        description:
          "Action-RPG 2D de fantasía oscura hecho con Unity: combate con espada y hechizos de fuego, exploración y progreso guardado en local. Lo recuperé de un build compilado y lo publiqué en WebGL para jugarlo en el navegador.",
      },
      "sessio-continua": {
        title: "Sessió Contínua",
        description:
          "Toda la cartelera de cines de Barcelona en una sola página: 28 salas, horarios, versión y el precio real de cada sesión. Con filtros, buscador y plano de la ciudad.",
      },
      adictalia: {
        title: "Adictalia Control Center",
        description:
          "Web corporativa de un servicio de tratamiento de adicciones online y apoyo a la familia. Explica el programa, los servicios, los precios y el proceso, y deja contactar por teléfono, WhatsApp o formulario.",
      },
      "2kedit": {
        title: "2K Edit",
        description:
          "Un editor de vídeo que funciona entero en el navegador. Cortas clips, les pones efectos de cine y exportas a MP4, MOV o WebM, sin instalar nada. Ya estoy trabajando en una versión de escritorio descargable.",
      },
      nightfallpain: {
        title: "Nightfall Pain",
        description:
          "Shooter 2D cyberpunk hecho con Unity, para uno o dos jugadores en red con Mirror Networking. Lo recuperé de un build compilado y lo publiqué en WebGL para jugarlo directo en el navegador.",
      },
      mado: {
        title: "Mado",
        description:
          "Una pestaña nueva para Chrome a tu medida: pones tu propio fondo y cuadros con imagen que abren tus webs, y los colocas y redimensionas arrastrando. Sin cuentas ni rastreo.",
      },
      updaboxd: {
        title: "Updaboxd",
        description:
          "Una extensión de Chrome para Letterboxd. Sigues a directores, actores y otros miembros del equipo, te avisa de sus películas nuevas y próximos estrenos, y te deja ver tu diario en forma de calendario.",
      },
      "chatbot-movies": {
        title: "CineRoulette",
        description:
          "Un chatbot con estética de terminal que te ayuda a decidir qué ver. Te pregunta qué ánimo tienes y con quién estás, y va acotando hasta dar con algo.",
      },
      "clothes-template": {
        title: "Plantilla Tienda",
        description:
          "Plantilla de tienda online de moda minimalista: estética editorial oscura, tienda en varios idiomas, pensada para lanzar una colección de temporada.",
      },
      "restaurant-template": {
        title: "Plantilla Restaurante",
        description:
          "Web para un restaurante de alta cocina experimental: tipografía contundente, modo oscuro por defecto, carta, galería y reservas integradas.",
      },
    }),
  },
  aboutPage: {
    metaTitle: "Sobre mí — Moisés García",
    metaDescription:
      "Desarrollador full-stack y Cybersecurity Operator en Barcelona. JavaScript, Next.js, Node.js, Vue, PHP y Java.",
    backHome: "Volver al inicio",
    title: "Sobre mí",
    intro: [
      "Trabajo como desarrollador full-stack y Cybersecurity Operator en Seven Sector Technologies, donde participo en el desarrollo de XDRNet, plataforma de ciberseguridad.",
      "Soy Técnico Superior en Desarrollo de Aplicaciones Web y Multiplataforma. También he desarrollado webs y aplicaciones para clientes particulares, además de varios proyectos propios.",
      "Prefiero entender el problema entero antes de escribir la primera línea. Por eso me muevo igual de cómodo entre la interfaz, la API y el servidor que las sirve: ver el sistema completo me ayuda a encontrar los fallos rápido, en vez de tratar cada capa como una caja negra.",
    ],
    principles: [
      {
        heading: "Entender todo el camino",
        body: "Desde que alguien hace clic hasta que el servidor responde: interfaz, API, base de datos y despliegue. Ver el sistema completo ayuda a encontrar los fallos antes.",
      },
      {
        heading: "La herramienta la pone el problema",
        body: "JavaScript, Next.js, Vue, Node, PHP o Java, según lo que pida cada proyecto. Primero el problema, luego la herramienta.",
      },
      {
        heading: "Lo que ves está en marcha",
        body: "Los proyectos de la sección Trabajo están publicados y funcionando ahora mismo.",
      },
    ],
    education: {
      heading: "Formación",
      body: "Grado Superior en Desarrollo de Aplicaciones Web (2025 – 2026) · Grado Superior en Desarrollo de Aplicaciones Multiplataforma (2023 – 2025) · Grado Medio en Mantenimiento y Reparación de Vehículos (2021 – 2023).",
    },
  },
  stackPage: {
    metaTitle: "Stack — Moisés García",
    metaDescription:
      "Tecnologías con las que trabajo: Next.js, Vue, Node.js, PHP, Java, MySQL, PostgreSQL, MongoDB, Docker, Cloudflare y Google Cloud.",
    backHome: "Volver al inicio",
    title: "Con qué trabajo",
    description: "Lo que uso en cada capa, de la pantalla al servidor, y por qué.",
    categories: [
      {
        id: "frontend",
        label: "Frontend",
        items: stackItemsByCategory.frontend,
        description:
          "Donde vive la experiencia de usuario. Next.js, React y Vue para la interfaz, con Vuetify o Tailwind para darle forma, y WordPress cuando el proyecto lo pide.",
      },
      {
        id: "databases",
        label: "Bases de datos",
        items: stackItemsByCategory.databases,
        description:
          "Elijo según la forma de los datos: MongoDB cuando el esquema es flexible, MySQL o PostgreSQL cuando importan las relaciones entre entidades.",
      },
      {
        id: "infra",
        label: "Infra y DevOps",
        items: stackItemsByCategory.infra,
        description:
          "Docker para los contenedores, y Cloudflare y Google Cloud para desplegar.",
      },
      {
        id: "backend",
        label: "Backend",
        items: stackItemsByCategory.backend,
        description:
          "Node, PHP y Java para la lógica de servidor y las APIs REST. Sockets cuando hace falta tiempo real.",
      },
      {
        id: "tools",
        label: "Herramientas",
        items: stackItemsByCategory.tools,
        description:
          "Git para el control de versiones, Android Studio para móvil nativo y Unity cuando el proyecto pide un motor gráfico.",
      },
    ],
  },
  experiencePage: {
    metaTitle: "Experiencia — Moisés García",
    metaDescription:
      "Experiencia y formación de Moisés García, desarrollador full-stack y Cybersecurity Operator en Seven Sector Technologies.",
    backHome: "Volver al inicio",
    title: "Experiencia completa",
    description: "Dónde he trabajado, qué hice en cada sitio y dónde me he formado.",
    entries: [
      {
        period: "ene 2026 – actualidad",
        current: true,
        org: "Seven Sector Technologies",
        role: "Desarrollador full-stack · Cybersecurity Operator",
        place: "Glòries, Barcelona",
        description: "Desarrollo full-stack de XDRNet, plataforma de ciberseguridad.",
        highlights: [
          "Desarrollo full-stack del dashboard XDRNet, plataforma de ciberseguridad.",
          "Diseño e implementación de nuevas funcionalidades para la plataforma.",
          "Desarrollo de herramientas internas a medida para el equipo.",
        ],
      },
      {
        period: "may – jul 2025",
        current: false,
        org: "Reset Soluciones",
        role: "Programador en prácticas",
        place: "Sarrià, Barcelona",
        description: "Diseño y desarrollo de webs a medida, en contacto con los clientes.",
        highlights: [
          "Diseño y desarrollo de webs a medida para la empresa.",
          "Atención a clientes para detectar necesidades y proponer soluciones.",
          "Planificación de tareas para entregar cada proyecto en plazo.",
        ],
      },
      {
        period: "jul 2024 – may 2025",
        current: false,
        org: "Milenium Control Center",
        role: "Desarrollador web y técnico en automatización",
        place: "Sevilla · en remoto",
        description: "Responsable de la web de la empresa y de aplicaciones para automatizar procesos internos.",
        highlights: [
          "Responsable de la página web de la empresa: desarrollo y mantenimiento.",
          "Desarrollo de aplicaciones para automatizar procesos internos.",
          "Trabajo en remoto durante todo el periodo, con organización autónoma de las tareas.",
        ],
      },
      {
        period: "jun 2023 – abr 2024",
        current: false,
        org: "Volkswagen Carhaus",
        role: "Técnico en mantenimiento y reparación de vehículos",
        place: "Sant Boi de Llobregat · FP Dual",
        description: "Diagnosis de los sistemas electrónicos del vehículo.",
        highlights: [
          "Diagnosis y resolución de fallos en los sistemas operativos electrónicos del vehículo.",
          "Trabajo en equipo para cumplir plazos de entrega con acabados de calidad.",
        ],
      },
    ],
    education: {
      heading: "Formación",
      entries: [
        {
          period: "2025 – 2026",
          current: false,
          org: "Institut Pedralbes",
          role: "Grado Superior en Desarrollo de Aplicaciones Web",
          place: "Barcelona",
        },
        {
          period: "2023 – 2025",
          current: false,
          org: "Escola del Treball y Pedralbes",
          role: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma",
          place: "Institut Escola del Treball (1.º) e Institut Pedralbes (2.º), Barcelona",
        },
        {
          period: "2021 – 2023",
          current: false,
          org: "Salesians Sant Vicenç dels Horts",
          role: "Grado Medio en Mantenimiento y Reparación de Vehículos",
          place: "Sant Vicenç dels Horts",
        },
      ],
    },
  },
  contactPage: {
    metaTitle: "Contacto — Moisés García",
    metaDescription:
      "Escribe a Moisés García, desarrollador full-stack en Barcelona. Trabaja en remoto o en persona.",
    backHome: "Volver al inicio",
    title: "Contacto",
    description:
      "Estoy en Barcelona y trabajo en remoto o en persona. Escríbeme por email o encuéntrame en GitHub y LinkedIn.",
    channels: { email: "Email", github: "GitHub", linkedin: "LinkedIn", base: "Base" },
    baseValue: "Barcelona, ES · remoto o presencial",
  },
  contactForm: {
    title: "Envíame un mensaje",
    description: "Cuéntame qué necesitas. El mensaje me llega directamente al correo.",
    fields: { name: "Nombre", email: "Email", topic: "Motivo", message: "Mensaje" },
    placeholders: {
      name: "Cómo te llamas",
      email: "tu@email.com",
      message: "Cuéntame en qué puedo ayudarte",
    },
    topics: {
      project: "Proyecto",
      collaboration: "Colaboración",
      job: "Oferta de trabajo",
      other: "Otro",
    },
    counter: "{n} / {max}",
    consent: "Acepto que se use mi email solo para responder a este mensaje.",
    privacy:
      "El mensaje se envía por correo a través de un servicio de envío. No se guarda en esta web.",
    submit: "Enviar mensaje",
    sending: "Enviando…",
    errors: {
      name: "Escribe tu nombre (mínimo 2 letras).",
      email: "Escribe un email válido.",
      message: "El mensaje debe tener al menos 10 caracteres.",
      consent: "Necesito que aceptes esto para poder responderte.",
      summary: "Revisa los campos marcados.",
      generic: "No se ha podido enviar el mensaje. Prueba de nuevo en unos minutos.",
      rate: "Has enviado varios mensajes seguidos. Espera unos minutos y vuelve a intentarlo.",
      unavailable: "El formulario no está disponible ahora mismo.",
      network: "No hay conexión. Comprueba tu red e inténtalo de nuevo.",
    },
    fallback: "Si lo prefieres, escríbeme directamente:",
    fallbackCta: "Abrir mi correo con el mensaje",
    success: {
      title: "Mensaje enviado",
      text: "Gracias, {name}. Tu mensaje ha llegado y te contestaré por correo a {email}.",
      again: "Enviar otro mensaje",
    },
  },
  notFound: {
    metaTitle: "Página no encontrada — Moisés García",
    title: "Página no encontrada",
    description: "La dirección que buscas no existe o ha cambiado de sitio.",
    cta: "Volver al inicio",
  },
  seo: {
    title: "Moisés García — Desarrollador full-stack · Cybersecurity Operator",
    description:
      "Portafolio de Moisés García, desarrollador full-stack y Cybersecurity Operator en Barcelona. JavaScript, Next.js, Node.js, Vue, PHP y Java.",
  },
  footer: {
    note: "Hecho en Barcelona con Next.js y Tailwind. Desplegado en Cloudflare.",
    top: "Volver arriba",
  },
  socials,
};
