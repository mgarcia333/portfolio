import type { SiteContent } from "./types";
import { buildProjects, profileShared, socials, stackItemsByCategory } from "./shared";

export const contentEn: SiteContent = {
  profile: {
    ...profileShared,
    role: "Full-stack developer · Cybersecurity Operator",
  },
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Stack", href: "/stack" },
    { label: "Experience", href: "/experience" },
    { label: "Contact", href: "/contact" },
  ],
  menuOpen: "Open menu",
  menuClose: "Close menu",
  themeToggle: "Toggle theme",
  ui: {
    skipToContent: "Skip to content",
    visit: "Visit",
    viewCode: "Code",
    codeLabel: "{title} source code on GitHub",
    opensInNewTab: "opens in a new tab",
    copyEmail: "Copy email",
    emailCopied: "Copied!",
    copyFailed: "Couldn't copy",
    backToTop: "Back to top",
    language: "Language",
    emailMe: "Send an email",
    home: "Home",
    previewAlt: "Preview of {title}",
  },
  hero: {
    statement: "Complete websites,\n*from interface*\n*to server.*",
    tagline:
      "Full-stack development on XDRNet, cybersecurity platform. Interfaces and services with JavaScript, Next.js, Vue and Node, plus PHP and Java.",
    ctaWork: "See my work",
    ctaContact: "Email me",
  },
  about: {
    title: "About me",
    bio: [
      "I work as a full-stack developer and Cybersecurity Operator at Seven Sector Technologies, where I help build XDRNet, cybersecurity platform.",
      "I hold Higher Technician degrees in Web and Multiplatform Application Development. I've also built websites and apps for private clients, along with several projects of my own.",
    ],
    facts: [
      { label: "Based in", value: "Barcelona, ES" },
      { label: "Now", value: "Seven Sector Technologies" },
      { label: "Studies", value: "DAW + DAM Higher Degrees" },
      { label: "Languages", value: "Catalan and Spanish (native), English B1" },
    ],
    viewMore: "More about me",
  },
  homeWork: {
    title: "Featured work",
    description: "Six projects, live and running right now. You can go in and try them.",
    viewAll: "See all projects",
  },
  stack: {
    title: "What I work with",
    description: "What I use at each layer, from the screen to the server.",
    categories: [
      { id: "frontend", label: "Frontend", items: stackItemsByCategory.frontend },
      { id: "databases", label: "Databases", items: stackItemsByCategory.databases },
      { id: "infra", label: "Infra & DevOps", items: stackItemsByCategory.infra },
      { id: "backend", label: "Backend", items: stackItemsByCategory.backend },
      { id: "tools", label: "Tools", items: stackItemsByCategory.tools },
    ],
    viewMore: "See the full stack",
  },
  experience: {
    title: "Experience",
    viewMore: "See the full experience",
    entries: [
      {
        period: "Jan 2026 – present",
        current: true,
        org: "Seven Sector Technologies",
        role: "Full-stack developer · Cybersecurity Operator",
        place: "Glòries, Barcelona",
        description: "Full-stack development of XDRNet, cybersecurity platform.",
      },
      {
        period: "May – Jul 2025",
        current: false,
        org: "Reset Soluciones",
        role: "Programming intern",
        place: "Sarrià, Barcelona",
        description: "Design and development of custom websites, working with clients.",
      },
      {
        period: "Jul 2024 – May 2025",
        current: false,
        org: "Milenium Control Center",
        role: "Web developer and automation technician",
        place: "Seville · remote",
        description: "In charge of the company website and of apps to automate internal processes.",
      },
      {
        period: "Jun 2023 – Apr 2024",
        current: false,
        org: "Volkswagen Carhaus",
        role: "Vehicle maintenance and repair technician",
        place: "Sant Boi de Llobregat · dual vocational training",
        description: "Diagnostics of vehicle electronic systems.",
      },
    ],
  },
  contact: {
    title: "Let's talk?",
    description: "I'm in Barcelona. I work remotely or on site.",
    emailCta: "Email me",
  },
  work: {
    metaTitle: "Projects — Moisés García",
    metaDescription:
      "Live, running projects built by Moisés García, a full-stack developer in Barcelona.",
    backHome: "Back home",
    title: "All projects",
    description: "Everything I have live. Go in and try it.",
    filterLabel: "Filter by type",
    filterAll: "All",
    countOne: "{n} project",
    countMany: "{n} projects",
    categories: {
      client: "Clients",
      webapp: "Web apps",
      unity: "Games",
      template: "Templates",
    },
    tags: {
      client: "Real client",
      webapp: "Web app",
      unity: "Game",
      template: "Template",
    },
    projects: buildProjects({
      terapiassandalo: {
        title: "Sándalo Terapias",
        description:
          "Custom website for a natural therapy studio — massage, osteopathy, acupuncture and rituals — with online purchase of sessions and vouchers, gift cards and a back office for the business.",
      },
      scenesbeats: {
        title: "ScenesBeats",
        description:
          "Finds what to watch based on what you listen to. You connect Spotify and Letterboxd and it recommends films with AI, built from your music taste.",
      },
      lastknightofaveron: {
        title: "The Last Knight of Averon",
        description:
          "A 2D dark-fantasy action-RPG made with Unity: sword and fire-spell combat, exploration and local save progress. I recovered it from a compiled build and shipped it to WebGL so it plays in the browser.",
      },
      "sessio-continua": {
        title: "Sessió Contínua",
        description:
          "Every cinema listing in Barcelona on one page: 28 venues, showtimes, language version and the real price of each screening. With filters, search and a city map.",
      },
      adictalia: {
        title: "Adictalia Control Center",
        description:
          "Corporate website for an online addiction treatment and family support service. It explains the program, services, pricing and process, and lets people get in touch by phone, WhatsApp or form.",
      },
      "2kedit": {
        title: "2K Edit",
        description:
          "A video editor that runs entirely in the browser. Cut clips, add cinematic effects and export to MP4, MOV or WebM, with nothing to install. I'm already working on a downloadable desktop version.",
      },
      nightfallpain: {
        title: "Nightfall Pain",
        description:
          "A 2D cyberpunk shooter made with Unity, for one or two players over Mirror Networking. I recovered it from a compiled build and shipped it to WebGL so it plays straight from the browser.",
      },
      mado: {
        title: "Mado",
        description:
          "A new-tab page for Chrome, your way: set your own background and image tiles that open your sites, and move and resize them by dragging. No accounts, no tracking.",
      },
      updaboxd: {
        title: "Updaboxd",
        description:
          "A Chrome extension for Letterboxd. Follow directors, actors and other crew members, get notified about their new films and upcoming releases, and see your diary as a calendar.",
      },
      "chatbot-movies": {
        title: "CineRoulette",
        description:
          "A terminal-style chatbot that helps you decide what to watch. It asks about your mood and who you're with, then narrows it down until something fits.",
      },
      "clothes-template": {
        title: "Shop Template",
        description:
          "A minimalist fashion online-store template: dark editorial look, multi-language storefront, made for launching a seasonal collection.",
      },
      "restaurant-template": {
        title: "Restaurant Template",
        description:
          "A site for an experimental fine-dining restaurant: bold typography, dark mode by default, menu, gallery and built-in reservations.",
      },
    }),
  },
  aboutPage: {
    metaTitle: "About — Moisés García",
    metaDescription:
      "Full-stack developer and Cybersecurity Operator in Barcelona. JavaScript, Next.js, Node.js, Vue, PHP and Java.",
    backHome: "Back home",
    title: "About me",
    intro: [
      "I work as a full-stack developer and Cybersecurity Operator at Seven Sector Technologies, where I help build XDRNet, cybersecurity platform.",
      "I hold Higher Technician degrees in Web and Multiplatform Application Development. I've also built websites and apps for private clients, along with several projects of my own.",
      "I'd rather understand the whole problem before writing the first line. That's why I'm just as comfortable in the interface, the API and the server behind them: seeing the full system helps me find bugs fast, instead of treating each layer as a black box.",
    ],
    principles: [
      {
        heading: "Understand the whole path",
        body: "From the moment someone clicks to the moment the server answers: interface, API, database and deployment. Seeing the whole system helps find bugs sooner.",
      },
      {
        heading: "The problem picks the tool",
        body: "JavaScript, Next.js, Vue, Node, PHP or Java, depending on what each project asks for. Problem first, tool second.",
      },
      {
        heading: "What you see is running",
        body: "The projects in the Work section are published and running right now.",
      },
    ],
    education: {
      heading: "Education",
      body: "Higher Degree in Web Application Development (2025 – 2026) · Higher Degree in Multiplatform Application Development (2023 – 2025) · Intermediate Degree in Vehicle Maintenance and Repair (2021 – 2023).",
    },
  },
  stackPage: {
    metaTitle: "Stack — Moisés García",
    metaDescription:
      "Technologies I work with: Next.js, Vue, Node.js, PHP, Java, MySQL, PostgreSQL, MongoDB, Docker, Cloudflare and Google Cloud.",
    backHome: "Back home",
    title: "What I work with",
    description: "What I use at each layer, from the screen to the server, and why.",
    categories: [
      {
        id: "frontend",
        label: "Frontend",
        items: stackItemsByCategory.frontend,
        description:
          "Where the user experience lives. Next.js, React and Vue for the interface, with Vuetify or Tailwind to give it shape, and WordPress when a project calls for it.",
      },
      {
        id: "databases",
        label: "Databases",
        items: stackItemsByCategory.databases,
        description:
          "I pick based on the shape of the data: MongoDB when the schema is flexible, MySQL or PostgreSQL when the relationships between entities matter.",
      },
      {
        id: "infra",
        label: "Infra & DevOps",
        items: stackItemsByCategory.infra,
        description:
          "Docker for containers, and Cloudflare and Google Cloud for deployment.",
      },
      {
        id: "backend",
        label: "Backend",
        items: stackItemsByCategory.backend,
        description:
          "Node, PHP and Java for server logic and REST APIs. Sockets when something needs to be real time.",
      },
      {
        id: "tools",
        label: "Tools",
        items: stackItemsByCategory.tools,
        description:
          "Git for version control, Android Studio for native mobile and Unity when a project needs a graphics engine.",
      },
    ],
  },
  experiencePage: {
    metaTitle: "Experience — Moisés García",
    metaDescription:
      "Experience and education of Moisés García, full-stack developer and Cybersecurity Operator at Seven Sector Technologies.",
    backHome: "Back home",
    title: "Full experience",
    description: "Where I've worked, what I did there and where I trained.",
    entries: [
      {
        period: "Jan 2026 – present",
        current: true,
        org: "Seven Sector Technologies",
        role: "Full-stack developer · Cybersecurity Operator",
        place: "Glòries, Barcelona",
        description: "Full-stack development of XDRNet, cybersecurity platform.",
        highlights: [
          "Full-stack development of the XDRNet dashboard, cybersecurity platform.",
          "Design and implementation of new features for the platform.",
          "Custom internal tools for the team.",
        ],
      },
      {
        period: "May – Jul 2025",
        current: false,
        org: "Reset Soluciones",
        role: "Programming intern",
        place: "Sarrià, Barcelona",
        description: "Design and development of custom websites, working with clients.",
        highlights: [
          "Designed and developed custom websites for the company.",
          "Worked with clients to identify needs and propose solutions.",
          "Planned tasks to deliver each project on time.",
        ],
      },
      {
        period: "Jul 2024 – May 2025",
        current: false,
        org: "Milenium Control Center",
        role: "Web developer and automation technician",
        place: "Seville · remote",
        description: "In charge of the company website and of apps to automate internal processes.",
        highlights: [
          "In charge of the company website: development and maintenance.",
          "Built applications to automate internal processes.",
          "Worked remotely for the whole period, organising my own tasks.",
        ],
      },
      {
        period: "Jun 2023 – Apr 2024",
        current: false,
        org: "Volkswagen Carhaus",
        role: "Vehicle maintenance and repair technician",
        place: "Sant Boi de Llobregat · dual vocational training",
        description: "Diagnostics of vehicle electronic systems.",
        highlights: [
          "Diagnosed and fixed faults in the vehicle's electronic operating systems.",
          "Teamwork to meet delivery deadlines with quality results.",
        ],
      },
    ],
    education: {
      heading: "Education",
      entries: [
        {
          period: "2025 – 2026",
          current: false,
          org: "Institut Pedralbes",
          role: "Higher Degree in Web Application Development",
          place: "Barcelona",
        },
        {
          period: "2023 – 2025",
          current: false,
          org: "Escola del Treball & Pedralbes",
          role: "Higher Degree in Multiplatform Application Development",
          place: "Institut Escola del Treball (1st year) and Institut Pedralbes (2nd year), Barcelona",
        },
        {
          period: "2021 – 2023",
          current: false,
          org: "Salesians Sant Vicenç dels Horts",
          role: "Intermediate Degree in Vehicle Maintenance and Repair",
          place: "Sant Vicenç dels Horts",
        },
      ],
    },
  },
  contactPage: {
    metaTitle: "Contact — Moisés García",
    metaDescription:
      "Get in touch with Moisés García, a full-stack developer in Barcelona. He works remotely or on site.",
    backHome: "Back home",
    title: "Contact",
    description:
      "I'm in Barcelona and work remotely or on site. Email me, or find me on GitHub and LinkedIn.",
    channels: { email: "Email", github: "GitHub", linkedin: "LinkedIn", base: "Base" },
    baseValue: "Barcelona, ES · remote or on site",
  },
  contactForm: {
    title: "Send me a message",
    description: "Tell me what you need. The message goes straight to my inbox.",
    fields: { name: "Name", email: "Email", topic: "Topic", message: "Message" },
    placeholders: {
      name: "Your name",
      email: "you@email.com",
      message: "Tell me how I can help",
    },
    topics: {
      project: "Project",
      collaboration: "Collaboration",
      job: "Job offer",
      other: "Other",
    },
    counter: "{n} / {max}",
    consent: "I agree my email is used only to reply to this message.",
    privacy:
      "The message is sent by email through a mail delivery service. It isn't stored on this site.",
    submit: "Send message",
    sending: "Sending…",
    errors: {
      name: "Enter your name (at least 2 letters).",
      email: "Enter a valid email.",
      message: "The message must be at least 10 characters.",
      consent: "I need you to agree so I can reply.",
      summary: "Please check the marked fields.",
      generic: "The message couldn't be sent. Please try again in a few minutes.",
      rate: "You've sent several messages in a row. Wait a few minutes and try again.",
      unavailable: "The form isn't available right now.",
      network: "No connection. Check your network and try again.",
    },
    fallback: "If you prefer, write to me directly:",
    fallbackCta: "Open my email app with the message",
    success: {
      title: "Message sent",
      text: "Thanks, {name}. Your message has arrived and I'll reply by email to {email}.",
      again: "Send another message",
    },
  },
  notFound: {
    metaTitle: "Page not found — Moisés García",
    title: "Page not found",
    description: "The address you're looking for doesn't exist or has moved.",
    cta: "Back home",
  },
  seo: {
    title: "Moisés García — Full-stack developer · Cybersecurity Operator",
    description:
      "Portfolio of Moisés García, full-stack developer and Cybersecurity Operator in Barcelona. JavaScript, Next.js, Node.js, Vue, PHP and Java.",
  },
  footer: {
    note: "Made in Barcelona with Next.js and Tailwind. Deployed on Cloudflare.",
    top: "Back to top",
  },
  socials,
};
