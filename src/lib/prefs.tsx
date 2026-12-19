import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from '../content/en';
import { es, type Content } from '../content/es';

type Lang = 'es' | 'en';
type Theme = 'light' | 'dark';

type Prefs = {
  t: Content;
  lang: Lang;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
};

const PrefsContext = createContext<Prefs | null>(null);

// El almacenamiento puede fallar (modo privado, cookies bloqueadas): nunca debe romper la página.
function leer(clave: string): string | null {
  try {
    return localStorage.getItem(clave);
  } catch {
    return null;
  }
}

function guardar(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    /* sin almacenamiento: la preferencia dura solo esta visita */
  }
}

function temaInicial(): Theme {
  const actual = document.documentElement.dataset.theme;
  if (actual === 'light' || actual === 'dark') return actual;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (leer('lang') === 'en' ? 'en' : 'es'));
  const [theme, setTheme] = useState<Theme>(temaInicial);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#1b1210' : '#f5f3ef');
  }, [theme]);

  const toggleLang = useCallback(() => {
    setLang((l) => {
      const siguiente = l === 'es' ? 'en' : 'es';
      guardar('lang', siguiente);
      return siguiente;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const siguiente = t === 'dark' ? 'light' : 'dark';
      guardar('theme', siguiente);
      return siguiente;
    });
  }, []);

  const value = useMemo(
    () => ({ t: lang === 'en' ? en : es, lang, toggleLang, theme, toggleTheme }),
    [lang, toggleLang, theme, toggleTheme],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs(): Prefs {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error('usePrefs debe usarse dentro de PrefsProvider');
  return ctx;
}

/** Actualiza título y descripción de la página para buscadores y pestañas. */
export function useSeo(titulo: string, descripcion: string, ruta: string) {
  useEffect(() => {
    document.title = titulo;
    const set = (selector: string, valor: string) => document.querySelector(selector)?.setAttribute('content', valor);
    set('meta[name="description"]', descripcion);
    set('meta[property="og:title"]', titulo);
    set('meta[property="og:description"]', descripcion);
    set('meta[property="og:url"]', `https://danielopez98.github.io${ruta}`);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://danielopez98.github.io${ruta}`);
  }, [titulo, descripcion, ruta]);
}
