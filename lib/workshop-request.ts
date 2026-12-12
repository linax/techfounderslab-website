export const workshopFormats = ["charla", "taller"] as const;
export const workshopModalities = ["presencial", "online"] as const;
export const workshopAudiences = ["estudiantes", "equipo-desarrollo", "area-innovacion", "emprendedores", "otro"] as const;

export type WorkshopFormat = (typeof workshopFormats)[number];
export type WorkshopModality = (typeof workshopModalities)[number];
export type WorkshopAudience = (typeof workshopAudiences)[number];

export type WorkshopRequest = {
  name: string;
  email: string;
  organization: string;
  topic: string;
  format: WorkshopFormat;
  modality: WorkshopModality;
  audience: WorkshopAudience;
};

export type WorkshopRequestResult = { ok: true; data: WorkshopRequest } | { ok: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf<T extends string>(options: readonly T[], value: unknown): value is T {
  return typeof value === "string" && (options as readonly string[]).includes(value);
}

export function parseWorkshopRequest(body: unknown, topics: readonly string[]): WorkshopRequestResult {
  if (
    !isRecord(body) ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.organization !== "string" ||
    body.consent !== true
  ) {
    return { ok: false, error: "Completa los campos y acepta el tratamiento de datos." };
  }

  const { topic, format, modality, audience } = body;
  if (!isOneOf(topics, topic) || !isOneOf(workshopFormats, format) || !isOneOf(workshopModalities, modality) || !isOneOf(workshopAudiences, audience)) {
    return { ok: false, error: "Elige un tema, formato, modalidad y tipo de público de la lista." };
  }

  const name = body.name.trim();
  const email = body.email.trim().toLowerCase();
  const organization = body.organization.trim();
  if (!name || name.length > 200 || !organization || organization.length > 200) {
    return { ok: false, error: "Revisa los campos: nombre y organización deben tener entre 1 y 200 caracteres." };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Ingresa una dirección de correo válida." };
  }

  return { ok: true, data: { name, email, organization, topic, format, modality, audience } };
}
