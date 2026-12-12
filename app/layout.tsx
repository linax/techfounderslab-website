import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://techfounderslab.example"),
  title: { default: "TechFoundersLab — Del código a la creación de oportunidades", template: "%s | TechFoundersLab" },
  description: "IA, futuro del desarrollo de software, innovación y el camino de Dev a Founder con Carolina Lagos.",
  openGraph: { type: "website", locale: "es_CL", siteName: "TechFoundersLab" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className={`${spaceGrotesk.variable} ${spaceMono.variable}`}><body className="bg-white font-sans text-ink"><a href="#contenido" className="sr-only z-[100] bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Saltar al contenido</a><Header /><main id="contenido">{children}</main><Footer /></body></html>;
}
