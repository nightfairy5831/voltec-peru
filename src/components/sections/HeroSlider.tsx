"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { heroSlides } from "@/data/mock-data";

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={heroSlides[currentSlide].image}
            alt={heroSlides[currentSlide].title}
            fill
            className="object-cover"
            priority={currentSlide === 0}
            sizes="100vw"
          />
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-800/60 to-navy-900/80" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="max-w-5xl px-4 text-center md:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-7xl">
                {heroSlides[currentSlide].title}{" "}
                <span className="text-orange-400">
                  {heroSlides[currentSlide].subtitle}
                </span>
              </h1>
              <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80 md:text-xl">
                {heroSlides[currentSlide].description}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/servicios" className="btn-gradient inline-block">
                  Nuestros Servicios
                </Link>
                <Link href="/contacto" className="btn-gradient-navy inline-block">
                  Cont&aacute;ctanos
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`relative h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-10 bg-orange-500"
                : "w-3 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-8 z-10 hidden items-center gap-2 text-sm font-medium text-white/70 md:flex">
        <span className="text-lg font-bold text-orange-400">
          {String(currentSlide + 1).padStart(2, "0")}
        </span>
        <span>/</span>
        <span>{String(heroSlides.length).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
