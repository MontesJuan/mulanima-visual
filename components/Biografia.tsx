"use client";
import Image from "next/image";
import { useState } from "react";
import { content } from "@/lib/biografia";
import { fino } from "@/lib/fino";
import retrato from "@/public/juan.webp";

export function Biografia() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const t = content[lang];
  return (
    <main lang={lang}>
      <section className="hueso" data-tono="hueso">
        <div className="margen ficha">
          <aside>
            <Image src={retrato} alt="Juan F. Montes" unoptimized preload placeholder="blur" />
            <p>{t.role}</p>
            <div className="enlaces">
              <a href="https://www.instagram.com/juan_f._montes" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.linkedin.com/in/juanfmontes" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="mailto:montesjuanfrancisco@gmail.com">Mail</a>
            </div>
          </aside>
          <div className="lectura">
            <div className="idioma" role="group" aria-label="Idioma / Language">
              <button type="button" lang="es" aria-pressed={lang === "es"} onClick={() => setLang("es")}>Español</button>
              <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
            </div>
            <h1 className="grito">Juan F.&nbsp;Montes</h1>
            {t.bio.map((p) => <p key={p}>{fino(p)}</p>)}
          </div>
        </div>
      </section>
      <section className="negro" data-tono="negro">
        <div className="margen declaracion">
          <div>
            <h2 className="grito">{t.statementTitle}</h2>
            <blockquote>{fino(t.quote)}</blockquote>
          </div>
          <div className="lectura">
            <h3>{t.motivation}</h3>
            {t.statementBody.map((p) => <p key={p}>{fino(p)}</p>)}
          </div>
        </div>
      </section>
    </main>
  );
}
