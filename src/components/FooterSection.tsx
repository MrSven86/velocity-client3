import { Phone, MapPin, Clock, MessageSquare } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="w-full" style={{ background: 'hsl(200, 35%, 32%)' }}>
      <div className="max-w-[1400px] mx-auto px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 */}
          <div>
            <div className="mb-6">
              <span className="text-white text-2xl font-bold tracking-wider block leading-tight">CDI</span>
              <span className="text-white/80 text-sm font-semibold tracking-widest uppercase">Centro de Impermeabilizaciones</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Especialistas en impermeabilizaciones con membranas asfálticas y geotextil
              en el Gran Buenos Aires. Cada trabajo incluye documentación de garantía.
              Puntualidad, calidad y respaldo — lo que la mayoría del rubro no ofrece.
            </p>
          </div>

          {/* Column 2: Contact */}
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-yellow-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-bold text-sm">Llámenos</h4>
                <p className="text-white/70 text-sm">+54 11 7640-4278</p>
                <p className="text-white/70 text-sm">11 3784-1469</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-yellow-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-bold text-sm">Dirección</h4>
                <p className="text-white/70 text-sm">Acassuso 1158</p>
                <p className="text-white/70 text-sm">Gral. Rodríguez, Buenos Aires</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-yellow-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-bold text-sm">Horario</h4>
                <p className="text-white/70 text-sm">LUN–VIE: 8:00 – 19:00</p>
                <p className="text-white/70 text-sm">SÁB: 8:00 – 13:00</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-yellow-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-bold text-sm">WhatsApp</h4>
                <a href="https://api.whatsapp.com/send/?phone=541176404278&text=Hola%21%20Quisiera%20una%20consulta." target="_blank" rel="noopener noreferrer" className="text-white/70 text-sm hover:text-white transition-colors">
                  Escribinos ahora
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">Servicios</h4>
            <ul className="text-white/70 text-sm space-y-1.5">
              <li>Membranas Asfálticas</li>
              <li>Membranas Geotextil</li>
              <li>Reparación de Filtraciones</li>
              <li>Impermeabilización de Techos</li>
              <li>Terrazas y Balcones</li>
              <li>Muros y Fundaciones</li>
            </ul>
          </div>

          {/* Column 4: Zone */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">Zona de Trabajo</h4>
            <ul className="text-white/70 text-sm space-y-1.5">
              <li>General Rodríguez</li>
              <li>Luján</li>
              <li>Moreno</li>
              <li>Merlo</li>
              <li>Ituzaingó</li>
              <li>Morón</li>
              <li>Gran Buenos Aires Oeste</li>
              <li>Gran Buenos Aires Norte</li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-10 pt-8 border-t border-white/20">
          <span className="text-white/50 text-sm">© 2025 Centro de Impermeabilizaciones CDI. Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
