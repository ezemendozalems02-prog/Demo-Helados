"use client";

import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { SmartImage } from "@/components/SmartImage";
import { promotions } from "@/data/config";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";
import type { Accent } from "@/lib/types";

const accentGlow: Record<Accent, string> = {
  blue: "from-brand-blue/35",
  pink: "from-brand-pink/35",
  gold: "from-gold/30",
  chocolate: "from-choco/50",
};

const accentText: Record<Accent, string> = {
  blue: "text-[#7cc6f2]",
  pink: "text-[#f7a3c3]",
  gold: "text-gold",
  chocolate: "text-[#d6a98c]",
};

export function PromotionsSection() {
  const { openOrder } = useStore();

  return (
    <section id="promociones" className="relative py-14 sm:py-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Promociones"
          title="Propuestas para compartir."
          description="Combos pensados para la mesa grande, el finde o para darte un gusto especial."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {promotions.map((promo, i) => {
            const saving = promo.regularPrice ? promo.regularPrice - promo.price : 0;
            return (
              <motion.article
                key={promo.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative isolate flex min-h-[330px] flex-col justify-end overflow-hidden rounded-[1.8rem] border border-white/[0.08] sm:min-h-[360px]"
              >
                <SmartImage
                  image={promo.image}
                  alt={promo.title}
                  width={900}
                  ratio={0.75}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="absolute inset-0 -z-10"
                  imgClassName="group-hover:scale-105 duration-1000"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/10" />
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-tr ${accentGlow[promo.accent]} via-transparent to-transparent opacity-80`}
                />

                <div className="absolute left-4 right-4 top-4 flex flex-wrap gap-2">
                  {promo.badge && (
                    <span className="rounded-full bg-ink/70 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold backdrop-blur-md">
                      {promo.badge}
                    </span>
                  )}
                  {saving > 0 && (
                    <span className="rounded-full bg-brand-pink px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white">
                      Ahorrás {formatPrice(saving)}
                    </span>
                  )}
                </div>

                <div className="p-5 pt-14 sm:p-6">
                  <h3 className="font-display text-[2.2rem] font-semibold leading-none text-cream">{promo.title}</h3>
                  <p className="mt-2 max-w-sm text-[0.85rem] leading-relaxed text-cream/75">{promo.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                    {promo.includes.map((inc) => (
                      <li key={inc} className={`inline-flex items-center gap-1.5 text-[0.78rem] font-medium ${accentText[promo.accent]}`}>
                        <Check size={13} strokeWidth={2.4} /> {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      {promo.regularPrice && (
                        <p className="text-sm text-mist line-through decoration-brand-pink/70">
                          {formatPrice(promo.regularPrice)}
                        </p>
                      )}
                      <p className="font-display text-[2.1rem] font-semibold leading-none text-gold">
                        {formatPrice(promo.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openOrder({ kind: "promo", id: promo.id })}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-cream px-5 text-[0.82rem] font-bold text-ink transition-all duration-300 hover:bg-brand-pink hover:text-white active:scale-[0.97]"
                    >
                      <Plus size={16} strokeWidth={2.4} /> Agregar promo
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
