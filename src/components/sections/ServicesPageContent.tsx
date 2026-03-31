"use client";

import { services } from "@/data/mock-data";
import { getServiceIcon } from "@/components/icons/Icons";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function ServicesPageContent() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Catalogo Completo de Servicios
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Mas de 15 anos de experiencia respaldan cada uno de nuestros
            servicios. Contamos con ingenieros certificados y tecnologia de
            vanguardia para garantizar resultados excepcionales.
          </p>
        </motion.div>

        {/* Services cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-10"
        >
          {services.map((service, index) => (
            <motion.article
              key={service.slug}
              variants={cardVariants}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
            >
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image */}
                <div className="relative w-full lg:w-2/5 h-64 lg:h-auto min-h-[280px] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-transparent" />
                </div>

                {/* Content */}
                <div className="flex-1 p-8 lg:p-10 flex flex-col justify-center">
                  {/* Icon and title */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-500/25">
                      {getServiceIcon(service.icon, "w-7 h-7", 28)}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-navy-800">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6 text-base lg:text-lg">
                    {service.shortDescription}
                  </p>

                  {/* Features preview */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-3">
                      Servicios Incluidos
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <svg
                            className="w-4 h-4 text-orange-500 mt-0.5 shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div>
                    <Link
                      href={`/servicios/${service.slug}`}
                      className="btn-gradient inline-flex items-center gap-2 group/btn"
                    >
                      Ver Detalles
                      <svg
                        className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 text-center bg-gradient-hero rounded-2xl p-10 md:p-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            ¿No encuentra lo que busca?
          </h3>
          <p className="text-navy-200 text-lg mb-8 max-w-2xl mx-auto">
            Ofrecemos soluciones personalizadas para cada cliente. Contactenos
            para discutir su proyecto y recibir una propuesta a medida.
          </p>
          <Link href="/contacto" className="btn-gradient inline-block">
            Contactar a un Especialista
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
