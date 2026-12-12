import { BrandMotif, type MotifVariant } from "./brand-motif";

export function PageHero({ eyebrow, title, text, motif = "page" }: { eyebrow: string; title: string; text: string; motif?: MotifVariant }) {
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="container-page relative pb-16 pt-16 sm:pb-24 sm:pt-24">
        <BrandMotif variant={motif} className="mb-6 sm:absolute sm:right-0 sm:top-10 sm:mb-0" />
        <p className="eyebrow text-signal">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-balance text-4xl font-light leading-[1.05] tracking-[-.03em] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{text}</p>
      </div>
    </section>
  );
}
