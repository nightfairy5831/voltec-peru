"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { projects } from "@/data/mock-data";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/Icons";

const categories = ["Todos", "Minería", "Manufactura", "Energía"] as const;

const categoryColors: Record<string, string> = {
  Minería: "bg-orange-500 text-white",
  Manufactura: "bg-blue-500 text-white",
  Energía: "bg-green-500 text-white",
};

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <motion.div
      ref={cardRef}
      key={project.id}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
    >
      {/* Image Carousel */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.images[currentImageIndex]}
          alt={`${project.title} - imagen ${currentImageIndex + 1}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Navigation Arrows */}
        {project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white shadow-md"
              aria-label="Imagen anterior"
            >
              <ChevronLeftIcon size={18} className="text-navy-800" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white shadow-md"
              aria-label="Siguiente imagen"
            >
              <ChevronRightIcon size={18} className="text-navy-800" />
            </button>
          </>
        )}

        {/* Image Dots */}
        {project.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {project.images.map((_, imgIdx) => (
              <button
                key={imgIdx}
                onClick={() => setCurrentImageIndex(imgIdx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  imgIdx === currentImageIndex
                    ? "bg-white w-5"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Ir a imagen ${imgIdx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Category Badge */}
        <span
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
            categoryColors[project.category] || "bg-gray-500 text-white"
          }`}
        >
          {project.category}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-navy-800 leading-tight mb-2">
          {project.title}
        </h3>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mb-3">
          <span className="font-medium text-navy-600">{project.client}</span>
          <span className="hidden sm:inline">|</span>
          <span>{project.location}</span>
          <span className="hidden sm:inline">|</span>
          <span>{project.year}</span>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProjectsPageContent() {
  const [activeFilter, setActiveFilter] = useState<string>("Todos");

  const filteredProjects =
    activeFilter === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="section-padding bg-gray-50">
      <div className="mx-auto max-w-7xl">
        {/* Filter Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-lg shadow-orange-500/25"
                  : "bg-white text-navy-700 hover:bg-navy-50 border border-gray-200 hover:border-navy-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-gray-500">
              No se encontraron proyectos en esta categoría.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
