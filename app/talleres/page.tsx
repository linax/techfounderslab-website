import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { workshopExperience, workshopFaq, workshopInstructor, workshopSteps, workshopTopics } from "@/content/talleres";

const title = "Talleres y charlas";
const description = "Talleres y charlas de Carolina Lagos sobre IA para desarrollar software, IA para MVPs y cómo pasar de una idea a un MVP, para universidades, empresas y programas de emprendimiento.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", locale: "es_CL", siteName: "TechFoundersLab", title: `${title} | TechFoundersLab`, description },
};

export default function WorkshopsPage() {
  return <>
    <PageHero eyebrow="Talleres" title="Talleres y charlas para usar IA con criterio." text="Para universidades, empresas y programas de emprendimiento que quieren que sus equipos entiendan qué hace la IA, cuándo usarla y cómo pasar de una idea a un producto." />

    <section className="py-20 sm:py-28"><div className="container-page"><p className="eyebrow">Temas</p><h2 className="section-title mt-4 text-balance">Tres temas, cada uno en formato charla o taller.</h2><div className="mt-12 grid gap-5 md:grid-cols-3">{workshopTopics.map((topic, index) => <Link key={topic.slug} href={`/talleres/${topic.slug}`} className="card-lift group flex min-h-72 flex-col rounded-2xl border border-slate-200 p-7"><span className="font-mono text-sm text-blue-600">/0{index + 1}</span><h3 className="mt-10 text-2xl font-black tracking-tight">{topic.title}</h3><p className="mt-4 leading-7 text-slate-600">{topic.summary}</p><span className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-blue-600">Ver el tema <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span></Link>)}</div></div></section>

    <section className="bg-[#f4f6f8] py-20 sm:py-28"><div className="container-page grid gap-12 lg:grid-cols-2"><div><p className="eyebrow">Experiencia</p><h2 className="section-title mt-4 text-balance">Dónde he compartido estos temas.</h2><ul className="mt-8 grid gap-3">{workshopExperience.map((item) => <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-slate-200 bg-white p-5"><span className="font-black">{item.name}</span><span className="text-sm text-slate-600">{item.detail}</span></li>)}</ul></div><div><p className="eyebrow">Quién imparte</p><h2 className="section-title mt-4">{workshopInstructor.name}</h2><p className="mt-7 text-lg leading-8 text-slate-600">{workshopInstructor.text}</p><Link className="mt-8 inline-flex items-center gap-2 font-bold text-blue-600" href="/sobre-mi">Conocer la historia <Arrow className="h-5 w-5" /></Link></div></div></section>

    <section className="py-20 sm:py-28"><div className="container-page"><p className="eyebrow">Cómo trabajamos</p><h2 className="section-title mt-4 text-balance">Del primer contacto al seguimiento.</h2><ol className="mt-12 grid gap-4 md:grid-cols-5">{workshopSteps.map((step, index) => <li key={step.title} className="rounded-2xl border border-slate-200 p-6"><span className="font-mono text-sm text-blue-600">0{index + 1}</span><h3 className="mt-4 font-black">{step.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p></li>)}</ol></div></section>

    <section className="bg-[#f4f6f8] py-20 sm:py-28"><div className="container-page grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Preguntas frecuentes</p><h2 className="section-title mt-4 text-balance">Lo que suelen preguntar las organizaciones.</h2></div><dl className="grid gap-4">{workshopFaq.map((item) => <div key={item.question} className="rounded-2xl border border-slate-200 bg-white p-6"><dt className="font-black">{item.question}</dt><dd className="mt-2 leading-7 text-slate-600">{item.answer}</dd></div>)}</dl></div></section>
  </>;
}
