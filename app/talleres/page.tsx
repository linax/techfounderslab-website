import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { WorkshopHero, WorkshopSection } from "@/components/workshop-layout";
import { workshopApproach, workshopExperience, workshopFaq, workshopInstructor, workshopSteps, workshopTopics } from "@/content/talleres";

const title = "Talleres y charlas";
const description = "Talleres y charlas de Carolina Lagos sobre IA para desarrollar software, IA para MVPs y cómo pasar de una idea a un MVP, para universidades, empresas y programas de emprendimiento.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", locale: "es_CL", siteName: "TechFoundersLab", title: `${title} | TechFoundersLab`, description },
};

export default function WorkshopsPage() {
  return <>
    <WorkshopHero
      eyebrow="Talleres y charlas"
      title="Prototipar con IA es fácil. Construir un producto con criterio, no."
      text="Talleres y charlas para universidades, empresas y programas de emprendimiento: qué hace la IA, cuándo usarla y cómo pasar de una idea a un producto, mirando el negocio con ojos de ingeniera y el desarrollo con ojos de negocio."
      facts={[
        { label: "Temas", value: "Tres, cada uno en charla o taller" },
        { label: "Modalidad", value: "Presencial u online" },
        { label: "Para", value: "Universidades, empresas y programas de emprendimiento" },
      ]}
    />

    <WorkshopSection label="Temas" title="Tres temas. Elige el que calza con tu grupo.">
      <ol className="border-b border-slate-200">{workshopTopics.map((topic, index) => <li key={topic.slug} className="border-t border-slate-200"><Link href={`/talleres/${topic.slug}`} className="group grid gap-x-10 gap-y-4 py-8 lg:grid-cols-[2.5rem_1.3fr_1fr] lg:py-10"><span className="font-mono text-sm text-slate-400">{index + 1}</span><div><h3 className="text-2xl font-black leading-tight tracking-tight group-hover:text-blue-700">{topic.title}</h3><p className="mt-3 leading-7 text-slate-600">{topic.summary}</p><span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700">Ver el tema y solicitarlo <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span></div><dl className="grid content-start gap-x-6 gap-y-4 text-sm leading-6 sm:grid-cols-2"><div className="sm:col-span-2"><dt className="font-bold">Para quién</dt><dd className="mt-1 text-slate-600">{topic.audience}</dd></div><div><dt className="font-bold">Charla</dt><dd className="mt-1 text-slate-600">{topic.talkDuration}</dd></div><div><dt className="font-bold">Taller</dt><dd className="mt-1 text-slate-600">{topic.workshopDuration}</dd></div></dl></Link></li>)}</ol>
    </WorkshopSection>

    <WorkshopSection label="Enfoque" title="Lo que no vas a escuchar: que la IA lo resuelve todo." tone="paper">
      <ul className="grid gap-8 md:grid-cols-3">{workshopApproach.map((item) => <li key={item.title} className="border-t-2 border-[#101827] pt-5"><h3 className="text-lg font-black leading-snug">{item.title}</h3><p className="mt-3 leading-7 text-slate-600">{item.text}</p></li>)}</ul>
    </WorkshopSection>

    <WorkshopSection label="Quién imparte" title={workshopInstructor.name}>
      <p className="max-w-3xl text-lg leading-8 text-slate-600">{workshopInstructor.text}</p>
      <Link className="mt-6 inline-flex items-center gap-2 font-bold text-blue-700" href="/sobre-mi">Conocer la historia <Arrow className="h-5 w-5" /></Link>
      <h3 className="mt-14 text-sm font-bold uppercase tracking-widest text-slate-500">Dónde he compartido estos temas</h3>
      <ul className="mt-4 border-b border-slate-200">{workshopExperience.map((item) => <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-slate-200 py-4"><span className="font-black">{item.name}</span><span className="text-slate-600">{item.detail}</span></li>)}</ul>
    </WorkshopSection>

    <WorkshopSection label="Cómo trabajamos" title="Del primer contacto al seguimiento." tone="paper">
      <ol className="border-b border-slate-300">{workshopSteps.map((step, index) => <li key={step.title} className="grid gap-x-8 gap-y-1 border-t border-slate-300 py-5 sm:grid-cols-[2.5rem_11rem_1fr]"><span className="font-mono text-sm text-slate-400">{index + 1}</span><h3 className="font-black">{step.title}</h3><p className="leading-7 text-slate-600">{step.text}</p></li>)}</ol>
    </WorkshopSection>

    <WorkshopSection label="Preguntas" title="Lo que suelen preguntar las organizaciones.">
      <dl className="border-b border-slate-200">{workshopFaq.map((item) => <div key={item.question} className="grid gap-x-10 gap-y-2 border-t border-slate-200 py-6 md:grid-cols-[1fr_1.4fr]"><dt className="font-black">{item.question}</dt><dd className="leading-7 text-slate-600">{item.answer}</dd></div>)}</dl>
    </WorkshopSection>
  </>;
}
