"use client";

import Link from "next/link";
import { companyInfo, services, navLinks } from "@/data/mock-data";
import {
  BoltIcon,
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
} from "@/components/icons/Icons";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-400 rounded-lg flex items-center justify-center">
                <BoltIcon className="text-white" size={22} />
              </div>
              <div>
                <span className="text-xl font-bold">VOLTEC</span>
                <span className="text-xl font-light text-orange-400 ml-1">
                  Perú
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {companyInfo.description}
            </p>
            <div className="flex gap-3">
              <a
                href={companyInfo.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-navy-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href={companyInfo.socialMedia.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-navy-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={companyInfo.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-navy-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Nuestros Servicios</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPinIcon
                  className="text-orange-400 flex-shrink-0 mt-0.5"
                  size={18}
                />
                <span className="text-gray-400 text-sm">
                  {companyInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon
                  className="text-orange-400 flex-shrink-0"
                  size={18}
                />
                <div className="text-gray-400 text-sm">
                  <p>{companyInfo.phone}</p>
                  <p>{companyInfo.mobile}</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon
                  className="text-orange-400 flex-shrink-0"
                  size={18}
                />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; 2026 {companyInfo.name}. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link
                href="/politica-de-privacidad"
                className="text-gray-500 hover:text-orange-400 text-sm transition-colors"
              >
                Política de Privacidad
              </Link>
              <Link
                href="/terminos-y-condiciones"
                className="text-gray-500 hover:text-orange-400 text-sm transition-colors"
              >
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
