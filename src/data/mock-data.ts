export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  benefits: string[];
}

export interface Project {
  id: number;
  title: string;
  client: string;
  location: string;
  category: string;
  description: string;
  images: string[];
  year: string;
}

export interface Client {
  name: string;
  logo: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Certification {
  title: string;
  description: string;
  image: string;
}

export const companyInfo = {
  name: "VOLTEC Perú",
  tagline: "Soluciones Electrotécnicas Industriales",
  description:
    "Empresa líder en servicios electrotécnicos industriales en Arequipa, Perú. Brindamos soluciones integrales para los sectores de minería, manufactura y energía con más de 15 años de experiencia.",
  phone: "+51 54 234 567",
  mobile: "+51 999 888 777",
  email: "contacto@voltecperu.com",
  address: "Av. Industrial 1250, Parque Industrial, Arequipa, Perú",
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.5063964842774!2d-71.54998572527886!3d-16.409047042028037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424a4c6e212e6f%3A0x7e0f50ac7c3e2d1a!2sParque%20Industrial%20de%20Arequipa!5e0!3m2!1ses-419!2spe!4v1700000000000!5m2!1ses-419!2spe",
  socialMedia: {
    facebook: "https://facebook.com/voltecperu",
    linkedin: "https://linkedin.com/company/voltecperu",
    instagram: "https://instagram.com/voltecperu",
  },
};

export const services: Service[] = [
  {
    slug: "instalaciones-electricas-industriales",
    title: "Instalaciones Eléctricas Industriales",
    shortDescription:
      "Diseño e implementación de sistemas eléctricos para plantas industriales, mineras y comerciales.",
    description:
      "Ofrecemos servicios completos de diseño, instalación y puesta en marcha de sistemas eléctricos industriales. Nuestro equipo de ingenieros certificados garantiza instalaciones seguras, eficientes y conforme a las normativas nacionales e internacionales vigentes. Trabajamos con los más altos estándares de calidad para asegurar la continuidad operativa de su planta.",
    icon: "bolt",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&h=800&fit=crop",
    features: [
      "Diseño de planos eléctricos unifilares y trifilares",
      "Instalación de tableros de distribución y control",
      "Cableado estructurado industrial",
      "Sistemas de puesta a tierra y pararrayos",
      "Iluminación industrial LED de alta eficiencia",
      "Canalizaciones y bandejas portacables",
    ],
    benefits: [
      "Reducción de costos operativos hasta un 30%",
      "Cumplimiento normativo CNE y NEC",
      "Garantía de 5 años en instalaciones",
      "Soporte técnico 24/7",
    ],
  },
  {
    slug: "mantenimiento-preventivo-correctivo",
    title: "Mantenimiento Preventivo y Correctivo",
    shortDescription:
      "Programas de mantenimiento planificado para maximizar la vida útil de sus equipos eléctricos.",
    description:
      "Nuestros programas de mantenimiento preventivo y correctivo están diseñados para minimizar tiempos de parada no programados y extender la vida útil de sus equipos eléctricos. Utilizamos tecnología de diagnóstico de última generación, incluyendo termografía infrarroja y análisis de calidad de energía, para detectar fallas potenciales antes de que ocurran.",
    icon: "wrench",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&h=800&fit=crop",
    features: [
      "Inspecciones termográficas programadas",
      "Análisis de calidad de energía",
      "Mantenimiento de transformadores de potencia",
      "Pruebas de aislamiento y resistencia",
      "Mantenimiento de motores eléctricos",
      "Informes detallados con recomendaciones",
    ],
    benefits: [
      "Reducción de paradas no programadas en 85%",
      "Extensión de vida útil de equipos",
      "Detección temprana de fallas",
      "Optimización del consumo energético",
    ],
  },
  {
    slug: "automatizacion-industrial",
    title: "Automatización Industrial",
    shortDescription:
      "Soluciones de automatización con PLC, SCADA y control de procesos para optimizar su producción.",
    description:
      "Implementamos soluciones integrales de automatización industrial que transforman sus procesos productivos. Desde la programación de PLCs y sistemas SCADA hasta la integración de sensores y actuadores, nuestras soluciones garantizan mayor productividad, reducción de errores humanos y control total de sus operaciones en tiempo real.",
    icon: "cpu",
    image:
      "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1200&h=800&fit=crop",
    features: [
      "Programación de PLC (Siemens, Allen-Bradley, ABB)",
      "Diseño e implementación de sistemas SCADA",
      "Integración de variadores de frecuencia",
      "Redes industriales (Profinet, Modbus, Ethernet/IP)",
      "Instrumentación y control de procesos",
      "Sistemas de telemetría y monitoreo remoto",
    ],
    benefits: [
      "Incremento de productividad hasta 40%",
      "Reducción de errores humanos",
      "Monitoreo en tiempo real 24/7",
      "Retorno de inversión en menos de 2 años",
    ],
  },
  {
    slug: "sistemas-media-alta-tension",
    title: "Sistemas de Media y Alta Tensión",
    shortDescription:
      "Instalación y mantenimiento de subestaciones eléctricas y líneas de transmisión.",
    description:
      "Somos especialistas en el diseño, montaje y mantenimiento de subestaciones eléctricas y sistemas de media y alta tensión. Nuestro equipo cuenta con certificaciones específicas para trabajos en tensiones de hasta 220 kV, garantizando la seguridad y confiabilidad de las infraestructuras eléctricas de gran escala para el sector minero y energético.",
    icon: "zap",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&h=800&fit=crop",
    features: [
      "Diseño de subestaciones de transformación",
      "Montaje de celdas de media tensión",
      "Instalación de transformadores de potencia",
      "Líneas de transmisión y distribución",
      "Sistemas de protección y control",
      "Pruebas de comisionamiento FAT y SAT",
    ],
    benefits: [
      "Personal certificado en trabajos AT/MT",
      "Cumplimiento normas IEC e IEEE",
      "Experiencia en proyectos mineros",
      "Equipos de medición certificados",
    ],
  },
  {
    slug: "eficiencia-energetica",
    title: "Eficiencia Energética",
    shortDescription:
      "Auditorías energéticas y soluciones para reducir el consumo y costos de energía eléctrica.",
    description:
      "Realizamos auditorías energéticas integrales y desarrollamos planes de eficiencia energética personalizados para su industria. Nuestras soluciones incluyen compensación de energía reactiva, optimización de sistemas de iluminación, gestión de demanda máxima y aprovechamiento de energías renovables, logrando ahorros significativos en su factura eléctrica.",
    icon: "leaf",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&h=800&fit=crop",
    features: [
      "Auditorías energéticas certificadas",
      "Compensación de energía reactiva",
      "Optimización de sistemas de iluminación",
      "Gestión de demanda máxima",
      "Integración de paneles solares fotovoltaicos",
      "Sistemas de monitoreo de consumo",
    ],
    benefits: [
      "Ahorro de hasta 35% en costos energéticos",
      "Reducción de huella de carbono",
      "Certificación ISO 50001",
      "Incentivos tributarios por eficiencia",
    ],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Subestación Eléctrica 138kV - Minera Cerro Verde",
    client: "Freeport-McMoRan",
    location: "Arequipa, Perú",
    category: "Minería",
    description:
      "Diseño, suministro y montaje de subestación eléctrica de 138/22.9 kV para la ampliación de la concentradora. Incluye instalación de 2 transformadores de potencia de 40 MVA, celdas de media tensión y sistema de protección integral.",
    images: [
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&h=800&fit=crop",
    ],
    year: "2024",
  },
  {
    id: 2,
    title: "Automatización Planta de Procesamiento",
    client: "Grupo Gloria",
    location: "Cusco, Perú",
    category: "Manufactura",
    description:
      "Implementación completa de sistema de automatización con PLC Siemens S7-1500 y SCADA WinCC para línea de producción. Control de 120 puntos de I/O, integración de 45 variadores de frecuencia y sistema de telemetría remota.",
    images: [
      "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=1200&h=800&fit=crop",
    ],
    year: "2024",
  },
  {
    id: 3,
    title: "Central Hidroeléctrica San Gabán III",
    client: "San Gabán S.A.",
    location: "Puno, Perú",
    category: "Energía",
    description:
      "Montaje electromecánico y comisionamiento de generadores y sistemas de control para central hidroeléctrica de 150 MW. Instalación de sistemas de protección, medición y comunicaciones industriales.",
    images: [
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200&h=800&fit=crop",
    ],
    year: "2023",
  },
  {
    id: 4,
    title: "Modernización Eléctrica Refinería SPCC",
    client: "Southern Copper",
    location: "Ilo, Moquegua, Perú",
    category: "Minería",
    description:
      "Modernización del sistema eléctrico de distribución de la refinería. Reemplazo de 8 tableros de media tensión, instalación de banco de condensadores de 2.4 MVAR y actualización de sistema de protecciones.",
    images: [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=1200&h=800&fit=crop",
    ],
    year: "2023",
  },
  {
    id: 5,
    title: "Planta de Manufactura Textil - Automatización",
    client: "Michell & Cía",
    location: "Arequipa, Perú",
    category: "Manufactura",
    description:
      "Automatización integral de planta de procesamiento de fibra de alpaca. Instalación de sistema SCADA, 32 variadores de frecuencia ABB, red Profinet industrial y sistema de gestión energética en tiempo real.",
    images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=1200&h=800&fit=crop",
    ],
    year: "2024",
  },
  {
    id: 6,
    title: "Parque Solar Fotovoltaico 5MW",
    client: "Engie Energía Perú",
    location: "Moquegua, Perú",
    category: "Energía",
    description:
      "Instalación eléctrica completa de parque solar fotovoltaico de 5 MW. Montaje de inversores, transformador de potencia, subestación de conexión a red y sistema de monitoreo SCADA con comunicaciones por fibra óptica.",
    images: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200&h=800&fit=crop",
    ],
    year: "2025",
  },
];

