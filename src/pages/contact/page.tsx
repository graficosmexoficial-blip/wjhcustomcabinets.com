import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const serviceOptions = [
  "Gabinetes Personalizados",
  "Remodelaciones Residenciales",
  "Remodelaciones Comerciales",
  "Plomería",
  "Pintura",
  "Electricidad",
  "Molduras y Acabados",
  "Trabajo en Vidrio",
  "Instalación de Azulejo",
  "Pisos",
  "Sheetrock / Drywall",
  "Trabajos Exteriores",
];

const serviceAreas = [
  "Texas", "Dallas", "Houston", "Austin", "San Antonio", "Fort Worth", "El Paso", "Arlington", "Plano", "Laredo",
];

const whyChooseUs = [
  "Presupuesto gratis sin compromiso",
  "Respuesta en menos de 24 horas",
  "Servicio profesional y garantizado",
  "Atendemos todo el estado de Texas",
];

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [charCount, setCharCount] = useState(0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    const honeypot = data.get("website_alt");
    if (honeypot && honeypot.toString().trim() !== "") {
      setFormStatus("sent");
      return;
    }

    const firstName = (data.get("firstName") || "").toString().trim();
    const lastName = (data.get("lastName") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const propertyAddress = (data.get("propertyAddress") || "").toString().trim();
    const serviceNeeded = (data.get("serviceNeeded") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    const lines = [
      "Hola, quiero solicitar un presupuesto:",
      "",
      "Nombre: " + firstName + " " + lastName,
      "Correo: " + email,
      "Telefono: " + phone,
      "Direccion: " + propertyAddress,
      "Servicio: " + serviceNeeded,
      "Mensaje: " + message,
    ];

    const waUrl =
      "https://api.whatsapp.com/send/?phone=14694188649&type=phone_number&app_absent=0&text=" +
      encodeURIComponent(lines.join("\n"));

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setFormStatus("sent");
    form.reset();
    setCharCount(0);
  };

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative h-[280px] md:h-[340px] overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 h-full flex items-center justify-center px-4 md:px-6 lg:px-8">
            <div className="bg-black/80 border-b-4 border-primary-500 rounded-lg px-10 py-4 md:px-14 md:py-5">
              <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-[0.3em] uppercase">
                Contáctanos
              </h1>
            </div>
          </div>
        </section>

        {/* Quick Info Bar */}
        <section className="bg-background-50 border-y border-foreground-400/10">
          <div className="px-4 md:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-foreground-400/10">
              <div className="py-5 px-4 md:px-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-foreground-400/10 shrink-0">
                    <i className="ri-phone-line text-primary-500 text-base"></i>
                  </div>
                  <div>
                    <p className="text-primary-500 text-[10px] font-semibold uppercase tracking-wider mb-1">Llámanos Directo</p>
                    <a href="tel:+14694188649" className="text-foreground-950 font-bold text-sm hover:text-primary-500 transition-colors block">
                      (469) 418-8649
                    </a>
                    <p className="text-foreground-700 text-xs mt-0.5">Siempre Disponible</p>
                  </div>
                </div>
              </div>
              <div className="py-5 px-4 md:px-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-foreground-400/10 shrink-0">
                    <i className="ri-mail-line text-primary-500 text-base"></i>
                  </div>
                  <div>
                    <p className="text-primary-500 text-[10px] font-semibold uppercase tracking-wider mb-1">Escríbenos</p>
                    <a href="mailto:wjhcabinets.tx@gmail.com" className="text-foreground-950 font-bold text-sm hover:text-primary-500 transition-colors block">
                      wjhcabinets.tx@gmail.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="py-5 px-4 md:px-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-foreground-400/10 shrink-0">
                    <i className="ri-share-line text-primary-500 text-base"></i>
                  </div>
                  <div>
                    <p className="text-primary-500 text-[10px] font-semibold uppercase tracking-wider mb-1">Síguenos</p>
                    <p className="text-foreground-950 font-bold text-sm">@wjhcabinets</p>
                    <div className="flex items-center gap-2 mt-2">
                      <a href="#" className="w-7 h-7 flex items-center justify-center rounded bg-foreground-400/10 text-foreground-700 hover:text-primary-500 hover:bg-primary-500/15 transition-all text-xs">
                        <i className="ri-facebook-fill"></i>
                      </a>
                      <a href="#" className="w-7 h-7 flex items-center justify-center rounded bg-foreground-400/10 text-foreground-700 hover:text-primary-500 hover:bg-primary-500/15 transition-all text-xs">
                        <i className="ri-instagram-line"></i>
                      </a>
                      <a href="#" className="w-7 h-7 flex items-center justify-center rounded bg-foreground-400/10 text-foreground-700 hover:text-primary-500 hover:bg-primary-500/15 transition-all text-xs">
                        <i className="ri-tiktok-line"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="py-5 px-4 md:px-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-foreground-400/10 shrink-0">
                    <i className="ri-map-pin-line text-primary-500 text-base"></i>
                  </div>
                  <div>
                    <p className="text-primary-500 text-[10px] font-semibold uppercase tracking-wider mb-1">Nuestra Ubicación</p>
                    <p className="text-foreground-950 font-bold text-sm">Texas, USA</p>
                    <p className="text-foreground-700 text-xs">Servicio en todo Texas</p>
                    <a
                      href="https://maps.google.com/?q=Texas,USA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-500 text-xs font-semibold hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      Ver Cómo Llegar <i className="ri-arrow-right-line"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content - Dark Background with Separate Cards */}
        <section className="relative overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              alt="Cocina elegante con gabinetes personalizados"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 px-4 md:px-6 lg:px-8 py-10 md:py-14 lg:py-16">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 lg:gap-8">
              {/* Left - Info Cards (Separate) */}
              <div className="w-full lg:w-[42%] flex flex-col gap-4">
                {/* Logo Card */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      alt="WJH Custom Trim Cabinets"
                      className="h-16 w-auto object-contain"
                      src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/2122fc6d-bb12-49ad-ba73-11a9e448a667_compressed_magnific_le-puedes-poner-al-logo-u_J91P6BmOq4-1.webp"
                    />
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight">
                        WJH Custom Trim Cabinets
                      </h3>
                      <p className="text-white/60 text-xs">(469) 418-8649</p>
                    </div>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed text-center">
                    Servicios profesionales de gabinetes personalizados, remodelaciones residenciales y comerciales, plomería, electricidad, pintura, molduras, acabados y más en todo el estado de Texas.
                  </p>
                </div>

                {/* Service Area Card */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6">
                  <p className="text-primary-500 text-[10px] font-semibold uppercase tracking-widest mb-3">
                    Área de Servicio
                  </p>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-500/20 shrink-0 mt-0.5">
                      <i className="ri-map-pin-line text-primary-500 text-sm"></i>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Estado de Texas</p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                        {serviceAreas.map((area) => (
                          <span key={area} className="text-white/60 text-xs">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hours Card */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6">
                  <p className="text-primary-500 text-[10px] font-semibold uppercase tracking-widest mb-3">
                    Horario de Atención
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white text-sm">Lun – Vie</span>
                      <span className="text-white font-semibold text-sm">7:00 AM – 3:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white text-sm">Sáb</span>
                      <span className="text-white/60 text-sm">Ocasionalmente disponible</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white text-sm">Dom</span>
                      <span className="text-white/60 text-sm">Cerrado</span>
                    </div>
                  </div>
                </div>

                {/* Why Choose Us Card */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6">
                  <p className="text-primary-500 text-[10px] font-semibold uppercase tracking-widest mb-3">
                    ¿Por Qué Elegirnos?
                  </p>
                  <div className="space-y-2.5">
                    {whyChooseUs.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <i className="ri-check-line text-primary-500 text-sm mt-0.5 shrink-0"></i>
                        <span className="text-white/80 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA text */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6 text-center">
                  <p className="text-white/70 text-sm leading-relaxed">
                    Rellena el formulario a la derecha y recibe tu presupuesto personalizado hoy mismo.
                  </p>
                </div>
              </div>

              {/* Right - Form Card */}
              <div className="w-full lg:w-[58%]">
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                  <span className="text-primary-500 text-[10px] font-semibold uppercase tracking-widest">
                    Solicita un Presupuesto Gratis
                  </span>
                  <h2 className="text-white text-2xl font-extrabold mt-2 leading-snug">
                    Llena el formulario y te responderemos rápidamente
                  </h2>
                  <div className="w-12 h-1 bg-primary-500 rounded-full mt-4 mb-6"></div>

                  {formStatus === "sent" ? (
                    <div className="text-center py-8">
                      <div className="w-14 h-14 flex items-center justify-center bg-primary-500/20 rounded-full mx-auto mb-4">
                        <i className="ri-check-line text-primary-500 text-2xl"></i>
                      </div>
                      <p className="text-white font-bold text-lg">¡Mensaje enviado!</p>
                      <p className="text-white/60 text-sm mt-2">Te contactaremos pronto.</p>
                    </div>
                  ) : (
                    <form
                      id="contact-project-form"
                      className="flex flex-col gap-4"
                      onSubmit={handleSubmit}
                    >
                      {/* Row 1: Nombre + Apellido */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-white text-sm font-semibold mb-1.5">
                            Nombre <span className="text-primary-500">*</span>
                          </label>
                          <input
                            placeholder="Ingresa tu nombre"
                            className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all"
                            required
                            name="firstName"
                          />
                        </div>
                        <div>
                          <label className="block text-white text-sm font-semibold mb-1.5">
                            Apellido <span className="text-primary-500">*</span>
                          </label>
                          <input
                            placeholder="Ingresa tu apellido"
                            className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all"
                            required
                            name="lastName"
                          />
                        </div>
                      </div>

                      {/* Row 2: Email */}
                      <div>
                        <label className="block text-white text-sm font-semibold mb-1.5">
                          Correo Electrónico <span className="text-primary-500">*</span>
                        </label>
                        <input
                          placeholder="Ingresa tu correo electrónico"
                          className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all"
                          required
                          type="email"
                          name="email"
                        />
                      </div>

                      {/* Row 3: Teléfono */}
                      <div>
                        <label className="block text-white text-sm font-semibold mb-1.5">
                          Número de Teléfono <span className="text-primary-500">*</span>
                        </label>
                        <input
                          placeholder="Ingresa tu número de teléfono"
                          className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all"
                          required
                          type="tel"
                          name="phone"
                        />
                      </div>

                      {/* Row 4: Dirección de la Propiedad */}
                      <div>
                        <label className="block text-white text-sm font-semibold mb-1.5">
                          Dirección de la Propiedad
                        </label>
                        <input
                          placeholder="Ingresa la dirección de tu propiedad"
                          className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all"
                          name="propertyAddress"
                        />
                      </div>

                      {/* Row 5: Servicio */}
                      <div>
                        <label className="block text-white text-sm font-semibold mb-1.5">
                          Servicio Necesario <span className="text-primary-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            name="serviceNeeded"
                            className="w-full bg-white/10 border border-white/20 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all cursor-pointer appearance-none"
                            required
                            defaultValue=""
                          >
                            <option value="" disabled className="text-foreground-950">
                              Selecciona un servicio
                            </option>
                            {serviceOptions.map((opt) => (
                              <option key={opt} value={opt} className="text-foreground-950">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none"></i>
                        </div>
                      </div>

                      {/* Row 6: Mensaje */}
                      <div>
                        <label className="block text-white text-sm font-semibold mb-1.5">
                          Mensaje / Comentarios{" "}
                          <span className="text-primary-500">({charCount}/500)</span>
                        </label>
                        <textarea
                          placeholder="Cuéntanos sobre tu propiedad y lo que necesitas..."
                          className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all resize-none"
                          rows={4}
                          name="message"
                          maxLength={500}
                          onChange={(e) => setCharCount(e.target.value.length)}
                        ></textarea>
                      </div>

                      {/* Honeypot */}
                      <div className="website-field" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                        <input
                          type="text"
                          name="website_alt"
                          tabIndex={-1}
                          autoComplete="off"
                          style={{ position: "absolute", left: "-9999px" }}
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={formStatus === "sending"}
                        className="whitespace-nowrap w-full bg-primary-500 hover:bg-primary-600 disabled:opacity-60 text-white font-bold py-3.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer mt-1"
                      >
                        <i className="ri-whatsapp-line text-base"></i>
                        {formStatus === "sending" ? "Enviando..." : "Solicita tu cotización Gratis!"}
                      </button>

                      {formStatus === "error" && (
                        <p className="text-red-400 text-xs text-center">Error al enviar. Intenta de nuevo.</p>
                      )}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="relative">
          <div className="relative w-full h-[350px] md:h-[420px]">
            <iframe
              title="WJH Custom Trim Cabinets - Texas"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3450000!2d-99.5!3d31.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864070360b823249%3A0x16eb4c25850b5c0b!2sTexas!5e0!3m2!1ses!2sus!4v1"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            ></iframe>
            {/* Address overlay */}
            <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
              <p className="text-foreground-950 font-bold text-sm">WJH Custom Trim Cabinets</p>
              <p className="text-foreground-700 text-xs">Texas, USA</p>
              <div className="flex items-center gap-2 mt-2">
                <a
                  href="https://maps.google.com/?q=Texas,USA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary-500 text-xs font-semibold hover:underline"
                >
                  <i className="ri-external-link-line"></i>
                  Abrir en Maps
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}