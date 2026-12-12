import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMotif } from "./brand-motif";

export type HeroFact = { label: string; value: string };

export function WorkshopHero({ eyebrow, title, text, facts, back }: { eyebrow: string; title: string; text: string; facts: HeroFact[]; back?: { href: string; label: string } }) {
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="container-page relative pb-12 pt-16 sm:pb-16 sm:pt-24">
        <BrandMotif variant="workshops" className="mb-6 sm:absolute sm:right-0 sm:top-12 sm:mb-0" />
        {back && <Link href={back.href} className="mb-10 inline-block text-sm text-white/60 hover:text-white">← {back.label}</Link>}
        <p className="eyebrow text-signal">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-balance text-4xl font-light leading-[1.05] tracking-[-.03em] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{text}</p>
        <dl className="mt-14 grid gap-x-10 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="eyebrow text-signal">{fact.label}</dt>
              <dd className="mt-2 leading-6 text-white/85">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function WorkshopSection({ label, title, tone = "white", children }: { label: string; title?: string; tone?: "white" | "paper"; children: ReactNode }) {
  return (
    <section className={`py-16 sm:py-24 ${tone === "paper" ? "bg-paper" : ""}`}>
      <div className="container-page grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <p className="eyebrow text-signal-text lg:pt-2">{label}</p>
        <div>
          {title && <h2 className="max-w-3xl text-balance text-3xl font-light leading-tight tracking-[-.03em] sm:text-4xl">{title}</h2>}
          <div className={title ? "mt-10" : ""}>{children}</div>
        </div>
      </div>
    </section>
  );
}
