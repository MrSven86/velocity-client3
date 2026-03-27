import { useState } from "react";
import ctaBg from "@/assets/cta-bg.png";
import ctaSince1996 from "@/assets/cta-since1996.svg";
import cta5Stars from "@/assets/cta-5stars.svg";
import ctaLicense from "@/assets/cta-license.svg";
import ctaBaseIn from "@/assets/cta-basein.svg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CTASection = () => {
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: formRef, isVisible: formVisible } = useScrollReveal({ threshold: 0.1 });
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zone, setZone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hola! Me llamo ${name}. Zona: ${zone}. Servicio: ${service}. ${message}`
    );
    window.open(`https://api.whatsapp.com/send/?phone=541176404278&text=${msg}`, "_blank");
  };

  const badges = [
    { icon: cta5Stars, line1: "5.0 Estrellas", line2: "Google", line3: "3 reseñas" },
    { icon: ctaLicense, line1: "Garantía", line2: "Documentada", line3: "" },
    { icon: ctaBaseIn, line1: "Gran Buenos", line2: "Aires", line3: "" },
    { icon: ctaSince1996, line1: "Instalación", line2: "Profesional", line3: "" },
  ];

  return (
    <section
      className="relative w-full min-h-[600px] lg:min-h-[680px] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${ctaBg})` }}
    >
      <div className="absolute inset-0 bg-slate-900/72" />
      <div className="relative max-w-[1400px] mx-auto px-4 md:px-8 py-12 lg:py-16 flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
        {/* Left content */}
        <div
          ref={leftRef}
          className={`flex-1 pt-4 lg:pt-6 transition-all duration-700 ease-out ${leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
        >
          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Protegé Tu Techo<br />con Garantía Escrita
          </h2>
          <p className="mt-4 lg:mt-6 text-white/80 text-base lg:text-lg leading-relaxed max-w-[520px]">
            En CDI instalamos membranas asfálticas y geotextiles con materiales de primera calidad
            y entregamos documentación de garantía con cada trabajo. Respondemos a la brevedad
            y trabajamos en todo el Gran Buenos Aires.
          </p>
          <p className="mt-4 text-white/70 text-sm lg:text-base italic max-w-[480px]">
            "Todos lo sabemos, muy pocos cumplen con todo esto en el rubro. Recomendables al 100."
            <br />— Juan Pablo Martínez, cliente verificado Google
          </p>
          <div className="flex items-center gap-4 lg:gap-6 mt-10 flex-wrap">
            {badges.map((b, i) => (
              <div key={i} className="flex flex-col items-center text-center w-[70px] lg:w-[86px]">
                <img src={b.icon} alt={b.line1} className="w-8 h-8 lg:w-10 lg:h-10 mb-2" />
                <span className="text-white text-[10px] lg:text-xs font-bold leading-tight">{b.line1}</span>
                <span className="text-white/70 text-[10px] lg:text-xs leading-tight">{b.line2}</span>
                {b.line3 && <span className="text-white/70 text-[10px] lg:text-xs leading-tight">{b.line3}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div
          ref={formRef}
          className={`w-full max-w-full lg:max-w-[580px] bg-white rounded-none p-6 md:p-8 shadow-2xl transition-all duration-700 ease-out delay-200 ${formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <p className="text-foreground text-[15px] font-bold">¿Necesitás impermeabilización?</p>
          <h3 className="text-foreground text-xl md:text-[26px] font-bold mt-1 mb-5 leading-tight">
            Completá el formulario y te respondemos hoy.
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              placeholder="Nombre Completo*"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border-[2.5px] border-[hsl(200,35%,30%)] rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <input
              type="tel"
              placeholder="Teléfono*"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border-[2.5px] border-[hsl(200,35%,30%)] rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="Zona / Partido*"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              required
              className="w-full border-[2.5px] border-[hsl(200,35%,30%)] rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full border-[2.5px] border-[hsl(200,35%,30%)] rounded-lg px-4 py-3 text-base text-foreground focus:outline-none focus:border-primary bg-white"
            >
              <option value="">-- Tipo de trabajo --</option>
              <option value="Membrana asfáltica - techo">Membrana asfáltica — techo</option>
              <option value="Membrana geotextil - muro">Membrana geotextil — muro</option>
              <option value="Reparación de filtraciones">Reparación de filtraciones</option>
              <option value="Terraza / balcón">Terraza / balcón</option>
              <option value="Otro">Otro</option>
            </select>
            <textarea
              placeholder="Contanos brevemente sobre el trabajo (opcional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="w-full border-[2.5px] border-[hsl(200,35%,30%)] rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary resize-none"
            />
            <button
              type="submit"
              className="w-full text-white font-bold py-4 rounded-none text-lg tracking-wider transition-all hover:brightness-110 mt-1"
              style={{ background: 'linear-gradient(90deg, hsl(195, 65%, 38%) 0%, hsl(165, 55%, 32%) 100%)' }}
            >
              CONSULTAR POR WHATSAPP
            </button>
            <p className="text-muted-foreground text-xs text-center">Sin compromiso. Respondemos a la brevedad.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
