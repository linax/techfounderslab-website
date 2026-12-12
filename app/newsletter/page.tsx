import type { Metadata } from "next";
import { Arrow } from "@/components/icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { getLatestNewsletterPosts } from "@/lib/newsletter";

export const metadata: Metadata = { title: "Newsletter", description: "Newsletter quincenal sobre IA, developers y creación de productos." };

const dateFormatter = new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric" });

export default async function NewsletterPage() {
  const posts = await getLatestNewsletterPosts(3);
  return <>
<section className="relative overflow-hidden bg-[#101827] py-16 text-white sm:py-24 lg:py-28">
    <div className="grid-lines absolute inset-0 opacity-50" />
    <div className="container-page relative grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div>
            <p className="eyebrow text-teal-400!">Newsletter TechFoundersLab</p>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-black leading-[.98] tracking-[-.055em] sm:text-6xl">Una pausa para pensar más allá del código.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Cada quince días: una idea de fondo, aprendizajes prácticos y herramientas para navegar la transformación tecnológica con criterio.</p>
        </div>
        <div className="rounded-3xl bg-white p-6 text-[#101827] shadow-2xl sm:p-9">
            <p className="eyebrow">Quincenal</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Recíbelo en tu correo.</h2>
            <p className="mt-4 leading-7 text-slate-600">Ideas, aprendizajes y herramientas sobre IA, tecnología y creación de productos, directo en tu correo.</p>
            <NewsletterForm />
        </div>
    </div>
</section>
{posts.length > 0 && <section className="border-b border-slate-200 bg-[#f4f6f8] py-16 sm:py-20">
    <div className="container-page">
        <p className="eyebrow">Archivo</p>
        <h2 className="mt-4 text-4xl font-black tracking-tight">Las últimas ediciones.</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => <li key={post.id}>
                <article className="card-lift h-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <a href={post.url} target="_blank" rel="noreferrer" className="group flex h-full flex-col">
                        {post.thumbnailUrl && <img src={post.thumbnailUrl} alt="" className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02]" />}
                        <div className="flex flex-1 flex-col p-6">
                            <time className="text-xs font-bold uppercase tracking-wider text-blue-600" dateTime={post.publishedAt}>{dateFormatter.format(new Date(post.publishedAt))}</time>
                            <h3 className="mt-2 text-xl font-black leading-7 tracking-tight">{post.title}</h3>
                            {post.subtitle && <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{post.subtitle}</p>}
                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600">Leer edición <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                        </div>
                    </a>
                </article>
            </li>)}
        </ol>
    </div>
</section>}
<section className="py-20 sm:py-28">
    <div className="container-page grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <div>
            <p className="eyebrow">Qué encontrarás</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Menos ruido. Más preguntas útiles.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">{[["01","IA y profesión","Qué cambia de verdad en el trabajo de quienes construimos software."],["02","De Dev a Founder","Cómo evaluar si una idea merece tiempo, conversaciones y experimentos."],["03","Construcción práctica","Herramientas, prototipos y decisiones para crear valor, no solo demos."]].map(([n,t,d]) => <div key={n} className="border-t-2 border-blue-600 pt-5"><span className="font-mono text-xs text-blue-600">/{n}</span><h3 className="mt-4 text-lg font-black">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{d}</p></div>)}</div>
    </div>
</section></>; }
