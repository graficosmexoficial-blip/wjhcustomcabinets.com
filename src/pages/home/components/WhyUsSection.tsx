import { useEffect, useRef, useState } from "react";

export default function WhyUsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { label: "Tasa de Satisfacción del Cliente", value: 99, text: "99%" },
    { label: "Proyectos Entregados a Tiempo", value: 97, text: "97%" },
    { label: "Clientes que Nos Recomiendan", value: 100, text: "100%" },
    { label: "Años de Experiencia Familiar", value: 96, text: "20+" },
  ];

  return (
    <section className="overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-[520px]">
        {/* Left image */}
        <div className="relative w-full lg:w-1/2 min-h-[340px] lg:min-h-[520px] bg-black flex items-center justify-center cursor-pointer group rounded-2xl overflow-hidden">
          <img
            alt="WJH Custom Trim Cabinets - Proyecto real de gabinetes"
            className="w-full h-full object-cover object-center"
            src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp"
          />
          <div className="absolute bottom-4 left-0 right-0 flex justify-center z-10">
            <span className="bg-black/60 text-foreground-950 text-xs font-semibold px-4 py-1.5 rounded-full tracking-wide">
              Trabajo Real — WJH Custom Trim Cabinets
            </span>
          </div>
        </div>

        {/* Right content */}
        <div className="w-full lg:w-1/2 bg-background-50 flex flex-col justify-center px-8 md:px-16 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-500 border border-primary-500/40 rounded-full px-4 py-1 mb-5 w-fit">
            Por Qué Elegirnos
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground-950 leading-snug mb-4">
            Excelencia en Gabinetes y Remodelación Respaldada por Resultados Reales
          </h2>
          <p className="text-foreground-700 text-sm leading-relaxed mb-8 max-w-md">
            Nuestros resultados hablan por sí solos. En WJH Custom Trim Cabinets nos especializamos en gabinetes personalizados, remodelaciones y acabados. Nos exigimos los más altos estándares en cada proyecto.
          </p>
          <div className="space-y-5">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-widest text-foreground-700">
                    {stat.label}
                  </span>
                  <span className="text-sm font-extrabold text-primary-500">{stat.text}</span>
                </div>
                <div className="w-full bg-foreground-400/10 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-secondary-700 to-primary-500 transition-all duration-1000 ease-out"
                    style={{ width: visible ? `${stat.value}%` : "0%" }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}