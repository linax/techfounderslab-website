import { NextResponse } from "next/server";
import { workshopTopicSlugs } from "@/content/talleres";
import { parseWorkshopRequest } from "@/lib/workshop-request";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "La solicitud no tiene un formato válido." }, { status: 400 });
  }

  const parsed = parseWorkshopRequest(body, workshopTopicSlugs);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    console.error("Workshop form is not configured: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.");
    return NextResponse.json({ error: "El formulario todavía no está disponible. Inténtalo más tarde." }, { status: 503 });
  }

  let response: Response;
  try {
    response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/workshop_requests`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ ...parsed.data, consent: true }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    console.error("Could not reach Supabase to save a workshop request.", error);
    return NextResponse.json({ error: "No pudimos guardar tu solicitud. Inténtalo de nuevo más tarde." }, { status: 502 });
  }

  if (!response.ok) {
    console.error(`Supabase rejected the workshop request with status ${response.status}.`);
    return NextResponse.json({ error: "No pudimos guardar tu solicitud. Inténtalo de nuevo más tarde." }, { status: 502 });
  }

  return NextResponse.json({ status: "saved" }, { status: 201 });
}
