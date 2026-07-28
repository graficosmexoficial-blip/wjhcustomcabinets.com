import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { faqsEs, faqsEn, differentiatorEs, differentiatorEn } from "@/mocks/aboutData";

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const { lang, t } = useLanguage();
  const a = t.aboutPage;
  const faqs = lang === "es" ? faqsEs : faqsEn;
  const differentiators = lang === "es" ? differentiatorEs : differentiatorEn;

  return (
    <div className="min-h-screen bg-background-200">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative h-[280px] md:h-[340px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Elegant kitchen"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/6a335de7-1665-4d87-8691-b5596551bc53_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-1.webp"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 px-4 md:px-6 lg:px-8">
            <div className="bg-black/80 border-b-4 border-primary-500 rounded-lg px-10 py-4 md:px-14 md:py-5">
              <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-[0.3em] uppercase">
                {a.heroTitle}
              </h1>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 md:py-20 bg-background-200">
          <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              <div className="w-full lg:w-1/2">
                <span className="text-primary-500 text-xs font-semibold uppercase tracking-widest">
                  {a.storyLabel}
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 leading-tight">
                  {a.storyTitle}
                </h2>
                <p className="text-foreground-700 text-sm leading-relaxed mt-5">
                  {a.storyPara1}
                </p>
                <p className="text-foreground-700 text-sm leading-relaxed mt-4">
                  {a.storyPara2}
                </p>
                <div className="mt-6">
                  <p className="text-white font-semibold text-sm">{a.companyName}</p>
                  <p className="text-primary-500 text-xs font-semibold uppercase tracking-widest mt-0.5">
                    {a.established}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 mt-8">
                  <div className="bg-background-50 border border-primary-500/40 px-5 py-4 rounded-lg text-center min-w-[90px]">
                    <p className="text-2xl font-extrabold text-primary-500">{a.stat1}</p>
                    <p className="text-[10px] text-foreground-700 mt-1 uppercase tracking-wider">{a.stat1Label}</p>
                  </div>
                  <div className="bg-background-50 border border-primary-500/40 px-5 py-4 rounded-lg text-center min-w-[90px]">
                    <p className="text-2xl font-extrabold text-primary-500">{a.stat2}</p>
                    <p className="text-[10px] text-foreground-700 mt-1 uppercase tracking-wider">{a.stat2Label}</p>
                  </div>
                  <div className="bg-background-50 border border-primary-500/40 px-5 py-4 rounded-lg text-center min-w-[90px]">
                    <p className="text-2xl font-extrabold text-primary-500">{a.stat3}</p>
                    <p className="text-[10px] text-foreground-700 mt-1 uppercase tracking-wider">{a.stat3Label}</p>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 relative">
                <img
                  alt="WJH Custom Trim Cabinets - Team"
                  className="w-full h-full object-cover object-top rounded-lg"
                  src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/26454839-b390-4782-a83b-7da3116ba923_compressed_magnific_puedes-ponernos-a-nosotro_jSuO5vULD0.webp"
                />
                <div className="absolute bottom-4 left-4 bg-primary-500 px-4 py-3 rounded-lg">
                  <p className="text-xs font-bold text-background-50">{a.estBadge1}</p>
                  <p className="text-[10px] text-background-50/90 uppercase tracking-wider">{a.estBadge2}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="WJH Custom Trim Cabinets - Real project"
              className="w-full h-full object-cover object-center"
              src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 px-4 md:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                {a.ctaTitle}
              </h2>
              <p className="text-foreground-700 mt-5 text-sm leading-relaxed max-w-xl mx-auto">
                {a.ctaDesc}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                <Link
                  to="/contact"
                  className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-3.5 rounded-full text-sm transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  {a.ctaTalk} <i className="ri-arrow-right-line"></i>
                </Link>
                <a
                  href="https://api.whatsapp.com/send/?phone=14694188649&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-3.5 rounded-full text-sm transition-all cursor-pointer"
                >
                  (469) 418-8649
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-20 bg-background-200">
          <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              <div className="w-full lg:w-1/2">
                <span className="text-primary-500 text-xs font-semibold uppercase tracking-widest">
                  {a.faqLabel}
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 leading-tight">
                  {a.faqTitle}
                </h2>
                <p className="text-foreground-700 text-sm leading-relaxed mt-4">{a.faqDesc}</p>
                <p className="text-white font-semibold text-sm mt-6">{a.companyName}</p>
                <div className="mt-6 space-y-3">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="bg-background-50 border border-background-100/20 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                        className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
                      >
                        <span className="text-white text-sm font-semibold pr-4">{faq.question}</span>
                        <span className={`w-6 h-6 flex items-center justify-center rounded-full shrink-0 transition-colors ${openFaq === idx ? "bg-primary-500" : "bg-background-100/40"}`}>
                          <i className={`ri-add-line text-xs ${openFaq === idx ? "text-background-50" : "text-foreground-700"}`}></i>
                        </span>
                      </button>
                      {openFaq === idx && (
                        <div className="px-4 pb-4">
                          <p className="text-foreground-700 text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <img
                  alt="WJH Custom Trim Cabinets - Elegant bathroom"
                  className="w-full h-full object-cover object-top rounded-lg"
                  src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/34ea0556-47d5-4986-bb35-917e3050956d_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-2.webp"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-20 bg-background-200">
          <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              <div className="w-full lg:w-1/2">
                <img
                  alt="WJH Custom Trim Cabinets - Remodeled kitchen"
                  className="w-full h-full object-cover object-top rounded-lg"
                  src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/4cfe93b6-16b3-48e1-ba06-065d0c7e51e8_compressed_WhatsApp-Image-2026-06-24-at-2.15.26-PM.webp"
                />
              </div>
              <div className="w-full lg:w-1/2">
                <span className="text-primary-500 text-xs font-semibold uppercase tracking-widest">
                  {a.valuesLabel}
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 leading-tight">
                  {a.valuesTitle}
                </h2>
                <p className="text-foreground-700 text-sm leading-relaxed mt-4">{a.valuesDesc}</p>
                <div className="mt-8 space-y-5">
                  {differentiators.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-primary-500 rounded-full shrink-0">
                        <i className="ri-check-line text-background-50 text-lg"></i>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                        <p className="text-foreground-700 text-sm leading-relaxed mt-1">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}