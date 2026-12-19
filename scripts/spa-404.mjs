// GitHub Pages no conoce las rutas de React Router: si alguien abre /proyectos/aliapp
// directamente, Pages sirve 404.html. Copiamos index.html ahí para que la app cargue igual.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
console.log('dist/404.html listo');
