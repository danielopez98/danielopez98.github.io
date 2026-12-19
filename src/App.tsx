import type { ReactNode } from 'react';
import { destacado, educacion, experiencia, habilidades, perfil, proyectos, type Proyecto } from './data';

const contenedor = 'mx-auto w-full max-w-6xl px-5 sm:px-8';

function Seccion({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 border-t border-linea">
      <div className={`${contenedor} grid gap-6 py-14 xl:grid-cols-[200px_1fr] xl:gap-10 md:py-20`}>
        <h2 id={`${id}-titulo`} className="font-display text-2xl font-semibold tracking-tight xl:sticky xl:top-24 xl:self-start">
          {titulo}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-linea px-3 py-1 text-sm text-polvo">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Boton({ href, children, variante = 'solido', descargar }: { href: string; children: ReactNode; variante?: 'solido' | 'borde'; descargar?: boolean }) {
  const base = 'inline-flex items-center justify-center rounded-lg px-5 py-3 font-semibold transition-colors';
  const estilos =
    variante === 'solido'
      ? 'bg-guajillo text-sobre-acento hover:bg-guajillo-hover'
      : 'border-2 border-ancho/80 text-ancho hover:bg-ancho hover:text-cal';
  return (
    <a href={href} className={`${base} ${estilos}`} {...(descargar ? { download: '' } : {})}>
      {children}
    </a>
  );
}

function Encabezado() {
  return (
    <header className="sticky top-0 z-10 border-b border-linea/70 bg-cal/90 backdrop-blur">
      <div className={`${contenedor} flex h-16 items-center justify-between gap-4`}>
        <a href="#inicio" className="font-display text-lg font-bold tracking-tight">
          Daniel López
        </a>
        <nav aria-label="Secciones" className="flex items-center gap-5 text-sm sm:gap-7">
          <a href="#proyectos" className="hidden hover:text-guajillo sm:inline">Proyectos</a>
          <a href="#experiencia" className="hidden hover:text-guajillo sm:inline">Experiencia</a>
          <a href="#contacto" className="hover:text-guajillo">Contacto</a>
          <a href={perfil.cvDesarrollo} download className="rounded-lg bg-guajillo px-3.5 py-2 font-semibold text-sobre-acento hover:bg-guajillo-hover">
            Descargar CV
          </a>
        </nav>
      </div>
    </header>
  );
}

function Portada() {
  return (
    <section id="inicio" className="bg-cantera">
      <div className={`${contenedor} pb-16 pt-14 md:pb-24 md:pt-20`}>
        <p className="mb-8 inline-flex items-center gap-2 rounded-full bg-cal/70 px-3.5 py-1.5 text-sm font-medium">
          <span className="size-2.5 rounded-full bg-maguey" aria-hidden="true" />
          Disponible para trabajar ahora
        </p>
        <h1
          aria-label="Hago software que la gente usa de verdad."
          className="titular font-display text-[clamp(2.9rem,9vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.035em] [font-stretch:85%]"
        >
          <span aria-hidden="true">Hago software</span>
          <span aria-hidden="true">que la gente</span>
          <span aria-hidden="true">usa de verdad.</span>
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,34rem)_1fr] lg:items-end">
          <p className="max-w-[36rem] text-lg leading-relaxed text-ancho/85 md:text-xl">
            Soy {perfil.nombreCompleto.split(' ')[0]}, {perfil.rol.toLowerCase()} de Zacatecas. He construido un sistema de
            ventas, inventario y reparaciones para un negocio real, y una app móvil completa: de la base de datos al APK firmado.
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Boton href={`mailto:${perfil.email}`}>Escríbeme</Boton>
            <Boton href="#proyectos" variante="borde">Ver proyectos</Boton>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProyectoFila({ p }: { p: Proyecto }) {
  return (
    <article className="grid gap-3 border-t border-linea py-8 first:border-t-0 md:grid-cols-[1fr_16rem] md:gap-x-10">
      <div>
        <h4 className="font-display text-xl font-semibold tracking-tight">{p.nombre}</h4>
        <p className="mt-0.5 text-sm text-polvo">{p.tipo}</p>
        <p className="mt-3 max-w-[62ch] leading-relaxed">{p.resumen}</p>
      </div>
      <div className="md:pt-1">
        <Stack items={p.stack} />
      </div>
    </article>
  );
}

function Proyectos() {
  return (
    <Seccion id="proyectos" titulo="Proyectos">
      <article className="rounded-2xl border border-linea bg-cantera/35 p-6 sm:p-9">
        <p className="text-sm text-polvo">{destacado.tipo}</p>
        <h3 className="mt-1 font-display text-4xl font-bold tracking-tight sm:text-5xl">{destacado.nombre}</h3>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{destacado.resumen}</p>
        <ul className="mt-6 grid gap-x-10 gap-y-3 lg:grid-cols-2">
          {destacado.puntos.map((punto) => (
            <li key={punto} className="flex gap-3 leading-relaxed">
              <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-guajillo" aria-hidden="true" />
              {punto}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Stack items={destacado.stack} />
          {destacado.enlace && (
            <a href={destacado.enlace.url} target="_blank" rel="noreferrer" className="shrink-0 font-semibold text-guajillo underline decoration-2 underline-offset-4 hover:text-guajillo-hover">
              {destacado.enlace.texto}
            </a>
          )}
        </div>
      </article>
      <h3 className="sr-only">Otros proyectos</h3>
      <div className="mt-4">
        {proyectos.map((p) => (
          <ProyectoFila key={p.nombre} p={p} />
        ))}
      </div>
    </Seccion>
  );
}

function Experiencia() {
  return (
    <Seccion id="experiencia" titulo="Experiencia">
      <ol className="space-y-12">
        {experiencia.map((e) => (
          <li key={e.empresa} className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <p className="text-sm font-medium text-polvo sm:pt-1.5">{e.fechas}</p>
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight">{e.puesto}</h3>
              <p className="text-polvo">
                {e.empresa}, {e.lugar}
              </p>
              <ul className="mt-4 max-w-[64ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-guajillo">
                {e.logros.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="mt-16 font-display text-xl font-semibold tracking-tight">Educación</h3>
      <ul className="mt-5 space-y-5">
        {educacion.map((ed) => (
          <li key={ed.titulo} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <p className="text-sm font-medium text-polvo sm:pt-0.5">{ed.fechas}</p>
            <div>
              <p className="font-semibold">{ed.titulo}</p>
              <p className="text-polvo">{ed.escuela}</p>
            </div>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}

function Habilidades() {
  return (
    <Seccion id="habilidades" titulo="Habilidades">
      <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {habilidades.map((h) => (
          <div key={h.grupo}>
            <dt className="font-semibold">{h.grupo}</dt>
            <dd className="mt-1.5 leading-relaxed text-polvo">{h.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Seccion>
  );
}

function Contacto() {
  return (
    <Seccion id="contacto" titulo="Contacto">
      <p className="max-w-[52ch] text-lg leading-relaxed">
        Busco mi siguiente equipo de desarrollo o soporte TI, en {perfil.ubicacion}. Si tienes una vacante o un proyecto, escríbeme y te respondo pronto.
      </p>
      <a
        href={`mailto:${perfil.email}`}
        className="mt-6 inline-block break-all font-display text-[clamp(1.6rem,5vw,3.2rem)] font-bold tracking-tight text-guajillo underline decoration-[3px] underline-offset-[6px] hover:text-guajillo-hover"
      >
        {perfil.email}
      </a>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-medium">
        <li>
          <a href={perfil.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-guajillo">GitHub</a>
        </li>
        {perfil.linkedin && (
          <li>
            <a href={perfil.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-guajillo">LinkedIn</a>
          </li>
        )}
        <li>
          <a href={perfil.cvDesarrollo} download className="underline underline-offset-4 hover:text-guajillo">CV de desarrollador (PDF)</a>
        </li>
        <li>
          <a href={perfil.cvSoporte} download className="underline underline-offset-4 hover:text-guajillo">CV de soporte TI (PDF)</a>
        </li>
      </ul>
    </Seccion>
  );
}

export default function App() {
  return (
    <>
      <a href="#proyectos" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:rounded-lg focus:bg-guajillo focus:px-4 focus:py-2 focus:text-sobre-acento">
        Saltar a proyectos
      </a>
      <Encabezado />
      <main>
        <Portada />
        <Proyectos />
        <Experiencia />
        <Habilidades />
        <Contacto />
      </main>
      <footer className="border-t border-linea">
        <div className={`${contenedor} py-8 text-sm text-polvo`}>
          {perfil.nombreCompleto}. Hecho con React, TypeScript y Tailwind CSS.
        </div>
      </footer>
    </>
  );
}
