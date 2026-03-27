import googleStar from "@/assets/google-star.svg";
import googleLogo from "@/assets/google-logo-full.svg";
import { ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const reviews = [
  {
    name: "Juan Pablo Martínez",
    date: "Hace 3 semanas",
    initial: "J",
    initialBg: "#1565C0",
    text: "Habitualmente no realizo devoluciones pero esta vez merece hacerse la excepción. Esta empresa ha sido de lo mejor. Puntualidad, respeto del personal, detalle, limpieza son algunos de los puntos por los cuales me place recomendarlos. Seriedad e idoneidad en los trabajos con la respectiva documentación que respalda la garantía. Todos lo sabemos, muy pocos cumplen con todo esto en el rubro. Recomendables al 100.",
  },
  {
    name: "Jacob Pomerantz",
    date: "Hace 2 semanas",
    initial: "J",
    initialBg: "#2E7D32",
    text: "Excelente trabajo, muy atentos y responsables.",
  },
  {
    name: "Maximiliano Rekun",
    date: "Hace 4 meses",
    initial: "M",
    initialBg: "#6A1572",
    text: "Llegaron, trabajaron de diez y en un día solucionaron el problema.",
  },
];

const FiveStars = () => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => (
      <img key={i} src={googleStar} alt="" className="w-[18px] h-[18px]" />
    ))}
  </div>
);

const ReviewsSection = () => {
  const [offset, setOffset] = useState(0);
  const visibleCount = 3;
  const maxOffset = reviews.length - visibleCount;

  const scrollNext = useCallback(() => {
    setOffset((prev) => (prev < maxOffset ? prev + 1 : 0));
  }, [maxOffset]);

  useEffect(() => {
    const interval = setInterval(scrollNext, 5000);
    return () => clearInterval(interval);
  }, [scrollNext]);

  return (
    <section className="w-full bg-white py-8 lg:py-10">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
          {/* Rating summary */}
          <div className="flex flex-row lg:flex-col items-center gap-3 lg:gap-0 lg:min-w-[200px] lg:pt-2">
            <span className="text-lg lg:text-[22px] font-bold text-gray-800 tracking-wide lg:mb-1">EXCELENTE</span>
            <div className="flex items-center gap-0.5 lg:mb-1">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={googleStar} alt="" className="w-5 h-5 lg:w-[28px] lg:h-[28px]" />
              ))}
            </div>
            <p className="text-sm text-gray-600 lg:mb-2">
              <span className="font-bold text-gray-800">5.0</span> en Google · 3 reseñas
            </p>
            <img src={googleLogo} alt="Google" className="h-5 mt-1 hidden lg:block" />
          </div>

          {/* Review cards */}
          <div className="flex-1 overflow-hidden w-full">
            <div
              className="flex gap-4 lg:gap-6 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${offset * (100 / visibleCount + 2)}%)` }}
            >
              {reviews.map((review, idx) => (
                <div
                  key={idx}
                  className="min-w-[280px] sm:min-w-[calc(50%-8px)] lg:min-w-[calc(33.333%-16px)] bg-white rounded-lg shadow-[0_1px_6px_rgba(0,0,0,0.12)] p-5 flex flex-col shrink-0"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: review.initialBg }}
                    >
                      {review.initial}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm text-gray-900">{review.name}</p>
                      <p className="text-xs text-gray-400">{review.date}</p>
                    </div>
                  </div>
                  <div className="mb-3"><FiveStars /></div>
                  <p className="text-sm text-gray-700 leading-relaxed flex-1">{review.text}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollNext}
            className="hidden lg:flex mt-16 w-10 h-10 rounded-full border border-gray-200 items-center justify-center hover:bg-gray-50 shrink-0"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
