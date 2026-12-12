"use client";

import { FormEvent, useState } from "react";
import { workshopAudienceOptions, workshopFormatOptions, workshopModalityOptions } from "@/content/talleres";

type Option = { value: string; label: string };

export function WorkshopRequestForm({ topicSlug, topicOptions }: { topicSlug: string; topicOptions: Option[] }) {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("/api/talleres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          organization: formData.get("organization"),
          topic: formData.get("topic"),
          format: formData.get("format"),
          modality: formData.get("modality"),
          audience: formData.get("audience"),
          consent: formData.get("consent") === "on",
        }),
      });
      const result: { error?: string } = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus(result.error ?? "No pudimos guardar tu solicitud. Inténtalo de nuevo.");
        return;
      }

      form.reset();
      setStatus("Gracias. Tu solicitud fue enviada y te escribiré para coordinar los detalles.");
    } catch {
      setStatus("No pudimos conectar con el servidor. Inténtalo de nuevo más tarde.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <form onSubmit={submit} className="border-t border-ink/15 bg-paper p-6 sm:p-8"><h2 className="text-2xl font-light">Solicita este taller o charla</h2><p className="mt-3 text-ink/70">Cuéntame sobre tu organización y el grupo. Con eso preparo una propuesta.</p><div className="mt-8 grid gap-5"><Field label="Nombre" name="name" autoComplete="name" /><Field label="Email profesional" name="email" type="email" autoComplete="email" maxLength={254} /><Field label="Organización" name="organization" autoComplete="organization" /><Select label="Tema" name="topic" defaultValue={topicSlug} options={topicOptions} /><div className="grid gap-5 sm:grid-cols-2"><Select label="Formato" name="format" options={workshopFormatOptions} /><Select label="Modalidad" name="modality" options={workshopModalityOptions} /></div><Select label="Tipo de público" name="audience" options={workshopAudienceOptions} /><label className="flex items-start gap-3 text-xs leading-5 text-ink/70"><input required name="consent" type="checkbox" className="mt-1" /> Acepto el tratamiento de mis datos para responder esta solicitud.</label><button disabled={isSubmitting} className="min-h-13 bg-signal px-6 text-ink disabled:cursor-wait disabled:opacity-60">{isSubmitting ? "Enviando…" : "Enviar solicitud"}</button><p role="status" aria-live="polite" className={status ? "border border-ink/15 bg-white p-4 text-sm" : "sr-only"}>{status}</p></div></form>;
}

function Field({ label, name, type = "text", autoComplete, maxLength = 200 }: { label: string; name: string; type?: string; autoComplete: string; maxLength?: number }) {
  return <label className="grid gap-2 text-sm">{label}<input required name={name} type={type} maxLength={maxLength} autoComplete={autoComplete} className="h-12 border border-ink/15 bg-white px-3" /></label>;
}

function Select({ label, name, options, defaultValue }: { label: string; name: string; options: Option[]; defaultValue?: string }) {
  return <label className="grid gap-2 text-sm">{label}<select required name={name} defaultValue={defaultValue ?? ""} className="h-12 border border-ink/15 bg-white px-3">{!defaultValue && <option value="" disabled>Elige una opción</option>}{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
}
