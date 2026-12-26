import { business } from "@/data/config";

export function DemoBadge({ className = "" }: { className?: string }) {
  if (!business.showDemoNotice) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/[0.07] px-3 py-1 text-[0.68rem] font-medium tracking-wide text-gold/90 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
      Precios de demostración
    </span>
  );
}
