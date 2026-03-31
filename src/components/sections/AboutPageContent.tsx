"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { timeline } from "@/data/mock-data";
import {
  TargetIcon,
  EyeIcon,
  HeartIcon,
  ShieldCheckIcon,
  AwardIcon,
  UsersIcon,
} from "@/components/icons/Icons";

/* ------------------------------------------------------------------ */
/*  Reusable animated section wrapper                                 */
/* ------------------------------------------------------------------ */
function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  Timeline Event                                                     */
/* ------------------------------------------------------------------ */
function TimelineEvent({
  event,
  index,
}: {
  event: (typeof timeline)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative flex w-full items-start md:justify-center"
    >
      {/* Desktop: alternating layout */}
      <div
        className={`hidden md:flex w-full items-start ${
          isLeft ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {/* Content card */}
        <div className="w-[calc(50%-2rem)]">
          <div
            className={`rounded-xl bg-white p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow ${
              isLeft ? "text-right" : "text-left"
            }`}
          >
            <h4 className="text-lg font-bold text-navy-800">{event.title}</h4>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              {event.description}
            </p>
          </div>
        </div>

        {/* Center dot & year */}
        <div className="relative flex w-16 flex-col items-center">
          <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-400 shadow-lg shadow-orange-500/25">
            <span className="text-xs font-bold text-white">{event.year}</span>
          </div>
        </div>

        {/* Empty spacer on other side */}
        <div className="w-[calc(50%-2rem)]" />
      </div>

      {/* Mobile: all left-aligned */}
      <div className="flex md:hidden items-start gap-4 w-full">
        {/* Dot & year */}
        <div className="relative flex flex-col items-center">
          <div className="z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-400 shadow-lg shadow-orange-500/25 flex-shrink-0">
            <span className="text-[10px] font-bold text-white">{event.year}</span>
          </div>
        </div>

        {/* Content card */}
        <div className="flex-1 rounded-xl bg-white p-5 shadow-md border border-gray-100">
          <h4 className="text-base font-bold text-navy-800">{event.title}</h4>
          <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
            {event.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */
export default function AboutPageContent() {
  const valuesItems = [
    { name: "Integridad", icon: ShieldCheckIcon },
    { name: "Excelencia", icon: AwardIcon },
    { name: "Seguridad", icon: ShieldCheckIcon },
    { name: "Innovación", icon: TargetIcon },
    { name: "Compromiso", icon: HeartIcon },
  ];

  const teamStats = [
    {
      icon: UsersIcon,
      value: "50+",
      label: "Ingenieros y técnicos especializados",
    },
    {
      icon: AwardIcon,
      value: "15+",
      label: "Años de experiencia en el sector",
    },
    {
      icon: ShieldCheckIcon,
      value: "4",
      label: "Certificaciones internacionales",
    },
    {
      icon: TargetIcon,
      value: "98%",
      label: "Tasa de satisfacción del cliente",
    },
  ];

  return (
    <>
      {/* ============================================================= */}
      {/*  Company History                                                */}
      {/* ============================================================= */}
      <AnimatedSection className="section-padding bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-navy-800 md:text-4xl">
              Nuestra <span className="text-orange-500">Historia</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-orange-400" />
            <p className="mt-8 text-lg text-gray-600 leading-relaxed">
              VOLTEC Perú fue fundada en 2009 en la ciudad de Arequipa por un
              grupo de ingenieros electricistas con amplia experiencia en el
              sector minero e industrial. Desde nuestros inicios, nos hemos
              dedicado a brindar soluciones electrotécnicas integrales para los
              sectores de minería, manufactura y energía, consolidándonos como
              referentes en la región sur del Perú.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              A lo largo de más de 15 años, hemos crecido de manera sostenida,
              incorporando nuevas líneas de servicio como automatización
              industrial, eficiencia energética y energías renovables. Hoy
              contamos con un equipo de más de 50 profesionales altamente
              calificados y certificaciones internacionales que garantizan la
              calidad y seguridad de cada proyecto.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* ============================================================= */}
      {/*  Mission, Vision, Values                                       */}
      {/* ============================================================= */}
      <AnimatedSection className="section-padding bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-navy-800 md:text-4xl">
              Misión, Visión y{" "}
              <span className="text-orange-500">Valores</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-orange-400" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Misión */}
            <MvvCard
              icon={TargetIcon}
              title="Misión"
              delay={0}
            >
              Brindar soluciones electrotécnicas integrales de la más alta
              calidad, contribuyendo al desarrollo sostenible de la industria
              peruana mediante servicios seguros, eficientes e innovadores que
              superen las expectativas de nuestros clientes.
            </MvvCard>

            {/* Visión */}
            <MvvCard
              icon={EyeIcon}
              title="Visión"
              delay={0.15}
            >
              Ser la empresa líder en servicios electrotécnicos industriales en
              el Perú, reconocida por nuestra excelencia técnica, compromiso con
              la seguridad y capacidad de innovación en soluciones de
              automatización y energías renovables.
            </MvvCard>

            {/* Valores */}
            <MvvCard
              icon={HeartIcon}
              title="Valores"
              delay={0.3}
            >
              <ul className="mt-1 space-y-2.5">
                {valuesItems.map((v) => (
                  <li key={v.name} className="flex items-center gap-2.5">
                    <v.icon size={16} className="text-orange-500 flex-shrink-0" />
                    <span>{v.name}</span>
                  </li>
                ))}
              </ul>
            </MvvCard>
          </div>
        </div>
      </AnimatedSection>

      {/* ============================================================= */}
      {/*  Interactive Timeline                                          */}
      {/* ============================================================= */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-extrabold text-navy-800 md:text-4xl"
            >
              Nuestra <span className="text-orange-500">Trayectoria</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 origin-center"
            />
          </div>

          <div className="relative">
            {/* Vertical Line - desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-orange-400 via-orange-500 to-navy-700" />

            {/* Vertical Line - mobile */}
            <div className="md:hidden absolute left-[21px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-400 via-orange-500 to-navy-700" />

            <div className="flex flex-col gap-10 md:gap-14">
              {timeline.map((event, index) => (
                <TimelineEvent key={event.year} event={event} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/*  Team / Numbers                                                */}
      {/* ============================================================= */}
      <section className="bg-gradient-hero py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
              Nuestro <span className="text-orange-400">Equipo</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-orange-400" />
            <p className="mx-auto mt-6 max-w-2xl text-gray-300 text-lg">
              Contamos con un equipo multidisciplinario de ingenieros
              electricistas, electrónicos y mecatrónicos comprometidos con la
              excelencia y la seguridad en cada proyecto.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {teamStats.map((stat, index) => (
              <TeamStatCard
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                delay={index * 0.15}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Mission / Vision / Values Card                                     */
/* ------------------------------------------------------------------ */
function MvvCard({
  icon: Icon,
  title,
  delay,
  children,
}: {
  icon: React.ComponentType<{ className?: string; size?: number }>;
  title: string;
  delay: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="rounded-2xl bg-white p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-400 shadow-md shadow-orange-500/20">
        <Icon className="text-white" size={28} />
      </div>
      <h3 className="text-xl font-bold text-navy-800 mb-3">{title}</h3>
      <div className="text-sm text-gray-600 leading-relaxed">{children}</div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Team Stat Card                                                     */
/* ------------------------------------------------------------------ */
function TeamStatCard({
  icon: Icon,
  value,
  label,
  delay,
}: {
  icon: React.ComponentType<{ className?: string; size?: number }>;
  value: string;
  label: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
        <Icon className="text-orange-400" size={32} />
      </div>
      <div className="text-3xl font-extrabold text-white md:text-4xl">
        {value}
      </div>
      <p className="mt-2 text-sm text-gray-300 leading-snug">{label}</p>
    </motion.div>
  );
}
