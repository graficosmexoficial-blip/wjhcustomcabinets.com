import { Link } from "react-router-dom";

export default function FinalCTA() {
  return (
    <section className="relative py-24 overflow-hidden mb-16">
      <div className="absolute inset-0">
        <img
          alt="WJH Custom Trim Cabinets - Cocina remodelada"
          className="w-full h-full object-cover object-center"
          src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/4cfe93b6-16b3-48e1-ba06-065d0c7e51e8_compressed_WhatsApp-Image-2026-06-24-at-2.15.26-PM.webp"
        />
        <div className="absolute inset-0 bg-background-50/85"></div>
      </div>
      <div className="relative z-10 px-4 md:px-6 lg:px-8 text-center">
        <div className="max-w-7xl mx-auto">
          <span className="text-primary-500 text-sm font-semibold uppercase tracking-widest">
            ¿Tienes un Proyecto en Mente?
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground-950 mt-3 leading-tight">
            Hacemos Realidad Tu Visión
          </h2>
          <p className="text-foreground-700 mt-5 text-lg leading-relaxed">
            Desde gabinetes personalizados y remodelaciones hasta plomería, electricidad y acabados — estamos aquí para transformar tu espacio. Contáctanos hoy en Texas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link
              to="/contact"
              className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-10 py-4 rounded-full text-base transition-colors cursor-pointer text-center"
            >
              Solicita tu Cotización
            </Link>
            <a
              href="https://api.whatsapp.com/send/?phone=14694188649&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-10 py-4 rounded-full text-base transition-colors cursor-pointer flex items-center justify-center gap-2 text-center"
            >
              (469) 418-8649
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}