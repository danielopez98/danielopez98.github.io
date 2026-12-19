import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePrefs } from '../lib/prefs';
import { contenedor, perfil } from './ui';

/** Al cambiar de ruta: va al ancla (#proyectos) si existe, o al inicio de la página. */
function useScrollAlCambiar() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

function BotonTema() {
  const { t, theme, toggleTheme } = usePrefs();
  const etiqueta = theme === 'dark' ? t.nav.temaClaro : t.nav.temaOscuro;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={etiqueta}
      title={etiqueta}
      className="grid size-11 place-items-center rounded-xl hover:bg-cantera-suave"
    >
      {theme === 'dark' ? (
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

function BotonIdioma() {
  const { t, toggleLang } = usePrefs();
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.nav.cambiarIdioma}
      title={t.nav.cambiarIdioma}
      className="grid h-11 min-w-11 place-items-center rounded-xl px-2 text-sm font-bold hover:bg-cantera-suave"
    >
      {t.nav.idiomaCorto}
    </button>
  );
}

function Encabezado() {
  const { t } = usePrefs();
  const { key } = useLocation();
  // El menú queda abierto solo para la navegación en la que se abrió: al cambiar de ruta o ancla, se cierra solo.
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === key;
  const setAbierto = (valor: boolean | ((a: boolean) => boolean)) =>
    setAbiertoEn((actual) => {
      const siguiente = typeof valor === 'function' ? valor(actual === key) : valor;
      return siguiente ? key : null;
    });
  const botonMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbiertoEn(null);
        botonMenu.current?.focus();
      }
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  const enlaces = [
    { to: '/#proyectos', texto: t.nav.proyectos },
    { to: '/#experiencia', texto: t.nav.experiencia },
    { to: '/#sobre-mi', texto: t.nav.sobreMi },
    { to: '/#contacto', texto: t.nav.contacto },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-linea/80 bg-cal/95">
      <div className={`${contenedor} flex h-16 items-center justify-between gap-3`}>
        <Link to="/" className="display text-xl font-bold">
          Daniel López
        </Link>

        <nav aria-label={t.nav.secciones} className="hidden items-center gap-1 lg:flex">
          {enlaces.map((e) => (
            <Link key={e.to} to={e.to} className="rounded-lg px-3 py-2 hover:text-guajillo">
              {e.texto}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <BotonIdioma />
          <BotonTema />
          <a
            href={perfil.cvDesarrollo}
            download
            className="ml-1 hidden min-h-11 items-center rounded-xl bg-guajillo px-4 font-semibold text-sobre-acento hover:bg-guajillo-hover sm:inline-flex"
          >
            {t.nav.cv}
          </a>
          <button
            ref={botonMenu}
            type="button"
            className="grid size-11 place-items-center rounded-xl hover:bg-cantera-suave lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? t.nav.cerrarMenu : t.nav.abrirMenu}
            onClick={() => setAbierto((a) => !a)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {abierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {abierto && (
        <nav id="menu-movil" aria-label={t.nav.secciones} className="border-t border-linea bg-cal lg:hidden">
          <ul className={`${contenedor} flex flex-col py-3`}>
            {enlaces.map((e) => (
              <li key={e.to}>
                <Link to={e.to} className="block rounded-lg px-2 py-3 text-lg font-medium hover:text-guajillo">
                  {e.texto}
                </Link>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a
                href={perfil.cvDesarrollo}
                download
                className="flex min-h-11 items-center justify-center rounded-xl bg-guajillo px-4 font-semibold text-sobre-acento"
              >
                {t.nav.cv}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = usePrefs();
  useScrollAlCambiar();

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-guajillo focus:px-4 focus:py-2 focus:text-sobre-acento"
      >
        {t.nav.saltar}
      </a>
      <Encabezado />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <footer className="border-t border-linea">
        <div className={`${contenedor} flex flex-col gap-2 py-8 text-sm text-polvo sm:flex-row sm:justify-between`}>
          <p>Daniel Alexander López Urrutia, {new Date().getFullYear()}</p>
          <p>{t.pie}</p>
        </div>
      </footer>
    </>
  );
}
