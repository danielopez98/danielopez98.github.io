// GitHub Pages no conoce las rutas de React Router.
// 1) Cada ruta conocida recibe su propio index.html, para que responda 200 y Google la indexe.
// 2) 404.html es una copia de la app, para que cualquier otra ruta muestre la página "no encontrada".
import { copyFileSync, mkdirSync } from 'node:fs';

const rutas = ['proyectos/aliapp'];

for (const ruta of rutas) {
  mkdirSync(`dist/${ruta}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${ruta}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`Rutas generadas: ${rutas.join(', ')} y 404.html`);
