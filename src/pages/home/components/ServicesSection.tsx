import { Link } from "react-router-dom";
import { services } from "@/mocks/services";

export default function ServicesSection() {
  return (
    <section className="py-20 bg-background-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Top area */}
        <div className="flex flex-col lg:flex-row gap-10 items-center mb-14">
          <div className="flex-1">
            <span className="text-primary-500 text-xs font-semibold uppercase tracking-widest">
              Nuestros Servicios
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground-950 mt-3 leading-tight max-w-md">
              Todo Lo Que Tu Hogar Necesita en Un Solo Lugar
            </h2>
            <p className="text-foreground-700 mt-4 text-sm leading-relaxed max-w-sm">
              Desde gabinetes personalizados hasta remodelaciones completas, plomería, electricidad y acabados. Cubrimos todos los aspectos de tu proyecto.
            </p>
            <div className="inline-flex items-center gap-3 bg-background-100 border border-primary-500/30 text-foreground-950 px-6 py-3.5 rounded-xl mt-7">
              <i className="ri-emotion-happy-line text-primary-500 text-xl"></i>
              <div>
                <span className="text-2xl font-extrabold text-primary-500">500+</span>
                <span className="text-foreground-950 font-semibold text-sm ml-2">Proyectos Completados</span>
                <p className="text-foreground-700/50 text-xs mt-0.5">Familias felices en Texas</p>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative w-full h-[420px] rounded-2xl overflow-hidden">
              <img
                alt="WJH Custom Trim Cabinets - Gabinetes de calidad"
                className="w-full h-full object-cover object-center"
                src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>
            <div className="absolute bottom-5 right-5 flex flex-col gap-3 w-64">
              <div className="bg-background-50/95 backdrop-blur-sm rounded-xl px-4 py-3 flex items-start gap-3 border border-primary-500/20">
                <div className="w-9 h-9 flex items-center justify-center bg-primary-500/15 rounded-lg shrink-0 mt-0.5">
                  <i className="ri-shield-check-line text-primary-500 text-base"></i>
                </div>
                <div>
                  <h4 className="text-foreground-950 font-bold text-xs leading-tight">Calidad Garantizada</h4>
                  <p className="text-foreground-700 text-[11px] mt-0.5 leading-relaxed">
                    Cada gabinete y acabado cumple con los más altos estándares de calidad artesanal.
                  </p>
                </div>
              </div>
              <div className="bg-background-50/95 backdrop-blur-sm rounded-xl px-4 py-3 flex items-start gap-3 border border-primary-500/20">
                <div className="w-9 h-9 flex items-center justify-center bg-primary-500/15 rounded-lg shrink-0 mt-0.5">
                  <i className="ri-file-list-3-line text-primary-500 text-base"></i>
                </div>
                <div>
                  <h4 className="text-foreground-950 font-bold text-xs leading-tight">Solicita tu Cotización</h4>
                  <p className="text-foreground-700 text-[11px] mt-0.5 leading-relaxed">
                    Cotización detallada y sin compromiso para cualquier proyecto que tengas en mente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h3 className="text-xl font-bold text-foreground-950">Servicios Especializados Para Tu Hogar</h3>
          <p className="text-foreground-700 text-sm max-w-md">
            Gabinetes personalizados, remodelaciones, plomería, electricidad, pintura, molduras y más. Todo con la calidad que tu familia merece.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-background-100 rounded-2xl overflow-hidden border border-foreground-400/5 hover:border-primary-500/40 transition-all duration-700 hover:-translate-y-1"
            >
              <div className="relative w-full h-52 overflow-hidden">
                <img
                  alt={service.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  src={service.image}
                />
              </div>
              <div className="p-6">
                <div className="w-10 h-10 flex items-center justify-center bg-primary-500/15 rounded-xl mb-4">
                  <i className={`${service.icon} text-primary-500 text-lg`}></i>
                </div>
                <h3 className="text-foreground-950 font-bold text-base mb-2">{service.title}</h3>
                <p className="text-foreground-700 text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/services"
            className="whitespace-nowrap inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold px-10 py-4 rounded-full text-sm transition-colors cursor-pointer"
          >
            Ver Todos los Servicios <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}