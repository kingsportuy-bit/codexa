import type { Metadata } from "next";
import { Space_Grotesk, Inter, Outfit } from 'next/font/google';
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { BackgroundScene } from "@/components/BackgroundScene";
import { ShootingStars } from "@/components/ShootingStars";
import { ChatWidgetProvider } from "@/components/ChatWidget";
import { MotionModeProvider } from "@/components/MotionMode";

// Configuración de fuentes de Google
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kodebix.com"),
  title: {
    default: "KODEBIX | Productos digitales para operaciones que necesitan orden",
    template: "%s | KODEBIX",
  },
  description: "KODEBIX crea productos para conectar clientes, conversaciones, agendas, pedidos y equipos en procesos claros.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "KODEBIX | Productos digitales para operaciones que necesitan orden",
    description: "Productos digitales para convertir operaciones dispersas en procesos claros.",
    url: "https://kodebix.com",
    siteName: "KODEBIX",
    locale: "es_UY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${spaceGrotesk.variable} ${inter.variable} ${outfit.variable} font-sans bg-black text-white antialiased`}
      >
        <MotionModeProvider>
          <BackgroundScene />
          <ShootingStars />
          <SmoothScroll>
            <ChatWidgetProvider>{children}</ChatWidgetProvider>
          </SmoothScroll>
        </MotionModeProvider>
      </body>
    </html>
  );
}
