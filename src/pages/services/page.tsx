import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { allServicesEs, allServicesEn, additionalServicesEs, additionalServicesEn } from "@/mocks/servicesData";

export default function ServicesPage() {
  const { lang, t } = useLanguage();
  const sp = t.servicesPage;
  const mainServices = lang === "es" ? allServicesEs : allServicesEn;
  const additionalServices = lang === "es" ? additionalServicesEs : additionalServicesEn;

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative h-[280px] md:h-[340px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Services"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 px-4 md:px-6 lg:px-8">
            <div className="bg-black/80 border-b-4 border-primary-500 rounded-lg px-10 py-4 md:px-14 md:py-5">
              <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-[0.3em] uppercase">
                {sp.heroTitle}
              </h1>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="bg-background-100 py-10 text-center">
          <div className="px-4 md:px-6">
            <p className="text-primary-500 text-xs font-semibold uppercase tracking-widest mb-2">
              {sp.offerLabel}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground-950">
              {sp.offerTitle}
            </h2>
            <div className="w-14 h-1 bg-primary-500 rounded-full mx-auto mt-4"></div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="pt-16 pb-10 bg-background-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mainServices.map((service) => (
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
                        <i className="ri-message-3-line"></i> {sp.quoteBtn}
                      </Link>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-extrabold text-foreground-950 text-base mb-2">{service.title}</h3>
                    <p className="text-foreground-700 text-sm leading-relaxed">{service.description}</p>
                  </div>
                  <div className="h-0.5 bg-accent-500 mx-5 mb-4 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mid CTA */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Project"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 max-w-xl mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-snug">
              {sp.midCtaTitle}
            </h2>
            <p className="text-white/80 mt-4 text-sm leading-relaxed">{sp.midCtaDesc}</p>
            <Link
              to="/contact"
              className="whitespace-nowrap inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-3.5 rounded-full mt-7 transition-all cursor-pointer text-sm"
            >
              {sp.midCtaBtn} <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>

        {/* Additional Services */}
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
                        <i className="ri-message-3-line"></i> {sp.quoteBtn}
                      </Link>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-extrabold text-foreground-950 text-base mb-2">{service.title}</h3>
                    <p className="text-foreground-700 text-sm leading-relaxed">{service.description}</p>
                  </div>
                  <div className="h-0.5 bg-accent-500 mx-5 mb-4 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative py-28 overflow-hidden flex items-center justify-center mb-16">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Completed project"
              className="w-full h-full object-cover object-top"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 flex justify-center w-full px-4 md:px-6">
            <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-2xl px-10 py-10 max-w-lg w-full text-center">
              <p className="text-primary-500 text-xs font-semibold uppercase tracking-widest mb-3">
                {sp.finalCtaBadge}
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
                {sp.finalCtaTitle}
              </h2>
              <p className="text-white/80 mt-4 text-sm leading-relaxed">{sp.finalCtaDesc}</p>
              <Link
                to="/contact"
                className="whitespace-nowrap inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-3.5 rounded-full mt-7 transition-all cursor-pointer text-sm"
              >
                {sp.finalCtaBtn} <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}