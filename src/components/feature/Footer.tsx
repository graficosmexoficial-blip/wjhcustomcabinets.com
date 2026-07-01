import { Link } from "react-router-dom";

export default function Footer() {
  const navLinks = [
    { label: "Inicio", href: "/" },
    { label: "Servicios", href: "/services" },
    { label: "Nosotros", href: "/about" },
    { label: "Contacto", href: "/contact" },
  ];

  const serviceLinks = [
    { label: "Remodelaciones Residenciales y Comerciales", href: "/services" },
    { label: "Plomería", href: "/services" },
    { label: "Pintura", href: "/services" },
    { label: "Electricidad", href: "/services" },
    { label: "Molduras y Acabados Interiores", href: "/services" },
    { label: "Gabinetes Personalizados", href: "/services" },
    { label: "Trabajo en Vidrio", href: "/services" },
    { label: "Instalación de Azulejo", href: "/services" },
    { label: "Pisos", href: "/services" },
    { label: "Sheetrock / Drywall", href: "/services" },
  ];

  return (
    <footer className="bg-background-50 text-foreground-950 border-t border-foreground-400/10">
      <div className="px-4 md:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Logo & description */}
            <div>
              <img
                alt="WJH Custom Trim Cabinets"
                className="h-14 w-auto object-contain"
                src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/2122fc6d-bb12-49ad-ba73-11a9e448a667_compressed_magnific_le-puedes-poner-al-logo-u_J91P6BmOq4-1.webp"
              />
              <p className="text-foreground-700 text-xs leading-relaxed mt-4">
                Empresa familiar con más de 20 años de experiencia en gabinetes personalizados, remodelaciones residenciales y comerciales, plomería, electricidad, pintura, molduras y acabados en Texas.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://api.whatsapp.com/send/?phone=14694188649&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-950 text-sm font-bold hover:text-primary-500 transition-colors cursor-pointer"
                >
                  (469) 418-8649
                </a>
                <a
                  href="mailto:wjhcabinets.tx@gmail.com"
                  className="w-8 h-8 flex items-center justify-center rounded bg-foreground-400/10 hover:bg-primary-500 transition-colors cursor-pointer"
                >
                  <i className="ri-mail-line text-sm text-foreground-950"></i>
                </a>
              </div>

              {/* Small Map */}
              <div className="mt-5 rounded-lg overflow-hidden border border-foreground-400/10 w-full max-w-[300px]">
                <iframe
                  title="WJH Custom Trim Cabinets - Texas"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3450000!2d-99.5!3d31.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864070360b823249%3A0x16eb4c25850b5c0b!2sTexas!5e0!3m2!1ses!2sus!4v1"
                  width="100%"
                  height="160"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0"
                ></iframe>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-primary-500 text-[10px] font-semibold uppercase tracking-widest mb-4">
                Navegación
              </h4>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-foreground-700 text-xs hover:text-primary-500 transition-colors cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-primary-500 text-[10px] font-semibold uppercase tracking-widest mb-4">
                Servicios
              </h4>
              <ul className="flex flex-col gap-2.5">
                {serviceLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.href}
                      className="text-foreground-700 text-xs hover:text-primary-500 transition-colors cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-primary-500 text-[10px] font-semibold uppercase tracking-widest mb-4">
                Contacto
              </h4>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0">
                    <i className="ri-map-pin-line text-primary-500 text-xs"></i>
                  </div>
                  <span className="text-foreground-700 text-xs">
                    Texas, USA
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0">
                    <i className="ri-phone-line text-primary-500 text-xs"></i>
                  </div>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+14694188649" className="text-foreground-700 text-xs hover:text-primary-500 transition-colors cursor-pointer block">
                      (469) 418-8649
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0">
                    <i className="ri-mail-line text-primary-500 text-xs"></i>
                  </div>
                  <a href="mailto:wjhcabinets.tx@gmail.com" className="text-foreground-700 text-xs hover:text-primary-500 transition-colors cursor-pointer block">
                    wjhcabinets.tx@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0">
                    <i className="ri-time-line text-primary-500 text-xs"></i>
                  </div>
                  <div>
                    <p className="text-foreground-700 text-xs">Lunes – Viernes: 7:00 AM – 3:00 PM</p>
                    <p className="text-foreground-700 text-xs">Sábado: Ocasionalmente disponible</p>
                    <p className="text-foreground-700 text-xs">Domingo: Cerrado</p>
                    <p className="text-primary-500 text-xs mt-1">Español e Inglés</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-foreground-400/10 mt-10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-foreground-700/50 text-xs font-medium">
              © 2026 WJH Custom Trim Cabinets. Todos los derechos reservados.
            </p>
            <p className="text-foreground-700/50 text-xs font-medium">
              Texas, USA — 20+ años de experiencia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}