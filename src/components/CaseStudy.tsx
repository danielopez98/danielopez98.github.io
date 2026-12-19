import { Link } from 'react-router-dom';
import type { Proyecto } from '../content/es';
import { usePrefs } from '../lib/prefs';
import { Etiquetas, IconoGithub, Pendiente } from './ui';

function Bloque({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div>
      <h4 className="font-semibold">{titulo}</h4>
      <p className="mt-1.5 leading-relaxed text-ancho/85">{texto}</p>
    </div>
  );
}

function Enlaces({ p }: { p: Proyecto }) {
  const { t } = usePrefs();
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {p.caso && (
        <Link
          to={p.caso}
          className="font-semibold text-guajillo underline decoration-2 underline-offset-4 hover:text-guajillo-hover"
        >
          {t.proyectos.verCaso}
        </Link>
      )}
      {p.codigo ? (
        <a
          href={p.codigo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-semibold hover:text-guajillo"
        >
          <IconoGithub />
          {t.proyectos.verCodigo}
        </a>
      ) : (
        <span className="text-sm text-polvo">{t.proyectos.sinCodigo}</span>
      )}
    </div>
  );
}

/** Proyecto principal: ocupa todo el ancho, con el reto técnico destacado. */
export function CasoDestacado({ p }: { p: Proyecto }) {
  const { t } = usePrefs();
  const l = t.proyectos;
  return (
    <article aria-labelledby={`p-${p.id}`} className="rounded-3xl bg-cantera-suave p-6 sm:p-10">
      <p className="text-sm font-medium text-polvo">{p.tipo}</p>
      <h3 id={`p-${p.id}`} className="display mt-1 text-5xl font-extrabold sm:text-6xl">
        {p.nombre}
      </h3>
      <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{p.resumen}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr_1.15fr]">
        <Bloque titulo={l.problema} texto={p.problema} />
        <Bloque titulo={l.construi} texto={p.construi} />
        <div className="rounded-2xl border-l-4 border-guajillo bg-superficie p-5 lg:-my-2">
          <h4 className="text-sm font-semibold text-guajillo">{l.reto}</h4>
          <p className="display mt-2 text-xl font-bold leading-snug">{p.reto.titulo}</p>
          <p className="mt-2 leading-relaxed text-ancho/85">{p.reto.texto}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 border-t border-linea pt-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-5">
          <Bloque titulo={l.resultado} texto={p.resultado} />
          <Etiquetas items={p.stack} label={l.tecnologias} />
        </div>
        <Enlaces p={p} />
      </div>
      <Pendiente texto={p.pendiente} />
    </article>
  );
}

/** Proyectos secundarios: misma estructura, en filas más compactas. */
export function CasoFila({ p }: { p: Proyecto }) {
  const { t } = usePrefs();
  const l = t.proyectos;
  return (
    <article
      aria-labelledby={`p-${p.id}`}
      className="grid gap-6 border-t border-linea py-10 lg:grid-cols-[18rem_1fr] lg:gap-12"
    >
      <div>
        <p className="text-sm font-medium text-polvo">{p.tipo}</p>
        <h3 id={`p-${p.id}`} className="display mt-1 text-3xl font-bold">
          {p.nombre}
        </h3>
        <p className="mt-3 leading-relaxed">{p.resumen}</p>
        <div className="mt-5">
          <Etiquetas items={p.stack} label={l.tecnologias} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Bloque titulo={l.problema} texto={p.problema} />
        <Bloque titulo={l.construi} texto={p.construi} />
        <div className="sm:col-span-2 rounded-2xl border-l-4 border-guajillo bg-cantera-suave/70 p-5">
          <h4 className="text-sm font-semibold text-guajillo">{l.reto}</h4>
          <p className="mt-1 font-semibold">{p.reto.titulo}</p>
          <p className="mt-1.5 leading-relaxed text-ancho/85">{p.reto.texto}</p>
        </div>
        <div className="sm:col-span-2">
          <Bloque titulo={l.resultado} texto={p.resultado} />
          <div className="mt-4">
            <Enlaces p={p} />
          </div>
          <Pendiente texto={p.pendiente} />
        </div>
      </div>
    </article>
  );
}
