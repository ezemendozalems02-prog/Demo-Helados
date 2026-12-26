"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { business } from "@/data/config";

const KEY = "monte-carlo:splash";

/** Entrada sutil con el logo. Se muestra una vez por sesión. */
export function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(KEY) === "1";
      window.sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignorar */
    }
    const t = window.setTimeout(() => setVisible(false), seen ? 0 : 1250);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden="true"
        >
          <div className="ambient left-1/2 top-1/2 h-64 w-64 -translate-x-[70%] -translate-y-1/2 bg-brand-blue" />
          <div className="ambient left-1/2 top-1/2 h-64 w-64 -translate-x-[30%] -translate-y-1/2 bg-brand-pink" />
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Logo size={92} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 8, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.32em" }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-6 font-display text-2xl uppercase text-cream"
          >
            {business.name}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
