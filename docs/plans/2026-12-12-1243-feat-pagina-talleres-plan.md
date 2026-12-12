---
title: Página de talleres - Plan
type: feat
date: 2026-12-12
topic: pagina-talleres
artifact_contract: ce-unified-plan/v1
product_contract_source: ce-brainstorm
execution: code
---

# Página de talleres - Plan

## Goal Capsule

- **Objetivo:** universidades, empresas y programas de emprendimiento pueden conocer los talleres y charlas de Carolina y pedir uno desde un enlace que ella comparte en LinkedIn y redes, y cada solicitud queda registrada como solicitud de capacitación.
- **Means:** una sección `/talleres` con índice y una página estática por tema, alimentada por un archivo de contenido y con un formulario propio que guarda en una tabla aparte de Supabase (KTD1, KTD2, KTD3).
- **Autoridad de producto:** esta Product Contract y `STRATEGY.md` (línea de trabajo "Capacitación para organizaciones", métrica "Solicitudes de capacitación"). El rediseño de la portada y del sitio no es parte de este trabajo.
- **Condiciones de parada:** detenerse y preguntar si la implementación exige mostrar precios, cambiar el formulario de colaboraciones o tocar la portada.
- **Quién termina:** `ce-work` implementa y verifica; Carolina entrega los textos finales y ejecuta el SQL nuevo en Supabase antes de publicar.
- **Bloqueos abiertos:** ninguno. Los textos y enlaces que Carolina debe entregar están en Dependencies / Assumptions.

---

## Product Contract

Product Contract preservation: changed: R7 — Founder Institute figura como charlista y mentora, alineado con la edición de Carolina en Problem Frame. Outstanding Questions resueltas en Planning Contract (KTD3, KTD5) y el aviso de nuevas solicitudes movido a Scope Boundaries.

### Summary

Una sección `/talleres` con un índice de tres temas y una página propia por tema. Cada página de tema presenta sus dos formatos, charla y taller, y tiene un formulario para pedirlo. Cada página se puede compartir por separado con su propia vista previa.

### Problem Frame

Carolina ya recibió interés real por sus charlas y talleres: dio una charla en UNICLA de México, hizo un taller para emprendedores de la Región de Los Ríos, ha sido charlista en TechTon, en Founder Institute y en el Tech Radar de Thoughtworks, y es mentora en Founder Institute. Duoc y la Corporación Regional de Desarrollo Productivo de Los Ríos mostraron interés, pero no se concretó nada. Hasta ahora todo ha sido gratis.

No existe en el sitio un lugar que describa qué ofrece ni una forma de pedirlo. La página de colaboraciones está pensada para marcas, eventos y patrocinios, así que una organización que quiere capacitar a sus devs no tiene dónde llegar, y esas solicitudes no se pueden medir por separado.

### Key Decisions

- **Índice más una página por tema, no una sola página.** Cada tema tiene su propio enlace y su propia vista previa al compartirlo. Governs R1, R2, R12. (session-settled: user-directed — chosen over una sola página por tema o por formato, vistas como bocetos: cada taller se comparte por separado en LinkedIn)
- **Sin precios ni mención de gratuidad.** Todo se cotiza mediante el formulario, lo que permite seguir haciendo charlas gratis sin comprometerlo en público. Governs R5. (session-settled: user-directed — chosen over mostrar charlas como gratuitas o publicar rangos de precio: deja libertad para cotizar según organización y formato)
- **Experiencia previa con nombres, solo la concretada.** Governs R7. (session-settled: user-directed — chosen over mencionarla de forma genérica o no mostrarla: da credibilidad sin mostrar colaboraciones que no ocurrieron)
- **El formulario de talleres está separado del de colaboraciones.** Así las solicitudes de capacitación se distinguen de las propuestas de marcas y eventos. Governs R10. (session-settled: user-approved — chosen over reutilizar el formulario de colaboraciones: la métrica de solicitudes de capacitación necesita contarlas aparte)
- **El formulario vive en las páginas de tema, no en el índice.** El índice orienta y lleva a cada tema; quien pide llega con un tema ya en mente. Governs R1, R9.

### Requirements

**Estructura y contenido**

