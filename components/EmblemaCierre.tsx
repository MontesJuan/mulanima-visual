"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import emblema from "@/public/emblema.webp";

const Emblema = dynamic(() => import("./Emblema"), { ssr: false });

/** Foto del emblema siempre; el 3D se suma sólo en compu y cuando se llega al cierre. */
export function EmblemaCierre() {
  const ref = useRef<HTMLDivElement>(null);
  const [cerca, setCerca] = useState(false);
  const [listo, setListo] = useState(false);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setCerca(true); o.disconnect(); } }, { rootMargin: "400px" });
    o.observe(ref.current!);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className="emblema" data-listo={listo}>
      <Image src={emblema} alt="Emblema JFM" sizes="(max-width: 899px) 60vw, 40vw" />
      {cerca && <Emblema alCargar={() => setListo(true)} />}
    </div>
  );
}
