"use client";

import { FormEvent, useState } from "react";

export function CollaborationForm() {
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
      const response = await fetch("/api/colaboraciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          organization: formData.get("organization"),
          message: formData.get("message"),
          consent: formData.get("consent") === "on",
        }),
      });
      const result: { error?: string } = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus(result.error ?? "No pudimos guardar tu solicitud. Inténtalo de nuevo.");
        return;
      }

      form.reset();
      setStatus("Gracias por escribir. Tu propuesta fue enviada correctamente.");
    } catch {
      setStatus("No pudimos conectar con el servidor. Inténtalo de nuevo más tarde.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <form onSubmit={submit} className="border-t border-ink/15 bg-paper p-7 sm:p-10">
    <h2 className="text-3xl font-light">Cuéntame tu idea</h2>
    <p className="mt-3 text-ink/70">Solo lo necesario para entender si existe un buen encaje editorial.</p>
    <div className="mt-8 grid gap-5">
      <Field label="Nombre" name="name" />
      <Field label="Email profesional" name="email" type="email" />
      <Field label="Organización o proyecto" name="organization" />
      <label className="grid gap-2 text-sm">Propuesta<textarea required name="message" rows={5} maxLength={5000} className="border border-ink/15 bg-white p-3" placeholder="Contexto, formato, fechas y qué esperas lograr." /></label>
      <label className="flex items-start gap-3 text-xs leading-5 text-ink/70"><input required name="consent" type="checkbox" className="mt-1" /> Acepto el tratamiento de mis datos para responder esta solicitud.</label>
      <button disabled={isSubmitting} className="min-h-13 bg-signal px-6 text-ink disabled:cursor-wait disabled:opacity-60">{isSubmitting ? "Enviando…" : "Proponer una colaboración"}</button>
      <p role="status" aria-live="polite" className={status ? "border border-ink/15 bg-white p-4 text-sm" : "sr-only"}>{status}</p>
    </div>
  </form>;
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return <label className="grid gap-2 text-sm">{label}<input required name={name} type={type} maxLength={name === "email" ? 254 : 200} autoComplete={name === "name" ? "name" : name === "email" ? "email" : "organization"} className="h-12 border border-ink/15 bg-white px-3" /></label>;
}
