# Prompt: portafolio profesional de Daniel López Urrutia

Copia todo lo que está debajo de la línea y pégalo en la IA o herramienta que vayas a usar
(Claude, v0, Lovable, Cursor, etc.).

---

## Tu rol

Actúa como un diseñador de producto senior y un desarrollador frontend senior trabajando juntos.
Vas a diseñar y programar el portafolio personal de un desarrollador full stack junior que busca
su primer empleo formal en desarrollo de software. El resultado debe verse como el trabajo de un
estudio de diseño profesional, no como una plantilla genérica.

## Objetivo del sitio

Que un reclutador o líder técnico, en menos de 30 segundos:
1. Entienda quién es Daniel y qué tipo de puesto busca.
2. Vea pruebas concretas de que construye software real que funciona en producción.
3. Lo contacte o descargue su CV.

**Público:** reclutadores de TI y líderes técnicos en México (Aguascalientes, Zacatecas) y empresas
que contratan remoto en Latinoamérica. Muchos lo verán desde el celular.

## Contenido real (úsalo tal cual; no inventes datos)

**Persona**
- Nombre: Daniel Alexander López Urrutia (mostrar como "Daniel López Urrutia")
- Rol: Desarrollador Full Stack Jr. (React, Next.js, Node.js). También puede cubrir puestos de Soporte TI.
- Ubicación: Cuauhtémoc, Zacatecas. Disponible para trabajo remoto o en Aguascalientes.
- Estado: disponible para trabajar de inmediato.
- Correo: dany5seg@gmail.com
- GitHub: https://github.com/danielopez98
- LinkedIn: [PENDIENTE: dejar el espacio preparado y oculto si está vacío]
- CV para descargar: `/CV_Daniel_Lopez_Urrutia_Desarrollador.pdf` y `/CV_Daniel_Lopez_Urrutia_Soporte_TI.pdf`
- No mostrar el número de teléfono en el sitio.

