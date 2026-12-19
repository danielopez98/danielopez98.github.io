import { Link } from 'react-router-dom';
import { Boton, Etiquetas, IconoGithub, Pendiente, contenedor } from '../components/ui';
import { usePrefs, useSeo } from '../lib/prefs';

function Flecha() {
  return (
    <div className="grid place-items-center text-plata" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        className="size-7 rotate-90 lg:rotate-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 12h17m-6-6 6 6-6 6" />
      </svg>
    </div>
  );
}

function Nodo({
  titulo,
  sub,
  items,
  acento = false,
}: {
  titulo: string;
  sub?: string;
  items?: string[];
  acento?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border-2 p-5 ${acento ? 'border-guajillo bg-superficie' : 'border-plata/70 bg-superficie'}`}
    >
      <p className="display text-xl font-bold">{titulo}</p>
      {sub && <p className="mt-1 text-sm leading-snug text-polvo">{sub}</p>}
      {items && (
        <ul className="mt-3 space-y-1.5 text-sm">
          {items.map((i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-maguey" aria-hidden="true" />
              {i}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Diagrama() {
  const { t } = usePrefs();
  const a = t.aliapp.arquitectura;
  return (
    <figure className="rounded-3xl bg-cantera-suave p-5 sm:p-8">
      <p className="sr-only">{a.descripcion}</p>
      <div aria-hidden="true">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_1.1fr_auto_1fr_auto_1fr] lg:items-center">
          <Nodo titulo={a.app} sub={a.appSub} acento />
          <Flecha />
          <Nodo titulo={a.supabase} items={a.supabaseItems} />
          <Flecha />
          <Nodo titulo={a.funciones} items={a.funcionesItems} />
          <Flecha />
          <Nodo titulo={a.fcm} sub={a.fcmSub} />
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-2xl border-2 border-dashed border-maguey/70 px-5 py-4">
          <span className="display text-lg font-bold text-maguey">{a.webrtc}</span>
          <span className="h-0.5 flex-1 bg-maguey/40" />
          <span className="text-sm text-polvo">{a.webrtcSub}</span>
        </div>
      </div>
    </figure>
  );
}

export default function Aliapp() {
  const { t } = usePrefs();
  const c = t.aliapp;
  const proyecto = t.proyectos.items.find((p) => p.id === 'aliapp');
  useSeo(t.seo.tituloAliapp, t.seo.descripcionAliapp, '/proyectos/aliapp/');

  return (
    <article>
      <header className="bg-cantera">
        <div className={`${contenedor} py-12 md:py-20`}>
          <Link to="/#proyectos" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-guajillo">
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12H4m6-6-6 6 6 6" />
            </svg>
            {c.volver}
          </Link>
          <p className="mt-8 text-sm font-medium text-polvo">{c.tipo}</p>
          <h1 className="display mt-1 text-[clamp(3.5rem,11vw,8rem)] font-extrabold leading-[0.9]">{c.titulo}</h1>
          <p className="mt-5 max-w-[40ch] text-xl leading-relaxed md:text-2xl">{c.bajada}</p>
          <dl className="mt-10 grid gap-6 border-t border-ancho/15 pt-6 sm:grid-cols-3">
            {c.meta.map((m) => (
              <div key={m.etiqueta}>
                <dt className="text-sm font-semibold text-guajillo">{m.etiqueta}</dt>
                <dd className="mt-1 leading-snug">{m.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className={`${contenedor} space-y-20 py-16 md:space-y-28 md:py-24`}>
        <section aria-labelledby="problema" className="grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-12">
          <h2 id="problema" className="display text-3xl font-bold">
            {c.problemaTitulo}
          </h2>
          <p className="max-w-[62ch] text-xl leading-relaxed">{c.problema}</p>
        </section>

        <section aria-labelledby="funciones">
          <h2 id="funciones" className="display text-3xl font-bold">
            {c.funcionesTitulo}
          </h2>
          <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.funciones.map((f) => (
              <li key={f.titulo} className="border-t-2 border-ancho pt-4">
                <h3 className="text-lg font-semibold">{f.titulo}</h3>
                <p className="mt-1.5 leading-relaxed text-polvo">{f.texto}</p>
              </li>
            ))}
          </ul>
          <Pendiente texto={proyecto?.pendiente} />
        </section>

        <section aria-labelledby="arquitectura">
          <h2 id="arquitectura" className="display text-3xl font-bold">
            {c.arquitecturaTitulo}
          </h2>
          <p className="mb-8 mt-3 max-w-[62ch] text-lg leading-relaxed text-polvo">{c.arquitecturaTexto}</p>
          <Diagrama />
          {proyecto && (
            <div className="mt-6">
              <Etiquetas items={proyecto.stack} label={t.proyectos.tecnologias} />
            </div>
          )}
        </section>

        <section aria-labelledby="retos">
          <h2 id="retos" className="display text-3xl font-bold">
            {c.retosTitulo}
          </h2>
          <ul className="mt-8 space-y-10">
            {c.retos.map((r) => (
              <li key={r.titulo} className="border-l-4 border-guajillo pl-5 sm:pl-7">
                <div className="max-w-[64ch]">
                  <h3 className="text-xl font-semibold">{r.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-ancho/85">{r.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="aprendi"
          className="grid gap-6 rounded-3xl bg-cantera-suave p-6 sm:p-10 lg:grid-cols-[16rem_1fr] lg:gap-12"
        >
          <h2 id="aprendi" className="display text-3xl font-bold">
            {c.aprendiTitulo}
          </h2>
          <p className="max-w-[62ch] text-lg leading-relaxed">{c.aprendi}</p>
        </section>

        <section aria-labelledby="cta" className="text-center">
          <h2 id="cta" className="display text-4xl font-bold">
            {c.ctaTitulo}
          </h2>
          <div className="mt-6 flex justify-center">
            <Boton href={proyecto?.codigo}>
              <IconoGithub />
              {c.cta}
            </Boton>
          </div>
        </section>
      </div>
    </article>
  );
}
