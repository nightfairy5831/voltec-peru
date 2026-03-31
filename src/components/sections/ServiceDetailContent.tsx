"use client";

import { type Service } from "@/data/mock-data";
import { getServiceIcon, CheckCircleIcon } from "@/components/icons/Icons";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ServiceDetailContentProps {
  service: Service;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const benefitCardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ServiceDetailContent({
  service,
}: ServiceDetailContentProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/70 to-navy-900/30" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pb-12">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-sm text-navy-200 mb-6"
          >
            <Link
              href="/"
              className="hover:text-orange-400 transition-colors"
            >
              Inicio
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-orange-400 transition-colors"
            >
              Servicios
            </Link>
            <span>/</span>
            <span className="text-orange-400">{service.title}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-5"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center text-white shrink-0 shadow-xl shadow-orange-500/30">
              {getServiceIcon(service.icon, "w-8 h-8", 32)}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {service.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Description Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="section-padding bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-navy-800 mb-6">
              Acerca de este servicio
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-navy-800 mb-2">
              Caracteristicas del Servicio
            </h2>
            <p className="text-gray-500 text-lg">
              Lo que incluye nuestra solucion integral
            </p>
          </motion.div>

          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {service.features.map((feature) => (
              <motion.li
                key={feature}
                variants={itemVariants}
                className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100"
              >
                <div className="shrink-0 mt-0.5">
                  <CheckCircleIcon
                    className="text-orange-500"
                    size={24}
                  />
                </div>
                <span className="text-gray-700 text-base font-medium">
                  {feature}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
              Beneficios Clave
            </h2>
            <p className="text-gray-500 text-lg">
              El valor que aportamos a su organizacion
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {service.benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                variants={benefitCardVariants}
                className="group relative rounded-2xl p-6 overflow-hidden"
              >
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy-800 to-navy-600 opacity-100 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  {/* Number badge */}
                  <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center mb-4">
                    <span className="text-orange-400 font-bold text-lg">
                      {index + 1}
                    </span>
                  </div>

                  <p className="text-white font-semibold text-base leading-relaxed">
                    {benefit}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Interesado en este servicio?
            </h2>
            <p className="text-navy-200 text-lg mb-8 max-w-2xl mx-auto">
              Nuestro equipo de ingenieros especializados esta listo para
              asesorarlo. Solicite una cotizacion sin compromiso y descubra
              como podemos optimizar sus operaciones.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contacto" className="btn-gradient inline-block">
                Solicitar Cotizacion
              </Link>
              <Link
                href="/servicios"
                className="btn-gradient-navy inline-flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Volver a Servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
