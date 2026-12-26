"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/hooks/useStore";

export function CartButton({ className = "" }: { className?: string }) {
  const { count, bump, openCart, hydrated } = useStore();
  return (
    <motion.button
      type="button"
      onClick={openCart}
      key={`cart-${bump}`}
      animate={bump > 0 ? { scale: [1, 1.16, 1] } : undefined}
      transition={{ duration: 0.45 }}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full glass text-cream transition hover:border-gold/40 ${className}`}
      aria-label={`Ver pedido${count ? `, ${count} productos` : ""}`}
    >
      <ShoppingBag size={19} strokeWidth={1.7} />
      <AnimatePresence>
        {hydrated && count > 0 && (
          <motion.span
            key="badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-pink px-1 text-[0.68rem] font-bold text-white shadow-[0_0_12px_rgba(233,91,145,0.6)]"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
