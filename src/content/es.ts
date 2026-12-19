// Contenido en español. Edita los textos aquí; los componentes no necesitan cambios.
// Los campos `pendiente` solo se ven mientras desarrollas (npm run dev), nunca en el sitio publicado.

export type Proyecto = {
  id: string;
  nombre: string;
  tipo: string;
  resumen: string;
  problema: string;
  construi: string;
  reto: { titulo: string; texto: string };
  resultado: string;
  stack: string[];
  codigo?: string;
  caso?: string;
  pendiente?: string;
};

export const es = {
  lang: 'es',
  seo: {
    titulo: 'Daniel López Urrutia, desarrollador full stack',
    descripcion:
      'Desarrollador full stack jr. en Zacatecas y Aguascalientes. Construyo sistemas web y apps móviles con React, Next.js, Node.js y Supabase.',
    tituloAliapp: 'Aliapp, caso de estudio | Daniel López Urrutia',
    descripcionAliapp:
      'Cómo diseñé y construí Aliapp: app Android y web con chat, videollamadas y ubicación en tiempo real sobre Supabase.',
    tituloNoEncontrado: 'Página no encontrada | Daniel López Urrutia',
  },
  nav: {
    saltar: 'Saltar al contenido',
    inicio: 'Inicio',
    secciones: 'Secciones',
    proyectos: 'Proyectos',
    experiencia: 'Experiencia',
    sobreMi: 'Sobre mí',
    contacto: 'Contacto',
    cv: 'Descargar CV',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
    cambiarIdioma: 'Switch to English',
    idiomaCorto: 'EN',
    temaClaro: 'Cambiar a modo claro',
    temaOscuro: 'Cambiar a modo oscuro',
  },
  hero: {
    disponible: 'Disponible para trabajar ahora',
    titulo: ['Hago software', 'que la gente', 'usa de verdad.'],
    intro:
      'Soy Daniel, desarrollador full stack de Zacatecas. Construyo sistemas web y apps móviles con React, Next.js, Node.js y Supabase, desde la base de datos hasta la versión publicada.',
    verProyectos: 'Ver proyectos',
    contactar: 'Contactar',
  },
  demo: {
    descripcion:
      'Recreación de la pantalla de chat de Aliapp: mensajes, una nota de voz y la ubicación en vivo de la pareja.',
    etiqueta: 'Recreación de la interfaz de Aliapp',
    contacto: 'Ale',
    enLinea: 'en línea',
    m1: '¿Ya saliste del trabajo?',
    m2: 'Sí, voy en camino',
    nota: 'Nota de voz',
    ubicacion: 'Daniel está a 2.3\u00a0km',
    ubicacionSub: 'Ubicación en vivo',
    escribiendo: 'escribiendo…',
    leido: 'Leído',
  },
  proyectos: {
    titulo: 'Proyectos',
    intro:
      'Tres sistemas reales. En cada uno cuento qué problema resolvía, qué construí y la decisión técnica más difícil.',
    problema: 'El problema',
    construi: 'Lo que construí',
    reto: 'La decisión difícil',
    resultado: 'El resultado',
    tecnologias: 'Tecnologías',
    verCaso: 'Leer el caso completo',
    verCodigo: 'Ver código en GitHub',
    sinCodigo: 'Código privado del cliente',
    items: [
      {
        id: 'aliapp',
        nombre: 'Aliapp',
        tipo: 'App Android y web, proyecto personal',
        resumen:
          'Una app privada para parejas. La diseñé, la programé y la publiqué yo solo, de la base de datos al APK firmado.',
        problema:
          'Chatear, compartir la ubicación, recordar fechas y guardar fotos en pareja suele repartirse entre varias apps que no son privadas entre los dos. Quería un solo lugar para todo eso.',
        construi:
          'Una app para Android y web con chat en tiempo real, notas de voz, videollamadas, ubicación en vivo, listas compartidas, recordatorios y un álbum privado.',
        reto: {
          titulo: 'Que nadie más pueda ver los datos de una pareja',
          texto:
            'En lugar de confiar solo en el código de la app, puse las reglas de acceso en la base de datos con Row Level Security de PostgreSQL y las probé con pruebas automatizadas.',
        },
        resultado:
          'Versión 1.0.0 firmada para Android y versión web instalable, con 8 migraciones de base de datos probadas automáticamente.',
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
        pendiente: 'Agregar capturas reales: chat, mapa y videollamada.',
      },
      {
        id: 'itcommerce',
        nombre: 'ITCommerce',
        tipo: 'Sistema web para Cybertron',
        resumen: 'Sistema que centraliza ventas, inventario y reparaciones de una tienda de tecnología.',
        problema:
          'La tienda registraba ventas, inventario y reparaciones a mano y en lugares distintos, lo que provocaba errores y faltantes de producto.',
        construi:
          'Una aplicación web con módulos de ventas, inventario y reparaciones, alertas de stock mínimo, monedero electrónico para clientes y reportes en tiempo real.',
        reto: {
          titulo: 'Quién puede ver y cambiar qué',
          texto:
            'Diseñé un control de acceso por roles (RBAC) con autenticación JWT para que cada empleado solo vea y modifique lo que le corresponde.',
        },
        resultado: 'El inventario dejó de llevarse a mano y la información del negocio quedó en un solo sistema.',
        stack: ['Next.js', 'Node.js', 'MongoDB', 'JWT'],
        pendiente: 'Agregar una cifra real de resultado (por ejemplo, horas ahorradas a la semana) y capturas.',
      },
      {
        id: 'corredurias',
        nombre: 'Plataforma para corredurías',
        tipo: 'Proyecto en Mauna Kea Agencia Digital',
        resumen: 'Plataforma web interna para organizar información y procesos de corredurías a nivel estatal.',
        problema: 'Las corredurías manejaban su información de forma dispersa y sin procesos claros.',
        construi:
          'Participé en el análisis y desarrollo de la plataforma; me encargué del diseño de la base de datos, los requerimientos, la documentación y las pruebas.',
        reto: {
          titulo: 'Un modelo de datos que no se desordene',
          texto:
            'Traduje procesos de negocio a tablas y relaciones con reglas de integridad, documentadas en diagramas UML para todo el equipo.',
        },
        resultado: 'La plataforma llegó a producción después de pruebas funcionales y corrección de errores.',
        stack: ['Base de datos relacional', 'UML', 'Pruebas funcionales'],
      },
    ] as Proyecto[],
  },
  experiencia: {
    titulo: 'Experiencia',
    educacion: 'Educación',
    trabajos: [
      {
        puesto: 'Desarrollador de Software',
        empresa: 'Cybertron',
        lugar: 'Rincón de Romos, Ags.',
        fechas: 'Ene 2026 – Abr 2026',
        logros: [
          'Desarrollé e implementé ITCommerce para ventas, inventario y reparaciones.',
          'Automaticé el inventario con alertas de stock mínimo y eliminé los registros manuales.',
          'Diseñé el control de acceso por roles con autenticación JWT.',
        ],
      },
      {
        puesto: 'Desarrollador Web',
        empresa: 'Mauna Kea Agencia Digital',
        lugar: 'Aguascalientes, Ags.',
        fechas: 'May 2024 – Sep 2024',
        logros: [
          'Diseñé el modelo de base de datos de una plataforma de gestión interna.',
          'Documenté requerimientos y arquitectura con diagramas UML.',
          'Hice pruebas funcionales y corrección de errores antes de producción.',
        ],
      },
    ],
    estudios: [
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
    ],
  },
  sobreMi: {
    titulo: 'Sobre mí',
    parrafos: [
      'Soy de Cuauhtémoc, Zacatecas, e ingeniero en Desarrollo y Gestión de Software. Mucho de lo que sé lo aprendí por mi cuenta: con Aliapp aprendí bases de datos en tiempo real, notificaciones push y videollamadas porque las necesitaba para que la app funcionara.',
      'Me gusta encontrar el proceso que alguien hace a mano todos los días y convertirlo en software que lo haga por él. También tengo experiencia en soporte técnico, así que no me asusta un equipo que no enciende ni una red que no conecta.',
    ],
    datos: [
      { etiqueta: 'Ubicación', valor: 'Zacatecas, disponible en Aguascalientes o remoto' },
      { etiqueta: 'Busco', valor: 'Puesto de desarrollador full stack, frontend o soporte TI' },
      { etiqueta: 'Idiomas', valor: 'Español nativo, inglés básico-intermedio (lectura técnica)' },
    ],
  },
  habilidades: {
    titulo: 'Habilidades',
    grupos: [
      { grupo: 'Front-end', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Ionic', 'Tailwind CSS'] },
      { grupo: 'Back-end', items: ['Node.js', 'Express', 'FastAPI', 'APIs REST', 'WebSockets'] },
      { grupo: 'Bases de datos', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'SQL Server', 'MySQL'] },
      { grupo: 'Móvil', items: ['Capacitor', 'Android', 'Notificaciones push', 'Geolocalización'] },
      { grupo: 'Seguridad', items: ['JWT', 'RBAC', 'Row Level Security', 'bcrypt', 'Helmet'] },
      { grupo: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Linux'] },
      { grupo: 'Soporte TI', items: ['Hardware', 'Redes LAN', 'Sistemas operativos', 'Atención a usuarios'] },
    ],
  },
  contacto: {
    titulo: 'Contacto',
    texto:
      'Busco mi siguiente equipo de desarrollo o soporte TI. Si tienes una vacante o un proyecto, escríbeme y te respondo pronto.',
    copiar: 'Copiar correo',
    copiado: 'Correo copiado',
    errorCopiar: 'No se pudo copiar. Selecciona el correo y cópialo a mano.',
    cvDesarrollo: 'CV de desarrollador (PDF)',
    cvSoporte: 'CV de soporte TI (PDF)',
  },
  aliapp: {
    volver: 'Volver a proyectos',
    tipo: 'Caso de estudio',
    titulo: 'Aliapp',
    bajada: 'Una app privada para parejas, de la idea al APK firmado.',
    meta: [
      { etiqueta: 'Rol', valor: 'Diseño, desarrollo y publicación (proyecto individual)' },
      { etiqueta: 'Plataformas', valor: 'Android y web (PWA)' },
      { etiqueta: 'Versión', valor: '1.0.0 firmada para producción' },
    ],
    problemaTitulo: 'El problema',
    problema:
      'Una pareja suele usar un chat para hablar, otra app para compartir la ubicación, el calendario para las fechas importantes y la galería para las fotos. Nada de eso es privado entre los dos ni está en un solo lugar.',
    funcionesTitulo: 'Lo que hace',
    funciones: [
      {
        titulo: 'Chat en tiempo real',
        texto: 'Mensajes con fotos, notas de voz, indicador de "escribiendo" y confirmación de leído.',
      },
      {
        titulo: 'Videollamadas',
        texto: 'Llamadas de video directas entre los dos teléfonos con WebRTC y un servidor TURN para redes difíciles.',
      },
      {
        titulo: 'Ubicación en vivo',
        texto: 'Mapa con la distancia entre los dos y la opción "cómo llegar"; en Android funciona con la app cerrada.',
      },
      { titulo: 'Recordatorios', texto: 'Fechas importantes con cuenta regresiva y avisos push programados.' },
      {
        titulo: 'Recuerdos y ánimo',
        texto: 'Álbum privado, listas compartidas y un registro de ánimo diario con historial semanal.',
      },
      {
        titulo: 'Sin conexión',
        texto: 'Se puede abrir y leer sin señal; los cambios se sincronizan al volver la conexión.',
      },
    ],
    arquitecturaTitulo: 'Cómo está construida',
    arquitecturaTexto:
      'La app habla directamente con Supabase. La lógica que no debe vivir en el teléfono, como enviar notificaciones o calcular recordatorios, corre en Edge Functions.',
    arquitectura: {
      app: 'App',
      appSub: 'Ionic React + Capacitor, Android y PWA',
      supabase: 'Supabase',
      supabaseItems: ['Auth', 'PostgreSQL + RLS', 'Realtime', 'Storage'],
      funciones: 'Edge Functions',
      funcionesItems: ['Envío de push', 'Recordatorios programados', 'Credenciales TURN'],
      fcm: 'Firebase Cloud Messaging',
      fcmSub: 'Entrega las notificaciones',
      webrtc: 'WebRTC',
      webrtcSub: 'Video directo entre teléfonos',
      descripcion:
        'Diagrama: la app se conecta a Supabase (autenticación, PostgreSQL con Row Level Security, tiempo real y almacenamiento). Supabase dispara Edge Functions, que envían notificaciones a través de Firebase Cloud Messaging. Las videollamadas van directo entre teléfonos con WebRTC.',
    },
    retosTitulo: 'Retos y decisiones',
    retos: [
      {
        titulo: 'Privacidad en la base de datos, no solo en la app',
        texto:
          'Cada tabla tiene políticas de Row Level Security: aunque alguien obtuviera la clave pública de la app, PostgreSQL solo le devuelve los datos de su propia pareja. Lo verifiqué con 8 conjuntos de pruebas automatizadas, uno por cada migración.',
      },
      {
        titulo: 'Ubicación con la app cerrada',
        texto:
          'Android detiene las apps en segundo plano. Usé un servicio de geolocalización en primer plano con una notificación visible que avisa que se comparte la ubicación, y solo envío una nueva posición cuando la persona se mueve más de 10 metros, para cuidar la batería y los datos.',
      },
      {
        titulo: 'Funcionar sin señal',
        texto:
          'Guardé la caché de consultas en el dispositivo con SQLite, así la app abre al instante y muestra lo último que se descargó aunque no haya internet. Lo que escribes sin señal entra a una cola y se envía al reconectar.',
      },
    ],
    aprendiTitulo: 'Lo que aprendí',
    aprendi:
      'A pensar la seguridad desde la base de datos, a organizar un proyecto grande en fases con migraciones versionadas, y todo el proceso para publicar una app Android firmada.',
    ctaTitulo: '¿Quieres ver el código?',
    cta: 'Ver el repositorio de Aliapp',
  },
  noEncontrado: {
    titulo: 'Esta página no existe',
    texto: 'Puede que el enlace esté mal escrito. Desde el inicio puedes ver todos los proyectos.',
    volver: 'Ir al inicio',
  },
  pie: 'Hecho con React, TypeScript y Tailwind CSS.',
};

export type Content = typeof es;
