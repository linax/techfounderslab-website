import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { books } from "@/content/site";
import { NewsletterForm } from "@/components/newsletter-form";

export const metadata: Metadata = { title: "Libros", description: "Libros de Carolina Lagos sobre innovación, experimentación y creación de productos." };
export default function BooksPage() {
  return <>
    <PageHero eyebrow="Catálogo editorial" title="Libros para convertir ideas en experimentos." text="Aprendizajes prácticos, preguntas incómodas y marcos para avanzar con evidencia, sin romantizar el emprendimiento." />
    <section className="py-20 sm:py-28">
      <div className="container-page">
        {books.map(book => (
          <article key={book.slug} className="grid gap-10 border-t border-ink/15 py-10 lg:grid-cols-[.65fr_1.35fr]">
            <div className="grid aspect-[4/5] place-items-center bg-ink p-8 text-center text-white">
              <div>
                <p className="eyebrow text-signal">Próximamente</p>
                <p className="mt-8 text-3xl font-light tracking-tight">Atrévete a experimentar</p>
                <p className="mt-8 text-xs text-white/50">Carolina Lagos</p>
              </div>
            </div>
            <div className="self-center">
              <span className="eyebrow text-signal-text">Título de trabajo · Próximamente</span>
              <h2 className="mt-6 text-4xl font-light leading-tight tracking-tight">{book.title}</h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">{book.description}</p>
              <p className="mt-5 leading-7 text-ink/70">La portada, sinopsis final, capítulo de muestra y enlace de compra se publicarán cuando estén confirmados.</p>
              <NewsletterForm />
            </div>
          </article>
        ))}
      </div>
    </section>
  </>;
}
