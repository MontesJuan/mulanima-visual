import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Archivo, de Héctor Gatti para Omnibus-Type (Buenos Aires). Licencia SIL Open Font.
const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const titulo = "Juan F. Montes | Director y cinematógrafo";
const descripcion = "Cine documental, comerciales, ficción y videoclips. Trabajos de Juan F. Montes, director y cinematógrafo de San Juan, Argentina.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.juanfmontes.com"),
  title: { default: titulo, template: "%s | Juan F. Montes" },
  description: descripcion,
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "es_AR", siteName: "Juan F. Montes", url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f0ece3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
