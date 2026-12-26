"use client";

import { AnimatePresence, motion } from "framer-motion";
import { IceCreamCone, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { FlavorCard } from "@/components/FlavorCard";
import { SectionHeading } from "@/components/SectionHeading";
import { categories, flavors } from "@/data/config";
import { useStore } from "@/hooks/useStore";
import { normalize } from "@/lib/format";
import type { Flavor, FlavorCategory } from "@/lib/types";

type Filter = "todos" | FlavorCategory;

export function MenuSection() {
  const { openOrder } = useStore();
  const [filter, setFilter] = useState<Filter>("todos");
  const [query, setQuery] = useState("");

  const q = normalize(query);
  const filtered = useMemo(
    () =>
      flavors.filter(
        (f) =>
          (filter === "todos" || f.category === filter) &&
          (!q || normalize(f.name).includes(q) || normalize(f.description).includes(q)),
      ),
    [filter, q],
  );

  const grouped = filter === "todos" && !q;
  const onAdd = (f: Flavor) => openOrder({ kind: "choose", preset: [f.id] });

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "todos", label: "Todos", count: flavors.length },
    ...categories.map((c) => ({
      id: c.id as Filter,
      label: c.short,
      count: flavors.filter((f) => f.category === c.id).length,
    })),
  ];

  return (
    <section id="carta" className="relative py-14 sm:py-28">
      <div className="ambient left-[-10%] top-40 h-96 w-96 bg-brand-blue/60" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Nuestra carta"
          title="Sabores hechos para quedarse."
          description="Cremas, frutales y especiales de la casa. Tocá un sabor para sumarlo a tu pedido."
        />

        {/* Buscador + filtros */}
        <div className="sticky top-16 z-20 -mx-4 mb-8 bg-ink/80 px-4 py-3 backdrop-blur-xl sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Buscar sabores</span>
              <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mist" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar un sabor…"
                className="field !rounded-full !py-2.5 !pl-11 !pr-10"
                enterKeyHint="search"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-mist hover:bg-white/10 hover:text-cream"
                  aria-label="Borrar búsqueda"
                >
                  <X size={15} />
                </button>
              )}
            </label>

            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Categorías">
              {chips.map((c) => {
                const active = filter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(c.id)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-[0.8rem] font-semibold transition-colors ${
                      active ? "text-ink" : "text-mist hover:text-cream"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-chip"
                        className="absolute inset-0 rounded-full bg-cream"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {!active && <span className="absolute inset-0 rounded-full border border-white/10" />}
                    <span className="relative">
                      {c.label} <span className={active ? "text-ink/50" : "text-mist/60"}>{c.count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${filter}-${q}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {filtered.length === 0 ? (
              <div className="mx-auto flex max-w-sm flex-col items-center rounded-3xl glass px-6 py-12 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-pink/15 text-brand-pink">
                  <IceCreamCone size={26} strokeWidth={1.5} />
                </span>
                <p className="mt-4 font-display text-2xl text-cream">No encontramos ese sabor</p>
                <p className="mt-1.5 text-sm text-mist">Probá con otra palabra o mirá la carta completa.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("todos");
                  }}
                  className="mt-5 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-ink"
                >
                  Ver todos los sabores
                </button>
              </div>
            ) : grouped ? (
              <div className="flex flex-col gap-14">
                {categories.map((cat) => (
                  <div key={cat.id}>
                    <div className="mb-5 flex items-end justify-between gap-4">
                      <h3 className="font-display text-[1.9rem] font-medium leading-none text-cream sm:text-4xl">
                        {cat.label}
                      </h3>
                      <span className="mb-1 h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
                    </div>
                    <FlavorGrid items={flavors.filter((f) => f.category === cat.id)} onAdd={onAdd} />
                  </div>
                ))}
              </div>
            ) : (
              <FlavorGrid items={filtered} onAdd={onAdd} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function FlavorGrid({ items, onAdd }: { items: Flavor[]; onAdd: (f: Flavor) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((f, i) => (
        <motion.div
          key={f.id}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <FlavorCard flavor={f} onAdd={onAdd} />
        </motion.div>
      ))}
    </div>
  );
}
