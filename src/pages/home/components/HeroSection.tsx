import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";

export default function HeroSection() {
  const { t } = useLanguage();
  const h = t.hero;
  const serviceOptions = t.contactPage.heroServiceOptions;

  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    const fullName = (data.get("fullName") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const serviceNeeded = (data.get("serviceNeeded") || "").toString().trim();

    const message = h.waMessage
      .replace("{name}", fullName)
      .replace("{phone}", phone)
      .replace("{email}", email)
      .replace("{service}", serviceNeeded);

    const waUrl =
      "https://api.whatsapp.com/send/?phone=14694188649&type=phone_number&app_absent=0&text=" +
      encodeURIComponent(message);

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setFormStatus("sent");
    form.reset();
  };

  return (
    <section className="relative w-full min-h-[100vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
          src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/5736d36c-86d7-4592-bc86-17e8ee86815c_Video-Project-32.mp4"
        />
        <div className="absolute inset-0 bg-background-50/60 z-[2]"></div>
      </div>

      <div className="relative z-10 w-full px-4 md:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 w-full">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-2 bg-primary-500/15 border border-primary-500/40 text-primary-500 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full">
                <i className="ri-map-pin-line"></i> {h.badge}
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-foreground-950 leading-tight mb-6">
              {h.title}
            </h1>
            <p className="text-foreground-700 text-lg leading-relaxed mb-8 max-w-xl">
              {h.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/contact"
                className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-4 rounded-full text-base transition-all duration-200 cursor-pointer text-center"
              >
                {h.ctaQuote}
              </Link>
              <a
                href="https://api.whatsapp.com/send/?phone=14694188649&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-4 rounded-full text-base transition-all duration-200 cursor-pointer text-center flex items-center justify-center gap-2"
              >
                (469) 418-8649
              </a>
            </div>
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-extrabold text-primary-500">{h.stats.years}</p>
                <p className="text-foreground-700 text-sm mt-0.5">{h.stats.yearsLabel}</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary-500">{h.stats.projects}</p>
                <p className="text-foreground-700 text-sm mt-0.5">{h.stats.projectsLabel}</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary-500">{h.stats.satisfaction}</p>
                <p className="text-foreground-700 text-sm mt-0.5">{h.stats.satisfactionLabel}</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary-500">{h.stats.license}</p>
                <p className="text-foreground-700 text-sm mt-0.5">{h.stats.licenseLabel}</p>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="w-full lg:w-[420px] shrink-0">
            <div className="bg-background-50/90 backdrop-blur-sm border border-primary-500/30 rounded-2xl p-8">
              <div className="mb-6 pb-5 border-b border-foreground-400/10">
                <h2 className="text-foreground-950 text-2xl font-extrabold leading-snug">
                  {h.form.title}
                </h2>
                <p className="text-foreground-700 text-sm mt-1">
                  {h.form.subtitle}
                </p>
              </div>
              {formStatus === "sent" ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 flex items-center justify-center bg-primary-500/15 rounded-full mx-auto mb-4">
                    <i className="ri-check-line text-primary-500 text-2xl"></i>
                  </div>
                  <p className="text-foreground-950 font-bold text-lg">{h.form.successTitle}</p>
                  <p className="text-foreground-700 text-sm mt-2">{h.form.successText}</p>
                </div>
              ) : (
                <form
                  id="hero-estimate-form"
                  className="flex flex-col gap-4"
                  onSubmit={handleSubmit}
                >
                  <div>
                    <label className="block text-foreground-950 text-sm font-semibold mb-1.5">
                      {h.form.fullName}
                    </label>
                    <input
                      placeholder={h.form.fullNamePlaceholder}
                      className="w-full bg-foreground-400/5 border border-foreground-400/15 text-foreground-950 placeholder-foreground-400 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:bg-foreground-400/10 transition-all"
                      required
                      name="fullName"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground-950 text-sm font-semibold mb-1.5">
                      {h.form.phone}
                    </label>
                    <input
                      placeholder={h.form.phonePlaceholder}
                      className="w-full bg-foreground-400/5 border border-foreground-400/15 text-foreground-950 placeholder-foreground-400 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:bg-foreground-400/10 transition-all"
                      required
                      type="tel"
                      name="phone"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground-950 text-sm font-semibold mb-1.5">
                      {h.form.email}
                    </label>
                    <input
                      placeholder={h.form.emailPlaceholder}
                      className="w-full bg-foreground-400/5 border border-foreground-400/15 text-foreground-950 placeholder-foreground-400 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 focus:bg-foreground-400/10 transition-all"
                      required
                      type="email"
                      name="email"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground-950 text-sm font-semibold mb-1.5">
                      {h.form.service}
                    </label>
                    <select
                      name="serviceNeeded"
                      className="w-full bg-background-100 border border-foreground-400/20 text-foreground-950 text-sm rounded-lg px-4 py-3 outline-none focus:border-primary-500 transition-all cursor-pointer"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>{h.form.servicePlaceholder}</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="whitespace-nowrap w-full bg-primary-500 hover:bg-primary-600 disabled:opacity-60 text-background-50 font-bold py-4 rounded-lg text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer mt-1"
                  >
                    <i className="ri-whatsapp-line text-base"></i>
                    {formStatus === "sending" ? h.form.sending : h.form.submit}
                  </button>
                  {formStatus === "error" && (
                    <p className="text-red-400 text-xs text-center">{h.form.error}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-50">
        <span className="text-foreground-950 text-xs tracking-widest uppercase">Scroll</span>
        <i className="ri-arrow-down-line text-foreground-950 text-lg animate-bounce"></i>
      </div>
    </section>
  );
}