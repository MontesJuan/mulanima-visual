"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface Props { src: string; poster: string; ancho: number; alto: number; titulo: string; detalle: string }

/** Los controles del navegador, sólo si no deja arrancar solo. Que lo corte un scroll rápido no es una falla. */
const reproducir = (v: HTMLVideoElement) =>
  v.play().catch((e: DOMException) => { if (e.name === "NotAllowedError") v.controls = true; });

export function Experimento({ src, poster, ancho, alto, titulo, detalle }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mudo, setMudo] = useState(true);

  // Baja y corre sólo mientras se ve. Arranca mudo porque los navegadores no dejan arrancar con sonido.
  useEffect(() => {
    const v = ref.current!;
    v.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return; }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) reproducir(v); else v.pause(); }, { threshold: 0.3 });
    o.observe(v);
    return () => o.disconnect();
  }, []);

  const alternar = () => {
    const v = ref.current!;
    if (v.muted) document.querySelectorAll<HTMLVideoElement>(".pareja video").forEach((otro) => { otro.muted = true; });
    v.muted = !mudo;
    if (!v.muted) reproducir(v);
  };

  return (
    <figure style={{ flex: ancho / alto }}>
      <div className="pantalla">
        <video ref={ref} src={src} poster={poster} width={ancho} height={alto} muted loop playsInline preload="none" aria-label={titulo}
          onVolumeChange={(e) => setMudo(e.currentTarget.muted)} />
        <button type="button" className="sonido" onClick={alternar} aria-label={`${mudo ? "Activar" : "Silenciar"} el sonido de ${titulo}`}>
          {mudo ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}{mudo ? "Activar sonido" : "Silenciar"}
        </button>
      </div>
      <figcaption className="pie"><h3>{titulo}</h3><p>{detalle}</p></figcaption>
    </figure>
  );
}