- R1. Existe un índice de talleres que presenta los tres temas y enlaza a la página de cada uno.
- R2. Cada tema tiene su propia página con qué se ve, para quién es, qué se llevan los asistentes y sus dos formatos.
- R3. Los tres temas son:
  1. Cómo usar IA para desarrollar software: qué es un LLM, un agente y un harness, para qué sirve cada herramienta, cuándo usarlas y cuándo no, y sus riesgos. Para estudiantes y para empresas con equipos de tecnología que no saben incorporar IA en sus procesos.
  2. Cómo usar IA para desarrollar MVPs: conceptos de innovación para entender que el proceso va más allá de usar IA, con foco en el trabajo con el prototipo. Para estudiantes y emprendedores que quieren desarrollar sus ideas con IA y no saben por dónde empezar.
  3. Cómo pasar de una idea a un MVP: el proceso de innovación completo hasta las primeras validaciones, cuándo usar IA y cuándo no, y qué herramientas recomienda Carolina. Para áreas de desarrollo e innovación, universidades y emprendedores.
- R4. Cada tema se ofrece en dos formatos: una charla de una hora como máximo, sin parte práctica, y un taller práctico. El taller dura unas 3 horas en el tema 1, es corto en el tema 2 y dura de 3 a 4 horas en el tema 3.
- R5. Ninguna página muestra precios ni dice que algún formato es gratuito; el precio se cotiza tras la solicitud.
- R6. La página de un tema muestra los videos de YouTube de Carolina sobre ese tema cuando existen, y se ve completa sin ellos.
- R7. El índice muestra con nombre dónde Carolina ya ha dado charlas, talleres o mentorías: UNICLA de México, el taller para emprendedores de la Región de Los Ríos, TechTon, Tech Radar de Thoughtworks y Founder Institute (como charlista y mentora). Solo aparece experiencia que efectivamente ocurrió.
- R8. El índice incluye un bloque breve sobre quién imparte los talleres, preguntas frecuentes (modalidad, duración, qué necesita la organización y cómo se cotiza) y una sección de cómo se trabaja, desde el primer contacto hasta el seguimiento.

**Solicitud**

- R9. Cada página de tema tiene un formulario de solicitud que pide nombre, email, organización, tema, formato (charla o taller), modalidad (presencial u online) y tipo de público, con el tema de la página ya elegido.
- R10. Las solicitudes de talleres quedan registradas aparte de las propuestas de colaboración, de modo que se pueden contar por separado.
- R11. El formulario pide el mismo consentimiento de tratamiento de datos que el formulario de colaboraciones y confirma a la persona si su solicitud se envió o falló.

**Difusión**

- R12. El índice y cada página de tema tienen su propio título y descripción para que la vista previa al compartirlos en LinkedIn y redes muestre de qué se trata.
- R13. "Talleres" aparece en el menú principal del sitio.

### Acceptance Examples

- AE1. **Covers R9.** **Given** una persona está en la página del tema 3, **when** abre el formulario, **then** el tema "Cómo pasar de una idea a un MVP" ya está elegido y puede cambiarlo si quiere otro.
- AE2. **Covers R6.** **Given** el tema 1 aún no tiene videos, **when** alguien abre su página, **then** la página no muestra un bloque de videos vacío.
- AE3. **Covers R10.** **Given** llegan una solicitud de taller y una propuesta de patrocinio el mismo día, **when** Carolina revisa sus solicitudes, **then** puede contar la de taller como solicitud de capacitación sin mezclarla con la de patrocinio.

### Success Criteria

- Aumentan las solicitudes de capacitación, la métrica de `STRATEGY.md`.
- Carolina puede pegar el enlace de un tema en LinkedIn y la vista previa muestra ese tema, no una descripción genérica del sitio.

### Scope Boundaries

- El rediseño de la portada y del sitio (historia de Carolina, logros, proyectos, empresas, podcast) queda para otro trabajo.
- Sin precios, pagos ni agenda de reservas.
- Duoc y la Corporación Regional de Desarrollo Productivo de Los Ríos no aparecen como experiencia previa, porque no se concretó nada.
- La página de colaboraciones con marcas y eventos no cambia.

#### Deferred to Follow-Up Work

- Aviso por correo a Carolina cuando llega una solicitud. Por ahora las revisa en Supabase, igual que las colaboraciones.
- Una imagen propia para la vista previa de cada tema. Por ahora la vista previa usa título y descripción propios (R12).

