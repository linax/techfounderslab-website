"use client";

import Link from "next/link";
import { useState } from "react";
import { MenuIcon } from "./icons";

const links = [
  ["Videos", "/videos"], ["Newsletter", "/newsletter"], ["Sobre mí", "/sobre-mi"], ["Talleres", "/talleres"], ["Colaboraciones", "/colaboraciones"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
    <div className="container-page flex h-18 items-center justify-between">
      <Link href="/" className="flex items-center gap-2 tracking-[-.03em]" aria-label="TechFoundersLab, inicio">
        <span className="grid h-8 w-8 place-items-center bg-ink text-sm text-white">TF</span>
        <span>TechFounders<span className="text-signal">Lab</span></span>
      </Link>
      <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Navegación principal">
        {links.map(([label, href]) => <Link key={href} className="hover:text-signal-text" href={href}>{label}</Link>)}
      </nav>
      <button onClick={() => setOpen(!open)} className="p-2 md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Cerrar menú" : "Abrir menú"}><MenuIcon open={open} /></button>
    </div>
    {open && <nav id="mobile-nav" className="container-page grid gap-1 border-t border-ink/10 py-4 md:hidden" aria-label="Navegación móvil">
      {links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} className="px-3 py-3 hover:bg-paper" href={href}>{label}</Link>)}
    </nav>}
  </header>;
}
