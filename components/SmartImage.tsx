"use client";

import { useEffect, useRef, useState } from "react";
import { photoSrcSet, photoUrl } from "@/lib/format";

interface SmartImageProps {
  image: string;
  alt: string;
  /** ancho base de la imagen */
  width?: number;
  /** alto / ancho, para recortar en origen */
  ratio?: number;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/** Imagen con skeleton de carga y fade-in. */
export function SmartImage({
  image,
  alt,
  width = 800,
  ratio,
  sizes = "(max-width: 768px) 50vw, 25vw",
  className = "",
  imgClassName = "",
  priority = false,
}: SmartImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  const widths = [Math.round(width / 2), width, Math.round(width * 1.5)];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden="true" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={photoUrl(image, width, ratio ? Math.round(width * ratio) : undefined)}
        srcSet={photoSrcSet(image, widths, ratio)}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
