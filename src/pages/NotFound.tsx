import { Boton, contenedor } from '../components/ui';
import { usePrefs, useSeo } from '../lib/prefs';

export default function NotFound() {
  const { t } = usePrefs();
  const n = t.noEncontrado;
  useSeo(t.seo.tituloNoEncontrado, t.seo.descripcion, '/404');
  return (
    <section className={`${contenedor} py-24 md:py-36`}>
      <p className="display text-8xl font-extrabold text-guajillo">404</p>
      <h1 className="display mt-4 text-4xl font-bold">{n.titulo}</h1>
      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-polvo">{n.texto}</p>
      <div className="mt-8">
        <Boton to="/">{n.volver}</Boton>
      </div>
    </section>
  );
}
