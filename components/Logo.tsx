import { business } from "@/data/config";

/** Logo de la marca. Para usar el logo real, reemplazá /public/logo.svg. */
export function Logo({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={business.logo}
      alt={`Logo de ${business.name}`}
      width={size}
      height={size}
      className={`select-none ${className}`}
      draggable={false}
    />
  );
}
