import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0">
        <img
          alt="WJH Custom Trim Cabinets - Proyecto de remodelación"
          className="w-full h-full object-cover object-center opacity-30"
          src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <div className="relative z-10 px-4 md:px-6 lg:px-8 text-center">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block text-primary-500 text-xs font-semibold uppercase tracking-widest border border-primary-500/40 rounded-full px-4 py-1 mb-4">
            Solicita tu Cotización Hoy
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground-950 mt-3 leading-tight">
            Cotización para Tu Proyecto de Remodelación
          </h2>
          <p className="text-foreground-700 mt-5 text-base leading-relaxed max-w-xl mx-auto">
            Obtén asesoría personalizada de nuestros especialistas sin compromiso. Hablemos sobre gabinetes personalizados, remodelaciones, plomería, electricidad o cualquier proyecto que tengas en mente.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link
              to="/contact"
              className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-10 py-4 rounded-full text-sm transition-all cursor-pointer flex items-center gap-2 text-center"
            >
              <i className="ri-message-3-line"></i>
              Habla con Nuestro Equipo
            </Link>
            <a
              href="https://api.whatsapp.com/send/?phone=14694188649&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-4 rounded-full text-sm transition-all cursor-pointer flex items-center gap-2 text-center"
            >
              (469) 418-8649
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}