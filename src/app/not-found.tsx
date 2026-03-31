"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BoltIcon } from "@/components/icons/Icons";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-gradient-to-br from-gray-50 to-white px-4">
      <div className="text-center">
        {/* Decorative BoltIcon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-orange-50"
        >
          <BoltIcon className="h-12 w-12 text-orange-500" size={48} />
        </motion.div>

        {/* 404 Number */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-4 text-8xl font-extrabold leading-none md:text-9xl"
        >
          <span className="gradient-text">404</span>
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-4 text-2xl font-bold text-navy-800 md:text-3xl"
        >
          Pagina no encontrada
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mx-auto mb-8 max-w-md text-lg text-gray-600"
        >
          Lo sentimos, la pagina que busca no existe o ha sido trasladada a otra
          ubicacion.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="/" className="btn-gradient inline-block">
            Volver al Inicio
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
