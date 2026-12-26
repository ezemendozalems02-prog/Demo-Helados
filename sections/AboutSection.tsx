"use client";

import { Award, Leaf, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SmartImage } from "@/components/SmartImage";
import { PHOTOS, business, flavors } from "@/data/config";

const pillars = [
  { icon: Sparkles, title: "Elaboración artesanal", text: "Producción propia, en pequeñas tandas." },
  { icon: Leaf, title: "Ingredientes elegidos", text: "Fruta de estación y materias primas nobles." },
  { icon: Award, title: "Hecho cada día", text: "Sabores frescos, texturas perfectas." },
];

export function AboutSection() {
  return (
    <section id="nosotros" className="relative overflow-hidden py-14 sm:py-28">
      <div className="ambient left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 bg-choco" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        {/* Composición editorial */}
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2.2rem] border border-gold/25" />
            <SmartImage
              image={PHOTOS.about}
              alt={`Helado artesanal servido en ${business.name}`}
              width={900}
              ratio={1.2}
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="aspect-[5/6] rounded-[1.8rem]"
            />
            <div className="absolute -bottom-8 -right-3 w-[44%] overflow-hidden rounded-[1.3rem] border-4 border-ink shadow-2xl sm:-right-8">
              <SmartImage
                image={PHOTOS.aboutDetail}
                alt="Detalle de helado cremoso"
                width={500}
                ratio={1}
                sizes="40vw"
                className="aspect-square"
              />
            </div>
            <div className="absolute -left-3 top-8 rounded-2xl glass px-4 py-3 sm:-left-8">
              <p className="font-display text-3xl font-semibold leading-none text-gold">{flavors.length}</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-mist">sabores</p>
            </div>
          </div>
        </Reveal>

        {/* Texto */}
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              Sobre nosotros
            </p>
            <h2 className="mt-5 font-display text-[2.8rem] font-medium uppercase leading-[0.98] tracking-tight text-cream sm:text-6xl">
              Mucho más
              <br />
              <span className="italic normal-case text-gradient">que un helado.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-cream/80">
              En {business.name} creemos que los mejores momentos también tienen sabor. Seleccionamos sabores,
              combinamos texturas y creamos experiencias para que cada cucharada sea especial.
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.15 + i * 0.07}>
                <div className="flex h-full gap-3 rounded-2xl glass p-4 xl:flex-col">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/12 text-gold">
                    <p.icon size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cream">{p.title}</p>
                    <p className="mt-0.5 text-[0.8rem] leading-relaxed text-mist">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
