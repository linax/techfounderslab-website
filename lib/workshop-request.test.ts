import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseWorkshopRequest } from "./workshop-request.ts";

const topics = ["ia-para-desarrollar-software", "ia-para-desarrollar-mvps", "de-la-idea-al-mvp"];

const valid = {
  name: "  Ana Pérez ",
  email: " Ana@Universidad.CL ",
  organization: " Universidad Austral ",
  topic: "de-la-idea-al-mvp",
  format: "taller",
  modality: "presencial",
  audience: "estudiantes",
  consent: true,
};

function rejects(body: unknown) {
  const result = parseWorkshopRequest(body, topics);
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.error.length > 0);
}

describe("parseWorkshopRequest", () => {
  it("acepta una solicitud válida y la normaliza", () => {
    assert.deepEqual(parseWorkshopRequest(valid, topics), {
      ok: true,
      data: {
        name: "Ana Pérez",
        email: "ana@universidad.cl",
        organization: "Universidad Austral",
        topic: "de-la-idea-al-mvp",
        format: "taller",
        modality: "presencial",
        audience: "estudiantes",
      },
    });
  });

  it("rechaza un tema que no está en la lista", () => {
    rejects({ ...valid, topic: "otro-tema" });
  });

  it("rechaza un formato distinto de charla o taller", () => {
    rejects({ ...valid, format: "curso" });
  });

  it("rechaza una modalidad distinta de presencial u online", () => {
    rejects({ ...valid, modality: "hibrida" });
  });

  it("rechaza un tipo de público fuera de la lista", () => {
    rejects({ ...valid, audience: "inversionistas" });
  });

  it("rechaza la solicitud sin consentimiento", () => {
    rejects({ ...valid, consent: false });
    rejects({ ...valid, consent: "on" });
  });

  it("rechaza un email sin formato válido o demasiado largo", () => {
    rejects({ ...valid, email: "ana@universidad" });
    rejects({ ...valid, email: `${"a".repeat(250)}@u.cl` });
  });

  it("rechaza nombre u organización vacíos o de más de 200 caracteres", () => {
    rejects({ ...valid, name: "   " });
    rejects({ ...valid, organization: "" });
    rejects({ ...valid, name: "a".repeat(201) });
    rejects({ ...valid, organization: "a".repeat(201) });
  });

  it("rechaza un cuerpo que no es objeto sin lanzar error", () => {
    rejects(null);
    rejects("texto");
    rejects([]);
  });
});