<!-- ce-section: work-relationships -->
### How This Work Fits Together

Este plan cubre solo la sección de talleres. Lo que sigue es cómo se entiende hoy el trabajo alrededor, no un roadmap comprometido.

- Rediseño de la portada y del sitio: dejar claro a quién le habla el sitio y dar más presencia a Carolina, sin que la página hable solo de ella. TechFoundersLab sigue siendo la marca principal.
  - Puede avanzar de forma independiente de este plan.
  - Enables: cuando exista, la portada puede enlazar a la sección de talleres.
  - Still to decide: cómo se presentan las historias, logros y proyectos.

### Dependencies / Assumptions

- Carolina entrega los textos finales de cada tema, el bloque de quién imparte, las respuestas de las preguntas frecuentes, los pasos de cómo se trabaja y los IDs y títulos de sus videos de los temas 2 y 3. También confirma la duración del taller del tema 2, que R4 solo describe como corto.
- La lista de experiencia previa es la de R7; Carolina puede añadir otras instancias reales más adelante.
- Los nombres TechTon, Tech Radar de Thoughtworks y Founder Institute se escriben como en R7 salvo corrección de Carolina.
- Carolina ejecuta una vez en Supabase el SQL de la tabla nueva (U3) antes de publicar.

### Sources / Research

- `STRATEGY.md`: línea de trabajo "Capacitación para organizaciones" y métrica "Solicitudes de capacitación".
- `app/colaboraciones/page.tsx` y `app/api/colaboraciones/route.ts`: formulario actual de colaboraciones, con consentimiento y guardado en Supabase.
- `components/header.tsx`: menú principal actual (Videos, Newsletter, Sobre mí, Colaboraciones). El pie en `components/footer.tsx` ya enlaza a `/talleres`.
- `content/site.ts`: datos editables del sitio, incluida la URL del canal de YouTube.

---

## Planning Contract

### Key Technical Decisions

- KTD1. **El contenido de talleres vive en `content/talleres.ts`.** Temas, formatos, videos, experiencia previa, bloque de quién imparte, preguntas frecuentes y pasos de trabajo son datos tipados, igual que `content/site.ts`, para que Carolina edite textos sin tocar componentes. Las páginas solo leen esos datos.
- KTD2. **Rutas estáticas con slug fijo.** `/talleres` es el índice y `/talleres/[slug]` la página de tema, con `generateStaticParams` sobre los tres slugs, `dynamicParams = false` para que cualquier otro slug dé 404, y `generateMetadata` por tema para R12. Next.js 16 entrega `params` como Promise y hay que esperarlo (ver `node_modules/next/dist/docs/messages/next-prerender-sync-params.md` y `node_modules/next/dist/docs/app/api-reference/functions/generate-static-params.md`). Slugs: `ia-para-desarrollar-software`, `ia-para-desarrollar-mvps` y `de-la-idea-al-mvp`.
- KTD3. **Tabla nueva `workshop_requests` en Supabase y endpoint propio `/api/talleres`.** Implementa R10 sin tocar la tabla ni el endpoint de colaboraciones. Los valores de tema, formato, modalidad y tipo de público se restringen con `check` en la tabla, además de la validación en el servidor. (session-settled: user-approved — chosen over agregar un campo de tipo a `collaboration_requests`: deja intacto el formulario de colaboraciones a cambio de ejecutar un SQL nuevo una vez)
- KTD4. **La validación de la solicitud es una función pura en `lib/workshop-request.ts`.** El endpoint la usa y las pruebas la ejercitan sin servidor ni Supabase. No importa nada del proyecto: recibe la lista de slugs válidos como argumento, para que el ejecutor de pruebas de Node la cargue sin resolver el alias `@/`. Este módulo es el dueño de los valores de formato, modalidad y tipo de público (códigos estables en minúsculas y sin tildes); `content/talleres.ts` los importa y solo agrega las etiquetas visibles, y el SQL de U3 usa los mismos códigos.
- KTD5. **Los videos de cada tema se declaran a mano en `content/talleres.ts`, con ID y título.** El feed de YouTube que usa `lib/youtube.ts` solo trae los videos más recientes, así que filtrarlo no garantiza encontrar los de cada tema. Se muestran con el `VideoCard` existente, armando la URL y la miniatura desde el ID; `i.ytimg.com` ya está permitido en `next.config.ts`. (session-settled: user-approved — chosen over filtrar el feed del canal: el feed no trae videos antiguos)
- KTD6. **Pruebas mínimas con el ejecutor de pruebas que trae Node, sin dependencias nuevas.** Se agrega el script `test` en `package.json` para correr archivos `*.test.ts` con `node --test`. El proyecto no tiene herramienta de pruebas; las páginas se verifican con typecheck, build y revisión en el navegador. (session-settled: user-approved — chosen over instalar un framework de pruebas o no probar: cubre la validación sin sumar dependencias)

