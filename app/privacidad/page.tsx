import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Privacidad" };
export default function PrivacyPage() {
  return <>
    <PageHero eyebrow="Legal" title="Política de privacidad" text="Cómo se tratan los datos que envías a TechFoundersLab." />
    <section className="py-20">
      <article className="container-page max-w-3xl">
        <div className="space-y-6 leading-7 text-ink/80">
          <p>Esta página es una plantilla informativa pendiente de revisión legal antes del lanzamiento público.</p>
          <h2 className="text-2xl font-light text-ink">Datos que recopilamos</h2>
          <p>Al suscribirte a la newsletter, enviamos tu dirección de correo electrónico a Beehiiv para gestionar la suscripción y enviarte las ediciones. La solicitud se procesa mediante la API de Beehiiv y la configuración de doble opt-in de la publicación determina si debes confirmar la suscripción por correo. El sitio no almacena el email.</p>
          <p>Si envías una propuesta de colaboración, recopilamos tu nombre, correo electrónico, organización o proyecto, propuesta y consentimiento. El sitio envía estos datos a Supabase para gestionar y responder la solicitud.</p>
          <p>Si solicitas un taller o una charla, recopilamos tu nombre, correo electrónico, organización, el tema, el formato, la modalidad, el tipo de público y tu consentimiento. El sitio envía estos datos a Supabase para preparar una propuesta y responder la solicitud.</p>
          <p>Antes del lanzamiento, completa esta política con la identidad y datos de contacto del responsable, la base legal, los plazos de conservación, la información de transferencias internacionales y el canal para ejercer tus derechos.</p>
          <h2 className="text-2xl font-light text-ink">Tus derechos</h2>
          <p>Para ejercer tus derechos de acceso, rectificación, eliminación y demás derechos aplicables, se añadirá antes del lanzamiento un canal de contacto del responsable.</p>
          <h2 className="text-2xl font-light text-ink">Analítica y cookies</h2>
          <p>No se ha configurado analítica ni cookies no esenciales. Cualquier integración futura respetará los requisitos de consentimiento aplicables.</p>
        </div>
      </article>
    </section>
  </>;
}
