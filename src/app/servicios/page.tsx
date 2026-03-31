import type { Metadata } from "next";
import ServicesPageContent from "@/components/sections/ServicesPageContent";

export const metadata: Metadata = {
  title: "Servicios | VOLTEC Peru",
  description:
    "Descubra nuestra gama completa de servicios electrotecnicos industriales: instalaciones electricas, mantenimiento preventivo, automatizacion industrial, sistemas de media y alta tension, y eficiencia energetica.",
};

export default function ServiciosPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[320px] flex items-center justify-center bg-gradient-hero overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-600/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzEuNjYgMCAzIDEuMzQgMyAzcy0xLjM0IDMtMyAzLTMtMS4zNC0zLTMgMS4zNC0zIDMtMyIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        </div>

        <div className="relative z-10 text-center px-4">
          <p className="text-orange-400 font-semibold text-sm md:text-base uppercase tracking-widest mb-4">
            Soluciones Integrales
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Nuestros{" "}
            <span className="text-orange-400">Servicios</span>
          </h1>
          <p className="text-navy-200 text-lg md:text-xl max-w-2xl mx-auto">
            Soluciones electrotecnicas industriales de clase mundial para los
            sectores de mineria, manufactura y energia.
          </p>
        </div>
      </section>

      {/* Services Content */}
      <ServicesPageContent />
    </>
  );
}
