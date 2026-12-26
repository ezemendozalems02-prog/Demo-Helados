"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { CartButton } from "@/components/CartButton";
import { Logo } from "@/components/Logo";
import { business } from "@/data/config";
import { scrollToId, useScrollY } from "@/hooks/useUi";

const links = [
  { id: "carta", label: "Carta" },
  { id: "delivery", label: "Delivery" },
  { id: "promociones", label: "Promos" },
  { id: "nosotros", label: "Nosotros" },
];

export function Header() {
  const y = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = y > 120 || menuOpen;

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background,border-color,backdrop-filter] duration-500 ${
        solid ? "border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`flex items-center gap-2.5 transition-opacity duration-500 ${y > 280 || menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-label="Volver al inicio"
          tabIndex={y > 280 ? 0 : -1}
        >
          <Logo size={34} />
          <span className="whitespace-nowrap font-display text-base uppercase tracking-[0.18em] text-cream sm:text-lg sm:tracking-[0.22em]">{business.name}</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Secciones">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => go(l.id)}
              className="rounded-full px-4 py-2 text-sm text-mist transition hover:bg-white/[0.05] hover:text-cream"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CartButton />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full glass text-cream md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/[0.06] px-4 pb-4 pt-2 md:hidden"
            aria-label="Secciones"
          >
            <div className="grid grid-cols-2 gap-2">
              {links.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => go(l.id)}
                  className="rounded-2xl glass px-4 py-3.5 text-left text-sm font-medium text-cream"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
