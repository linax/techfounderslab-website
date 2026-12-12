import { workshopAudiences, workshopFormats, workshopModalities, type WorkshopAudience, type WorkshopFormat, type WorkshopModality } from "@/lib/workshop-request";

export type WorkshopVideo = {
  id: string;
  title: string;
};

export type WorkshopTopic = {
  slug: string;
  title: string;
  summary: string;
  covers: string[];
  audience: string;
  takeaways: string[];
  talkDuration: string;
  workshopDuration: string;
  videos: WorkshopVideo[];
};

export const workshopTopics: WorkshopTopic[] = [
  {
    slug: "ia-para-desarrollar-software",
    title: "Cómo usar IA para desarrollar software",
    summary: "Qué es un LLM, un agente y un harness, para qué sirve cada herramienta, cuándo usarlas y cuándo no.",
    covers: [
      "Qué es un LLM, un agente y un harness, y en qué se diferencian.",
      "Para qué sirve cada herramienta y cuándo conviene usarla.",
      "Cuándo no usar IA y qué riesgos trae hacerlo sin método.",
    ],
    audience: "Estudiantes y empresas con equipos de tecnología que no saben cómo incorporar IA en sus procesos.",
    takeaways: [
      "Criterio para elegir herramientas de IA según el problema.",
      "Una forma de trabajo con IA que se puede llevar a producción.",
      "Los riesgos más comunes y cómo evitarlos.",
    ],
    talkDuration: "Hasta 1 hora, sin parte práctica",
    workshopDuration: "Unas 3 horas, práctico",
    // Añade aquí videos de YouTube sobre este tema con su ID y título.
    videos: [],
  },
  {
    slug: "ia-para-desarrollar-mvps",
    title: "Cómo usar IA para desarrollar MVPs",
    summary: "Conceptos de innovación para entender que el proceso va más allá de usar IA, con foco en el trabajo con el prototipo.",
    covers: [
      "Conceptos de innovación que ordenan el proceso antes de abrir una herramienta.",
      "Cómo construir un prototipo con IA y qué esperar de él.",
      "La diferencia entre un prototipo hecho con IA y un producto listo para producción.",
    ],
    audience: "Estudiantes y emprendedores que quieren desarrollar sus ideas con IA y no saben por dónde empezar.",
    takeaways: [
      "Un punto de partida claro para convertir una idea en prototipo.",
      "Criterio para decidir qué construir con IA y qué no.",
      "Próximos pasos para validar el prototipo con usuarios.",
    ],
    talkDuration: "Hasta 1 hora, sin parte práctica",
    // Provisional: reemplazar cuando Carolina confirme la duración.
    workshopDuration: "Taller corto, duración a coordinar",
    // Añade aquí videos de YouTube sobre este tema con su ID y título.
    videos: [],
  },
  {
    slug: "de-la-idea-al-mvp",
    title: "Cómo pasar de una idea a un MVP",
    summary: "El proceso de innovación completo hasta las primeras validaciones, cuándo usar IA y cuándo no, y qué herramientas usar.",
    covers: [
      "El proceso de innovación desde la idea hasta las primeras validaciones.",
      "Cuándo usar IA en cada etapa y cuándo no.",
      "Las herramientas que Carolina recomienda y por qué.",
    ],
    audience: "Áreas de desarrollo e innovación, universidades y emprendedores.",
    takeaways: [
      "Un mapa del proceso de innovación aplicable a su propio contexto.",
      "Criterio para usar IA sin saltarse la validación.",
      "Una lista de herramientas con su uso recomendado.",
    ],
    talkDuration: "Hasta 1 hora, sin parte práctica",
    workshopDuration: "De 3 a 4 horas, práctico",
    // Añade aquí videos de YouTube sobre este tema con su ID y título.
    videos: [],
  },
];

export const workshopTopicSlugs = workshopTopics.map((topic) => topic.slug);

export function getWorkshopTopic(slug: string) {
  return workshopTopics.find((topic) => topic.slug === slug);
}

// Provisional: reemplazar por las frases de Carolina. Parten de STRATEGY.md (sin hype, criterio, opinión honesta).
export const workshopApproach = [
  { title: "Un prototipo no es un producto.", text: "Con IA se llega rápido a una demo. Lo difícil viene después: validar con usuarios, mantener y escalar en producción." },
  { title: "También se enseña cuándo no usar IA.", text: "Cada tema revisa en qué etapa ayuda, en cuál no y qué riesgos trae usarla sin método." },
  { title: "Opinión honesta, con pros y contras.", text: "Sin promesas de resultados rápidos. Se analiza con criterio, fundamentos y mirada de negocio." },
];

// Solo experiencia que efectivamente ocurrió.
export const workshopExperience = [
  { name: "UNICLA de México", detail: "Charla" },
  { name: "Región de Los Ríos", detail: "Taller para emprendedores" },
  { name: "TechTon", detail: "Charla" },
  { name: "Tech Radar de Thoughtworks", detail: "Charla" },
  { name: "Founder Institute", detail: "Charlista y mentora" },
];

// Provisional: reemplazar por el texto de Carolina.
export const workshopInstructor = {
  name: "Carolina Lagos",
  text: "Ingeniera de software, magíster en innovación y creadora de TechFoundersLab. Mira la IA, el software y el emprendimiento con ojos de ingeniera: con criterio, sin hype y pensando en lo que llega a producción.",
};

// Provisional: reemplazar por los pasos de Carolina.
export const workshopSteps = [
  { title: "Primer contacto", text: "Envías la solicitud con el tema, el formato y el público." },
  { title: "Conversación", text: "Revisamos objetivos, nivel del grupo, fecha y modalidad." },
  { title: "Propuesta", text: "Recibes una propuesta con el contenido ajustado y la cotización." },
  { title: "Sesión", text: "Charla o taller, presencial u online." },
  { title: "Seguimiento", text: "Compartimos materiales y recogemos comentarios del grupo." },
];

// Provisional: reemplazar por las respuestas de Carolina.
export const workshopFaq = [
  { question: "¿Es presencial u online?", answer: "Ambas modalidades son posibles. Lo definimos según la ubicación y el formato." },
  { question: "¿Cuánto dura?", answer: "La charla dura hasta una hora. La duración del taller práctico depende del tema y aparece en la página de cada uno." },
  { question: "¿Qué necesita la organización?", answer: "Un espacio o una sala virtual, proyector o pantalla compartida y, en los talleres, computadores para quienes asisten." },
  { question: "¿Cómo se cotiza?", answer: "Después de recibir la solicitud conversamos sobre el grupo y el formato, y enviamos una propuesta." },
];

const formatLabels: Record<WorkshopFormat, string> = { charla: "Charla", taller: "Taller práctico" };
const modalityLabels: Record<WorkshopModality, string> = { presencial: "Presencial", online: "Online" };
const audienceLabels: Record<WorkshopAudience, string> = {
  estudiantes: "Estudiantes",
  "equipo-desarrollo": "Equipo de desarrollo",
  "area-innovacion": "Área de innovación",
  emprendedores: "Emprendedores",
  otro: "Otro",
};

export const workshopFormatOptions = workshopFormats.map((value) => ({ value, label: formatLabels[value] }));
export const workshopModalityOptions = workshopModalities.map((value) => ({ value, label: modalityLabels[value] }));
export const workshopAudienceOptions = workshopAudiences.map((value) => ({ value, label: audienceLabels[value] }));
