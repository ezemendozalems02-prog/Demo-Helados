"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock, Gift, MapPin, Sparkles, Truck } from "lucide-react";
import type { ReactNode } from "react";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { Logo } from "@/components/Logo";
import { SmartImage } from "@/components/SmartImage";
import { DemoBadge } from "@/components/DemoBadge";
import { PHOTOS, business } from "@/data/config";
import { scrollToId } from "@/hooks/useUi";
import { whatsappUrl } from "@/lib/order";

type Accent = "blue" | "pink" | "gold" | "choco" | "wa";

interface LinkItem {
  title: string;
  subtitle: string;
  icon: ReactNode;
  accent: Accent;
  onClick?: () => void;
  href?: string;
}

const accentStyles: Record<Accent, string> = {
  blue: "bg-brand-blue/15 text-brand-blue ring-brand-blue/30",
  pink: "bg-brand-pink/15 text-brand-pink ring-brand-pink/30",
  gold: "bg-gold/15 text-gold ring-gold/30",
  choco: "bg-choco/25 text-[#d6a98c] ring-choco/50",
  wa: "bg-wa/12 text-wa ring-wa/30",
};

const glowStyles: Record<Accent, string> = {
  blue: "group-hover:shadow-[0_0_40px_-12px_rgba(22,139,210,0.7)]",
  pink: "group-hover:shadow-[0_0_40px_-12px_rgba(233,91,145,0.7)]",
  gold: "group-hover:shadow-[0_0_40px_-12px_rgba(215,173,85,0.6)]",
  choco: "group-hover:shadow-[0_0_40px_-12px_rgba(160,110,80,0.7)]",
  wa: "group-hover:shadow-[0_0_40px_-12px_rgba(37,211,102,0.55)]",
};

export function LinkHub() {
  const links: LinkItem[] = [
    {
      title: "Nuestra carta",
      subtitle: "Descubrí todos nuestros sabores.",
      icon: <BookOpen size={20} strokeWidth={1.6} />,
      accent: "blue",
      onClick: () => scrollToId("carta"),
    },
    {
      title: "Pedir delivery",
      subtitle: "Elegí tus favoritos y recibilos en casa.",
      icon: <Truck size={20} strokeWidth={1.6} />,
      accent: "pink",
      onClick: () => scrollToId("delivery"),
    },
    {
      title: "Promociones",
      subtitle: "Conocé nuestras propuestas especiales.",
      icon: <Gift size={20} strokeWidth={1.6} />,
      accent: "gold",
      onClick: () => scrollToId("promociones"),
    },
    {
      title: "Sobre nosotros",
      subtitle: "Descubrí la experiencia Monte Carlo.",
      icon: <Sparkles size={20} strokeWidth={1.6} />,
      accent: "choco",
      onClick: () => scrollToId("nosotros"),
    },
    {
      title: "Instagram",
      subtitle: "Seguinos y conocé nuestras novedades.",
      icon: <InstagramIcon size={20} />,
      accent: "pink",
      href: business.instagram.url,
    },
    {
      title: "WhatsApp",
      subtitle: "Estamos para ayudarte.",
      icon: <WhatsAppIcon size={20} />,
      accent: "wa",
      href: whatsappUrl(business.whatsapp, `¡Hola ${business.name}! Quería hacer una consulta.`),
    },
  ];

  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      {/* Fondo fotográfico + iluminación */}
      <div className="absolute inset-0 -z-10">
        <SmartImage
          image={PHOTOS.hero}
          alt=""
          width={1400}
          sizes="100vw"
          priority
          className="h-full w-full"
          imgClassName="scale-110 object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,rgba(9,10,16,0.6)_70%)]" />
        <div className="ambient animate-float-slow -left-24 top-10 h-80 w-80 bg-brand-blue" />
        <div
          className="ambient animate-float-slow -right-24 top-64 h-80 w-80 bg-brand-pink"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 content-center items-center gap-8 px-4 pb-12 pt-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-28">
        {/* Marca */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left"
        >
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-gold/20 blur-2xl" />
            <Logo size={104} className="h-[84px] w-[84px] sm:h-[104px] sm:w-[104px] drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]" />
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.5rem,13.5vw,3.4rem)] font-medium uppercase leading-none tracking-[0.1em] sm:mt-7 sm:tracking-[0.12em] text-cream sm:text-7xl">
            {business.name}
          </h1>

          <div className="mt-3 flex items-center gap-2.5 sm:mt-4 sm:gap-3">
            <span className="h-px w-5 bg-gold/70 sm:w-8" />
            <span className="whitespace-nowrap text-[0.66rem] font-semibold uppercase tracking-[0.3em] sm:text-[0.7rem] sm:tracking-[0.42em] text-gold">
              {business.tagline}
            </span>
            <span className="h-px w-5 bg-gold/70 sm:w-8" />
          </div>

          <p className="mt-5 max-w-md text-balance font-display text-[1.6rem] sm:mt-8 italic leading-tight text-cream sm:text-4xl">
            “{business.headline}”
          </p>
          <p className="mt-3 max-w-sm text-balance text-[0.9rem] sm:mt-4 sm:text-[0.95rem] leading-relaxed text-mist">{business.subheadline}</p>

          <div className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs text-mist lg:flex">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="text-gold" /> Abierto todos los días
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-gold" /> {business.address}
            </span>
          </div>
        </motion.div>

        {/* Accesos */}
        <div className="mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          <ul className="flex flex-col gap-2.5 sm:gap-3">
            {links.map((link, i) => {
              const content = (
                <>
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 sm:h-12 sm:w-12 ${accentStyles[link.accent]}`}
                  >
                    {link.icon}
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block text-[0.8rem] font-semibold uppercase tracking-[0.14em] sm:text-[0.82rem] sm:tracking-[0.18em] text-cream">
                      {link.title}
                    </span>
                    <span className="mt-0.5 block text-[0.8rem] leading-snug sm:text-[0.85rem] text-mist">{link.subtitle}</span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-300 group-hover:border-gold/50 group-hover:bg-gold group-hover:text-ink">
                    <ArrowUpRight size={16} strokeWidth={1.8} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </>
              );
              const cls = `group flex w-full items-center gap-3 rounded-[1.35rem] glass p-3 pr-3.5 sm:gap-4 sm:p-3.5 sm:pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 active:scale-[0.985] ${glowStyles[link.accent]}`;
              return (
                <motion.li
                  key={link.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  {link.href ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {content}
                    </a>
                  ) : (
                    <button type="button" onClick={link.onClick} className={cls}>
                      {content}
                    </button>
                  )}
                </motion.li>
              );
            })}
          </ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-6 flex flex-col items-center gap-3 text-center lg:hidden"
          >
            <p className="inline-flex items-center gap-1.5 text-xs text-mist">
              <MapPin size={13} className="text-gold" /> {business.address}
            </p>
            <DemoBadge />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