export const clients: Client[] = [
  { name: "Freeport-McMoRan", logo: "/logos/freeport.svg" },
  { name: "Southern Copper", logo: "/logos/southern.svg" },
  { name: "Grupo Gloria", logo: "/logos/gloria.svg" },
  { name: "Cerro Verde", logo: "/logos/cerroverde.svg" },
  { name: "Engie Energía", logo: "/logos/engie.svg" },
  { name: "San Gabán", logo: "/logos/sangaban.svg" },
  { name: "Michell & Cía", logo: "/logos/michell.svg" },
  { name: "Yura S.A.", logo: "/logos/yura.svg" },
];

export const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Años de Experiencia" },
  { value: 250, suffix: "+", label: "Proyectos Completados" },
  { value: 50, suffix: "+", label: "Clientes Satisfechos" },
  { value: 98, suffix: "%", label: "Tasa de Satisfacción" },
];

export const timeline: TimelineEvent[] = [
  {
    year: "2009",
    title: "Fundación",
    description:
      "VOLTEC Perú es fundada en Arequipa por un grupo de ingenieros electricistas con experiencia en el sector minero e industrial.",
  },
  {
    year: "2012",
    title: "Primer Proyecto Minero",
    description:
      "Obtenemos nuestro primer contrato con una gran empresa minera para la instalación de subestaciones eléctricas.",
  },
  {
    year: "2015",
    title: "Expansión de Servicios",
    description:
      "Incorporamos servicios de automatización industrial y eficiencia energética a nuestro portafolio.",
  },
  {
    year: "2018",
    title: "Certificación ISO 9001",
    description:
      "Obtenemos la certificación ISO 9001:2015, consolidando nuestro compromiso con la calidad.",
  },
  {
    year: "2021",
    title: "Certificación ISO 45001",
    description:
      "Certificación en sistema de gestión de seguridad y salud en el trabajo, reforzando nuestra cultura de prevención.",
  },
  {
    year: "2023",
    title: "Líderes Regionales",
    description:
      "Nos consolidamos como la empresa líder en servicios electrotécnicos industriales en la región sur del Perú.",
  },
  {
    year: "2025",
    title: "Energías Renovables",
    description:
      "Ampliamos nuestro portafolio con servicios especializados en instalación de sistemas de energía solar fotovoltaica.",
  },
];

