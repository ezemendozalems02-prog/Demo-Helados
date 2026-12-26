import { Clock, MapPin } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { Logo } from "@/components/Logo";
import { business } from "@/data/config";
import { whatsappUrl } from "@/lib/order";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] pb-32 pt-16 md:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={52} />
              <div>
                <p className="font-display text-2xl uppercase tracking-[0.2em] text-cream">{business.name}</p>
                <p className="text-[0.65rem] uppercase tracking-[0.36em] text-gold">{business.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs font-display text-xl italic leading-snug text-cream/80">“{business.headline}”</p>
          </div>

          <div className="space-y-4 text-sm">
            <p className="eyebrow">Visitanos</p>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-mist transition hover:text-cream"
            >
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> {business.address}
            </a>
            <div className="flex items-start gap-2.5 text-mist">
              <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
              <ul className="space-y-1">
                {business.hours.map((h) => (
                  <li key={h.days}>
                    <span className="text-cream/90">{h.days}:</span> {h.time} hs
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <p className="eyebrow">Contacto</p>
            <div className="flex flex-col gap-2.5">
              <a
                href={business.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-mist transition hover:text-cream"
              >
                <InstagramIcon size={17} className="text-brand-pink" /> {business.instagram.handle}
              </a>
              <a
                href={whatsappUrl(business.whatsapp, `¡Hola ${business.name}! Quería hacer una consulta.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-mist transition hover:text-cream"
              >
                <WhatsAppIcon size={17} className="text-wa" /> Escribinos por WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="gold-rule mt-12" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-[0.72rem] text-mist/80 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {business.name} {business.tagline}.
          </p>
          {business.showDemoNotice && <p>Demo comercial · Productos, precios y datos de contacto ilustrativos.</p>}
        </div>
      </div>
    </footer>
  );
}
