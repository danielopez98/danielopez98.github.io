# Portafolio de Daniel López Urrutia

Sitio personal hecho con React, TypeScript, Vite y Tailwind CSS.

## Ejecutar en local

```bash
npm install
npm run dev
```

## Editar el contenido

Todo el texto está en `src/content/es.ts` (español) y `src/content/en.ts` (inglés). Tu correo, GitHub, LinkedIn y los CV están en `perfil`, dentro de `src/components/ui.tsx`.
Los CV en PDF están en `public/`.

## Publicar

```bash
npm run build
```

La carpeta `dist/` es el sitio listo para subir a Vercel, Netlify o GitHub Pages.

### GitHub Pages

El sitio se publica en https://danielopez98.github.io con:

```bash
npm run deploy
```

Eso compila el sitio y lo sube a la rama `gh-pages`. El código fuente vive en `main`.
