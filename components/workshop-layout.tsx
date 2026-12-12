import Link from "next/link";
import type { ReactNode } from "react";

export type HeroFact = { label: string; value: string };

export function WorkshopHero({ eyebrow, title, text, facts, back }: { eyebrow: string; title: string; text: string; facts: HeroFact[]; back?: { href: string; label: string } }) {
  return <section className="bg-[#101827] text-white">
    <div className="container-page pb-12 pt-16 sm:pb-16 sm:pt-24">
      {back && <Link href={back.href} className="mb-10 inline-block text-sm font-bold text-slate-400 hover:text-white">← {back.label}</Link>}
      <p className="eyebrow text-teal-400!">{eyebrow}</p>
      <h1 className="mt-5 max-w-4xl text-balance text-4xl font-black leading-[1.02] tracking-[-.045em] sm:text-6xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{text}</p>
      <dl className="mt-14 grid gap-x-10 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-3">
        {facts.map((fact) => <div key={fact.label}><dt className="text-xs font-bold uppercase tracking-widest text-slate-400">{fact.label}</dt><dd className="mt-2 leading-6 text-slate-200">{fact.value}</dd></div>)}
      </dl>
    </div>
  </section>;
}

export function WorkshopSection({ label, title, tone = "white", children }: { label: string; title?: string; tone?: "white" | "paper"; children: ReactNode }) {
  return <section className={`py-16 sm:py-24 ${tone === "paper" ? "bg-[#f4f6f8]" : ""}`}>
    <div className="container-page grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-16">
      <p className="eyebrow lg:pt-2">{label}</p>
      <div>
        {title && <h2 className="max-w-3xl text-balance text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl">{title}</h2>}
        <div className={title ? "mt-10" : ""}>{children}</div>
      </div>
    </div>
  </section>;
}
