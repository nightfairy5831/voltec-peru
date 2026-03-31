"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { qualityCommitments, certifications } from "@/data/mock-data";
import {
  ShieldCheckIcon,
  AwardIcon,
  CheckCircleIcon,
} from "@/components/icons/Icons";

const commitmentIcons = [
  <ShieldCheckIcon key="shield" className="h-8 w-8" size={32} />,
  <ShieldCheckIcon key="shield2" className="h-8 w-8" size={32} />,
  <CheckCircleIcon key="check" className="h-8 w-8" size={32} />,
  <ShieldCheckIcon key="shield3" className="h-8 w-8" size={32} />,
  <CheckCircleIcon key="check2" className="h-8 w-8" size={32} />,
  <CheckCircleIcon key="check3" className="h-8 w-8" size={32} />,
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function QualityPageContent() {
  const commitmentsRef = useRef<HTMLElement>(null);
  const certificationsRef = useRef<HTMLElement>(null);
  const isCommitmentsInView = useInView(commitmentsRef, {
    once: true,
    margin: "-100px",
  });
  const isCertificationsInView = useInView(certificationsRef, {
    once: true,
    margin: "-100px",
  });

  return (
    <>
      {/* Quality Commitments Section */}
      <section ref={commitmentsRef} className="section-padding bg-white">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isCommitmentsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-500"
            >
              <ShieldCheckIcon className="h-5 w-5" size={20} />
              Nuestros Compromisos
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isCommitmentsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl"
            >
              <span className="gradient-text">Compromisos de Calidad</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isCommitmentsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto max-w-2xl text-lg text-gray-600"
            >
              En VOLTEC Peru, la calidad no es solo un objetivo, es parte de
              nuestra cultura organizacional.
            </motion.p>
          </div>

          {/* Commitments Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isCommitmentsInView ? "visible" : "hidden"}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {qualityCommitments.map((commitment, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-navy-50 text-navy-800 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white">
                  {commitmentIcons[idx] || (
                    <ShieldCheckIcon className="h-8 w-8" size={32} />
                  )}
                </div>
                <h3 className="mb-3 text-xl font-bold text-navy-800">
                  {commitment.title}
                </h3>
                <p className="leading-relaxed text-gray-600">
                  {commitment.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section ref={certificationsRef} className="section-padding bg-gray-50">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isCertificationsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-500"
            >
              <AwardIcon className="h-5 w-5" size={20} />
              Certificaciones
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isCertificationsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl"
            >
              <span className="gradient-text">
                Nuestras Certificaciones
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isCertificationsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto max-w-2xl text-lg text-gray-600"
            >
              Contamos con certificaciones internacionales que respaldan la
              calidad de nuestros servicios.
            </motion.p>
          </div>

          {/* Certifications Carousel - Horizontal Scroll */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={
              isCertificationsInView ? { opacity: 1, y: 0 } : {}
            }
            transition={{ duration: 0.6, delay: 0.3 }}
            className="-mx-4 px-4"
          >
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="group min-w-[280px] flex-shrink-0 snap-start overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-xl md:min-w-0"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 280px, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <AwardIcon
                        className="h-8 w-8 text-orange-400"
                        size={32}
                      />
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-bold text-navy-800">
                      {cert.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
