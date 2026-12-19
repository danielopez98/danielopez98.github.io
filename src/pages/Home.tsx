import { CasoDestacado, CasoFila } from '../components/CaseStudy';
import { PhoneDemo } from '../components/PhoneDemo';
import { Boton, CopiarCorreo, IconoDescarga, IconoGithub, Seccion, contenedor, perfil } from '../components/ui';
import { usePrefs, useSeo } from '../lib/prefs';

function Portada() {
  const { t } = usePrefs();
  const h = t.hero;
  return (
    <section aria-labelledby="titulo-principal" className="overflow-hidden bg-cantera">
      <div
        className={`${contenedor} grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-24`}
      >
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-cal/70 px-3.5 py-1.5 text-sm font-medium">
            <span className="size-2.5 rounded-full bg-maguey" aria-hidden="true" />
            {h.disponible}
          </p>
          <h1
            id="titulo-principal"
            className="display mt-7 text-[clamp(3rem,8.4vw,6.6rem)] font-extrabold leading-[0.92]"
          >
            {h.titulo.map((linea) => (
              <span key={linea} className="block">
                {linea}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[36rem] text-lg leading-relaxed text-ancho/85 md:text-xl">{h.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Boton to="/#proyectos">{h.verProyectos}</Boton>
            <Boton to="/#contacto" variante="borde">
              {h.contactar}
            </Boton>
          </div>
        </div>
        <PhoneDemo />
      </div>
    </section>
  );
}

function Proyectos() {
  const { t } = usePrefs();
  const [principal, ...otros] = t.proyectos.items;
  return (
    <Seccion id="proyectos" titulo={t.proyectos.titulo} intro={t.proyectos.intro}>
      {principal && <CasoDestacado p={principal} />}
      <div className="mt-6">
        {otros.map((p) => (
          <CasoFila key={p.id} p={p} />
        ))}
      </div>
    </Seccion>
  );
}

function Experiencia() {
  const { t } = usePrefs();
  const e = t.experiencia;
  return (
    <Seccion id="experiencia" titulo={e.titulo}>
      <ol className="relative space-y-12 border-l-2 border-linea pl-7 sm:pl-10">
        {e.trabajos.map((j) => (
          <li key={j.empresa} className="relative">
            <span
              className="absolute -left-[2.15rem] top-1.5 size-3.5 rounded-full border-[3px] border-cal bg-guajillo sm:-left-[2.85rem]"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-polvo">{j.fechas}</p>
            <h3 className="display mt-1 text-2xl font-bold">{j.puesto}</h3>
            <p className="text-polvo">
              {j.empresa}, {j.lugar}
            </p>
            <ul className="mt-4 max-w-[64ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-guajillo">
              {j.logros.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h3 className="display mt-20 text-3xl font-bold">{e.educacion}</h3>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {e.estudios.map((s) => (
          <li key={s.titulo} className="rounded-2xl border border-linea bg-superficie p-6">
            <p className="text-sm font-medium text-polvo">{s.fechas}</p>
            <p className="mt-1 text-lg font-semibold leading-snug">{s.titulo}</p>
            <p className="mt-1 text-polvo">{s.escuela}</p>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}

function SobreMi() {
  const { t } = usePrefs();
  const s = t.sobreMi;
  const h = t.habilidades;
  return (
    <Seccion id="sobre-mi" titulo={s.titulo}>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
          {s.parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="space-y-5 self-start rounded-2xl bg-cantera-suave p-6 sm:p-8">
          {s.datos.map((d) => (
            <div key={d.etiqueta}>
              <dt className="text-sm font-semibold text-guajillo">{d.etiqueta}</dt>
              <dd className="mt-0.5 leading-relaxed">{d.valor}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h3 className="display mt-20 text-3xl font-bold">{h.titulo}</h3>
      <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {h.grupos.map((g) => (
          <div key={g.grupo} className="border-t-2 border-ancho pt-3">
            <dt className="font-semibold">{g.grupo}</dt>
            <dd className="mt-2">
              <ul className="space-y-1 text-polvo">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Seccion>
  );
}

function Contacto() {
  const { t } = usePrefs();
  const c = t.contacto;
  return (
    <Seccion id="contacto" titulo={c.titulo}>
      <p className="max-w-[52ch] text-lg leading-relaxed">{c.texto}</p>
      <a
        href={`mailto:${perfil.email}`}
        className="display mt-8 inline-block break-all text-[clamp(1.9rem,6vw,4.2rem)] font-extrabold text-guajillo underline decoration-[3px] underline-offset-[8px] hover:text-guajillo-hover"
      >
        {perfil.email}
      </a>
      <div className="mt-8">
        <CopiarCorreo />
      </div>
      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-4 font-semibold">
        <li>
          <a
            href={perfil.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-guajillo"
          >
            <IconoGithub />
            GitHub
          </a>
        </li>
        {perfil.linkedin && (
          <li>
            <a href={perfil.linkedin} target="_blank" rel="noreferrer" className="hover:text-guajillo">
              LinkedIn
            </a>
          </li>
        )}
        <li>
          <a href={perfil.cvDesarrollo} download className="inline-flex items-center gap-2 hover:text-guajillo">
            <IconoDescarga />
            {c.cvDesarrollo}
          </a>
        </li>
        <li>
          <a href={perfil.cvSoporte} download className="inline-flex items-center gap-2 hover:text-guajillo">
            <IconoDescarga />
            {c.cvSoporte}
          </a>
        </li>
      </ul>
    </Seccion>
  );
}

export default function Home() {
  const { t } = usePrefs();
  useSeo(t.seo.titulo, t.seo.descripcion, '/');
  return (
    <>
      <Portada />
      <Proyectos />
      <Experiencia />
      <SobreMi />
      <Contacto />
    </>
  );
}
