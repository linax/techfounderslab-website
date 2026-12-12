import Link from "next/link";
import Image from "next/image";
import { Arrow, Play } from "@/components/icons";
import { BrandMotif } from "@/components/brand-motif";
import { NewsletterForm } from "@/components/newsletter-form";
import { VideoCard } from "@/components/video-card";
import { themes } from "@/content/site";
import { getYouTubeVideos } from "@/lib/youtube";

export default async function Home() {
  const videos = await getYouTubeVideos();
  return <>
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="container-page relative grid min-h-[760px] items-center gap-14 py-20 lg:grid-cols-[1.35fr_.65fr]">
        <div>
          <BrandMotif variant="home" className="mb-8" />
          <p className="eyebrow text-signal">Tecnología · IA · Emprendimiento</p>
          <h1 className="display mt-6 max-w-5xl text-balance">Tu carrera de tecnología va más allá del <span className="text-signal">código.</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">Exploramos cómo la inteligencia artificial está transformando nuestra profesión y cómo convertir nuestras habilidades tecnológicas en nuevas oportunidades, productos y negocios.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link className="inline-flex min-h-13 items-center justify-center gap-2 bg-signal px-6 text-ink" href="/videos"><Play className="h-5 w-5" /> Explorar videos</Link>
            <Link className="inline-flex min-h-13 items-center justify-center border border-white/20 px-6 hover:bg-white/10" href="/newsletter">Suscribirme a la newsletter</Link>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink">
            <Image src="/images/clagos.jpeg" alt="Carolina Lagos, ingeniera de software y creadora de TechFoundersLab" fill priority sizes="34vw" className="object-cover" />
          </div>
          <p className="eyebrow mt-5 text-signal">Carolina Lagos</p>
          <p className="mt-2 text-2xl font-light leading-tight">Ing. de Software · Mg. en innovación<br />Creadora de TechFoundersLab</p>
        </div>
      </div>
    </section>

    <section className="py-24 sm:py-32"><div className="container-page"><div className="grid gap-8 lg:grid-cols-2"><div><p className="eyebrow text-signal-text">Lo que estamos mirando</p><h2 className="section-title mt-4 text-balance">Tres conversaciones que ya están cambiando nuestra profesión.</h2></div><p className="max-w-xl self-end text-lg leading-8 text-ink/70">Sin futurismo vacío. Analizamos el cambio desde la práctica: qué aprender, qué cuestionar y qué oportunidades vale la pena explorar.</p></div><div className="mt-14 grid gap-5 md:grid-cols-3">{themes.map((theme) => <Link href={theme.href} key={theme.number} className="group flex min-h-72 flex-col border-t border-ink/15 pt-7"><span className="font-mono text-sm text-signal-text">/{theme.number}</span><h3 className="mt-14 text-2xl font-light tracking-tight">{theme.title}</h3><p className="mt-4 leading-7 text-ink/70">{theme.text}</p><Arrow className="mt-auto h-6 w-6" /></Link>)}</div></div></section>

    <section className="bg-paper py-24 sm:py-32"><div className="container-page"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="eyebrow text-signal-text">Videos destacados</p><h2 className="section-title mt-4">Ideas que vale la pena explorar.</h2></div><Link className="inline-flex items-center gap-2 text-signal-text" href="/videos">Ver biblioteca <Arrow className="h-5 w-5" /></Link></div>{videos.length ? <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{videos.slice(0, 6).map((video, index) => <VideoCard key={video.id} video={video} priority={index < 3} />)}</div> : <div className="mt-12 grid min-h-96 place-items-center border border-dashed border-ink/20 bg-white p-8 text-center"><div className="max-w-lg"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-signal text-ink"><Play className="h-7 w-7" /></div><h3 className="mt-6 text-2xl font-light">No pudimos cargar los videos</h3><p className="mt-3 leading-7 text-ink/70">Puedes visitar el canal directamente mientras recuperamos la conexión con YouTube.</p><a href="https://www.youtube.com/@TechFoundersLab" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-signal-text">Ir al canal <Arrow className="h-5 w-5" /></a></div></div>}</div></section>

    <section className="bg-ink py-24 text-white sm:py-28"><div className="container-page grid gap-10 lg:grid-cols-[.9fr_1.1fr]"><div><p className="eyebrow text-signal">Newsletter quincenal</p><h2 className="section-title mt-4 text-balance">Ideas para ir más allá del código.</h2></div><div><p className="max-w-xl text-lg leading-8 text-white">Una newsletter sobre IA, el futuro de los developers y el camino de crear productos y negocios propios. Reflexiones, experiencias y herramientas que no siempre caben en un video.</p><NewsletterForm dark /></div></div></section>

    <section className="py-24 sm:py-32"><div className="container-page grid gap-12 lg:grid-cols-2 lg:items-start"><div><div className="relative aspect-[4/3] overflow-hidden bg-ink"><Image src="/images/clagos.jpeg" alt="Carolina Lagos, creadora de TechFoundersLab" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div><p className="eyebrow mt-5 text-signal-text">La persona detrás del laboratorio</p></div><div><p className="eyebrow text-signal-text">Sobre la creadora</p><h2 className="section-title mt-4">Carolina Lagos</h2><p className="mt-7 text-lg leading-8 text-ink/70">Ingeniera de software, emprendedora y creadora de TechFoundersLab. Este espacio reúne su experiencia en desarrollo, innovación y creación de productos con los aprendizajes —incluidos los incómodos— que deja emprender en el mundo real.</p><Link className="mt-8 inline-flex items-center gap-2 text-signal-text" href="/sobre-mi">Conocer la historia <Arrow className="h-5 w-5" /></Link></div></div></section>

    <section className="py-24"><div className="container-page bg-ink px-7 py-14 text-white sm:px-14"><div className="grid gap-9 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="eyebrow text-signal">Colaboremos</p><h2 className="mt-4 max-w-3xl text-balance text-4xl font-light tracking-tight sm:text-5xl">¿Tu marca, comunidad o evento quiere conversar con profesionales tecnológicos?</h2><p className="mt-5 max-w-2xl leading-7 text-white/70">Exploremos entrevistas, podcasts, eventos, patrocinios o colaboraciones editoriales con sentido.</p></div><Link className="inline-flex min-h-13 items-center justify-center gap-2 bg-signal px-6 text-ink" href="/colaboraciones">Proponer una colaboración <Arrow className="h-5 w-5" /></Link></div></div></section>
  </>;
}
