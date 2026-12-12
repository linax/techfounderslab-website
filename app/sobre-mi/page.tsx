import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Sobre mí", description: "Conoce a Carolina Lagos, ingeniera de software, emprendedora y creadora de TechFoundersLab." };
export default function AboutPage() {
  return <>
    <PageHero motif="about" eyebrow="Carolina Lagos" title="Construir tecnología también es aprender a mirar problemas." text="Soy ingeniera de software, emprendedora y creadora de TechFoundersLab. Comparto lo que aprendo al cruzar código, innovación y creación de productos." />
    <section className="py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <aside className="h-fit">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink">
            <Image src="/images/clagos.jpeg" alt="Carolina Lagos, ingeniera de software, emprendedora y creadora de TechFoundersLab" fill priority sizes="(max-width: 1024px) 100vw, 35vw" className="object-cover" />
          </div>
          <p className="mt-5 text-2xl font-light">Carolina Lagos</p>
          <p className="mt-1 text-sm text-ink/70">Creadora de TechFoundersLab</p>
        </aside>
        <article className="max-w-3xl">
          <p className="eyebrow text-signal-text">La historia detrás del proyecto</p>
          <div className="mt-5 space-y-6 text-lg leading-8 text-ink/80">
            <p>Durante años, escribir software fue una forma poderosa de transformar ideas en sistemas reales. Sigue siéndolo. Pero la inteligencia artificial está cambiando qué significa crear tecnología y, con ello, las preguntas que debemos hacernos como developers.</p>
            <p>TechFoundersLab nace para explorar ese cambio sin exageraciones: cómo evoluciona nuestra profesión, qué capacidades ganan importancia y cuándo tiene sentido convertir una habilidad técnica en un producto, una oportunidad o un negocio propio.</p>
            <p>El emprendimiento aparece aquí como una posibilidad, no como una obligación ni como una promesa de libertad instantánea. Crear algo propio exige hablar con personas, validar supuestos, aprender de los errores y decidir con evidencia.</p>
            <p>Mi objetivo es documentar ese camino con honestidad: compartir herramientas, conversaciones y aprendizajes que ayuden a otros profesionales tecnológicos a ampliar su campo de acción.</p>
          </div>
          <blockquote className="mt-10 border-l-4 border-signal pl-6 text-2xl font-light leading-9 tracking-tight">“No se trata de dejar de ser developer. Se trata de ampliar lo que podemos hacer con lo que sabemos.”</blockquote>
          <Link href="/videos" className="mt-10 inline-flex items-center gap-2 text-signal-text">Explorar los temas <Arrow className="h-5 w-5" /></Link>
        </article>
      </div>
    </section>
  </>;
}
