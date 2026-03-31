"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { services } from "@/data/mock-data";
import { getServiceIcon, ArrowRightIcon } from "@/components/icons/Icons";

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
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
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl"
          >
            <span className="gradient-text">Nuestros Servicios</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-2xl text-lg text-gray-600"
          >
            Soluciones integrales para la industria
          </motion.p>
        </div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div
              key={service.slug}
              variants={cardVariants}
              className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white">
                {getServiceIcon(service.icon, "w-8 h-8", 32)}
              </div>

              {/* Title */}
              <h3 className="mb-3 text-xl font-bold text-navy-800">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mb-6 leading-relaxed text-gray-600">
                {service.shortDescription}
              </p>

              {/* Link */}
              <Link
                href={`/servicios/${service.slug}`}
                className="inline-flex items-center gap-2 font-semibold text-orange-500 transition-colors duration-300 hover:text-orange-600"
              >
                Ver m&aacute;s
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" size={16} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
