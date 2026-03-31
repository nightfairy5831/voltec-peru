import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "VOLTEC Perú | Soluciones Electrotécnicas Industriales",
  description:
    "Empresa líder en servicios electrotécnicos industriales en Arequipa, Perú. Instalaciones eléctricas, automatización, mantenimiento y eficiencia energética para minería, manufactura y energía.",
  keywords:
    "electrotécnica industrial, instalaciones eléctricas, automatización, Arequipa, Perú, minería, manufactura, energía",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="font-poppins min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
