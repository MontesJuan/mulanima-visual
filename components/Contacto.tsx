import { EmblemaCierre } from "./EmblemaCierre";

const WA = "https://wa.me/5492645101344?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20una%20consulta%20sobre%20producci%C3%B3n%20audiovisual%20con%20Mul%C3%A1nima%20Visual.";
const redes = [
  ["Instagram", "https://www.instagram.com/mulanima_visual"],
  ["Vimeo", "https://vimeo.com/mulanima"],
  ["YouTube", "https://www.youtube.com/@mulanimavisual9829"],
];

export function Contacto() {
  return (
    <footer id="contacto" className="contacto" data-tono="hueso">
      <div className="margen cierre">
        <div>
          <h2 className="grito">Dale&nbsp;vida <br />a&nbsp;tus&nbsp;ideas</h2>
          <a className="boton" href={WA} target="_blank" rel="noopener noreferrer">Escribime por WhatsApp</a>
          <address>
            <a href="mailto:mulanimavisual@gmail.com">mulanimavisual@gmail.com</a>
            <a href="tel:+5492645101344">+54&nbsp;9&nbsp;264&nbsp;510&nbsp;1344</a>
          </address>
        </div>
        <EmblemaCierre />
      </div>
      <div className="margen colofon">
        <p>© 2026 Juan F.&nbsp;Montes</p>
        <p>San&nbsp;Juan, Argentina. Disponible globalmente.</p>
        <ul>{redes.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
      </div>
    </footer>
  );
}
