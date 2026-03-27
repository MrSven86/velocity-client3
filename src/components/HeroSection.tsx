import { useState } from "react";
import heroBg from "@/assets/hero-bg-real.png";
import iconHandsOn from "@/assets/icon-hands-on.svg";
import iconBestPrice from "@/assets/icon-best-price.svg";
import vectorUnderline from "@/assets/vector-underline.svg";
import guaranteeBadge from "@/assets/guarantee-badge-2.png";
import ctaUnderline from "@/assets/cta-underline.svg";
import ratingGoogle5 from "@/assets/rating-google-5star.svg";

const HeroSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zone, setZone] = useState("");

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hola! Me llamo ${name}. Zona: ${zone}. Quisiera una consulta sobre impermeabilización.`
    );
    window.open(`https://api.whatsapp.com/send/?phone=541176404278&text=${msg}`, "_blank");
  };

  return (
    <section className="relative w-full min-h-[500px] lg:h-[646px] overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/55 to-gray-800/60" />

      <div className="relative max-w-[1400px] mx-auto h-full px-4 md:px-8 py-10 lg:py-0 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
        {/* Left content */}
        <div className="flex-1 lg:pt-16">
          <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold font-sans leading-tight">
            Impermeabilizaciones<br />
            Profesionales en el<br />
            Gran Buenos Aires
          </h1>
          <img src={vectorUnderline} alt="" className="mt-1 w-[140px] lg:w-[199px] h-auto" />
          <p className="mt-4 text-white/90 text-base lg:text-lg font-normal font-sans leading-7 max-w-[580px]">
            Membranas asfálticas y geotextil colocadas con garantía documentada.
            Puntualidad, limpieza y respaldo escrito — lo que muy pocos en el rubro realmente ofrecen.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 mt-8 lg:mt-12">
            <div className="flex items-center gap-3">
              <img src={iconHandsOn} alt="Presupuesto sin cargo" className="w-10 h-10 lg:w-12 lg:h-12" />
              <span className="text-white text-sm lg:text-base font-normal leading-6">Presupuesto sin cargo</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={iconBestPrice} alt="Garantía documentada" className="w-10 h-10 lg:w-12 lg:h-12" />
              <span className="text-white text-sm lg:text-base font-normal leading-6">Garantía con documentación</span>
            </div>
          </div>
          <div className="mt-6">
            <img src={ratingGoogle5} alt="5.0 estrellas Google" className="h-8" />
            <p className="text-white/70 text-xs mt-1">5.0 ★ en Google — 3 reseñas verificadas</p>
          </div>
        </div>

        {/* Right CTA form */}
        <div className="relative w-full max-w-[420px] shrink-0 mt-6 lg:mt-6">
          <img src={guaranteeBadge} alt="Consulta gratis" className="absolute -top-2 -right-2 w-[70px] h-[70px] lg:w-[85px] lg:h-[85px] z-20" />
          <div className="relative rounded-[20px] overflow-hidden" style={{ background: 'linear-gradient(180deg, hsl(195, 55%, 38%) 0%, hsl(210, 50%, 30%) 100%)' }}>
            <div className="text-center pt-6 lg:pt-7 pb-3 px-6 lg:px-8">
              <p className="text-white text-base lg:text-lg font-bold italic font-sans">Solicite Su</p>
              <p className="text-white text-2xl lg:text-[30px] font-bold italic font-sans leading-tight">Consulta Hoy</p>
              <img src={ctaUnderline} alt="" className="mx-auto mt-1 w-[180px] lg:w-[200px]" />
            </div>
            <form onSubmit={handleWhatsApp} className="px-6 lg:px-8 pb-4 space-y-3">
              <input
                type="text"
                placeholder="Su Nombre*"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-white border border-white/40 rounded-lg px-4 py-3 text-sm text-primary placeholder-primary focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <input
                type="text"
                placeholder="Zona / Barrio*"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                required
                className="w-full bg-white border border-white/40 rounded-lg px-4 py-3 text-sm text-primary placeholder-primary focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <input
                type="tel"
                placeholder="Teléfono (opcional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white border border-white/40 rounded-lg px-4 py-3 text-sm text-primary placeholder-primary focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="w-full text-white font-bold py-3 lg:py-4 rounded-lg text-base lg:text-lg transition-all hover:brightness-110"
                style={{ background: 'linear-gradient(180deg, hsl(142, 60%, 38%) 0%, hsl(142, 55%, 28%) 100%)' }}
              >
                Consultar por WhatsApp
              </button>
            </form>
            <p className="text-white/60 text-[11px] text-center leading-snug px-6 lg:px-10 pb-4">
              Sin compromiso. Le respondemos a la brevedad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
