"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Firma } from "./Firma";

const secciones = [
  ["/#trabajos", "Trabajos"],
  ["/#sierra", "Sierra"],
  ["/nosotros", "Sobre mí"],
  ["/#contacto", "Contacto"],
] as const;

export function Barra({ tono: inicial = "hueso" }: { tono?: "hueso" | "negro" }) {
  const [tono, setTono] = useState<string>(inicial);
  const menu = useRef<HTMLDialogElement>(null);

  // La barra toma el color de la sección que tiene debajo.
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setTono((e.target as HTMLElement).dataset.tono!)),
      { rootMargin: "-3% 0px -96% 0px" },
    );
    document.querySelectorAll("[data-tono]:not(header)").forEach((s) => o.observe(s));
    return () => o.disconnect();
  }, []);

  const enlaces = secciones.map(([href, texto]) => (
    <li key={href}><Link href={href} onClick={() => menu.current?.close()}>{texto}</Link></li>
  ));

  return (
    <header className="barra" data-tono={tono}>
      <Link href="/" className="inicio"><Firma /></Link>
      <nav aria-label="Principal"><ul>{enlaces}</ul></nav>
      <button type="button" className="abrir-menu" onClick={() => menu.current?.showModal()}>Menú</button>
      <dialog ref={menu} className="menu" aria-label="Menú">
        <div><Firma /><button type="button" onClick={() => menu.current?.close()}>Cerrar</button></div>
        <ul>{enlaces}</ul>
      </dialog>
    </header>
  );
}
