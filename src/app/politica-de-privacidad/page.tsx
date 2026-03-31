import type { Metadata } from "next";
import { companyInfo } from "@/data/mock-data";

export const metadata: Metadata = {
  title: "Politica de Privacidad | VOLTEC Peru",
  description:
    "Politica de privacidad de VOLTEC Peru. Conozca como protegemos y tratamos sus datos personales.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzEuMTA1IDAgMi0uODk1IDItMnMtLjg5NS0yLTItMi0yIC44OTUtMiAyIC44OTUgMiAyIDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 text-center md:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Politica de Privacidad
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-navy-200 md:text-xl">
            Su privacidad es importante para nosotros.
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
              1. Informacion General
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              {companyInfo.name}, con domicilio en {companyInfo.address}, es
              responsable del tratamiento de los datos personales que usted nos
              proporcione. La presente Politica de Privacidad tiene como
              finalidad informarle sobre el tratamiento que se le dara a sus
              datos personales cuando son recabados, utilizados, almacenados y/o
              transferidos por nuestra empresa, en cumplimiento de la Ley N.
              29733 - Ley de Proteccion de Datos Personales y su Reglamento.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              2. Datos Personales que Recopilamos
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Podemos recopilar los siguientes datos personales:
            </p>
            <ul className="mb-6 list-inside list-disc space-y-2 text-gray-700">
              <li>Nombre completo</li>
              <li>Correo electronico</li>
              <li>Numero de telefono</li>
              <li>Nombre de la empresa u organizacion</li>
              <li>Direccion postal</li>
              <li>
                Informacion relacionada con los servicios solicitados
              </li>
            </ul>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              3. Finalidad del Tratamiento
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Los datos personales que recopilamos seran utilizados para las
              siguientes finalidades:
            </p>
            <ul className="mb-6 list-inside list-disc space-y-2 text-gray-700">
              <li>
                Atender sus solicitudes de informacion sobre nuestros servicios
              </li>
              <li>Elaborar y enviar cotizaciones y propuestas tecnicas</li>
              <li>
                Gestionar la relacion contractual con nuestros clientes
              </li>
              <li>
                Enviar comunicaciones comerciales sobre nuestros servicios
                (con su consentimiento previo)
              </li>
              <li>
                Cumplir con obligaciones legales y regulatorias
              </li>
              <li>
                Mejorar la calidad de nuestros servicios y atencion al
                cliente
              </li>
            </ul>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              4. Base Legal del Tratamiento
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              El tratamiento de sus datos personales se realiza bajo las
              siguientes bases legales: su consentimiento expreso, la ejecucion
              de un contrato o la toma de medidas precontractuales, el
              cumplimiento de obligaciones legales, y el interes legitimo de{" "}
              {companyInfo.name} para la gestion empresarial y mejora de
              servicios.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              5. Transferencia de Datos
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              {companyInfo.name} no vendera, alquilara ni compartira sus datos
              personales con terceros, salvo en los siguientes casos: cuando sea
              necesario para la prestacion del servicio contratado, cuando
              exista una obligacion legal, o cuando usted haya otorgado su
              consentimiento previo. En caso de transferencia internacional de
              datos, nos aseguraremos de que el pais de destino cuente con un
              nivel adecuado de proteccion de datos.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              6. Seguridad de los Datos
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Implementamos medidas tecnicas, legales y organizativas
              apropiadas para proteger sus datos personales contra el acceso no
              autorizado, la alteracion, divulgacion o destruccion. Estas
              medidas incluyen cifrado de datos, controles de acceso, copias de
              seguridad y formacion continua de nuestro personal en materia de
              proteccion de datos.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              7. Derechos del Titular
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Usted tiene derecho a:
            </p>
            <ul className="mb-6 list-inside list-disc space-y-2 text-gray-700">
              <li>
                <strong>Acceso:</strong> Conocer que datos personales tenemos
                sobre usted.
              </li>
              <li>
                <strong>Rectificacion:</strong> Solicitar la correccion de
                datos inexactos o incompletos.
              </li>
              <li>
                <strong>Cancelacion:</strong> Solicitar la eliminacion de sus
                datos personales.
              </li>
              <li>
                <strong>Oposicion:</strong> Oponerse al tratamiento de sus
                datos en determinadas circunstancias.
              </li>
            </ul>
            <p className="mb-6 leading-relaxed text-gray-700">
              Para ejercer estos derechos, puede enviar una solicitud a{" "}
              <a
                href={`mailto:${companyInfo.email}`}
                className="font-semibold text-orange-500 hover:text-orange-600"
              >
                {companyInfo.email}
              </a>{" "}
              indicando su nombre completo, documento de identidad y el derecho
              que desea ejercer.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              8. Uso de Cookies
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Nuestro sitio web puede utilizar cookies y tecnologias similares
              para mejorar su experiencia de navegacion, analizar el trafico del
              sitio y personalizar el contenido. Usted puede configurar su
              navegador para rechazar las cookies, aunque esto puede afectar
              algunas funcionalidades del sitio.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              9. Modificaciones a esta Politica
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              {companyInfo.name} se reserva el derecho de modificar esta
              Politica de Privacidad en cualquier momento. Las modificaciones
              seran publicadas en esta pagina con la fecha de actualizacion
              correspondiente. Le recomendamos revisar periodicamente esta
              politica.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-navy-800">
              10. Contacto
            </h2>
            <p className="mb-6 leading-relaxed text-gray-700">
              Si tiene alguna pregunta o inquietud sobre esta Politica de
              Privacidad o sobre el tratamiento de sus datos personales, puede
              comunicarse con nosotros a traves de:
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
