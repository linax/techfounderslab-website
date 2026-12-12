import type { Metadata } from "next";
import { CollaborationForm } from "@/components/collaboration-form";
import { PageHero } from "@/components/page-hero";

const title = "Colaboraciones";
const description = "Propuestas de patrocinio, entrevistas, eventos y contenido conjunto con TechFoundersLab, para marcas, comunidades y medios que quieran conectar con profesionales de tecnología.";

export const metadata: Metadata = { title, description };

export default function CollaborationsPage() {
  return <>
    <PageHero eyebrow="Colaboraciones" title="Creemos conversaciones que aporten algo." text="Para marcas, comunidades, eventos, medios y creadores que quieran conectar con profesionales tecnológicos interesados en IA, innovación y emprendimiento." />
    <section className="py-20 sm:py-28"><div className="container-page grid gap-14 lg:grid-cols-[.9fr_1.1fr]"><div><p className="eyebrow text-signal-text">Formatos</p><h2 className="mt-4 text-4xl font-light tracking-tight">Distintas formas de construir juntos.</h2><div className="mt-8 grid">{["Patrocinios editoriales con transparencia", "Entrevistas y conversaciones", "Participación en eventos y podcasts", "Contenido conjunto con otros creadores"].map((item, index) => <div key={item} className="flex gap-4 border-t border-ink/15 py-5"><span className="font-mono text-sm text-signal-text">0{index + 1}</span><p>{item}</p></div>)}</div><div className="mt-10 border-t border-ink/15 bg-paper p-6"><h3>Media kit</h3><p className="mt-2 text-sm leading-6 text-ink/70">Se publicará cuando existan estadísticas verificadas y materiales definitivos. No mostramos cifras ni colaboraciones ficticias.</p></div></div><CollaborationForm /></div></section>
  </>;
}
