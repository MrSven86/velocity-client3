import aboutPhoto from "@/assets/about-photo.png";
import iconPhoneOrange from "@/assets/icon-phone-orange.svg";
import vectorUnderlineOrange from "@/assets/vector-underline-orange.svg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="w-full bg-background py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        {/* Left: Photo */}
        <div
          ref={leftRef}
          className={`relative w-full max-w-[500px] aspect-square flex-shrink-0 transition-all duration-700 ease-out ${leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
        >
          <div className="w-full h-full rounded-[15px] overflow-hidden">
            <img src={aboutPhoto} alt="Trabajo CDI Impermeabilizaciones" className="w-full h-full object-cover" />
          </div>
          <div className="absolute z-10 hidden md:block" style={{ left: -28, top: '50%', transform: 'translateY(-50%)' }}>
            <div className="relative w-[260px] lg:w-[290px]">
              <div className="bg-[#1a5c6e]/[0.82] px-6 lg:px-7 pt-6 pb-8 w-full">
                <h3 className="text-white font-bold text-base font-sans uppercase tracking-wide leading-tight">CDI</h3>
                <p className="text-white font-bold text-xs font-sans uppercase tracking-wide mt-0.5">IMPERMEABILIZACIONES</p>
                <p className="text-white/90 text-sm font-sans italic mt-4 leading-relaxed text-center">
                  "Puntualidad, detalle y limpieza.<br />
                  Muy pocos en el rubro<br />
                  cumplen con todo esto."
                </p>
                <p className="text-white/60 text-xs text-center mt-2">— Juan Pablo M., cliente verificado</p>
              </div>
              <div
                className="absolute left-0"
                style={{ top: '100%', width: 0, height: 0, borderTop: '32px solid hsl(200, 45%, 20%)', borderRight: '32px solid transparent' }}
              />
            </div>
          </div>
        </div>

        {/* Right: Text */}
        <div
          ref={rightRef}
          className={`flex-1 flex flex-col justify-center transition-all duration-700 ease-out delay-200 ${rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
        >
          <span className="text-foreground font-bold text-sm font-sans uppercase tracking-[0.2em]">ACERCA DE NOSOTROS</span>
          <h2 className="text-foreground text-3xl lg:text-[40px] font-bold font-sans leading-[1.15] mt-3">
            Impermeabilizaciones en el GBA<br />
            con Garantía Escrita
          </h2>
          <img src={vectorUnderlineOrange} alt="" className="w-[160px] lg:w-[199px] h-auto mt-1" />

          <p className="text-muted-foreground text-base font-sans leading-7 mt-6 max-w-[520px]">
            En CDI nos especializamos en la colocación de membranas asfálticas y geotextiles
            para techos, terrazas y muros en el Gran Buenos Aires. Cada trabajo incluye
            documentación de garantía respaldada — porque entendemos que una impermeabilización
            bien hecha tiene que poder comprobarse.
          </p>

          <p className="text-muted-foreground text-base font-sans leading-7 mt-4 max-w-[520px]">
            Trabajamos con puntualidad, respetamos los tiempos acordados y dejamos el lugar
            limpio al terminar. Cosas que suenan básicas pero que, en este rubro, marcan la diferencia.
          </p>

          <div className="w-full max-w-[520px] h-px bg-border mt-8" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 mt-8">
            <div className="flex items-center gap-3">
              <img src={iconPhoneOrange} alt="" className="w-10 h-10 lg:w-[46px] lg:h-[46px]" />
              <div>
                <p className="text-foreground font-bold text-sm">+54 11 7640-4278</p>
                <p className="text-muted-foreground text-xs">11 3784-1469</p>
              </div>
            </div>
          </div>

          <button className="mt-8 w-fit px-8 py-3 bg-primary text-primary-foreground font-bold text-sm font-sans uppercase tracking-wider hover:bg-primary/90 transition-colors">
            SOLICITAR PRESUPUESTO
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
