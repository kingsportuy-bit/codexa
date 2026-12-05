import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BARBEROX | Gestión conectada para barberías",
  description: "Agenda, servicios, profesionales y seguimiento operativo para barberías en un sistema conectado.",
  icons: { icon: "/logo-barberox.png" },
};

export default function BarberoxLayout({ children }: { children: React.ReactNode }) {
  return children;
}
