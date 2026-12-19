// Todo el contenido del portafolio vive aquí: edita este archivo para actualizarlo.

export const perfil = {
  nombre: 'Daniel López Urrutia',
  nombreCompleto: 'Daniel Alexander López Urrutia',
  rol: 'Desarrollador Full Stack Jr.',
  ubicacion: 'Zacatecas y Aguascalientes, o remoto',
  email: 'dany5seg@gmail.com',
  github: 'https://github.com/danielopez98',
  // Pega aquí tu URL de LinkedIn cuando la tengas; si queda vacía, no se muestra.
  linkedin: '',
  cvDesarrollo: '/CV_Daniel_Lopez_Urrutia_Desarrollador.pdf',
  cvSoporte: '/CV_Daniel_Lopez_Urrutia_Soporte_TI.pdf',
};

export type Proyecto = {
  nombre: string;
  tipo: string;
  resumen: string;
  puntos: string[];
  stack: string[];
  enlace?: { texto: string; url: string };
};

export const destacado: Proyecto = {
  nombre: 'Aliapp',
  tipo: 'App Android y web, proyecto personal',
  resumen:
    'Una app privada para parejas que uso todos los días. La diseñé, la programé y la publiqué de principio a fin: desde la base de datos hasta el APK firmado.',
  puntos: [
    'Chat en tiempo real con fotos, mensajes de voz y videollamadas (WebRTC).',
    'Ubicación en vivo en un mapa, también con la app cerrada en Android.',
    'Notificaciones push y recordatorios de fechas importantes con Edge Functions.',
    'Cada pareja solo puede ver sus propios datos gracias a Row Level Security en PostgreSQL, con pruebas automatizadas.',
    'Funciona sin conexión y se sincroniza al volver la señal.',
  ],
  stack: ['Ionic React', 'TypeScript', 'Capacitor', 'Supabase', 'PostgreSQL', 'Firebase Cloud Messaging'],
  enlace: { texto: 'Ver código en GitHub', url: 'https://github.com/danielopez98/aliapp' },
};

export const proyectos: Proyecto[] = [
  {
    nombre: 'ITCommerce',
    tipo: 'Sistema web para Cybertron',
    resumen:
      'Sistema que centraliza ventas, inventario y reparaciones de una tienda de tecnología, con control por roles y monedero electrónico para clientes.',
    puntos: [],
    stack: ['Next.js', 'Node.js', 'MongoDB', 'JWT'],
  },
  {
    nombre: 'Plataforma de gestión para corredurías',
    tipo: 'Proyecto en Mauna Kea Agencia Digital',
    resumen:
      'Plataforma web interna para organizar la información y los procesos de corredurías a nivel estatal. Me encargué del diseño de la base de datos, los requerimientos y las pruebas.',
    puntos: [],
    stack: ['Base de datos relacional', 'UML', 'Pruebas funcionales'],
  },
];

export const experiencia = [
  {
    puesto: 'Desarrollador de Software',
    empresa: 'Cybertron',
    lugar: 'Rincón de Romos, Ags.',
    fechas: 'Ene 2026 – Abr 2026',
    logros: [
      'Desarrollé e implementé ITCommerce para ventas, inventario y reparaciones.',
      'Automaticé el inventario con alertas de stock mínimo y eliminé los registros manuales.',
      'Diseñé el control de acceso por roles (RBAC) con autenticación JWT.',
      'Agregué un monedero electrónico de fidelización y reportes en tiempo real.',
    ],
  },
  {
    puesto: 'Desarrollador Web',
    empresa: 'Mauna Kea Agencia Digital',
    lugar: 'Aguascalientes, Ags.',
    fechas: 'May 2024 – Sep 2024',
    logros: [
      'Participé en el análisis, diseño y desarrollo de una plataforma web de gestión interna.',
      'Diseñé el modelo de base de datos del sistema.',
      'Documenté requerimientos y arquitectura con diagramas UML.',
      'Hice pruebas funcionales y corrección de errores antes de producción.',
    ],
  },
];

export const educacion = [
  {
    titulo: 'Ingeniería en Desarrollo y Gestión de Software',
    escuela: 'Universidad Tecnológica del Norte de Aguascalientes',
    fechas: '2024 – 2026',
  },
  {
    titulo: 'TSU en Tecnologías de la Información, Desarrollo de Software Multiplataforma',
    escuela: 'Universidad Tecnológica del Norte de Aguascalientes',
    fechas: '2022 – 2024',
  },
];

export const habilidades: { grupo: string; items: string[] }[] = [
  { grupo: 'Front-end', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Ionic', 'Tailwind CSS'] },
  { grupo: 'Back-end', items: ['Node.js', 'Express', 'FastAPI', 'APIs REST', 'WebSockets'] },
  { grupo: 'Bases de datos', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'SQL Server', 'MySQL'] },
  { grupo: 'Móvil', items: ['Capacitor', 'Android', 'Push notifications', 'Geolocalización'] },
  { grupo: 'Seguridad', items: ['JWT', 'RBAC', 'Row Level Security', 'bcrypt', 'Helmet'] },
  { grupo: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Linux'] },
  { grupo: 'Soporte TI', items: ['Hardware', 'Redes LAN', 'Sistemas operativos', 'Atención a usuarios'] },
];