### Assumptions

- Node 22.23 quita los tipos de TypeScript por defecto (`--no-experimental-strip-types` es el opt-out), así que `node --test` corre `*.test.ts` sin flag extra. Si la importación con extensión `.ts` choca con `tsc --noEmit`, se habilita `allowImportingTsExtensions` en `tsconfig.json` (es válido porque ya usa `noEmit`).

### High-Level Technical Design

```mermaid
flowchart TB
  C[content/talleres.ts] --> I["/talleres (índice)"]
  C --> T["/talleres/[slug] (página de tema)"]
  T --> F[Formulario de solicitud con tema preelegido]
  F -->|POST| A["/api/talleres"]
  A --> V[lib/workshop-request.ts valida]
  V -->|válida| S[(Supabase: workshop_requests)]
  V -->|inválida| E[Mensaje de error en el formulario]
```

### Sequencing

U2 va primero porque define los valores de las listas. U1 y U3 dependen de U2. U4 depende de U1 y U3. U5 depende de U1 y U4. U6 depende de U5.

---

## Implementation Units

### U1. Contenido de talleres

- **Goal:** tener en un solo archivo todo el contenido editable de la sección.
- **Requirements:** R2, R3, R4, R6, R7, R8 (KTD1, KTD5).
- **Dependencies:** U2.
- **Files:** crear `content/talleres.ts`.
- **Approach:**
  1. Definir tipos para tema (slug, título, resumen, qué se ve, para quién, qué se llevan, formato charla y formato taller con su duración, videos con ID y título), experiencia previa, preguntas frecuentes y pasos de trabajo.
  2. Cargar los tres temas de R3 con las duraciones de R4 y los slugs de KTD2. El tema 1 queda sin videos. Mientras Carolina no confirme la duración del taller del tema 2, se muestra "Taller corto, duración a coordinar", marcado como provisional.
  3. Cargar la experiencia de R7, un bloque de presentación breve y textos provisionales para preguntas frecuentes y pasos, marcados para que Carolina los reemplace.
  4. Exportar las listas de opciones del formulario con sus etiquetas visibles: formatos (charla, taller), modalidades (presencial, online) y tipos de público (estudiantes, equipo de desarrollo, área de innovación, emprendedores, otro). Los valores se importan desde `lib/workshop-request.ts` (KTD4).
- **Patterns to follow:** `content/site.ts`.
- **Test expectation:** none -- solo datos; su forma la comprueba el typecheck y su uso las páginas de U5.
- **Verification:** `npm run typecheck` pasa y ningún texto menciona precios ni gratuidad (R5).

### U2. Validación de la solicitud

- **Goal:** decidir si una solicitud es válida y normalizarla, sin depender del servidor.
- **Requirements:** R9, R11 (KTD4, KTD6).
- **Dependencies:** ninguna.
- **Files:** crear `lib/workshop-request.ts` y `lib/workshop-request.test.ts`; modificar `package.json` (script `test`) y, si hace falta, `tsconfig.json` (ver Assumptions).
- **Approach:**
  1. Recibir el cuerpo desconocido y la lista de slugs válidos; devolver los datos normalizados o un mensaje de error en español.
  2. Aplicar las mismas reglas que `app/api/colaboraciones/route.ts` para nombre, email, organización y consentimiento (recorte de espacios, largos máximos, email en minúsculas con formato válido, consentimiento obligatorio).
  3. Definir y exportar los valores de formato, modalidad y tipo de público, y exigir que tema, formato, modalidad y tipo de público pertenezcan a sus listas.
