import kitchenImg from "@/assets/why-ftr-kitchen.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const WhyFTRSection = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div
        ref={ref}
        className={`max-w-[1400px] mx-auto px-4 md:px-6 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        {/* Left content */}
        <div className="flex-1 max-w-full lg:max-w-[540px]">
          <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: '#1a8c7e' }}>
            POR QUÉ CDI
          </p>
          <h2 className="text-3xl lg:text-[40px] font-black leading-[1.1] text-gray-900 mb-3">
            Lo que nos distingue.
          </h2>
          <div className="flex items-center gap-1 mb-5">
            <div className="w-6 h-[3px] bg-gray-900 rounded-full" />
            <div className="w-10 h-[3px] rounded-full" style={{ backgroundColor: '#1a8c7e' }} />
          </div>

          <p className="text-gray-600 text-base leading-relaxed mb-8">
            En el rubro de impermeabilizaciones, encontrar alguien que cumpla con todo —
            puntualidad, prolijidad, materiales de calidad y garantía documentada —
            es más difícil de lo que parece. Nosotros lo hacemos así desde el primer día.
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-6 shadow-sm">
            <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2">Garantía con Documentación Respaldada.</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Cada trabajo que realizamos incluye documentación escrita de garantía. No es solo una promesa verbal —
              es un respaldo real que le permite saber exactamente qué está contratando y qué puede exigir.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2">Materiales de Primera Calidad.</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Trabajamos con membranas asfálticas y geotextiles de calidad profesional,
              seleccionados para cada tipo de superficie y exposición. Una impermeabilización
              bien hecha con buenos materiales dura años — una mal hecha con materiales baratos, no.
            </p>
          </div>

          <div>
            <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2">Puntualidad y Prolijidad en Obra.</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Llegamos en el horario acordado, trabajamos con orden y dejamos el lugar limpio al terminar.
              Son detalles que hacen a la experiencia completa del trabajo, y que nuestros clientes
              destacan sistemáticamente en sus reseñas.
            </p>
          </div>
        </div>

        {/* Right image */}
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <img
            src={kitchenImg}
            alt="Trabajo de impermeabilización CDI"
            className="w-full max-w-[560px] rounded-xl object-cover shadow-lg"
            style={{ maxHeight: '520px' }}
          />
        </div>
      </div>
    </section>
  );
};

export default WhyFTRSection;
