import logo from "@/assets/logo.png";
import iconPhone from "@/assets/icon-phone.svg";
import iconLocation from "@/assets/icon-location.svg";
import { Button } from "@/components/ui/button";

const HeaderBar = () => {
  return (
    <div className="w-full bg-muted">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <img src={logo} alt="CDI Impermeabilizaciones" className="h-14 md:h-[68px] object-contain" />

        {/* Contact Info & CTA */}
        <div className="flex items-center gap-4 lg:gap-8">
          {/* Phone */}
          <div className="hidden md:flex items-center gap-2">
            <img src={iconPhone} alt="" className="w-5 h-5" />
            <div>
              <div className="text-xs text-muted-foreground">Llámenos:</div>
              <div className="text-sm font-bold text-foreground">+54 11 7640-4278</div>
            </div>
          </div>

          {/* Second phone */}
          <div className="hidden lg:flex items-center gap-2">
            <img src={iconPhone} alt="" className="w-5 h-5" />
            <div>
              <div className="text-xs text-muted-foreground">Alternativo:</div>
              <div className="text-sm font-bold text-foreground">11 3784-1469</div>
            </div>
          </div>

          {/* Location */}
          <div className="hidden lg:flex items-center gap-2">
            <img src={iconLocation} alt="" className="w-5 h-5" />
            <div>
              <div className="text-xs text-muted-foreground">Zona de trabajo:</div>
              <div className="text-sm font-bold text-foreground">Gran Buenos Aires</div>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs md:text-sm px-4 md:px-6 py-2.5 rounded-md">
            CONSULTA GRATIS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeaderBar;
