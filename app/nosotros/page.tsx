import type { Metadata } from "next";
import { Barra } from "@/components/Barra";
import { Biografia } from "@/components/Biografia";
import { Contacto } from "@/components/Contacto";

export const metadata: Metadata = {
  title: "Biografía",
  description: "Biografía y declaración del director Juan F. Montes (San Juan, 1987), propietario y director de la productora independiente Mulánima Visual.",
};

export default function Nosotros() {
  return (
    <>
      <Barra />
      <Biografia />
      <Contacto />
    </>
  );
}
