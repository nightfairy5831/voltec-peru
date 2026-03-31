import type { Metadata } from "next";
import ContactPageContent from "@/components/sections/ContactPageContent";

export const metadata: Metadata = {
  title: "Contacto | VOLTEC Peru",
  description:
    "Contacta con VOLTEC Peru. Estamos listos para atender tus necesidades en servicios electrotecnicos industriales en Arequipa y todo el Peru.",
};

export default function ContactoPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzEuMTA1IDAgMi0uODk1IDItMnMtLjg5NS0yLTItMi0yIC44OTUtMiAyIC44OTUgMiAyIDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 text-center md:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Contacto
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-navy-200 md:text-xl">
            Estamos listos para atender sus requerimientos. Comuniquese con
            nosotros y reciba asesoria especializada.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <ContactPageContent />
    </>
  );
}
