import type { Metadata } from "next";
import AboutPageContent from "@/components/sections/AboutPageContent";

export const metadata: Metadata = {
  title: "Nosotros | VOLTEC Perú",
  description:
    "Conoce la historia, misión, visión y valores de VOLTEC Perú, empresa líder en servicios electrotécnicos industriales en Arequipa.",
};

export default function NosotrosPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-hero pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&h=600&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-white md:text-5xl lg:text-6xl">
            Sobre{" "}
            <span className="text-orange-400">Nosotros</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 md:text-xl">
            Conoce nuestra historia, valores y el equipo que hace posible
            cada proyecto exitoso en el sector electrotécnico industrial.
          </p>
        </div>
      </section>

      {/* About Content */}
      <AboutPageContent />
    </>
  );
}