export const certifications: Certification[] = [
  {
    title: "ISO 9001:2015",
    description: "Sistema de Gestión de Calidad certificado por SGS.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
  },
  {
    title: "ISO 45001:2018",
    description:
      "Sistema de Gestión de Seguridad y Salud en el Trabajo.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop",
  },
  {
    title: "ISO 14001:2015",
    description: "Sistema de Gestión Ambiental certificado.",
    image:
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=400&fit=crop",
  },
  {
    title: "OSCE - Registro Nacional de Proveedores",
    description:
      "Habilitados para contratar con el Estado en obras y servicios eléctricos.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop",
  },
];

export const qualityCommitments = [
  {
    title: "Excelencia Técnica",
    description:
      "Aplicamos los más altos estándares de ingeniería en cada proyecto, utilizando tecnología de vanguardia y métodos probados.",
  },
  {
    title: "Seguridad Integral",
    description:
      "La seguridad de nuestro personal y de las instalaciones de nuestros clientes es nuestra máxima prioridad. Cero accidentes es nuestra meta.",
  },
  {
    title: "Mejora Continua",
    description:
      "Nos comprometemos con la mejora continua de nuestros procesos, capacitando constantemente a nuestro equipo técnico.",
  },
  {
    title: "Cumplimiento Normativo",
    description:
      "Todos nuestros trabajos cumplen con las normativas del Código Nacional de Electricidad y estándares internacionales IEC/IEEE.",
  },
  {
    title: "Responsabilidad Ambiental",
    description:
      "Minimizamos el impacto ambiental de nuestras operaciones y promovemos soluciones de eficiencia energética.",
  },
  {
    title: "Satisfacción del Cliente",
    description:
      "Nos enfocamos en superar las expectativas de nuestros clientes, brindando soluciones que generen valor real para sus operaciones.",
  },
];

export const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&h=1080&fit=crop",
    title: "Soluciones Eléctricas",
    subtitle: "de Clase Mundial",
    description:
      "Más de 15 años brindando servicios electrotécnicos industriales de excelencia para los sectores de minería, manufactura y energía.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&h=1080&fit=crop",
    title: "Automatización",
    subtitle: "Industrial Avanzada",
    description:
      "Implementamos soluciones de automatización con PLC, SCADA y control de procesos para optimizar su producción.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&h=1080&fit=crop",
    title: "Energía Sostenible",
    subtitle: "para el Futuro",
    description:
      "Soluciones de eficiencia energética y energías renovables para reducir costos y cuidar el medio ambiente.",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&h=600&fit=crop",
    alt: "Subestación eléctrica industrial",
  },
  {
    src: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&h=600&fit=crop",
    alt: "Panel de control automatizado",
  },
  {
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=600&fit=crop",
    alt: "Trabajo de instalación eléctrica",
  },
  {
    src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop",
    alt: "Torres de alta tensión",
  },
  {
    src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
    alt: "Paneles solares fotovoltaicos",
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
    alt: "Ingeniería de automatización",
  },
];

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/politica-de-calidad", label: "Calidad" },
  { href: "/contacto", label: "Contacto" },
];
