"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  ChevronDown,
  IceCreamCone,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { Sheet } from "@/components/Sheet";
import { business, delivery } from "@/data/config";
import { useStore } from "@/hooks/useStore";
import { scrollToId } from "@/hooks/useUi";
import { formatPrice, plural } from "@/lib/format";
import {
  buildWhatsAppMessage,
  flavorNames,
  lineTotal,
  validateCustomer,
  whatsappUrl,
  type CustomerErrors,
} from "@/lib/order";
import type { CartItem, CustomerData } from "@/lib/types";

type Step = "cart" | "checkout" | "sent";

export function CartDrawer() {
  const store = useStore();
  const { cartOpen, closeCart, items, count } = store;
  const [step, setStep] = useState<Step>("cart");

  // Al abrir, vuelve al carrito (salvo que haya quedado en "enviado" con items)
  useEffect(() => {
    if (cartOpen) setStep((s) => (s === "sent" ? "sent" : "cart"));
  }, [cartOpen]);

  useEffect(() => {
    if (items.length === 0 && step === "checkout") setStep("cart");
  }, [items.length, step]);

  const title = step === "cart" ? "Tu pedido" : step === "checkout" ? "Datos de entrega" : "¡Listo!";

  return (
    <Sheet open={cartOpen} onClose={closeCart} label="Carrito de compras" desktop="side">
      <div className="relative flex shrink-0 items-center gap-3 px-5 pb-3 pt-4 sm:px-6 sm:pt-6">
        {step === "checkout" && (
          <button
            type="button"
            onClick={() => setStep("cart")}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist hover:text-cream"
            aria-label="Volver al carrito"
          >
            <ArrowLeft size={17} />
          </button>
        )}
        <div className="flex-1">
          <h2 className="font-display text-[1.9rem] font-semibold leading-none text-cream">{title}</h2>
          {step === "cart" && count > 0 && (
            <p className="mt-1 text-xs text-mist">
              {count} {plural(count, "producto", "productos")}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={closeCart}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist hover:text-cream"
          aria-label="Cerrar carrito"
        >
          <X size={17} />
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {step === "cart" && (
          <Pane key="cart">
            <CartStep onContinue={() => setStep("checkout")} />
          </Pane>
        )}
        {step === "checkout" && (
          <Pane key="checkout">
            <CheckoutStep onSent={() => setStep("sent")} />
          </Pane>
        )}
        {step === "sent" && (
          <Pane key="sent">
            <SentStep onBack={() => setStep("cart")} />
          </Pane>
        )}
      </AnimatePresence>
    </Sheet>
  );
}

function Pane({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-0 flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Paso 1: carrito                                                    */
/* ------------------------------------------------------------------ */

function CartStep({ onContinue }: { onContinue: () => void }) {
  const { items, subtotal, shipping, total, mode, closeCart } = useStore();

  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-8 pb-16 text-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-brand-pink/25 blur-2xl" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full glass text-brand-pink">
            <IceCreamCone size={34} strokeWidth={1.4} />
          </span>
        </div>
        <p className="mt-6 font-display text-3xl text-cream">Tu pedido está vacío</p>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-mist">
          Elegí un formato y tus gustos favoritos. Lo armamos en un minuto.
        </p>
        <button
          type="button"
          onClick={() => {
            closeCart();
            window.setTimeout(() => scrollToId("carta"), 250);
          }}
          className="mt-7 h-12 rounded-full bg-cream px-7 text-sm font-bold text-ink transition hover:bg-brand-pink hover:text-white"
        >
          Explorar la carta
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4 sm:px-6">
        <ul className="flex flex-col gap-2.5">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <CartRow key={item.key} item={item} />
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <div
        className="shrink-0 border-t border-white/[0.07] bg-ink-2/95 px-5 pt-4 backdrop-blur sm:px-6"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <Summary subtotal={subtotal} shipping={shipping} total={total} delivery={mode === "delivery"} />
        <button
          type="button"
          onClick={onContinue}
          className="mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-brand-pink py-3.5 text-[0.9rem] font-bold text-white shadow-[0_10px_30px_-10px_rgba(233,91,145,0.8)] transition hover:brightness-110 active:scale-[0.98]"
        >
          <ShoppingBag size={17} /> Continuar con el pedido
        </button>
      </div>
    </>
  );
}

function CartRow({ item }: { item: CartItem }) {
  const { setQty, removeItem, toast } = useStore();
  const [confirming, setConfirming] = useState(false);
  const names = flavorNames(item.flavors);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, height: 0, marginTop: 0, transition: { duration: 0.25 } }}
      className="overflow-hidden rounded-2xl glass"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display text-[1.45rem] font-semibold leading-tight text-cream">{item.name}</p>
            <p className="text-[0.75rem] text-mist">{formatPrice(item.unitPrice)} c/u</p>
          </div>
          <p className="shrink-0 font-display text-xl font-semibold tabular-nums text-gold">{formatPrice(lineTotal(item))}</p>
        </div>

        {names.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {names.map((n) => (
              <span key={n} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[0.72rem] text-cream/85">
                {n}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3.5 flex items-center justify-between">
          <div className="flex items-center rounded-full border border-white/10">
            <button
              type="button"
              onClick={() => (item.qty <= 1 ? setConfirming(true) : setQty(item.key, item.qty - 1))}
              className="flex h-9 w-9 items-center justify-center text-cream"
              aria-label="Restar uno"
            >
              <Minus size={15} />
            </button>
            <span className="w-6 text-center text-sm font-semibold tabular-nums">{item.qty}</span>
            <button
              type="button"
              onClick={() => setQty(item.key, item.qty + 1)}
              className="flex h-9 w-9 items-center justify-center text-cream"
              aria-label="Sumar uno"
            >
              <Plus size={15} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[0.75rem] text-mist transition hover:bg-brand-pink/10 hover:text-brand-pink"
          >
            <Trash2 size={15} /> Eliminar
          </button>
        </div>
      </div>

      <AnimatePresence>
        {confirming && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-brand-pink/25 bg-brand-pink/[0.08]"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <p className="text-[0.8rem] font-medium text-cream">¿Eliminar este producto?</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="h-9 rounded-full border border-white/15 px-3.5 text-[0.75rem] font-semibold text-cream"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    removeItem(item.key);
                    toast({ message: `${item.name} eliminado del pedido` });
                  }}
                  className="h-9 rounded-full bg-brand-pink px-3.5 text-[0.75rem] font-bold text-white"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

function Summary({
  subtotal,
  shipping,
  total,
  delivery: isDelivery,
}: {
  subtotal: number;
  shipping: number;
  total: number;
  delivery: boolean;
}) {
  const missing = delivery.freeFrom > 0 ? delivery.freeFrom - subtotal : 0;
  return (
    <div className="space-y-1.5 text-sm">
      <div className="flex justify-between text-mist">
        <span>Subtotal</span>
        <span className="tabular-nums text-cream">{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between text-mist">
        <span>{isDelivery ? "Envío" : "Retiro por el local"}</span>
        <span className="tabular-nums text-cream">
          {!isDelivery || shipping === 0 ? "Sin cargo" : formatPrice(shipping)}
        </span>
      </div>
      {isDelivery && missing > 0 && (
        <p className="text-[0.72rem] text-gold/90">
          Te faltan {formatPrice(missing)} para el envío sin cargo.
        </p>
      )}
      <div className="flex items-end justify-between pt-1.5">
        <span className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-cream">Total</span>
        <span className="font-display text-[2rem] font-semibold leading-none tabular-nums text-cream">
          {formatPrice(total)}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Paso 2: datos de entrega                                           */
/* ------------------------------------------------------------------ */

function CheckoutStep({ onSent }: { onSent: () => void }) {
  const { items, subtotal, shipping, total, mode, setMode, customer, setCustomer } = useStore();
  const [errors, setErrors] = useState<CustomerErrors>({});
  const [showPreview, setShowPreview] = useState(false);
  const message = buildWhatsAppMessage(items, customer, mode);

  const update = (field: keyof CustomerData, value: string) => {
    setCustomer({ ...customer, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const submit = () => {
    const errs = validateCustomer(customer, mode);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    window.open(whatsappUrl(business.whatsapp, message), "_blank", "noopener,noreferrer");
    onSent();
  };

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 sm:px-6">
        {/* Modalidad */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-white/[0.03] p-1.5 ring-1 ring-white/[0.06]">
          {(
            [
              { id: "delivery", label: "Delivery", hint: delivery.eta, icon: Bike },
              { id: "pickup", label: "Retiro por el local", hint: "Sin cargo", icon: Store },
            ] as const
          ).map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                aria-pressed={active}
                className={`relative flex flex-col items-center gap-1 rounded-xl px-2 py-3 text-center transition ${
                  active ? "text-ink" : "text-mist hover:text-cream"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mode-pill"
                    className="absolute inset-0 rounded-xl bg-cream"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <m.icon size={18} className="relative" />
                <span className="relative text-[0.8rem] font-bold leading-tight">{m.label}</span>
                <span className={`relative text-[0.68rem] ${active ? "text-ink/60" : "text-mist/70"}`}>{m.hint}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3.5">
          <Field id="name" label="Nombre y apellido" error={errors.name}>
            <input
              id="field-name"
              className="field"
              value={customer.name}
              onChange={(e) => update("name", e.target.value)}
              autoComplete="name"
              placeholder="Ej: Sofía Martínez"
              aria-invalid={!!errors.name}
            />
          </Field>
          <Field id="whatsapp" label="Número de WhatsApp" error={errors.whatsapp}>
            <input
              id="field-whatsapp"
              className="field"
              value={customer.whatsapp}
              onChange={(e) => update("whatsapp", e.target.value)}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Ej: 11 2345 6789"
              aria-invalid={!!errors.whatsapp}
            />
          </Field>

          <AnimatePresence initial={false}>
            {mode === "delivery" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="grid gap-3.5">
                  <Field id="address" label="Dirección de entrega" error={errors.address}>
                    <input
                      id="field-address"
                      className="field"
                      value={customer.address}
                      onChange={(e) => update("address", e.target.value)}
                      autoComplete="street-address"
                      placeholder="Calle y número"
                      aria-invalid={!!errors.address}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field id="apartment" label="Piso / depto" optional>
                      <input
                        id="field-apartment"
                        className="field"
                        value={customer.apartment}
                        onChange={(e) => update("apartment", e.target.value)}
                        placeholder="Ej: 3° B"
                      />
                    </Field>
                    <Field id="betweenStreets" label="Entre calles" optional>
                      <input
                        id="field-betweenStreets"
                        className="field"
                        value={customer.betweenStreets}
                        onChange={(e) => update("betweenStreets", e.target.value)}
                        placeholder="Opcional"
                      />
                    </Field>
                  </div>
                  <Field id="reference" label="Referencias para el repartidor" optional>
                    <input
                      id="field-reference"
                      className="field"
                      value={customer.reference}
                      onChange={(e) => update("reference", e.target.value)}
                      placeholder="Ej: portón negro, tocar timbre 2"
                    />
                  </Field>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Field id="notes" label="Observaciones del pedido" optional>
            <textarea
              id="field-notes"
              className="field min-h-[84px] resize-none"
              value={customer.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Ej: sin cucharitas, cambio de $20.000…"
            />
          </Field>
        </div>

        {/* Resumen */}
        <div className="mt-6 rounded-2xl glass p-4">
          <p className="eyebrow mb-3">Resumen</p>
          <ul className="mb-4 space-y-2.5 text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-3">
                <span className="min-w-0 text-cream/90">
                  {i.qty} x {i.name}
                  {i.flavors.length > 0 && (
                    <span className="block truncate text-[0.72rem] text-mist">{flavorNames(i.flavors).join(", ")}</span>
                  )}
                </span>
                <span className="shrink-0 tabular-nums text-cream">{formatPrice(lineTotal(i))}</span>
              </li>
            ))}
          </ul>
          <div className="gold-rule mb-3" />
          <Summary subtotal={subtotal} shipping={shipping} total={total} delivery={mode === "delivery"} />
        </div>

        {/* Vista previa del mensaje */}
        <button
          type="button"
          onClick={() => setShowPreview((v) => !v)}
          className="mt-4 flex w-full items-center justify-between rounded-2xl border border-white/[0.07] px-4 py-3 text-left text-[0.8rem] text-mist transition hover:text-cream"
          aria-expanded={showPreview}
        >
          Ver el mensaje que se va a enviar
          <ChevronDown size={16} className={`transition-transform ${showPreview ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {showPreview && (
            <motion.pre
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-2 overflow-hidden whitespace-pre-wrap break-words rounded-2xl bg-[#0b1410] p-4 font-sans text-[0.78rem] leading-relaxed text-[#d9f5e3] ring-1 ring-wa/20"
            >
              {message}
            </motion.pre>
          )}
        </AnimatePresence>
      </div>

      <div
        className="shrink-0 border-t border-white/[0.07] bg-ink-2/95 px-5 pt-4 backdrop-blur sm:px-6"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <button
          type="button"
          onClick={submit}
          className="flex w-full items-center justify-center gap-2.5 rounded-full bg-wa py-4 text-[0.85rem] font-extrabold uppercase tracking-[0.08em] text-[#062b14] shadow-[0_12px_32px_-12px_rgba(37,211,102,0.8)] transition hover:brightness-105 active:scale-[0.98]"
        >
          <WhatsAppIcon size={20} /> Confirmar pedido por WhatsApp
        </button>
        <p className="mt-2.5 text-center text-[0.7rem] leading-snug text-mist">
          Se abre WhatsApp con tu pedido listo. El pedido se confirma cuando envíes el mensaje.
        </p>
      </div>
    </>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`field-${id}`} className="mb-1.5 flex items-center justify-between text-[0.78rem] font-semibold text-cream/90">
        {label}
        {optional && <span className="font-normal text-mist/70">Opcional</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-[0.75rem] text-[#f7a3c3]">{error}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Paso 3: enviado a WhatsApp                                         */
/* ------------------------------------------------------------------ */

function SentStep({ onBack }: { onBack: () => void }) {
  const { items, customer, mode, clearCart, closeCart } = useStore();
  const message = buildWhatsAppMessage(items, customer, mode);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-7 pb-12 text-center">
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-wa/15 text-wa ring-1 ring-wa/30"
      >
        <CheckCircle2 size={38} strokeWidth={1.5} />
      </motion.span>
      <p className="mt-6 font-display text-[2rem] leading-tight text-cream">Abrimos WhatsApp con tu pedido</p>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">
        Tu pedido se confirma cuando envíes el mensaje. {business.name} te va a responder por ahí con la confirmación.
      </p>

      <div className="mt-8 flex w-full max-w-xs flex-col gap-2.5">
        {items.length > 0 && (
          <a
            href={whatsappUrl(business.whatsapp, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-wa text-sm font-bold text-[#062b14]"
          >
            <WhatsAppIcon size={18} /> Volver a abrir WhatsApp
          </a>
        )}
        <button
          type="button"
          onClick={() => {
            clearCart();
            onBack();
            closeCart();
          }}
          className="h-12 rounded-full border border-white/15 text-sm font-semibold text-cream transition hover:bg-white/[0.05]"
        >
          Ya lo envié · Vaciar carrito
        </button>
        <button type="button" onClick={onBack} className="h-10 text-[0.8rem] text-mist hover:text-cream">
          Volver al pedido
        </button>
      </div>
    </div>
  );
}
