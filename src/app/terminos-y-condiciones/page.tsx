import type { Metadata } from "next";
import { companyInfo } from "@/data/mock-data";

export const metadata: Metadata = {
  title: "Terminos y Condiciones | VOLTEC Peru",
  description:
    "Terminos y condiciones de uso del sitio web y los servicios de VOLTEC Peru.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TerminosYCondicionesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzEuMTA1IDAgMi0uODk1IDItMnMtLjg5NS0yLTItMi0yIC44OTUtMiAyIC44OTUgMiAyIDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 text-center md:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Terminos y Condiciones
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-navy-200 md:text-xl">
            Condiciones generales de uso de nuestro sitio web y servicios.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="mb-8 text-sm text-gray-500">
              Ultima actualizacion: Enero 2025
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              1. Aceptacion de los Terminos
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Al acceder y utilizar el sitio web de {companyInfo.name} (en
              adelante, &quot;el Sitio&quot;), usted acepta estar sujeto a los
              presentes Terminos y Condiciones de uso. Si no esta de acuerdo
              con alguno de estos terminos, le rogamos que no utilice nuestro
              Sitio. El uso continuado del Sitio constituye su aceptacion de
              estos terminos y cualquier modificacion posterior.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              2. Descripcion del Servicio
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              {companyInfo.name} es una empresa especializada en servicios
              electrotecnicos industriales, incluyendo instalaciones
              electricas, mantenimiento preventivo y correctivo, automatizacion
              industrial, sistemas de media y alta tension, y eficiencia
              energetica. A traves de nuestro Sitio, proporcionamos informacion
              sobre nuestros servicios, proyectos realizados y medios de
              contacto.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              3. Uso del Sitio Web
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              El usuario se compromete a utilizar el Sitio de conformidad con
              la ley, la moral, las buenas costumbres y el orden publico. En
              particular, el usuario se obliga a:
            </p>
            <ul className="mb-6 list-inside list-disc space-y-2 text-gray-700">
              <li>
                No utilizar el Sitio con fines ilicitos o contrarios a lo
                establecido en estos Terminos.
              </li>
              <li>
                No intentar acceder a areas restringidas del Sitio sin
                autorizacion.
              </li>
              <li>
                No introducir o difundir virus informaticos o cualquier otro
                sistema que pueda causar danos al Sitio.
              </li>
              <li>
                Proporcionar informacion veraz y actualizada cuando sea
                solicitada.
              </li>
              <li>
                No reproducir, copiar, distribuir o modificar el contenido
                del Sitio sin autorizacion previa.
              </li>
            </ul>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              4. Propiedad Intelectual
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Todos los contenidos del Sitio, incluyendo pero no limitado a
              textos, graficos, imagenes, logotipos, iconos, fotografias,
              videos, software y cualquier otro material, son propiedad de{" "}
              {companyInfo.name} o de sus proveedores de contenido y estan
              protegidos por las leyes de propiedad intelectual e industrial
              aplicables. Queda prohibida su reproduccion, distribucion,
              comunicacion publica o transformacion sin autorizacion expresa.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              5. Cotizaciones y Propuestas
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Las cotizaciones y propuestas tecnicas emitidas por{" "}
              {companyInfo.name} tienen una validez de 30 dias calendario desde
              su fecha de emision, salvo que se indique lo contrario. Los
              precios pueden estar sujetos a variaciones por cambios en el tipo
              de cambio, costo de materiales o condiciones del mercado. Las
              cotizaciones no constituyen un contrato vinculante hasta que
              ambas partes firmen un acuerdo formal.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              6. Garantias de Servicio
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              {companyInfo.name} garantiza la calidad de sus servicios conforme
              a los estandares tecnicos aplicables. Nuestras garantias
              incluyen:
            </p>
            <ul className="mb-6 list-inside list-disc space-y-2 text-gray-700">
              <li>
                Garantia de mano de obra por el periodo especificado en cada
                contrato.
              </li>
              <li>
                Garantia de materiales conforme a las especificaciones del
                fabricante.
              </li>
              <li>
                Cumplimiento de las normativas del Codigo Nacional de
                Electricidad y estandares internacionales aplicables.
              </li>
            </ul>
            <p className="mb-6 leading-relaxed text-gray-700">
              Las garantias no cubren danos causados por uso indebido,
              modificaciones no autorizadas, desastres naturales o
              incumplimiento de las instrucciones de operacion y mantenimiento
              proporcionadas.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              7. Limitacion de Responsabilidad
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              {companyInfo.name} no sera responsable por danos indirectos,
              incidentales, especiales, consecuentes o punitivos que resulten
              del uso o la imposibilidad de uso del Sitio o de nuestros
              servicios. La informacion proporcionada en el Sitio es de
              caracter general e informativo y no constituye asesoria tecnica
              profesional. Para recomendaciones especificas, contacte
              directamente con nuestro equipo tecnico.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              8. Enlaces a Terceros
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              El Sitio puede contener enlaces a sitios web de terceros.{" "}
              {companyInfo.name} no es responsable del contenido, politicas de
              privacidad o practicas de dichos sitios web. La inclusion de
              estos enlaces no implica aprobacion o respaldo por parte de
              nuestra empresa.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              9. Modificaciones
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              {companyInfo.name} se reserva el derecho de modificar estos
              Terminos y Condiciones en cualquier momento. Las modificaciones
              entraran en vigor desde su publicacion en el Sitio. El uso
              continuado del Sitio despues de la publicacion de las
              modificaciones constituye la aceptacion de los nuevos terminos.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              10. Legislacion Aplicable y Jurisdiccion
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Los presentes Terminos y Condiciones se rigen por la legislacion
              de la Republica del Peru. Para cualquier controversia derivada de
              la interpretacion o aplicacion de estos terminos, las partes se
              someten a la jurisdiccion de los juzgados y tribunales de la
              ciudad de Arequipa, Peru.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              11. Contacto
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Para cualquier consulta relacionada con estos Terminos y
              Condiciones, puede comunicarse con nosotros:
            </p>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <p className="mb-1 font-bold text-navy-800">
                {companyInfo.name}
              </p>
              <p className="text-gray-700">{companyInfo.address}</p>
              <p className="text-gray-700">
                Correo:{" "}
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="font-semibold text-orange-500 hover:text-orange-600"
                >
                  {companyInfo.email}
                </a>
              </p>
              <p className="text-gray-700">
                Telefono: {companyInfo.phone}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
