"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { clients } from "@/data/mock-data";

function getInitials(name: string): string {
  return name
    .split(/[\s&]+/)
    .filter((word) => word.length > 0)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const accentColors = [
  "bg-orange-500",
  "bg-navy-700",
  "bg-orange-600",
  "bg-navy-600",
  "bg-orange-400",
  "bg-navy-800",
  "bg-orange-500",
  "bg-navy-700",
];

function ClientPill({ name, index }: { name: string; index: number }) {
  const initials = getInitials(name);
  const colorClass = accentColors[index % accentColors.length];

  return (
    <div className="flex flex-shrink-0 items-center gap-3 rounded-full border border-gray-200 bg-white px-6 py-3 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full ${colorClass} text-sm font-bold text-white`}
      >
        {initials}
      </div>
      <span className="whitespace-nowrap text-sm font-semibold text-navy-800">
        {name}
      </span>
    </div>
  );
}

export default function ClientMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Duplicate items for seamless loop
  const duplicatedClients = [...clients, ...clients];

  return (
    <section ref={sectionRef} className="overflow-hidden bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
            <span className="gradient-text">Empresas que Conf&iacute;an en Nosotros</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative"
      >
        {/* Gradient masks on edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-gray-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-gray-50 to-transparent" />

        {/* Scrolling track */}
        <div
          className="flex gap-6"
          style={{
            animation: "marquee 30s linear infinite",
            width: "fit-content",
          }}
        >
          {duplicatedClients.map((client, index) => (
            <ClientPill
              key={`${client.name}-${index}`}
              name={client.name}
              index={index % clients.length}
            />
          ))}
        </div>
      </motion.div>

      {/* Inline keyframes for the marquee animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
