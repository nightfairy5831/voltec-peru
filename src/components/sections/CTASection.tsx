"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { PhoneIcon } from "@/components/icons/Icons";
import { companyInfo } from "@/data/mock-data";

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-navy-800 py-20 md:py-28"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-white" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-6 text-3xl font-bold text-white md:text-4xl lg:text-5xl"
        >
          &iquest;Listo para Optimizar sus Operaciones?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl"
        >
          Cont&aacute;ctenos hoy para una evaluaci&oacute;n gratuita de sus necesidades
          electrot&eacute;cnicas
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/contacto"
            className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-orange-600 shadow-lg transition-all duration-300 hover:bg-gray-100 hover:shadow-xl"
          >
            Solicitar Cotizaci&oacute;n
          </Link>
          <a
            href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-navy-800"
          >
            <PhoneIcon className="h-5 w-5" size={20} />
            {companyInfo.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
