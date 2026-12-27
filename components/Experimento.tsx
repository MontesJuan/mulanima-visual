"use client";
import { useEffect, useRef } from "react";

interface Props { src: string; poster: string; ancho: number; alto: number; titulo: string; detalle: string }

export function Experimento({ src, poster, ancho, alto, titulo, detalle }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  // Baja y corre sólo mientras se ve.
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return; }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => { v.controls = true; }); else v.pause(); }, { threshold: 0.3 });
    o.observe(v);
    return () => o.disconnect();
  }, []);
  return (
    <figure style={{ flex: ancho / alto }}>
      <video ref={ref} src={src} poster={poster} width={ancho} height={alto} muted loop playsInline preload="none" aria-label={titulo} />
      <figcaption className="pie"><h3>{titulo}</h3><p>{detalle}</p></figcaption>
    </figure>
  );
}
