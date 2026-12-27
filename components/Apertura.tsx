"use client";
import { useEffect, useRef, useState } from "react";

const CUADROS = { d: 108, m: 54 };
const ruta = (c: "d" | "m", i: number) => `/apertura/${c}/${String(i).padStart(3, "0")}.webp`;

/** Primero el inicio y el final, después los del medio: la animación sirve desde los primeros cuadros. */
function orden(n: number) {
  const visto = new Set([0, n - 1]);
  for (let paso = 16; paso >= 1; paso /= 2) for (let i = 0; i < n; i += paso) visto.add(i);
  return [...visto];
}

const suave = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Las tres esferas que se vuelven el emblema, al ritmo del scroll. */
export function Apertura({ children }: { children: React.ReactNode }) {
  const caja = useRef<HTMLElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [lista, setLista] = useState(false);

  useEffect(() => {
    // Se guarda acá: al cambiar de página React vacía la ref antes de cortar el último cuadro.
    const seccion = caja.current!;
    const c = lienzo.current!, ctx = c.getContext("2d")!;
    const movil = matchMedia("(max-width: 767px)").matches;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const juego = movil ? "m" : "d", n = CUADROS[juego];
    const imgs: (HTMLImageElement | undefined)[] = new Array(n);
    let pedido = 0, ultimo = -1, vivo = true;

    const dibujar = () => {
      pedido = 0;
      const r = seccion.getBoundingClientRect();
      const p = quieto ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - innerHeight) / 0.88));
      const meta = Math.round(p * (n - 1));
      let i = -1;
      for (let d = 0; d < n && i < 0; d++) i = imgs[meta - d] ? meta - d : imgs[meta + d] ? meta + d : -1;
      if (i < 0 || i === ultimo) return;
      const img = imgs[i]!, { width: W, height: H } = c;
      // Al principio y al final entra completo; en el medio, cuando crecen las ramas, la cámara se mete adentro.
      const entero = Math.min(W / img.width, (H / img.height) * 0.9);
      const adentro = Math.max(W / img.width, H / img.height) * 1.08;
      const q = i / (n - 1);
      const e = entero + (adentro - entero) * suave(0.48, 0.6, q) * (1 - suave(0.86, 1, q));
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, (W - img.width * e) / 2, (H - img.height * e) / 2, img.width * e, img.height * e);
      ultimo = i;
      setLista(true);
    };
    const pedir = () => { pedido ||= requestAnimationFrame(dibujar); };
    const medir = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr;
      ultimo = -1; pedir();
    };
    const tamano = new ResizeObserver(medir);
    tamano.observe(c);
    addEventListener("scroll", pedir, { passive: true });

    const cola = quieto ? [n - 1] : orden(n);
    const bajar = async () => {
      for (let i = cola.shift(); i !== undefined && vivo; i = cola.shift()) {
        const img = new Image();
        img.src = ruta(juego, i);
        try { await img.decode(); imgs[i] = img; pedir(); } catch { /* falta un cuadro: se usa el más cercano */ }
      }
    };
    for (let k = 0; k < 6; k++) bajar();

    return () => { vivo = false; cancelAnimationFrame(pedido); tamano.disconnect(); removeEventListener("scroll", pedir); };
  }, []);

  return (
    <section ref={caja} className="apertura" data-tono="hueso">
      <div className="escena">
        <picture data-oculta={lista}>
          <source media="(max-width: 767px)" srcSet={ruta("m", 0)} />
          <img src={ruta("d", 0)} alt="" fetchPriority="high" />
        </picture>
        <canvas ref={lienzo} aria-hidden />
        {children}
      </div>
    </section>
  );
}
