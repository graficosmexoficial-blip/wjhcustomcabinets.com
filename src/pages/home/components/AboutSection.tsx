import { Link } from "react-router-dom";

export default function AboutSection() {
  return (
    <section className="py-20 bg-background-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-14">
          {/* Left image */}
          <div className="w-full lg:w-[55%] flex justify-center">
            <div className="relative w-full max-w-[580px] flex items-center justify-center">
              <img
                alt="WJH Custom Trim Cabinets - Equipo trabajando"
                className="w-full h-auto max-h-[720px] object-contain object-top rounded-2xl"
                src="https://static.readdy.ai/image/3ce9d24c92e6c33dbaca65a0380531ab/d7b96668f3aa1d742f7c87d98ff657bc.png"
              />
              <div className="absolute bottom-6 left-6 bg-background-50 border border-primary-500/40 text-foreground-950 px-5 py-4 rounded-xl">
                <p className="text-3xl font-extrabold text-primary-500">20+</p>
                <p className="text-xs text-foreground-700 mt-0.5">Años de Excelencia</p>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="w-full lg:w-[45%]">
            <span className="text-primary-500 text-xs font-semibold uppercase tracking-widest">
              Sobre Nosotros
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground-950 mt-3 leading-tight">
              Especialistas de Confianza en Gabinetes y Remodelación en Texas
            </h2>
            <p className="text-foreground-700 mt-5 text-base leading-relaxed">
              WJH Custom Trim Cabinets nació del sueño de un padre que llegó a los Estados Unidos con determinación y el deseo de crear una mejor vida para su familia. Lo que comenzó como un sueño pronto se convirtió en una tradición familiar dedicada a la artesanía de gabinetes personalizados.
            </p>
            <p className="text-foreground-700 mt-3 text-base leading-relaxed">
              Con más de 20 años de experiencia, nos especializamos en gabinetes personalizados, remodelaciones residenciales y comerciales, plomería, electricidad, pintura, molduras, acabados interiores, pisos, azulejos y sheetrock. Nuestro objetivo es entender tus ideas, visualizar tu proyecto y convertirlo en realidad.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[
                { icon: "ri-shield-check-line", text: "Licenciado y Asegurado" },
                { icon: "ri-translate-2", text: "Bilingüe (Español / Inglés)" },
                { icon: "ri-price-tag-3-line", text: "Cotizaciones Honestas" },
                { icon: "ri-home-smile-line", text: "Todo Tipo de Proyectos" },
              ].map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-primary-500/15 rounded-lg shrink-0">
                    <i className={`${feat.icon} text-primary-500 text-base`}></i>
                  </div>
                  <span className="text-foreground-700 text-sm font-medium">{feat.text}</span>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="whitespace-nowrap inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold px-7 py-3.5 rounded-full text-sm transition-colors cursor-pointer mt-8"
            >
              Conoce Más Sobre Nosotros <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}