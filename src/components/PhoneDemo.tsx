import type { CSSProperties, ReactNode } from 'react';
import { usePrefs } from '../lib/prefs';

function Paso({ n, children, className = '' }: { n: number; children: ReactNode; className?: string }) {
  return (
    <div className={`demo-paso ${className}`} style={{ '--paso': n } as CSSProperties}>
      {children}
    </div>
  );
}

const ondas = [6, 12, 18, 10, 16, 22, 14, 8, 18, 12, 20, 9, 15, 7, 12, 17, 10, 6];

/** Recreación en código de la pantalla de chat de Aliapp (no es una captura). */
export function PhoneDemo() {
  const { t } = usePrefs();
  const d = t.demo;

  return (
    <figure className="mx-auto w-full max-w-[19rem]">
      <p className="sr-only">{d.descripcion}</p>
      <div
        aria-hidden="true"
        className="relative rounded-[2.6rem] border border-linea bg-ancho p-2.5 shadow-[0_30px_60px_-25px_rgba(36,20,15,0.55)]"
      >
        <div className="overflow-hidden rounded-[2.1rem] bg-cal">
          {/* Barra superior del chat */}
          <div className="flex items-center gap-3 border-b border-linea bg-superficie px-4 pb-3 pt-7">
            <div className="grid size-9 place-items-center rounded-full bg-cantera font-display text-sm font-bold">
              A
            </div>
            <div className="leading-tight">
              <p className="font-semibold">{d.contacto}</p>
              <p className="flex items-center gap-1.5 text-xs text-maguey">
                <span className="size-1.5 rounded-full bg-maguey" />
                {d.enLinea}
              </p>
            </div>
          </div>

          <div className="flex min-h-[25rem] flex-col gap-2.5 px-3.5 py-4 text-[0.9rem]">
            <Paso n={0} className="max-w-[80%] self-start">
              <p className="rounded-2xl rounded-bl-md bg-burbuja-otra px-3.5 py-2 shadow-sm">{d.m1}</p>
            </Paso>

            <Paso n={1} className="max-w-[80%] self-end">
              <p className="rounded-2xl rounded-br-md bg-burbuja-mia px-3.5 py-2 text-[#fbf3f0]">{d.m2}</p>
            </Paso>

            <Paso n={2} className="self-end">
              <div className="flex items-center gap-2.5 rounded-2xl rounded-br-md bg-burbuja-mia px-3 py-2.5 text-[#fbf3f0]">
                <span className="grid size-7 place-items-center rounded-full bg-[#fbf3f0]/20">
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="flex h-6 items-center gap-[2px]">
                  {ondas.map((h, i) => (
                    <span key={i} className="w-[3px] rounded-full bg-[#fbf3f0]/80" style={{ height: h }} />
                  ))}
                </span>
                <span className="text-xs tabular-nums">0:12</span>
              </div>
            </Paso>

            <Paso n={3} className="w-[86%] self-start">
              <div className="overflow-hidden rounded-2xl rounded-bl-md bg-burbuja-otra shadow-sm">
                {/* Mapa estilizado */}
                <div className="relative h-24 bg-cantera-suave">
                  <svg viewBox="0 0 200 96" className="absolute inset-0 size-full" preserveAspectRatio="none">
                    <path
                      d="M0 70 Q60 55 100 62 T200 40"
                      stroke="var(--plata)"
                      strokeWidth="7"
                      fill="none"
                      opacity="0.55"
                    />
                    <path d="M40 0 L70 96" stroke="var(--plata)" strokeWidth="5" fill="none" opacity="0.4" />
                    <path d="M150 0 Q140 50 175 96" stroke="var(--plata)" strokeWidth="4" fill="none" opacity="0.35" />
                    <path
                      d="M58 64 Q110 20 150 44"
                      stroke="var(--guajillo)"
                      strokeWidth="2.5"
                      strokeDasharray="5 5"
                      fill="none"
                    />
                  </svg>
                  <span className="absolute left-[27%] top-[62%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-maguey" />
                  <span className="absolute left-[75%] top-[44%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-guajillo" />
                </div>
                <div className="px-3.5 py-2">
                  <p className="font-semibold">{d.ubicacion}</p>
                  <p className="text-xs text-polvo">{d.ubicacionSub}</p>
                </div>
              </div>
            </Paso>

            <Paso n={4} className="self-end">
              <p className="pr-1 text-xs text-polvo">{d.leido}</p>
            </Paso>

            <Paso n={5} className="mt-auto self-start">
              <p className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-burbuja-otra px-3.5 py-2.5 text-polvo shadow-sm">
                <span className="size-1.5 rounded-full bg-polvo" />
                <span className="size-1.5 rounded-full bg-polvo" />
                <span className="size-1.5 rounded-full bg-polvo" />
                <span className="sr-only">{d.escribiendo}</span>
              </p>
            </Paso>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-polvo">{d.etiqueta}</figcaption>
    </figure>
  );
}
