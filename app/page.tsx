import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Apertura } from "@/components/Apertura";
import { Barra } from "@/components/Barra";
import { Contacto } from "@/components/Contacto";
import { Experimento } from "@/components/Experimento";
import { Plano } from "@/components/Plano";
import { fino } from "@/lib/fino";
import { destacados, otros, sierra } from "@/lib/trabajos";
import afiche from "@/public/sierra-afiche.webp";
import retrato from "@/public/juan.webp";

const clientes = [
  ["Gobierno de San Juan", "san_juan_gobierno_v2.png", 189, 60],
  ["Municipalidad de Calingasta", "calingasta_v2.png", 189, 60],
  ["Portho", "portho_v2.png", 130, 48],
  ["Marie", "marie.png", 130, 56],
  ["Jazmín Chebar", "jazmin_chebar.png", 160, 30],
  ["Servicios Sociales San Juan", "servicios_sociales_v2.png", 160, 46],
  ["Algar", "algar.png", 110, 60],
  ["Nielsen Logística y Expediciones", "nielsen.png", 170, 46],
] as const;

const persona = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Juan F. Montes",
  jobTitle: "Director y cinematógrafo",
  url: "https://www.juanfmontes.com",
  address: { "@type": "PostalAddress", addressLocality: "San Juan", addressCountry: "AR" },
  sameAs: [
    "https://www.instagram.com/juan_f._montes",
    "https://www.linkedin.com/in/juanfmontes",
    "https://vimeo.com/mulanima",
    "https://www.youtube.com/@mulanimavisual9829",
  ],
};

export default function Inicio() {
  const [a, b, c, d, e, f] = destacados;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(persona) }} />
      <Barra />
      <main>
        <Apertura>
          <h1><span className="sr-only">Juan F. Montes, </span>Director y&nbsp;cinematógrafo</h1>
          <p>San&nbsp;Juan, Argentina</p>
        </Apertura>

        <section id="trabajos" className="negro" data-tono="negro" aria-labelledby="titulo-trabajos">
          <h2 id="titulo-trabajos" className="sr-only">Trabajos destacados</h2>
          <Plano trabajo={a} sizes="100vw" className="entero" solo primero />
          <div className="fila">
            <Plano trabajo={b} sizes="(max-width: 767px) 100vw, 58vw" className="ancho" />
            <Plano trabajo={c} sizes="(max-width: 767px) 100vw, 42vw" className="corto" />
          </div>
          <div className="fila">
            <Plano trabajo={d} sizes="(max-width: 767px) 100vw, 42vw" className="corto" />
            <Plano trabajo={e} sizes="(max-width: 767px) 100vw, 58vw" className="ancho" />
          </div>
          <Plano trabajo={f} sizes="100vw" className="entero" solo />
        </section>

        <section id="sierra" className="negro" data-tono="negro" aria-label="Sierra">
          <Plano trabajo={sierra} sizes="100vw" className="entero" solo />
        </section>
        <section className="hueso" data-tono="hueso" aria-labelledby="titulo-sierra">
          <div className="margen sierra">
            <Image src={afiche} alt="Afiche de Sierra, un documental de Juan F. Montes" sizes="(max-width: 767px) 70vw, 34vw" placeholder="blur" />
            <div className="lectura">
              <h2 id="titulo-sierra" className="grito">Sierra</h2>
              <p>{fino("“Sierra” es un viaje profundo al corazón de la montaña, donde sus habitantes se amalgaman con la naturaleza en un microcosmos con reglas propias, forjadas por el aislamiento y el paso del tiempo.")}</p>
              <p>{fino("En Vallecito, el rincón más remoto de las Sierras de Elizondo, Ladislao Reyes Chávez, puestero y poeta popular, atesora más de ochocientos poemas manuscritos, con la esperanza de convertirlos en un libro. Con la ayuda de los alumnos de la escuela albergue, que digitalizan sus cuadernos, la vida serrana se despliega en toda su crudeza y belleza: viajes interminables a lomo de mula, oficios heredados, un vínculo profundo con la naturaleza y la resistencia de tradiciones en riesgo de desaparecer.")}</p>
              <p>{fino("¿Podrá Reyes cumplir el sueño de editar su libro? ¿La llegada del Camino de los Sueños traerá verdadero progreso o transformará para siempre la identidad de los serranos?")}</p>
              <a className="boton" href="https://sierradoc.site/" target="_blank" rel="noopener noreferrer">Ver el sitio de Sierra <ArrowUpRight size={16} aria-hidden /></a>
            </div>
          </div>
        </section>

        <section className="negro" data-tono="negro" aria-labelledby="mas">
          <div className="margen encabezado">
            <h2 id="mas" className="grito">En cada plano contamos una&nbsp;historia</h2>
            <p>{fino("Potenciamos el trabajo en equipo y hacemos que lo extraordinario sea posible. Damos vida a proyectos que buscan excelencia, creatividad, una estética cuidada y emoción real.")}</p>
          </div>
          <div className="hoja">
            {otros.map((t, i) => (
              <Plano key={t.video} trabajo={t} sizes={i < 2 ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 767px) 50vw, 33vw"} />
            ))}
          </div>
        </section>

        <section className="negro ia" data-tono="negro" aria-labelledby="ia">
          <div className="margen encabezado">
            <h2 id="ia" className="grito">Experimentos con&nbsp;IA</h2>
            <p>{fino("Exploraciones en el cruce entre la fotografía de cine y la inteligencia artificial.")}</p>
          </div>
          <div className="pareja">
            <Experimento src="/videos/ia-art-1.mp4" poster="/videos/ia-art-1.jpg" ancho={406} alto={720} titulo="Cerebra AI" detalle="Arquitectura neuronal" />
            <Experimento src="/videos/ia-art-2.mp4" poster="/videos/ia-art-2.jpg" ancho={960} alto={540} titulo="HG Tribute" detalle="Memoria artificial" />
          </div>
        </section>

        <section className="negro retrato" data-tono="negro" aria-labelledby="sobre">
          <Image src={retrato} alt="Retrato de Juan F. Montes" unoptimized placeholder="blur" />
          <div className="margen">
            <h2 id="sobre" className="grito">La&nbsp;realidad supera a&nbsp;la&nbsp;ficción</h2>
            <p>{fino("Juan F. Montes es director y cinematógrafo, especializado en narrativa visual. Su búsqueda se centra en encontrar formas de acceder a la realidad que iluminen y transformen a través de experiencias cinematográficas potentes.")}</p>
            <Link className="boton" href="/nosotros">Leer la biografía</Link>
          </div>
        </section>

        <section className="negro" data-tono="negro" aria-labelledby="clientes">
          <div className="margen encabezado">
            <h2 id="clientes" className="grito">Clientes</h2>
            <p>{fino("Nuestro portfolio reúne comerciales, documentales, ficción y videoclips con narrativas visuales únicas. Creamos campañas y contenido de marca innovador que apuestan por una estética potente, emoción real y un estándar alto de calidad.")}</p>
          </div>
          <div className="margen clientes">
            <ul>
              {clientes.map(([nombre, archivo, w, h]) => (
                <li key={archivo}><Image src={`/clients/${archivo}`} alt={nombre} width={w} height={h} style={{ width: w, height: h }} /></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Contacto />
    </>
  );
}
