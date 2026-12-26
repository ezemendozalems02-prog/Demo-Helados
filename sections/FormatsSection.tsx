"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bike, Gift, IceCreamBowl, Store } from "lucide-react";
import { DemoBadge } from "@/components/DemoBadge";
import { SectionHeading } from "@/components/SectionHeading";
import { SmartImage } from "@/components/SmartImage";
import { delivery, presentations } from "@/data/config";
import { useStore } from "@/hooks/useStore";
import { scrollToId } from "@/hooks/useUi";
import { formatPrice } from "@/lib/format";

const steps = ["Elegí el formato", "Elegí tus gustos", "Confirmá por WhatsApp"];

export function FormatsSection() {
  const { openOrder } = useStore();

  return (
    <section id="delivery" className="relative py-14 sm:py-28">
      <div className="ambient right-[-8%] top-24 h-96 w-96 bg-brand-pink/60" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pedí delivery"
          title="Elegí tu formato."
          description="Armá tu pedido en tres pasos y te lo llevamos a casa, o pasalo a retirar por el local."
        />

        {/* Pasos */}
        <ol className="mx-auto mb-10 flex max-w-2xl items-center justify-between gap-2">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 flex-col items-center gap-2 self-start text-center sm:flex-row sm:self-center sm:text-left">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-base text-gold">
                {i + 1}
              </span>
              <span className="text-[0.72rem] leading-tight text-mist sm:text-sm">{s}</span>
              {i < steps.length - 1 && <span className="hidden h-px flex-1 bg-white/10 sm:block" />}
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {presentations.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex overflow-hidden rounded-[1.6rem] border border-white/[0.07] bg-white/[0.025] transition-all duration-500 hover:border-white/15 sm:flex-col"
            >
              <SmartImage
                image={p.image}
                alt={`Helado en formato ${p.name}`}
                width={640}
                ratio={0.7}
                sizes="(max-width: 640px) 40vw, (max-width: 1024px) 50vw, 33vw"
                className="w-[34%] shrink-0 sm:aspect-[10/7] sm:w-full"
                imgClassName="group-hover:scale-105"
              />
              {p.badge && (
                <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink">
                  {p.badge}
                </span>
              )}
              <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1.5">
                  <h3 className="font-display text-[1.9rem] font-semibold leading-none text-cream">{p.name}</h3>
                  <p className="font-display text-[1.5rem] font-semibold leading-none text-gold">{formatPrice(p.price)}</p>
                </div>
                <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-mist">{p.description}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-brand-blue">
                  <IceCreamBowl size={14} /> Hasta {p.maxFlavors} gustos
                </p>
                <button
                  type="button"
                  onClick={() => openOrder({ kind: "presentation", id: p.id })}
                  className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cream text-[0.82rem] font-bold text-ink transition-all duration-300 hover:bg-brand-pink hover:text-white active:scale-[0.97]"
                >
                  Elegir gustos <ArrowRight size={15} />
                </button>
              </div>
            </motion.article>
          ))}

          {/* Acceso a promociones */}
          <motion.button
            type="button"
            onClick={() => scrollToId("promociones")}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-gold/25 bg-gradient-to-br from-gold/[0.14] via-brand-pink/[0.08] to-brand-blue/[0.1] p-6 text-left transition-all duration-500 hover:border-gold/50"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold ring-1 ring-gold/30">
              <Gift size={22} strokeWidth={1.6} />
            </span>
            <span>
              <span className="block font-display text-[1.9rem] font-semibold leading-tight text-cream">
                Promociones especiales
              </span>
              <span className="mt-1 flex items-center gap-2 text-sm text-mist">
                Combos con precio especial
                <ArrowRight size={15} className="text-gold transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </motion.button>
        </div>

        {/* Info de envío */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl glass p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-pink/15 text-brand-pink">
              <Bike size={20} strokeWidth={1.6} />
            </span>
            <div className="text-sm">
              <p className="font-semibold text-cream">
                Delivery {formatPrice(delivery.fee)} · {delivery.eta}
              </p>
              {delivery.freeFrom > 0 && (
                <p className="text-mist">Envío sin cargo desde {formatPrice(delivery.freeFrom)}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl glass p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue">
              <Store size={20} strokeWidth={1.6} />
            </span>
            <div className="text-sm">
              <p className="font-semibold text-cream">Retiro por el local · sin cargo</p>
              <p className="text-mist">{delivery.pickupEta}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <DemoBadge />
        </div>
      </div>
    </section>
  );
}
