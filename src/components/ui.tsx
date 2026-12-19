import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { usePrefs } from '../lib/prefs';

export const contenedor = 'mx-auto w-full max-w-6xl px-4 sm:px-8';

export const perfil = {
  email: 'dany5seg@gmail.com',
  github: 'https://github.com/danielopez98',
  // Pega aquí tu URL de LinkedIn; si queda vacía, el enlace no aparece.
  linkedin: '',
  cvDesarrollo: '/CV_Daniel_Lopez_Urrutia_Desarrollador.pdf',
  cvSoporte: '/CV_Daniel_Lopez_Urrutia_Soporte_TI.pdf',
};

export function Seccion({
  id,
  titulo,
  intro,
  children,
}: {
  id: string;
  titulo: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 border-t border-linea">
      <div className={`${contenedor} py-16 md:py-24`}>
        <div className="mb-10 max-w-2xl md:mb-14">
          <h2 id={`${id}-titulo`} className="display text-4xl font-bold sm:text-5xl">
            {titulo}
          </h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-polvo">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Etiquetas({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((t) => (
        <li key={t} className="rounded-full border border-linea bg-superficie px-3 py-1 text-sm text-polvo">
          {t}
        </li>
      ))}
    </ul>
  );
}

const botonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-semibold transition-colors';
const botonEstilos = {
  solido: 'bg-guajillo text-sobre-acento hover:bg-guajillo-hover',
  borde: 'border-2 border-ancho/70 text-ancho hover:bg-ancho hover:text-cal',
};

export function Boton({
  href,
  to,
  children,
  variante = 'solido',
  descargar,
}: {
  href?: string;
  to?: string;
  children: ReactNode;
  variante?: keyof typeof botonEstilos;
  descargar?: boolean;
}) {
  const clase = `${botonBase} ${botonEstilos[variante]}`;
  if (to) {
    return (
      <Link to={to} className={clase}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={clase} {...(descargar ? { download: '' } : {})}>
      {children}
    </a>
  );
}

/** Aviso de contenido faltante: solo visible en desarrollo, nunca en el sitio publicado. */
export function Pendiente({ texto }: { texto?: string }) {
  if (!import.meta.env.DEV || !texto) return null;
  return (
    <p className="mt-4 rounded-lg border-2 border-dashed border-guajillo/60 px-3 py-2 text-sm text-guajillo">
      [PENDIENTE: {texto}]
    </p>
  );
}

/** Respaldo para navegadores que bloquean la API del portapapeles. */
function copiarConTextarea(texto: string): boolean {
  const area = document.createElement('textarea');
  area.value = texto;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok: boolean;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

export function CopiarCorreo() {
  const { t } = usePrefs();
  const [estado, setEstado] = useState<'idle' | 'ok' | 'error'>('idle');

  async function copiar() {
    let copiado: boolean;
    try {
      await navigator.clipboard.writeText(perfil.email);
      copiado = true;
    } catch {
      copiado = copiarConTextarea(perfil.email);
    }
    setEstado(copiado ? 'ok' : 'error');
    window.setTimeout(() => setEstado('idle'), copiado ? 2500 : 6000);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={copiar} className={`${botonBase} ${botonEstilos.borde}`}>
        <IconoCopiar />
        {t.contacto.copiar}
      </button>
      <p role="status" aria-live="polite" className="text-sm font-medium text-maguey">
        {estado === 'ok' && t.contacto.copiado}
        {estado === 'error' && <span className="text-guajillo">{t.contacto.errorCopiar}</span>}
      </p>
    </div>
  );
}

export function IconoCopiar() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  );
}

export function IconoGithub() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function IconoDescarga() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
