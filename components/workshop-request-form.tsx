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

  return <form onSubmit={submit} className="rounded-3xl bg-[#101827] p-7 text-white sm:p-10"><h2 className="text-3xl font-black">Solicita este taller o charla</h2><p className="mt-3 text-slate-400">Cuéntame sobre tu organización y el grupo. Con eso preparo una propuesta.</p><div className="mt-8 grid gap-5"><Field label="Nombre" name="name" autoComplete="name" /><Field label="Email profesional" name="email" type="email" autoComplete="email" maxLength={254} /><Field label="Organización" name="organization" autoComplete="organization" /><Select label="Tema" name="topic" defaultValue={topicSlug} options={topicOptions} /><div className="grid gap-5 sm:grid-cols-2"><Select label="Formato" name="format" options={workshopFormatOptions} /><Select label="Modalidad" name="modality" options={workshopModalityOptions} /></div><Select label="Tipo de público" name="audience" options={workshopAudienceOptions} /><label className="flex items-start gap-3 text-xs leading-5 text-slate-400"><input required name="consent" type="checkbox" className="mt-1" /> Acepto el tratamiento de mis datos para responder esta solicitud.</label><button disabled={isSubmitting} className="min-h-13 rounded-xl bg-blue-600 px-6 font-bold hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60">{isSubmitting ? "Enviando…" : "Enviar solicitud"}</button><p role="status" aria-live="polite" className={status ? "rounded-xl bg-white/10 p-4 text-sm text-slate-200" : "sr-only"}>{status}</p></div></form>;
}

function Field({ label, name, type = "text", autoComplete, maxLength = 200 }: { label: string; name: string; type?: string; autoComplete: string; maxLength?: number }) {
  return <label className="grid gap-2 text-sm font-bold">{label}<input required name={name} type={type} maxLength={maxLength} autoComplete={autoComplete} className="h-12 rounded-xl border border-white/20 bg-white/10 px-3 font-normal" /></label>;
}

function Select({ label, name, options, defaultValue }: { label: string; name: string; options: Option[]; defaultValue?: string }) {
  return <label className="grid gap-2 text-sm font-bold">{label}<select required name={name} defaultValue={defaultValue ?? ""} className="h-12 rounded-xl border border-white/20 bg-white/10 px-3 font-normal">{!defaultValue && <option value="" disabled className="text-slate-900">Elige una opción</option>}{options.map((option) => <option key={option.value} value={option.value} className="text-slate-900">{option.label}</option>)}</select></label>;
}
