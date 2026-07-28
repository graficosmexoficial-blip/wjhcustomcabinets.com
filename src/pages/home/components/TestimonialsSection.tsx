import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { testimonialsEs, testimonialsEn } from "@/mocks/testimonialsData";

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const { lang, t } = useLanguage();
  const tm = t.testimonials;
  const allTestimonials = lang === "es" ? testimonialsEs : testimonialsEn;

  const perPage = 3;
  const totalPages = Math.ceil(allTestimonials.length / perPage);
  const visible = allTestimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="bg-background-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full shrink-0">
              <i className="ri-google-fill text-background-50 text-xl"></i>
            </div>
            <div className="text-left">
              <p className="text-foreground-950 font-bold text-sm">Google Reviews</p>
              <p className="text-foreground-700 text-xs">{tm.googleSub}</p>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground-950 mb-4">
            {tm.title}
          </h2>
          <p className="text-foreground-700 text-sm md:text-base max-w-xl mx-auto mb-6">
            {tm.description}
          </p>
          <div className="inline-flex items-center gap-4 bg-background-100 border border-foreground-400/10 rounded-2xl px-6 py-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <i key={s} className="text-xl ri-star-fill text-yellow-400"></i>
              ))}
            </div>
            <div className="text-left">
              <p className="text-foreground-950 font-extrabold text-2xl">5.0</p>
              <p className="text-foreground-700/50 text-xs">{tm.starsLabel}</p>
            </div>
            <div className="w-px h-10 bg-foreground-400/10"></div>
            <div className="text-left">
              <p className="text-foreground-950 font-bold text-lg">{tm.reviewsCount}</p>
              <p className="text-foreground-700/50 text-xs">{tm.reviewsLabel}</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 ml-2">
              <div className="w-7 h-7 flex items-center justify-center bg-white rounded-full">
                <i className="ri-google-fill text-background-50 text-sm"></i>
              </div>
              <span className="text-foreground-700 text-xs">{tm.googleLabel}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {visible.map((item) => (
            <div key={item.id} className="bg-background-100 border border-foreground-400/10 rounded-xl p-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <i key={s} className="text-sm ri-star-fill text-yellow-400"></i>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 bg-foreground-400/5 px-2 py-1 rounded-full">
                  <div className="w-3.5 h-3.5 flex items-center justify-center bg-white rounded-full">
                    <i className="ri-google-fill text-background-50 text-[8px]"></i>
                  </div>
                  <span className="text-foreground-700 text-[10px] font-medium uppercase tracking-wide">Google</span>
                </div>
              </div>
              <p className="text-foreground-700 text-sm leading-relaxed flex-1 mb-4">{item.text}</p>
              <div className="flex items-center gap-3 pt-4 border-t border-foreground-400/5">
                <div className="w-10 h-10 flex items-center justify-center bg-primary-500/15 rounded-full shrink-0">
                  <span className="text-primary-500 text-sm font-bold">{item.initials}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-foreground-950 text-sm font-semibold">{item.name}</p>
                  <p className="text-foreground-700/50 text-xs">{tm.verifiedLabel} · {item.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4 mb-10">
          <a
            href="https://www.google.com/search?q=WJH+Custom+Trim+Cabinets"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-center gap-2.5 whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-8 py-4 rounded-full text-base transition-all duration-200 cursor-pointer"
          >
            <div className="w-6 h-6 flex items-center justify-center bg-white rounded-full">
              <i className="ri-google-fill text-background-50 text-xs"></i>
            </div>
            {tm.reviewBtn}
          </a>
          <p className="text-foreground-700/50 text-xs mt-3">{tm.reviewHint}</p>
        </div>

        <div className="flex items-center justify-center gap-2">
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-foreground-400/5 hover:bg-foreground-400/10 disabled:opacity-30 disabled:cursor-not-allowed text-foreground-950 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-left-s-line"></i>
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                page === i ? "bg-primary-500 text-background-50" : "bg-foreground-400/5 hover:bg-foreground-400/10 text-foreground-700"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={page >= totalPages - 1}
            onClick={() => setPage(page + 1)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-foreground-400/5 hover:bg-foreground-400/10 disabled:opacity-30 disabled:cursor-not-allowed text-foreground-950 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    </section>
  );
}