import type { StaticImageData } from "next/image";
import afterMovie from "@/public/trabajos/after-movie.webp";
import comerteABesos from "@/public/trabajos/comerte-a-besos.webp";
import cosmonauta from "@/public/trabajos/cosmonauta.webp";
import delivery from "@/public/trabajos/delivery.webp";
import dimensionSurreal from "@/public/trabajos/dimension-surreal.webp";
import elCalor from "@/public/trabajos/el-calor-de-lo-nuestro.webp";
import elOrigen from "@/public/trabajos/el-origen.webp";
import fulgor from "@/public/trabajos/fulgor.webp";
import invierno from "@/public/trabajos/invierno-san-juan.webp";
import laOla from "@/public/trabajos/la-ola.webp";
import loEsencial from "@/public/trabajos/lo-esencial.webp";
import pequenoMago from "@/public/trabajos/pequeno-mago.webp";
import rancho from "@/public/trabajos/rancho-e-cuero.webp";
import reina from "@/public/trabajos/reina-departamental.webp";
import respira from "@/public/trabajos/respira-calingasta.webp";
import revelaciones from "@/public/trabajos/revelaciones.webp";
import seras from "@/public/trabajos/seras-calingasta.webp";
import sierraTapa from "@/public/trabajos/sierra.webp";

export interface Trabajo {
  titulo: string;
  cliente: string;
  anio: number;
  credito: string;
  video: string;
  tapa: StaticImageData;
  /** Punto de la foto que no se puede cortar (object-position). */
  foco?: string;
}

const JUAN = "Dirección: Juan\u00a0F.\u00a0Montes";
const MULANIMA = "Dirección: Mulánima";

export const destacados: Trabajo[] = [
  { titulo: "Serás Calingasta", cliente: "Turismo y Cultura Calingasta", anio: 2025, credito: JUAN, video: "22ufVCUlDo4", tapa: seras, foco: "50% 40%" },
  { titulo: "Rancho E’\u00a0Cuero", cliente: "Rancho E’\u00a0Cuero", anio: 2025, credito: "Asistencia de dirección y postproducción", video: "qwTHI4ry_mU", tapa: rancho },
  { titulo: "Invierno San\u00a0Juan 2025", cliente: "San Juan Turismo", anio: 2025, credito: JUAN, video: "16KxvcBWyhk", tapa: invierno, foco: "45% 45%" },
  { titulo: "El origen", cliente: "Marie", anio: 2020, credito: JUAN, video: "P2TnOzLS-Lo", tapa: elOrigen, foco: "50% 40%" },
  { titulo: "Dimensión surreal", cliente: "Jazmín Chebar", anio: 2019, credito: "Dirección: Tomás Terzano", video: "ra2FKzVrsMo", tapa: dimensionSurreal, foco: "50% 25%" },
  { titulo: "Delivery", cliente: "Portho Gelatto", anio: 2020, credito: JUAN, video: "CzysEWikXZk", tapa: delivery },
];

export const sierra: Trabajo = {
  titulo: "Sierra", cliente: "Largometraje documental", anio: 2025, credito: JUAN, video: "69gDyIS-qMI", tapa: sierraTapa,
};

export const otros: Trabajo[] = [
  { titulo: "Respira Calingasta", cliente: "Turismo y Cultura Calingasta", anio: 2025, credito: MULANIMA, video: "PdCeILhVRiw", tapa: respira },
  { titulo: "Revelaciones", cliente: "Fiesta Nacional del\u00a0Sol", anio: 2019, credito: JUAN, video: "EOzlEaMJP8k", tapa: revelaciones, foco: "50% 60%" },
  { titulo: "El calor de\u00a0lo\u00a0nuestro", cliente: "Fiesta Nacional del\u00a0Sol", anio: 2019, credito: MULANIMA, video: "E3gi4P9OM4U", tapa: elCalor, foco: "50% 30%" },
  { titulo: "La ola", cliente: "Asap Crew", anio: 2019, credito: MULANIMA, video: "7XJeKOf9hbI", tapa: laOla, foco: "50% 30%" },
  { titulo: "Fulgor", cliente: "Algar", anio: 2018, credito: MULANIMA, video: "sppWe5Vx3fk", tapa: fulgor },
  { titulo: "Pequeño mago", cliente: "Servicios Sociales", anio: 2016, credito: MULANIMA, video: "EEdz7NJqCrE", tapa: pequenoMago, foco: "50% 35%" },
  { titulo: "Lo esencial", cliente: "Servicios Sociales", anio: 2016, credito: MULANIMA, video: "nwZ2NEcKodQ", tapa: loEsencial },
  { titulo: "Cosmonauta", cliente: "Servicios Sociales", anio: 2016, credito: MULANIMA, video: "HTGpQSNxTV8", tapa: cosmonauta },
  { titulo: "Comerte a besos", cliente: "Pijama Party", anio: 2016, credito: MULANIMA, video: "6bidOWpSULE", tapa: comerteABesos },
  { titulo: "Reina departamental", cliente: "Municipalidad SJ", anio: 2015, credito: MULANIMA, video: "1Icip6iEXag", tapa: reina },
  { titulo: "After movie", cliente: "Hate Paris", anio: 2015, credito: MULANIMA, video: "UjuygRbhyEE", tapa: afterMovie },
];
