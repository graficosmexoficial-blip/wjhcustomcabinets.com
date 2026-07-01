import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { allServices } from "@/mocks/services";

const additionalServices = [
  {
    id: "glass",
    title: "Trabajo en Vidrio y Espejos",
    description: "Fabricación e instalación de mamparas, espejos decorativos, puertas de vidrio y divisiones de cristal con acabados profesionales que aportan elegancia y luminosidad a tus espacios.",
    image: "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-drop-line",
  },
  {
    id: "exterior",
    title: "Trabajos Exteriores y Fachadas",
    description: "Remodelación de fachadas, patios, deckings, pergolas y áreas exteriores. Transformamos el exterior de tu propiedad con materiales duraderos y diseño funcional.",
    image: "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/26454839-b390-4782-a83b-7da3116ba923_compressed_magnific_puedes-ponernos-a-nosotro_jSuO5vULD0.webp",
    icon: "ri-building-4-line",
  },
  {
    id: "design",
    title: "Diseño de Interiores Personalizado",
    description: "Asesoría integral de diseño de interiores para maximizar espacios, seleccionar materiales y crear ambientes funcionales, cálidos y visualmente impactantes.",
    image: "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/34ea0556-47d5-4986-bb35-917e3050956d_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-2.webp",
    icon: "ri-palette-line",
  },
  {
    id: "lighting",
    title: "Instalación de Iluminación LED",
    description: "Diseño e instalación de sistemas de iluminación LED para cocinas, baños, closets y áreas comunes. Eficiencia energética, estilo moderno y control de ambiente.",
    image: "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp",
    icon: "ri-lightbulb-line",
  },
  {
    id: "maintenance",
    title: "Mantenimiento y Reparaciones",
    description: "Servicios de mantenimiento preventivo y correctivo para tu hogar o negocio. Desde pequeñas reparaciones hasta proyectos de larga escala, cubrimos todo.",
    image: "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp",
    icon: "ri-tools-line",
  },
  {
    id: "flooring",
    title: "Instalación de Pisos",
    description: "Colocación de madera, laminado, vinil, cerámica y porcelanato. Pisos que combinan belleza, durabilidad y fácil mantenimiento para cada ambiente de tu hogar.",
    image: "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-function-line",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative h-[280px] md:h-[340px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Servicios"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 px-4 md:px-6 lg:px-8">
            <div className="bg-black/80 border-b-4 border-primary-500 rounded-lg px-10 py-4 md:px-14 md:py-5">
              <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-[0.3em] uppercase">
                Nuestros Servicios
              </h1>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="bg-background-100 py-10 text-center">
          <div className="px-4 md:px-6">
            <p className="text-primary-500 text-xs font-semibold uppercase tracking-widest mb-2">
              Lo Que Ofrecemos
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground-950">
              Servicios Completos Para Tu Hogar
            </h2>
            <div className="w-14 h-1 bg-primary-500 rounded-full mx-auto mt-4"></div>
          </div>
        </section>

        {/* Services Grid — 6 cards */}
        <section className="pt-16 pb-10 bg-background-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allServices.map((service) => (
                <div
                  key={service.id}
                  className="group relative bg-background-100 rounded-2xl overflow-hidden cursor-pointer border border-background-300/50 hover:border-primary-500/40 transition-all duration-300"
                >
                  <div className="w-full h-52 overflow-hidden relative">
                    <img
                      alt={service.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      src={service.image}
                    />
                    <div className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-primary-500 rounded-xl">
                      <i className={`${service.icon} text-white text-base`}></i>
                    </div>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                      <Link
                        to="/contact"
                        className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <i className="ri-message-3-line"></i> Cotizar
                      </Link>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-extrabold text-foreground-950 text-base mb-2">
                      {service.title}
                    </h3>
                    <p className="text-foreground-700 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="h-0.5 bg-accent-500 mx-5 mb-4 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA intermedio */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Proyecto"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 max-w-xl mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-snug">
              ¿Listo Para Transformar Tu Espacio?
            </h2>
            <p className="text-white/80 mt-4 text-sm leading-relaxed">
              Obtén una cotización personalizada sin compromiso. Hablemos de tu proyecto y hagámoslo realidad.
            </p>
            <Link
              to="/contact"
              className="whitespace-nowrap inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-3.5 rounded-full mt-7 transition-all cursor-pointer text-sm"
            >
              Habla Con Nuestro Equipo <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>

        {/* Additional Services Grid — 8 cards */}
        <section className="pt-16 pb-10 bg-background-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalServices.map((service) => (
                <div
                  key={service.id}
                  className="group relative bg-background-100 rounded-2xl overflow-hidden cursor-pointer border border-background-300/50 hover:border-primary-500/40 transition-all duration-300"
                >
                  <div className="w-full h-52 overflow-hidden relative">
                    <img
                      alt={service.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      src={service.image}
                    />
                    <div className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-primary-500 rounded-xl">
                      <i className={`${service.icon} text-white text-base`}></i>
                    </div>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                      <Link
                        to="/contact"
                        className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <i className="ri-message-3-line"></i> Cotizar
                      </Link>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-extrabold text-foreground-950 text-base mb-2">
                      {service.title}
                    </h3>
                    <p className="text-foreground-700 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="h-0.5 bg-accent-500 mx-5 mb-4 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA — Caja con borde sobre imagen */}
        <section className="relative py-28 overflow-hidden flex items-center justify-center mb-16">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Proyecto terminado"
              className="w-full h-full object-cover object-top"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 flex justify-center w-full px-4 md:px-6">
            <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-2xl px-10 py-10 max-w-lg w-full text-center">
              <p className="text-primary-500 text-xs font-semibold uppercase tracking-widest mb-3">
                Texas, USA
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
                ¿Necesitas Uno de Nuestros Servicios?
              </h2>
              <p className="text-white/80 mt-4 text-sm leading-relaxed">
                Tu proyecto merece ser realizado por expertos. Ya sea que necesites gabinetes, remodelación o acabados — nuestro equipo está listo. Contáctanos hoy.
              </p>
              <Link
                to="/contact"
                className="whitespace-nowrap inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-3.5 rounded-full mt-7 transition-all cursor-pointer text-sm"
              >
                Solicita Tu Cotización Hoy <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}