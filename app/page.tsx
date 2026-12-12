import Link from "next/link";
import Image from "next/image";
import { Play } from "@/components/icons";
import { BrandMotif } from "@/components/brand-motif";

export default function Home() {
  return <>
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="grid min-h-[760px] w-full lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,.65fr)]">
        <div className="flex flex-col justify-center py-20 pl-[max(1rem,calc((100vw-1180px)/2))] pr-8 lg:pr-14">
          <BrandMotif variant="home" className="mb-8" />
          <p className="eyebrow text-signal">Tecnología · IA · Emprendimiento</p>
          <h1 className="display mt-6 max-w-5xl text-balance">Tu carrera de tecnología va más allá del <span className="text-signal">código.</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">Exploramos cómo la inteligencia artificial está transformando nuestra profesión y cómo convertir nuestras habilidades tecnológicas en nuevas oportunidades, productos y negocios.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link className="inline-flex min-h-13 items-center justify-center gap-2 bg-signal px-6 text-ink" href="/videos"><Play className="h-5 w-5" /> Explorar videos</Link>
            <Link className="inline-flex min-h-13 items-center justify-center border border-white/20 px-6 hover:bg-white/10" href="/newsletter">Suscribirme a la newsletter</Link>
          </div>
        </div>
        <div className="relative hidden min-h-0 self-stretch lg:flex lg:flex-col">
          <div className="relative aspect-[5/4] w-full overflow-hidden bg-ink">
            <Image src="/images/clagos.jpeg" alt="Carolina Lagos, ingeniera de software y creadora de TechFoundersLab" fill priority sizes="34vw" className="object-cover object-[50%_72%]" />
          </div>
          <div className="shrink-0 bg-ink px-6 pb-8 pt-5">
            <p className="eyebrow text-signal">Carolina Lagos</p>
            <p className="mt-2 text-2xl font-light leading-tight">Ing. de Software · Mg. en innovación<br />Creadora de TechFoundersLab</p>
          </div>
          <div className="flex-1 bg-ink" aria-hidden />
        </div>
      </div>
    </section>
    <nav className="border-t border-ink/15 bg-paper" aria-label="Salidas de la portada">
      <div className="container-page flex flex-col sm:flex-row sm:flex-wrap">
        <Link className="inline-flex min-h-13 items-center py-3 pr-10 text-signal-text hover:underline" href="/talleres">Talleres</Link>
        <Link className="inline-flex min-h-13 items-center py-3 pr-10 text-signal-text hover:underline" href="/sobre-mi">Historia</Link>
        <Link className="inline-flex min-h-13 items-center py-3 text-signal-text hover:underline" href="/colaboraciones">Colaboraciones</Link>
      </div>
    </nav>
  </>;
}
