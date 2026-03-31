import type { Metadata } from "next";
import ProjectsPageContent from "@/components/sections/ProjectsPageContent";

export const metadata: Metadata = {
  title: "Proyectos | VOLTEC Perú",
  description:
    "Conoce nuestros proyectos de servicios electrotécnicos industriales en minería, manufactura y energía en todo el Perú.",
};

export default function ProyectosPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-hero pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&h=600&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-white md:text-5xl lg:text-6xl">
            Nuestros{" "}
            <span className="text-orange-400">Proyectos</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 md:text-xl">
            Más de 250 proyectos completados avalan nuestra trayectoria en
            soluciones electrotécnicas industriales para los sectores más
            exigentes del Perú.
          </p>
        </div>
      </section>

      {/* Projects Content */}
      <ProjectsPageContent />
    </>
  );
}
