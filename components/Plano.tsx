"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import type { Trabajo } from "@/lib/trabajos";

const YT = "https://www.youtube-nocookie.com";

/** El video completo, con sonido. <dialog> ya trae Escape, foco atrapado y devolución del foco. */
function Reproductor({ trabajo, alCerrar }: { trabajo: Trabajo; alCerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog ref={ref} className="reproductor" aria-label={trabajo.titulo} onClose={alCerrar}
      onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <button type="button" className="cerrar" onClick={alCerrar}><X size={20} aria-hidden /> Cerrar</button>
      <iframe src={`${YT}/embed/${trabajo.video}?autoplay=1&rel=0&playsinline=1`} title={trabajo.titulo}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </dialog>
  );
}

/** Adelanto mudo sobre la foto. Aparece cuando YouTube ya anda y escondió sus botones: si no carga, queda la foto. */
function Adelanto({ video }: { video: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [andando, setAndando] = useState(false);
  useEffect(() => {
    let espera = 0;
    const oir = (e: MessageEvent) => {
      if (e.origin !== YT || e.source !== ref.current?.contentWindow || typeof e.data !== "string") return;
      try {
        if (JSON.parse(e.data)?.info?.playerState === 1 && !espera) espera = window.setTimeout(() => setAndando(true), 3600);
      } catch { /* mensaje ajeno */ }
    };
    window.addEventListener("message", oir);
    return () => { window.removeEventListener("message", oir); clearTimeout(espera); };
  }, []);
  return (
    <iframe ref={ref} aria-hidden tabIndex={-1} title="" className="adelanto" data-andando={andando}
      onLoad={() => ref.current?.contentWindow?.postMessage('{"event":"listening","id":1}', YT)}
      src={`${YT}/embed/${video}?autoplay=1&mute=1&controls=0&loop=1&playlist=${video}&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&enablejsapi=1&start=6`}
      allow="autoplay" />
  );
}

const puedeAdelantar = () =>
  matchMedia("(hover: hover) and (min-width: 900px) and (prefers-reduced-motion: no-preference)").matches &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

interface Props {
  trabajo: Trabajo;
  sizes: string;
  className?: string;
  /** Los planos a todo el ancho arrancan solos al entrar en pantalla. */
  solo?: boolean;
  primero?: boolean;
}

export function Plano({ trabajo: t, sizes, className = "", solo = false, primero = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [abierto, setAbierto] = useState(false);
  const [vivo, setVivo] = useState(false);

  useEffect(() => {
    if (!solo || !puedeAdelantar()) return;
    let espera = 0;
    const o = new IntersectionObserver(([e]) => {
      clearTimeout(espera);
      if (e.isIntersecting) espera = window.setTimeout(() => setVivo(true), 400);
      else setVivo(false);
    }, { threshold: 0.6 });
    o.observe(ref.current!);
    return () => { o.disconnect(); clearTimeout(espera); };
  }, [solo]);

  return (
    <article ref={ref} className={`plano ${className}`}>
      <div className="cuadro">
        <Image src={t.tapa} alt="" fill sizes={sizes} placeholder="blur" style={{ objectPosition: t.foco }}
          loading={primero ? "eager" : "lazy"} />
        {vivo && !abierto && <Adelanto video={t.video} />}
      </div>
      <div className="pie">
        <h3>
          <button type="button" onClick={() => setAbierto(true)} aria-label={`Ver ${t.titulo}`}>
            <Play size={13} fill="currentColor" aria-hidden />{t.titulo}
          </button>
        </h3>
        <p>{t.cliente}, {t.anio}<br />{t.credito}</p>
      </div>
      {abierto && <Reproductor trabajo={t} alCerrar={() => setAbierto(false)} />}
    </article>
  );
}