- **Patterns to follow:** validación de `app/api/colaboraciones/route.ts`.
- **Test scenarios:**
  - Una solicitud completa con valores válidos se acepta y devuelve el email en minúsculas y los textos sin espacios sobrantes.
  - Un tema que no está en la lista de slugs se rechaza.
  - Un formato distinto de charla o taller se rechaza.
  - Una modalidad distinta de presencial u online se rechaza.
  - Un tipo de público fuera de la lista se rechaza.
  - Sin consentimiento, la solicitud se rechaza.
  - Un email sin formato válido o de más de 254 caracteres se rechaza.
  - Un nombre u organización vacíos o de más de 200 caracteres se rechazan.
  - Un cuerpo que no es objeto (por ejemplo `null` o un texto) se rechaza sin lanzar error.
- **Verification:** `npm test` pasa con todos los escenarios.

### U3. Endpoint y tabla de solicitudes

- **Goal:** guardar cada solicitud válida en una tabla propia.
- **Requirements:** R10, R11 (KTD3).
- **Dependencies:** U2.
- **Files:** crear `app/api/talleres/route.ts`; modificar `README.md` (SQL de la tabla nueva).
- **Approach:**
  1. Replicar la estructura de `app/api/colaboraciones/route.ts`: leer JSON, validar con U2, comprobar las variables de Supabase, insertar con timeout y responder con los mismos códigos y mensajes de error genéricos.
  2. Insertar en `workshop_requests` con nombre, email, organización, tema, formato, modalidad, tipo de público y consentimiento.
  3. Documentar en `README.md`, junto al SQL de colaboraciones, la tabla con `check` para cada lista de valores (los mismos códigos de `lib/workshop-request.ts` y los tres slugs de KTD2), consentimiento obligatorio, `created_at` y row level security activada.
- **Patterns to follow:** `app/api/colaboraciones/route.ts` y la sección de Supabase de `README.md`.
- **Test scenarios:**
  - Covers AE3. Con Supabase configurado, una solicitud válida crea una fila en `workshop_requests` y ninguna en `collaboration_requests` (verificación manual en el entorno local).
  - Un cuerpo que no es JSON responde con error de formato.
  - Sin `SUPABASE_URL` o `SUPABASE_SERVICE_ROLE_KEY`, responde que el formulario no está disponible y registra el error en el servidor.
  - Si Supabase rechaza la inserción, responde con un error genérico sin exponer detalles.
- **Verification:** las pruebas de U2 pasan, `npm run build` compila la ruta y una solicitud real aparece en la tabla nueva.

### U4. Formulario de solicitud

- **Goal:** que la persona pida un taller o charla desde la página del tema.
- **Requirements:** R9, R11.
- **Dependencies:** U1, U3.
- **Files:** crear `components/workshop-request-form.tsx`.
- **Approach:**
  1. Componente de cliente que recibe el slug del tema actual y la lista de temas, con el tema actual preelegido y modificable.
  2. Campos de R9 con las opciones exportadas en U1, más la casilla de consentimiento con el mismo texto que colaboraciones. Formato, modalidad y tipo de público empiezan sin valor, con un placeholder "Elige una opción", y el formulario no se envía mientras alguno siga vacío. Solo el tema viene preelegido.
  3. Enviar a `/api/talleres`, bloquear el botón mientras envía, limpiar el formulario al guardar y mostrar el resultado en un mensaje con `role="status"`.
- **Patterns to follow:** envío, estados y estilos del formulario en `app/colaboraciones/page.tsx`.
- **Test scenarios:**
  - Formato, modalidad y tipo de público no tienen valor inicial, y el formulario no se envía mientras alguno esté vacío.
  - Al enviar una solicitud válida aparece el mensaje de éxito y el formulario se limpia.
  - Si el servidor responde con error, se muestra su mensaje y los datos quedan en el formulario.
  - Sin conexión, se muestra el mensaje de error de conexión.
  - Mientras envía, el botón está deshabilitado y un segundo clic no manda otra solicitud.
- **Verification:** `npm run typecheck` incluye el componente. La prueba en el navegador queda en U5, que es quien monta el formulario en una página.

### U5. Páginas de índice y de tema

