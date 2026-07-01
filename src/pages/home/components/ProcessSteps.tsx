export default function ProcessSteps() {
  const steps = [
    {
      icon: "ri-phone-line",
      title: "Llámanos o Contáctanos",
      description: "Cuando tienes un proyecto de remodelación o necesitas gabinetes personalizados, contáctanos. Estamos disponibles para atenderte rápidamente en Texas.",
    },
    {
      icon: "ri-ruler-line",
      title: "Evaluación y Diseño",
      description: "Nuestro equipo evalúa tu espacio, entiende tu visión y te presenta un diseño personalizado. Te damos un presupuesto claro y honesto sin compromiso.",
    },
    {
      icon: "ri-tools-line",
      title: "Construcción y Remodelación",
      description: "Nuestros artesanos y técnicos expertos construyen tus gabinetes y realizan la remodelación con herramientas profesionales y materiales de calidad.",
    },
    {
      icon: "ri-home-smile-line",
      title: "Disfruta Tu Nuevo Espacio",
      description: "Hacemos una revisión final exhaustiva antes de entregarte tu proyecto. Tu espacio queda listo para que disfrutes con tu familia.",
    },
  ];

  return (
    <section className="py-20 bg-background-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-500 border border-primary-500/40 rounded-full px-4 py-1 mb-4">
          Cómo Funciona
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground-950 mb-14">
          Tu Proyecto de Remodelación en 4 Pasos
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="group relative bg-background-100 border border-foreground-400/5 hover:border-primary-500/30 rounded-2xl px-6 py-8 text-center flex flex-col items-center cursor-pointer transition-all duration-300"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-full mb-4 mt-2 bg-primary-500/15 group-hover:bg-primary-500/25 transition-colors">
                <i className={`${step.icon} text-primary-500 text-2xl`}></i>
              </div>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-background-50 text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center">
                {idx + 1}
              </div>
              <h3 className="font-bold text-base mb-2 text-foreground-950">{step.title}</h3>
              <p className="text-sm leading-relaxed text-foreground-700">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}