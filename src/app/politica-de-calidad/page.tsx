import type { Metadata } from "next";
import QualityPageContent from "@/components/sections/QualityPageContent";

export const metadata: Metadata = {
  title: "Politica de Calidad | VOLTEC Peru",
  description:
    "Conoce la politica de calidad de VOLTEC Peru. Comprometidos con la excelencia tecnica, seguridad integral y mejora continua en todos nuestros servicios.",
};

export default function PoliticaDeCalidadPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzEuMTA1IDAgMi0uODk1IDItMnMtLjg5NS0yLTItMi0yIC44OTUtMiAyIC44OTUgMiAyIDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 text-center md:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Politica de Calidad
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-navy-200 md:text-xl">
            Nuestro compromiso con la excelencia y la mejora continua en cada
            proyecto que realizamos.
          </p>
        </div>
      </section>

      {/* Quality Content */}
      <QualityPageContent />
    </>
  );
}
