import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Feater — Plataformas digitales para contenido",
  description:
    "Feater ayuda a empresas, instituciones y equipos a ordenar, mostrar y distribuir contenido audiovisual y digital en plataformas propias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen bg-feater-black antialiased">{children}</body>
    </html>
  );
}
