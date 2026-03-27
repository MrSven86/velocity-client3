import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const photos = [g1, g2, g3, g4, g5, g6];

const GallerySection = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="w-full bg-background py-14 lg:py-20">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <span className="text-primary font-bold text-sm font-sans uppercase tracking-[0.2em]">GALERÍA</span>
          <h2 className="text-foreground text-2xl sm:text-3xl lg:text-[38px] font-bold font-sans leading-[1.15] mt-3">
            Trabajos Realizados
          </h2>
          <p className="text-muted-foreground text-base font-sans leading-7 mt-4 max-w-[560px] mx-auto">
            Impermeabilizaciones ejecutadas en el Gran Buenos Aires. Cada uno con garantía documentada.
          </p>
        </div>
        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {photos.map((src, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-lg">
              <img
                src={src}
                alt={`Trabajo de impermeabilización ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
