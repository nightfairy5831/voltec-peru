"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  SendIcon,
} from "@/components/icons/Icons";
import { companyInfo, services } from "@/data/mock-data";

const serviceOptions = [
  ...services.map((s) => s.title),
  "Otro",
] as const;

const contactSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Ingrese un correo electronico valido"),
  telefono: z.string().min(6, "El telefono debe tener al menos 6 caracteres"),
  empresa: z
    .string()
    .min(2, "El nombre de la empresa debe tener al menos 2 caracteres"),
  servicio: z.enum(serviceOptions, {
    message: "Seleccione un servicio",
  }),
  mensaje: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ContactPageContent() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactCards = [
    {
      icon: <MapPinIcon className="h-6 w-6" />,
      title: "Direccion",
      content: companyInfo.address,
    },
    {
      icon: <PhoneIcon className="h-6 w-6" />,
      title: "Telefonos",
      content: (
        <>
          <a
            href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
            className="block transition-colors hover:text-orange-500"
          >
            {companyInfo.phone}
          </a>
          <a
            href={`tel:${companyInfo.mobile.replace(/\s/g, "")}`}
            className="block transition-colors hover:text-orange-500"
          >
            {companyInfo.mobile}
          </a>
        </>
      ),
    },
    {
      icon: <MailIcon className="h-6 w-6" />,
      title: "Correo Electronico",
      content: (
        <a
          href={`mailto:${companyInfo.email}`}
          className="transition-colors hover:text-orange-500"
        >
          {companyInfo.email}
        </a>
      ),
    },
    {
      icon: <ClockIcon className="h-6 w-6" />,
      title: "Horario de Atencion",
      content: (
        <>
          <span className="block">Lun - Vie: 8:00 - 18:00</span>
          <span className="block">Sab: 8:00 - 13:00</span>
        </>
      ),
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="mx-auto max-w-7xl">
        {/* Success message */}
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8 rounded-lg border border-green-200 bg-green-50 p-4 text-center text-green-800"
          >
            <p className="font-semibold">
              &#10003; Su mensaje ha sido enviado exitosamente. Nos comunicaremos
              con usted a la brevedad.
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-2 text-3xl font-bold text-navy-800">
              Envíenos un Mensaje
            </h2>
            <p className="mb-8 text-gray-600">
              Complete el formulario y nuestro equipo se pondra en contacto con
              usted.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 rounded-2xl border border-gray-100 bg-white p-8 shadow-lg"
              noValidate
            >
              {/* Nombre */}
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-2 block text-sm font-semibold text-navy-800"
                >
                  Nombre Completo *
                </label>
                <input
                  id="nombre"
                  type="text"
                  placeholder="Ingrese su nombre completo"
                  {...register("nombre")}
                  className={`w-full rounded-lg border px-4 py-3 text-gray-700 outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                    errors.nombre ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.nombre && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.nombre.message}
                  </p>
                )}
              </div>

              {/* Email & Telefono */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-navy-800"
                  >
                    Correo Electronico *
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    {...register("email")}
                    className={`w-full rounded-lg border px-4 py-3 text-gray-700 outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                      errors.email ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="telefono"
                    className="mb-2 block text-sm font-semibold text-navy-800"
                  >
                    Telefono *
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    placeholder="+51 999 999 999"
                    {...register("telefono")}
                    className={`w-full rounded-lg border px-4 py-3 text-gray-700 outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                      errors.telefono ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {errors.telefono && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.telefono.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Empresa */}
              <div>
                <label
                  htmlFor="empresa"
                  className="mb-2 block text-sm font-semibold text-navy-800"
                >
                  Empresa *
                </label>
                <input
                  id="empresa"
                  type="text"
                  placeholder="Nombre de su empresa"
                  {...register("empresa")}
                  className={`w-full rounded-lg border px-4 py-3 text-gray-700 outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                    errors.empresa ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.empresa && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.empresa.message}
                  </p>
                )}
              </div>

              {/* Servicio */}
              <div>
                <label
                  htmlFor="servicio"
                  className="mb-2 block text-sm font-semibold text-navy-800"
                >
                  Servicio de Interes *
                </label>
                <select
                  id="servicio"
                  {...register("servicio")}
                  className={`w-full rounded-lg border px-4 py-3 text-gray-700 outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                    errors.servicio ? "border-red-400" : "border-gray-300"
                  }`}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Seleccione un servicio
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.servicio && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.servicio.message}
                  </p>
                )}
              </div>

              {/* Mensaje */}
              <div>
                <label
                  htmlFor="mensaje"
                  className="mb-2 block text-sm font-semibold text-navy-800"
                >
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  rows={5}
                  placeholder="Describa sus requerimientos o consulta"
                  {...register("mensaje")}
                  className={`w-full resize-none rounded-lg border px-4 py-3 text-gray-700 outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                    errors.mensaje ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.mensaje && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.mensaje.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gradient inline-flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="h-5 w-5 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Enviando...
                  </>
                ) : (
                  <>
                    <SendIcon className="h-5 w-5" size={20} />
                    Enviar Mensaje
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right: Contact Info & Map */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="mb-2 text-3xl font-bold text-navy-800">
              Informacion de Contacto
            </h2>
            <p className="mb-8 text-gray-600">
              Tambien puede comunicarse directamente con nosotros.
            </p>

            {/* Contact cards */}
            <div className="mb-8 space-y-4">
              {contactCards.map((card, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-navy-800">
                      {card.title}
                    </h3>
                    <div className="text-gray-600">{card.content}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Google Maps */}
            <motion.div
              variants={itemVariants}
              className="overflow-hidden rounded-2xl border border-gray-100 shadow-lg"
            >
              <iframe
                src={companyInfo.mapUrl}
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicacion de VOLTEC Peru"
                className="w-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
