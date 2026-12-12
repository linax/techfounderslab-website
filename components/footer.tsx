import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return <footer className="bg-ink py-14 text-white">
    <div className="container-page grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
      <div><div className="text-xl">TechFounders<span className="text-signal">Lab</span></div><p className="mt-3 max-w-sm text-sm leading-6 text-white/60">{site.tagline} Una plataforma editorial de Carolina Lagos.</p></div>
      <div><p className="eyebrow text-signal">Explora</p><div className="mt-4 grid gap-3 text-sm"><Link href="/videos">Videos</Link><Link href="/newsletter">Newsletter</Link></div></div>
      <div><p className="eyebrow text-signal">TechFoundersLab</p><div className="mt-4 grid gap-3 text-sm"><Link href="/sobre-mi">Sobre mí</Link><Link href="/talleres">Talleres</Link><Link href="/colaboraciones">Colaboraciones</Link><Link href="/privacidad">Privacidad</Link></div></div>
    </div>
    <div className="container-page mt-12 border-t border-white/10 pt-6 text-xs text-white/45">© {new Date().getFullYear()} TechFoundersLab. Contenido con criterio, sin promesas fáciles.</div>
  </footer>;
}
