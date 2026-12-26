import { Reveal } from "@/components/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <Reveal className={`mb-9 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className={`eyebrow flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-gold/60" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-gold/60" />}
      </p>
      <h2 className="mt-4 text-balance font-display text-[2.1rem] leading-[1.05] font-medium tracking-tight text-cream sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-[0.9rem] sm:mt-4 sm:text-[0.95rem] leading-relaxed text-mist">{description}</p>}
    </Reveal>
  );
}
