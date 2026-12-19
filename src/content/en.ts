// English content. Must keep the same shape as es.ts.
import type { Content } from './es';

export const en: Content = {
  lang: 'en',
  seo: {
    titulo: 'Daniel López Urrutia, full stack developer',
    descripcion:
      'Junior full stack developer based in Zacatecas and Aguascalientes, Mexico. I build web systems and mobile apps with React, Next.js, Node.js and Supabase.',
    tituloAliapp: 'Aliapp, case study | Daniel López Urrutia',
    descripcionAliapp:
      'How I designed and built Aliapp: an Android and web app with real-time chat, video calls and live location on Supabase.',
    tituloNoEncontrado: 'Page not found | Daniel López Urrutia',
  },
  nav: {
    saltar: 'Skip to content',
    inicio: 'Home',
    secciones: 'Sections',
    proyectos: 'Projects',
    experiencia: 'Experience',
    sobreMi: 'About',
    contacto: 'Contact',
    cv: 'Download CV',
    abrirMenu: 'Open menu',
    cerrarMenu: 'Close menu',
    cambiarIdioma: 'Cambiar a español',
    idiomaCorto: 'ES',
    temaClaro: 'Switch to light mode',
    temaOscuro: 'Switch to dark mode',
  },
  hero: {
    disponible: 'Available to work now',
    titulo: ['I build software', 'people actually', 'use every day.'],
    intro:
      "I'm Daniel, a full stack developer from Zacatecas, Mexico. I build web systems and mobile apps with React, Next.js, Node.js and Supabase, from the database to the released app.",
    verProyectos: 'See projects',
    contactar: 'Get in touch',
  },
  demo: {
    descripcion: "Recreation of Aliapp's chat screen: messages, a voice note and the partner's live location.",
    etiqueta: "Recreation of Aliapp's interface",
    contacto: 'Ale',
    enLinea: 'online',
    m1: 'Did you leave work yet?',
    m2: 'Yes, on my way',
    nota: 'Voice note',
    ubicacion: 'Daniel is 2.3\u00a0km away',
    ubicacionSub: 'Live location',
    escribiendo: 'typing…',
    leido: 'Read',
  },
  proyectos: {
    titulo: 'Projects',
    intro: 'Three real systems. For each one: the problem it solved, what I built, and the hardest technical decision.',
    problema: 'The problem',
    construi: 'What I built',
    reto: 'The hard decision',
    resultado: 'The outcome',
    tecnologias: 'Technologies',
    verCaso: 'Read the full case study',
    verCodigo: 'View code on GitHub',
    sinCodigo: "Client's private code",
    items: [
      {
        id: 'aliapp',
        nombre: 'Aliapp',
        tipo: 'Android and web app, personal project',
        resumen:
          'A private app for couples. I designed, built and shipped it on my own, from the database to the signed APK.',
        problema:
          "Chatting, sharing location, remembering dates and keeping photos as a couple is usually spread across apps that aren't private between the two of you. I wanted one place for all of it.",
        construi:
          'An Android and web app with real-time chat, voice notes, video calls, live location, shared lists, reminders and a private photo album.',
        reto: {
          titulo: "Nobody else can see a couple's data",
          texto:
            'Instead of trusting only the app code, I put the access rules in the database with PostgreSQL Row Level Security and covered them with automated tests.',
        },
        resultado:
          'Version 1.0.0 signed for Android plus an installable web version, with 8 database migrations covered by automated tests.',
        stack: [
          'Ionic React',
          'TypeScript',
          'Capacitor',
          'Supabase',
          'PostgreSQL',
          'WebRTC',
          'Firebase Cloud Messaging',
        ],
        codigo: 'https://github.com/danielopez98/aliapp',
        caso: '/proyectos/aliapp/',
        pendiente: 'Add real screenshots: chat, map and video call.',
      },
      {
        id: 'itcommerce',
        nombre: 'ITCommerce',
        tipo: 'Web system for Cybertron',
        resumen: 'A system that brings together sales, inventory and repairs for a technology store.',
        problema:
          'The store tracked sales, inventory and repairs by hand and in different places, which led to errors and stock shortages.',
        construi:
          'A web app with sales, inventory and repair modules, low-stock alerts, a customer rewards wallet and real-time reports.',
        reto: {
          titulo: 'Who can see and change what',
          texto:
            'I designed role-based access control (RBAC) with JWT authentication so each employee only sees and edits what their role allows.',
        },
        resultado: 'Inventory is no longer tracked by hand, and the business data lives in a single system.',
        stack: ['Next.js', 'Node.js', 'MongoDB', 'JWT'],
        pendiente: 'Add a real outcome number (for example, hours saved per week) and screenshots.',
      },
      {
        id: 'corredurias',
        nombre: 'Brokerage management platform',
        tipo: 'Project at Mauna Kea Agencia Digital',
        resumen: 'An internal web platform to organize information and processes for state-level brokerages.',
        problema: 'The brokerages handled their information in scattered places, without clear processes.',
        construi:
          'I took part in the analysis and development; I owned the database design, requirements, documentation and testing.',
        reto: {
          titulo: "A data model that doesn't fall apart",
          texto:
            'I translated business processes into tables and relationships with integrity rules, documented in UML diagrams for the whole team.',
        },
        resultado: 'The platform reached production after functional testing and bug fixing.',
        stack: ['Relational database', 'UML', 'Functional testing'],
      },
    ],
  },
  experiencia: {
    titulo: 'Experience',
    educacion: 'Education',
    trabajos: [
      {
        puesto: 'Software Developer',
        empresa: 'Cybertron',
        lugar: 'Rincón de Romos, Ags., Mexico',
        fechas: 'Jan 2026 – Apr 2026',
        logros: [
          'Built and shipped ITCommerce for sales, inventory and repairs.',
          'Automated inventory with low-stock alerts, replacing manual records.',
          'Designed role-based access control with JWT authentication.',
        ],
      },
      {
        puesto: 'Web Developer',
        empresa: 'Mauna Kea Agencia Digital',
        lugar: 'Aguascalientes, Ags., Mexico',
        fechas: 'May 2024 – Sep 2024',
        logros: [
          'Designed the database model for an internal management platform.',
          'Documented requirements and architecture with UML diagrams.',
          'Ran functional tests and fixed bugs before release.',
        ],
      },
    ],
    estudios: [
      {
        titulo: "Bachelor's in Software Development and Management Engineering",
        escuela: 'Universidad Tecnológica del Norte de Aguascalientes',
        fechas: '2024 – 2026',
      },
      {
        titulo: 'Associate degree in IT, Multiplatform Software Development',
        escuela: 'Universidad Tecnológica del Norte de Aguascalientes',
        fechas: '2022 – 2024',
      },
    ],
  },
  sobreMi: {
    titulo: 'About',
    parrafos: [
      "I'm from Cuauhtémoc, Zacatecas, and I hold an engineering degree in Software Development and Management. A lot of what I know I taught myself: with Aliapp I learned real-time databases, push notifications and video calls because the app needed them to work.",
      "I like finding the task someone does by hand every day and turning it into software that does it for them. I also have IT support experience, so a computer that won't boot or a network that won't connect doesn't scare me.",
    ],
    datos: [
      { etiqueta: 'Location', valor: 'Zacatecas, Mexico. Open to Aguascalientes or remote' },
      { etiqueta: 'Looking for', valor: 'Full stack, frontend or IT support role' },
      { etiqueta: 'Languages', valor: 'Native Spanish, basic-intermediate English (technical reading)' },
    ],
  },
  habilidades: {
    titulo: 'Skills',
    grupos: [
      { grupo: 'Front-end', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Ionic', 'Tailwind CSS'] },
      { grupo: 'Back-end', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'WebSockets'] },
      { grupo: 'Databases', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'SQL Server', 'MySQL'] },
      { grupo: 'Mobile', items: ['Capacitor', 'Android', 'Push notifications', 'Geolocation'] },
      { grupo: 'Security', items: ['JWT', 'RBAC', 'Row Level Security', 'bcrypt', 'Helmet'] },
      { grupo: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Linux'] },
      { grupo: 'IT support', items: ['Hardware', 'LAN networks', 'Operating systems', 'User support'] },
    ],
  },
  contacto: {
    titulo: 'Contact',
    texto:
      "I'm looking for my next development or IT support team. If you have an opening or a project, email me and I'll get back to you soon.",
    copiar: 'Copy email',
    copiado: 'Email copied',
    errorCopiar: "Couldn't copy. Select the email and copy it manually.",
    cvDesarrollo: 'Developer CV (PDF, Spanish)',
    cvSoporte: 'IT support CV (PDF, Spanish)',
  },
  aliapp: {
    volver: 'Back to projects',
    tipo: 'Case study',
    titulo: 'Aliapp',
    bajada: 'A private app for couples, from idea to signed APK.',
    meta: [
      { etiqueta: 'Role', valor: 'Design, development and release (solo project)' },
      { etiqueta: 'Platforms', valor: 'Android and web (PWA)' },
      { etiqueta: 'Version', valor: '1.0.0 signed for production' },
    ],
    problemaTitulo: 'The problem',
    problema:
      'A couple usually uses one chat to talk, another app to share location, the calendar for important dates and the gallery for photos. None of it is private between the two of them or in one place.',
    funcionesTitulo: 'What it does',
    funciones: [
      { titulo: 'Real-time chat', texto: 'Messages with photos, voice notes, typing indicator and read receipts.' },
      {
        titulo: 'Video calls',
        texto: 'Direct video calls between both phones using WebRTC, with a TURN server for difficult networks.',
      },
      {
        titulo: 'Live location',
        texto:
          'A map with the distance between both and a "get directions" option; on Android it works with the app closed.',
      },
      { titulo: 'Reminders', texto: 'Important dates with a countdown and scheduled push reminders.' },
      { titulo: 'Memories and mood', texto: 'A private album, shared lists and a daily mood log with weekly history.' },
      { titulo: 'Offline', texto: 'Opens and reads without signal; changes sync once the connection is back.' },
    ],
    arquitecturaTitulo: "How it's built",
    arquitecturaTexto:
      "The app talks straight to Supabase. Logic that shouldn't live on the phone, such as sending notifications or computing reminders, runs in Edge Functions.",
    arquitectura: {
      app: 'App',
      appSub: 'Ionic React + Capacitor, Android and PWA',
      supabase: 'Supabase',
      supabaseItems: ['Auth', 'PostgreSQL + RLS', 'Realtime', 'Storage'],
      funciones: 'Edge Functions',
      funcionesItems: ['Push delivery', 'Scheduled reminders', 'TURN credentials'],
      fcm: 'Firebase Cloud Messaging',
      fcmSub: 'Delivers notifications',
      webrtc: 'WebRTC',
      webrtcSub: 'Direct video between phones',
      descripcion:
        'Diagram: the app connects to Supabase (authentication, PostgreSQL with Row Level Security, realtime and storage). Supabase triggers Edge Functions, which send notifications through Firebase Cloud Messaging. Video calls go directly between phones over WebRTC.',
    },
    retosTitulo: 'Challenges and decisions',
    retos: [
      {
        titulo: 'Privacy in the database, not just in the app',
        texto:
          "Every table has Row Level Security policies: even if someone got the app's public key, PostgreSQL only returns their own couple's data. I verified it with 8 automated test suites, one per migration.",
      },
      {
        titulo: 'Location with the app closed',
        texto:
          'Android stops background apps. I used a foreground geolocation service with a visible notification saying location is being shared, and only send a new position when the person moves more than 10 meters, to save battery and data.',
      },
      {
        titulo: 'Working without signal',
        texto:
          'I stored the query cache on the device with SQLite, so the app opens instantly and shows the latest data even offline. Anything written without signal goes into a queue and is sent on reconnect.',
      },
    ],
    aprendiTitulo: 'What I learned',
    aprendi:
      'To design security from the database up, to organize a large project in phases with versioned migrations, and the whole process of releasing a signed Android app.',
    ctaTitulo: 'Want to see the code?',
    cta: 'View the Aliapp repository',
  },
  noEncontrado: {
    titulo: "This page doesn't exist",
    texto: 'The link may be mistyped. From the home page you can see all projects.',
    volver: 'Go to home',
  },
  pie: 'Built with React, TypeScript and Tailwind CSS.',
};
