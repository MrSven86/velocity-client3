import serviceDeck from "@/assets/service-deck.jpg";
import serviceStairs from "@/assets/service-stairs.jpg";
import serviceBalcony from "@/assets/service-balcony.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    image: serviceDeck,
    title: "Membranas Asfálticas",
    description:
      "Colocación de membranas asfálticas para techos, losas y terrazas. Instalación profesional con materiales de primera calidad que garantizan protección duradera contra filtraciones y humedad. Incluye documentación de garantía.",
  },
  {
    image: serviceStairs,
    title: "Membranas Geotextil",
    description:
      "Aplicación de geotextil para impermeabilización de muros, fundaciones y superficies expuestas. Instalación rápida, segura y con respaldo documentado. Soluciones a medida según el tipo de obra y exposición.",
  },
  {
    image: serviceBalcony,
    title: "Reparación de Filtraciones",
    description:
      "Diagnóstico y reparación de filtraciones en techos, paredes y terrazas. Identificamos el origen del problema y aplicamos la solución adecuada, asegurándonos de que la impermeabilización quede correctamente ejecutada.",
  },
];

const ServicesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="w-full bg-background py-14 lg:py-20">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div
          ref={headerRef}
          className={`text-center mb-10 lg:mb-14 transition-all duration-600 ease-out ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-primary font-bold text-sm font-sans uppercase tracking-[0.2em]">NUESTROS SERVICIOS</span>
          <h2 className="text-foreground text-2xl sm:text-3xl lg:text-[40px] font-bold font-sans leading-[1.15] mt-3">
            Protección Real Contra la Humedad — Con Garantía Escrita
          </h2>
          <p className="text-muted-foreground text-base font-sans leading-7 mt-4 max-w-[660px] mx-auto">
            Membranas asfálticas y geotextil para techos, terrazas y muros en el Gran Buenos Aires.
            Cada trabajo con documentación que respalda la garantía.
          </p>
        </div>

        <div
          ref={cardsRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 transition-all duration-700 ease-out delay-150 ${cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {services.map((service) => (
            <div key={service.title} className="bg-card rounded-lg overflow-hidden border border-border flex flex-col">
              <div className="w-full h-[220px] md:h-[270px] overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 lg:p-8 flex flex-col flex-1">
                <h3 className="text-primary font-bold text-lg lg:text-xl font-sans underline decoration-primary">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm font-sans leading-7 mt-4 flex-1">
                  {service.description}
                </p>
                <a href="#" className="text-primary font-semibold text-sm font-sans mt-6 inline-flex items-center gap-2 hover:opacity-80 transition-opacity">
                  Consultar →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10 lg:mt-14">
          <button className="px-8 py-3 bg-primary text-primary-foreground font-bold text-sm font-sans uppercase tracking-wider rounded hover:bg-primary/90 transition-colors">
            Solicitar Presupuesto Sin Cargo
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
