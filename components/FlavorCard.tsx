"use client";

import { Plus } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { categories } from "@/data/config";
import type { Flavor, FlavorCategory } from "@/lib/types";

export const categoryTone: Record<FlavorCategory, string> = {
  crema: "bg-brand-blue/20 text-[#7cc6f2] border-brand-blue/30",
  frutales: "bg-brand-pink/20 text-[#f7a3c3] border-brand-pink/30",
  especiales: "bg-gold/15 text-gold border-gold/30",
};

export function FlavorCard({ flavor, onAdd }: { flavor: Flavor; onAdd: (f: Flavor) => void }) {
  const cat = categories.find((c) => c.id === flavor.category);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/[0.07] bg-white/[0.025] transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.04] hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative">
        <SmartImage
          image={flavor.image}
          alt={`Helado de ${flavor.name}`}
          width={520}
          ratio={1}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="aspect-square"
          imgClassName="group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />
        <span
          className={`absolute left-2.5 top-2.5 rounded-full border px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-md ${categoryTone[flavor.category]}`}
        >
          {cat?.short}
        </span>
        {flavor.tag && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full sm:bottom-auto sm:left-auto sm:right-2.5 sm:top-2.5 bg-ink/70 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-gold backdrop-blur-md">
            {flavor.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-display break-words text-[1.2rem] font-semibold leading-[1.1] text-cream sm:text-[1.45rem]">
          {flavor.name}
        </h3>
        <p className="mt-1.5 line-clamp-3 flex-1 text-[0.78rem] leading-relaxed text-mist sm:text-[0.82rem]">
          {flavor.description}
        </p>
        <button
          type="button"
          onClick={() => onAdd(flavor)}
          className="mt-3.5 inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/12 text-[0.78rem] font-semibold text-cream transition-all duration-300 hover:border-brand-pink hover:bg-brand-pink hover:text-white active:scale-95"
          aria-label={`Agregar ${flavor.name} al pedido`}
        >
          <Plus size={15} strokeWidth={2.2} />
          Agregar
        </button>
      </div>
    </article>
  );
}