- **Goal:** publicar la sección con su contenido y vistas previas propias.
- **Requirements:** R1, R2, R4, R5, R6, R7, R8, R12 (KTD2, KTD5).
- **Dependencies:** U1, U4.
- **Files:** crear `app/talleres/page.tsx` y `app/talleres/[slug]/page.tsx`.
- **Approach:**
  1. Índice: `PageHero`, tarjetas de los tres temas con enlace a su página, experiencia previa, bloque de quién imparte, cómo trabajamos y preguntas frecuentes. Sin formulario.
  2. Página de tema: `PageHero` con el título del tema, qué se ve, para quién, qué se llevan, los dos formatos con su duración, videos con `VideoCard` solo cuando existen y el formulario de U4.
  3. Metadatos: título y descripción propios en el índice y en cada tema, también en Open Graph, usando la plantilla de título de `app/layout.tsx`.
  4. Slugs fijos con 404 para cualquier otro, según KTD2.
- **Patterns to follow:** `app/colaboraciones/page.tsx`, `components/page-hero.tsx`, `components/video-card.tsx` y las clases de `app/globals.css`.
- **Test scenarios:**
  - El índice muestra los tres temas y cada tarjeta lleva a su página.
  - Covers AE1. En la página del tema 3, el selector de tema muestra "Cómo pasar de una idea a un MVP" y se puede cambiar. Formato, modalidad y tipo de público siguen vacíos hasta que la persona elige.
  - Una solicitud válida desde esa página muestra éxito y limpia el formulario; un error del servidor deja los datos; sin conexión se muestra el error de conexión; un segundo clic mientras envía no manda otra solicitud.
  - Covers AE2. La página del tema 1 no muestra una sección de videos.
  - La página del tema 2 muestra sus videos y cada uno abre YouTube.
  - `/talleres/no-existe` responde 404.
  - El HTML de cada página de tema trae su propio `og:title` y `og:description`, distintos de los del sitio.
  - Ninguna página contiene precios ni la palabra "gratis".
- **Verification:** `npm run build` genera las tres páginas de tema como estáticas y la revisión en el navegador confirma los escenarios.

### U6. Menú, sitemap y privacidad

- **Goal:** que la sección se encuentre desde el sitio y que la política de privacidad cubra los datos nuevos.
- **Requirements:** R13, R11.
- **Dependencies:** U5.
- **Files:** modificar `components/header.tsx`, `app/sitemap.ts` y `app/privacidad/page.tsx`.
- **Approach:**
  1. Agregar "Talleres" al menú principal y móvil de `components/header.tsx`. El pie ya enlaza a `/talleres` en `components/footer.tsx`; no se agrega un segundo enlace.
  2. Agregar `/talleres` y las tres páginas de tema al sitemap.
  3. Agregar a la política de privacidad un párrafo sobre las solicitudes de talleres: qué datos se recogen, para qué y que se guardan en Supabase, siguiendo el párrafo de colaboraciones.
- **Patterns to follow:** el párrafo de colaboraciones en `app/privacidad/page.tsx`.
- **Test expectation:** none -- cambios de navegación y texto; se comprueban en la revisión del navegador.
- **Verification:** "Talleres" aparece en el menú de escritorio y móvil, `/sitemap.xml` lista las cuatro direcciones y la política menciona las solicitudes de talleres.

---

## Verification Contract

| Comando o revisión | Cuándo | Qué prueba |
|---|---|---|
| `npm test` | Después de U2 y al final | Validación de solicitudes (U2) |
| `npm run typecheck` | Después de cada unidad | Tipos del contenido, rutas y componentes |
| `npm run build` | Después de U3, U5 y al final | Rutas compiladas y páginas de tema generadas como estáticas |
| Revisión en el navegador con `npm run dev` | Después de U5 y U6 | Formulario montado en la página de tema, páginas, menú y 404 |
| Inserción real en Supabase | Antes de publicar, con la tabla creada | Que la solicitud llega a `workshop_requests` |

---

## Definition of Done

- Todas las unidades cumplen su Verification.
- `npm test`, `npm run typecheck` y `npm run build` pasan.
- Ninguna página muestra precios ni menciona gratuidad.
- El formulario y el endpoint de colaboraciones quedan sin cambios.
- No queda código de intentos descartados en el diff.
