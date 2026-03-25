import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09080A",
};

export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
  title: "Arq. Valentín Bravo — Arquitectura en Buenos Aires",
  description:
    "Estudio de arquitectura especializado en vivienda de autor y refacciones en CABA y GBA. Proyectos que se piensan para ser habitados.",
  keywords: [
    "arquitecto Buenos Aires",
    "arquitectura residencial",
    "refacciones CABA",
    "dirección de obra",
    "vivienda de autor",
  ],
  openGraph: {
    title: "Arq. Valentín Bravo — Arquitectura en Buenos Aires",
    description:
      "Proyectos de arquitectura residencial en CABA y GBA. Diseño, obra y documentación técnica.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://picsum.photos" />
        <link rel="preconnect" href="https://randomuser.me" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