**Proyecto destacado: Aliapp** (https://github.com/danielopez98/aliapp)
App privada para parejas, Android y web (PWA), hecha de principio a fin por Daniel.
- Stack: Ionic React, TypeScript, Capacitor, Supabase (PostgreSQL, Auth, Realtime, Storage, Edge Functions), Firebase Cloud Messaging, Leaflet, SQLite.
- Funciones: chat en tiempo real con fotos, mensajes de voz y videollamadas (WebRTC); ubicación en vivo en un mapa, también con la app cerrada en Android; notificaciones push y recordatorios de fechas con Edge Functions; listas compartidas, álbum de recuerdos y registro de ánimo; modo sin conexión con sincronización.
- Decisiones técnicas para contar: Row Level Security en PostgreSQL para que cada pareja solo vea sus datos; 8 migraciones versionadas con pruebas automatizadas de base de datos; caché persistente y SQLite para funcionar sin señal; versión firmada para producción (APK/AAB).

**Proyecto: ITCommerce** (en Cybertron, sin repositorio público)
Sistema web que centraliza ventas, inventario y reparaciones de una tienda de tecnología.
- Stack: Next.js, Node.js, MongoDB, JWT.
- Alertas automáticas de stock mínimo (eliminó registros manuales), control de acceso por roles (RBAC), monedero electrónico de fidelización y reportes en tiempo real.

**Proyecto: Plataforma de gestión para corredurías** (en Mauna Kea Agencia Digital)
Plataforma web interna para corredurías a nivel estatal. Daniel diseñó la base de datos, levantó requerimientos, documentó con UML e hizo las pruebas funcionales.

**Experiencia**
- Desarrollador de Software, Cybertron (Rincón de Romos, Ags.), ene 2026 – abr 2026.
- Desarrollador Web, Mauna Kea Agencia Digital (Aguascalientes, Ags.), may 2024 – sep 2024.

**Educación**
- Ingeniería en Desarrollo y Gestión de Software, Universidad Tecnológica del Norte de Aguascalientes, 2024 – 2026.
- TSU en Tecnologías de la Información, Desarrollo de Software Multiplataforma, misma universidad, 2022 – 2024.

**Habilidades**
- Front-end: React, Next.js, TypeScript, JavaScript, Ionic, Tailwind CSS
- Back-end: Node.js, Express, FastAPI, APIs REST, WebSockets
- Bases de datos: PostgreSQL, Supabase, MongoDB, SQL Server, MySQL
- Móvil: Capacitor, Android, notificaciones push, geolocalización
- Seguridad: JWT, RBAC, Row Level Security, bcrypt, Helmet
- Herramientas: Git, GitHub, Docker, Vercel, Linux
- Soporte TI: hardware, redes LAN, sistemas operativos, atención a usuarios
- Idiomas: español nativo, inglés básico-intermedio (lectura técnica)

## Estructura del sitio

1. **Encabezado fijo** con nombre, navegación (Proyectos, Experiencia, Sobre mí, Contacto) y botón "Descargar CV". En móvil, menú compacto y accesible.
2. **Portada**: una frase clara de quién es y qué hace, el indicador "Disponible para trabajar", y dos acciones: "Ver proyectos" y "Contactar". Debe tener un elemento visual memorable relacionado con su trabajo real (por ejemplo, una vista de Aliapp en un teléfono, o un fragmento animado de su stack), no un degradado decorativo genérico.
3. **Proyectos como casos de estudio**, no como tarjetas idénticas. Aliapp ocupa el lugar principal. Cada proyecto responde:
   - ¿Qué problema resolvía?
   - ¿Qué construí y con qué?
   - ¿Qué decisión técnica difícil tomé y por qué?
   - ¿Qué resultado tuvo?
   Incluye un espacio para capturas o un video corto de cada proyecto, con marcadores claros como `[CAPTURA: pantalla de chat de Aliapp]` hasta que Daniel ponga las imágenes reales.
4. **Página de detalle para Aliapp** (`/proyectos/aliapp`), con arquitectura explicada en un diagrama simple (app, Supabase, Edge Functions, Firebase), funciones principales, retos y aprendizajes.
5. **Experiencia**: línea de tiempo con puesto, empresa, fechas y 2–3 logros por puesto.
6. **Sobre mí**: un párrafo corto y humano: de Zacatecas, ingeniero recién egresado, autodidacta, le gusta convertir procesos manuales en software. Sin frases vacías como "apasionado por la tecnología".
7. **Habilidades**: agrupadas por área, sin barras de porcentaje ni niveles inventados.
8. **Contacto**: correo grande y fácil de copiar (botón "Copiar correo" con confirmación "Copiado"), enlaces a GitHub y LinkedIn, y los dos CV.
9. **Pie de página** sencillo.

## Dirección de diseño

- **Identidad propia** inspirada en Zacatecas: cantera rosa, chile guajillo, maguey y arquitectura colonial. Úsala con sutileza y elegancia, sin caer en lo folclórico ni en clichés.
- **Tipografía con carácter**: una familia display distintiva para títulos y una sans muy legible para el texto. Escala tipográfica clara y líneas de menos de 75 caracteres.
- **Modo claro y oscuro**, con botón para cambiar y respetando la preferencia del sistema.
- **Movimiento con moderación**: una sola animación de entrada memorable en la portada, más transiciones que respondan a lo que hace el usuario. Respeta `prefers-reduced-motion`.
- **Evita las marcas de plantilla generada por IA**: fondo crema con acento terracota; negro con un solo acento verde neón; tarjetas idénticas con la misma sombra; etiquetas en MAYÚSCULAS sobre cada título; numeración 01/02/03 si el contenido no es una secuencia; flechas "→" en todos los botones; degradados decorativos sin propósito.

## Requisitos técnicos

- **Stack**: React + TypeScript (estricto) + Vite + Tailwind CSS, con React Router para la página de detalle. (Alternativa: Next.js con exportación estática.)
- **Despliegue en GitHub Pages** en `https://danielopez98.github.io` (raíz del dominio). Mantener el script `npm run deploy` con el paquete `gh-pages`.
- **Contenido separado del diseño**: todo el texto en un archivo `src/data.ts` (o `content/`) para que Daniel lo edite sin tocar componentes.
- **Bilingüe español/inglés** con un selector visible; español por defecto.
- **SEO**: título y descripción por página, etiquetas Open Graph y Twitter con imagen de vista previa, `sitemap.xml`, `robots.txt`, datos estructurados `Person` (JSON-LD) y favicon.
- **Accesibilidad (WCAG 2.1 AA)**: HTML semántico, contraste suficiente, foco visible, navegación completa con teclado, textos alternativos y enlace para saltar al contenido.
- **Rendimiento**: Lighthouse de 95 o más en las cuatro categorías; imágenes en WebP/AVIF con tamaños responsivos y carga diferida; fuentes alojadas en el propio sitio.
- **Responsivo** desde 360 px hasta pantallas anchas, sin scroll horizontal.
- **Calidad de código**: componentes pequeños y bien nombrados, ESLint y Prettier configurados, sin errores de TypeScript.

## Cómo quiero que trabajes

1. Antes de programar, preséntame un plan de diseño breve: paleta (4–6 colores con hex), tipografías, un boceto ASCII de la portada y de un caso de estudio, y qué hace único este diseño frente a un portafolio típico.
2. Después construye el sitio completo, sección por sección.
3. No inventes cifras, clientes, testimonios ni experiencia. Si algo falta, deja un marcador visible como `[PENDIENTE: ...]` y avísame al final.
4. Al terminar, dame la lista de marcadores pendientes, cómo correrlo en local y cómo publicarlo.
