---
title: Portada corta para quien llega de YouTube - Plan
type: feat
date: 2026-12-12
topic: portada
artifact_contract: ce-unified-plan/v1
product_contract_source: ce-brainstorm
execution: code
---

# Portada corta para quien llega de YouTube - Plan

## Goal Capsule

- **Objetivo:** quien abre el sitio después de un video de Carolina entiende altiro que está en TechFoundersLab, puede suscribirse a la newsletter, y ve tres salidas más (talleres, historia, colaboraciones) sin una segunda página de videos.
- **Means:** recortar la portada a un héroe local de dos columnas con foto a sangrado del bloque tinta y una línea de enlaces en papel (KTD1, KTD3).
- **Autoridad de producto:** esta Product Contract y `STRATEGY.md` (marca TechFoundersLab, one-liner "Del código a la creación de oportunidades.", métrica de suscripciones confirmadas). El rediseño de Sobre mí no es alcance activo.
- **Condiciones de parada:** detenerse y preguntar si la implementación reescribe el título o el párrafo del héroe, reintroduce la grilla de videos o de temas, o pone el motivo de líneas encima de la foto.
- **Quién termina:** `ce-work` implementa y verifica en el navegador; Carolina da el visto en pantalla.
- **Bloqueos abiertos:** ninguno.

---

## Product Contract

Product Contract preservation: restructured, no scope change: Summary wording only (two-column layout is current; flush crop is new).

### Summary

La portada queda en un bloque tinta de dos columnas, como ahora: textos a la izquierda, foto a la derecha.
La foto pasa a pegarse al canto de arriba y al de la derecha del bloque tinta, recortada para no dejar el techo blanco del jpeg.
Se conservan ceja, título, párrafo y los dos botones de hoy.
Debajo, una línea: Talleres, Historia, Colaboraciones.

### Problem Frame

La portada actual abre con un héroe que ya dice quién es el laboratorio, y luego pide recorrer temas, seis videos, newsletter, una segunda foto y un cierre de colaboraciones.
Quien llega de YouTube ya vio un video; la grilla lo manda otra vez al canal.
Las suscripciones a la newsletter son pocas; sí llegan pedidos de colaboración y, de vez en cuando, una charla.
El trabajo no es pintar de nuevo: es dejar un pantallazo que no compita con YouTube y que no esconda las otras salidas en el menú.

### Key Decisions

- **La portada habla a quien llega por Carolina, no a un segmento de STRATEGY.** Governs R1. (session-settled: user-directed — chosen over juniors, seniors, both-with-junior-voice, and organizations: the brand is her)
- **El copy del héroe de hoy se queda.** Governs R2, R3. (session-settled: user-directed — chosen over rewriting as "el video se acaba / la newsletter sigue": Carolina rejected the new hero text)
- **Forma B: dos columnas, texto a la izquierda, foto a la derecha.** Governs R4, R5. (session-settled: user-directed — chosen over stacked column A and form-first C)
- **La foto pega al canto de arriba del bloque tinta y no muestra el techo blanco del jpeg.** Governs R5. (session-settled: user-directed — chosen over the padded crop that left a white strip above the face)
- **Debajo del héroe, una línea de tres salidas; no las seis secciones de hoy.** Governs R6, R7. (session-settled: user-directed — chosen over hero-only, keeping all six sections, and putting talleres/historia/colaboraciones only in the menu)
- **En viewport menor que `lg` la foto del héroe puede seguir oculta.** Governs R5. (session-settled: user-approved — chosen over showing the photo on mobile: Carolina confirmed the synthesis that kept today's breakpoint)

<!-- ce-section: work-relationships -->
### How This Work Fits Together

Este plan cubre solo el contenido y la estructura de la portada.
Lo que sigue es el entendimiento actual, no un roadmap.

- Rediseño de contenido de Sobre mí (historia, logros, proyectos, empresas, podcast).
  - Depends on the visual language already shipped (`docs/plans/2026-12-12-1510-feat-lenguaje-visual-plan.md`).
  - Shares the photo and the "Historia" link from this homepage.
  - Can proceed independently of this plan.
  - Still to decide: qué se cuenta y en qué orden.
- Lenguaje visual del sitio (ya en `main`).
  - This plan inherits tokens, type, motif rules, and "photo never has a line overlay."
- Talleres ya publicados.
  - This plan only adds a homepage link; it does not change workshop copy.

### Requirements

**A quien le habla**

- R1. La primera pantalla le habla a alguien que ya conoce a Carolina por YouTube, no a un junior genérico ni a una organización.

**Copy y acciones del héroe**

- R2. Se conservan ceja, título y párrafo actuales: "Tecnología · IA · Emprendimiento"; "Tu carrera de tecnología va más allá del código."; el párrafo que empieza "Exploramos cómo la inteligencia artificial está transformando nuestra profesión".
- R3. Se conservan las dos acciones del héroe, con las mismas etiquetas: "Explorar videos" hacia la videoteca, "Suscribirme a la newsletter" hacia `/newsletter`.

**Disposicion**

- R4. En escritorio el héroe es de dos columnas: textos y botones a la izquierda, foto a la derecha, sobre la superficie tinta ya usada en momentos de marca.
- R5. La foto es el retrato actual de Carolina. Pega al canto de arriba y al de la derecha del bloque tinta. El recorte oculta el techo blanco del jpeg y no cubre la cara con nombre, rol ni el motivo de líneas. Nombre y rol quedan debajo de la imagen. Por debajo del breakpoint `lg` la columna de foto puede seguir oculta, como hoy.

```mermaid
flowchart LR
  subgraph hero [Hero tinta]
    L[Textos y dos botones]
    P[Foto pegada arriba-derecha]
  end
  S[Talleres · Historia · Colaboraciones]
  L --- P
  hero --> S
```

**Lo que queda debajo del héroe**

- R6. Justo debajo del héroe, una línea de tres enlaces: Talleres (`/talleres`), Historia (`/sobre-mi`), Colaboraciones (`/colaboraciones`). No hay segunda foto, banda Colaboremos, tarjetas de temas, grilla de videos destacados ni bloque de libros.
- R7. Cabecera y pie ya listan esos destinos; esta línea no reemplaza el menú. Es la única navegación extra en la portada misma.

### Key Flows

- F1. Quien llega de YouTube abre `/`, lee el héroe actual y sigue "Suscribirme a la newsletter", "Explorar videos" o uno de los tres enlaces bajo el héroe.
- F2. Quien busca una charla, un taller o una colaboración de canal llega a esas páginas desde la línea de la portada, sin pasar por una grilla de videos.

### Acceptance Examples

- AE1. **Covers R2, R3.** **Given** la portada después de este trabajo, **when** alguien lee el héroe, **then** ceja, título, párrafo y las dos etiquetas de botón coinciden con el copy de hoy.
- AE2. **Covers R5.** **Given** un viewport de escritorio, **when** mira la foto, **then** pega al canto de arriba del bloque tinta, el techo blanco no queda como franja sobre la cara, y el motivo de líneas no se dibuja encima del retrato.
- AE3. **Covers R6.** **Given** la portada, **when** hace scroll, **then** no ve la grilla de temas, videos destacados, un segundo retrato ni la banda Colaboremos, y sí ve Talleres, Historia y Colaboraciones debajo del héroe.
- AE4. **Covers R5.** **Given** un viewport más estrecho que `lg`, **when** abre `/`, **then** el copy y los botones del héroe están a la vista y la columna de foto puede no estar.

### Success Criteria

- Suben las suscripciones confirmadas a la newsletter respecto de la portada actual (métrica de STRATEGY).
- Siguen llegando contactos de colaboración y/o talleres o charlas, o gente que Carolina conoce comenta el sitio.
- Quien llega de YouTube puede decir, sin pasar por una grilla de videos, que esta página es la casa de TechFoundersLab y no otro índice de YouTube.

### Scope Boundaries

**Deferred for later**

- Rediseño de contenido de Sobre mí.
- Poner `/libros` en la portada o en la cabecera.
- Reescribir el héroe como contraste YouTube versus newsletter.
- Mostrar la foto del héroe por debajo de `lg`.
- Interruptor claro/oscuro.
- Borrar el arreglo `themes` de `content/site.ts` (queda sin consumidores).
- Recortar o sustituir `public/images/clagos.jpeg` (lo comparte Sobre mí).

**Outside this product's identity**

- Una portada de vendedor de cursos.
- Una portada que hable solo con la voz del segmento junior de STRATEGY.
- Volver a estilar tokens, tipografía o motivo (ya está en `main`).

### Dependencies / Assumptions

- El lenguaje visual en `main` se mantiene: tinta, papel, señal, Space Grotesk, BrandMotif al lado del título y nunca sobre la foto.
- El archivo del retrato sigue siendo `public/images/clagos.jpeg`.
- La cabecera ya incluye Talleres y Colaboraciones; Historia es `/sobre-mi`.
- Evidencia de Carolina: pocas suscripciones a la newsletter, un pedido de charla, colaboraciones de canal que llegan solas, muy pocas capacitaciones.

### Sources / Research

- `STRATEGY.md`: one-liner; métrica de newsletter; usuario primario juniors (el interlocutor de este plan sigue siendo quien llega por Carolina).
- `app/page.tsx`: las seis secciones actuales y el copy del héroe.
- `docs/plans/2026-12-12-1510-feat-lenguaje-visual-plan.md`: el rediseño de contenido de la portada quedó diferido; el overlay sobre la foto está prohibido.
- `docs/plans/2026-12-12-1243-feat-pagina-talleres-plan.md`: el enlace a talleres desde la portada quedó como follow-up.
- `app/globals.css`: `.container-page` es `min(1180px, calc(100% - 2rem))` centrado; el héroe de hoy vive entero dentro y usa `py-20` + `items-center`, así que la foto no pega al canto sin un layout nuevo.
- `components/page-hero.tsx`: no sirve para home (sin `.display`, botones ni foto).
- `app/videos/page.tsx`: sigue siendo el único sitio que necesita `getYouTubeVideos` después de este trabajo.
- `lib/workshop-request.test.ts`: único test del repo; `npm test` no cubre la portada.

---

## Planning Contract

### Key Technical Decisions

- KTD1. **El héroe de home sigue siendo local; la foto sangra al canto de la sección tinta.** No se usa `PageHero`. En escritorio la columna de foto llega al borde de arriba y al de la derecha de la sección (el borde de la pantalla), no al margen de `.container-page`. El grid de dos columnas vive en la sección tinta a ancho completo. La columna de texto conserva el inset horizontal de `.container-page` y centra el bloque de copy en vertical; la foto no se recentra. El padding vertical no envuelve la foto. (session-settled: user-approved — chosen over leaving the photo inside the 1180px column: R5 is the ink block, which is already full-bleed)
- KTD2. **El recorte del techo blanco es `object-position` en el `Image` de home, no un jpeg nuevo.** Sobre mí sigue con `object-cover` centrado. El valor de partida es el de la sonda visual (`object-[50%_18%]`); se afina en el navegador. No hubo bake-off: recortar el archivo o duplicarlo se revierte barato y rompería Sobre mí.
- KTD3. **La línea de tres enlaces va en papel, justo debajo del héroe, con `border-t border-ink/15`.** No entra en la tinta. Etiquetas Talleres, Historia, Colaboraciones. Es un `nav` con `aria-label` distinto de "Navegación principal" (por ejemplo "Salidas de la portada"). En móvil se apilan o se envuelven; no hay un tercer patrón. (session-settled: user-approved — chosen over keeping the three links inside the ink block)
- KTD4. **Home deja de pedir YouTube y de montar `NewsletterForm`.** `getYouTubeVideos` queda en `/videos`. El formulario oscuro sigue en `/newsletter`. Eso sustituye, solo en home, el KTD4 del plan de lenguaje visual que ponía el formulario en la portada.
- KTD5. **Sin arnés de tests de UI.** La prueba es typecheck, build y recorrido en el navegador, como el plan de lenguaje visual. (session-settled: user-approved — chosen over adding a UI test harness)

### High-Level Technical Design

```mermaid
flowchart TB
  subgraph ink [Seccion tinta full-bleed]
    Copy[Copy y botones con inset tipo container]
    Photo[Foto sangrada arriba-derecha]
  end
  Links[Linea papel: Talleres Historia Colaboraciones]
  ink --> Links
  Copy -->|"Explorar videos"| Videos["/videos"]
  Copy -->|"Suscribirme"| NL["/newsletter"]
  Links --> T["/talleres"]
  Links --> H["/sobre-mi"]
  Links --> C["/colaboraciones"]
```

### Assumptions

- El valor exacto de `object-position` se cierra en el navegador cuando se vea el techo blanco y la cara.
- `min-h-[760px]` del héroe actual se puede bajar si la foto a sangrado ya llena la primera vista; no hay una altura de producto fija.
- Cabecera sticky sigue encima del héroe; el canto de arriba de la foto es el de la sección, no el del viewport bajo el header.

### Sequencing

U1 primero. U2 depende de U1.

### Risks

- Si el motivo se posiciona absoluto a la derecha del bloque, tapa la foto y falla R5.
- `object-cover` sin `object-position` deja otra vez la franja blanca del jpeg.
- Quitar las tarjetas de tema deja `/videos?categoria=…` sin entrada desde home; es el recorte de R6, no un fallo.

---

## Implementation Units

### U1. Hero a sangrado

- **Goal:** en escritorio la foto pega al canto de la tinta y el copy de hoy sigue a la izquierda.
- **Requirements:** R2, R3, R4, R5 (KTD1, KTD2).
- **Dependencies:** ninguna.
- **Files:** modificar `app/page.tsx`.
- **Approach:**
  1. Conservar ceja, título, párrafo, botones y `BrandMotif` en la columna izquierda, per R2 y R3.
  2. El grid de dos columnas va en el `section` tinta a ancho completo, no un solo `.container-page` envolviendo copy y foto. `py-20` y el inset de `.container-page` quedan en la columna de texto; esa columna centra el copy en vertical. La columna de foto queda fuera del máximo de 1180px, `hidden lg:block`, altura de la sección, `overflow-hidden`.
  3. `Image` con `fill`, `object-cover` y `object-position` per KTD2. Nombre y rol debajo de la imagen, no encima.
  4. Motivo solo en la columna de texto.
- **Patterns to follow:** el héroe local actual de `app/page.tsx` (no `PageHero`); `Image` `fill` + `object-cover` de Sobre mí, más `object-position` nuevo.
- **Execution note:** Esto es layout; la prueba es el navegador en escritorio, no `npm test`.
- **Test scenarios:**
  - Covers AE1. Ceja, título, párrafo y las dos etiquetas de botón coinciden con el copy de hoy.
  - Covers AE2. En viewport `lg` o más, la foto toca el canto de arriba y el de la derecha de la sección tinta; no hay franja blanca sobre la cara; el motivo no cubre el retrato.
  - Covers AE4. Por debajo de `lg` se ven copy y botones; la columna de foto puede no estar.
- **Verification:** `npm run typecheck` pasa. Recorrido de `/` en escritorio y 320px.

### U2. Portada corta y línea de salidas

- **Goal:** debajo del héroe solo queda Talleres, Historia y Colaboraciones; desaparecen las otras secciones de home.
- **Requirements:** R6, R7 (KTD3, KTD4).
- **Dependencies:** U1.
- **Files:** modificar `app/page.tsx`.
- **Approach:**
  1. Quitar temas, videos destacados, franja de newsletter, segunda foto y banda Colaboremos, per R6.
  2. Añadir la línea de tres enlaces per KTD3, con `aria-label` propio. Destinos `/talleres`, `/sobre-mi`, `/colaboraciones`. Objetivo táctil no menor que los enlaces móviles de la cabecera.
  3. Retirar imports y el `async` de YouTube per KTD4. No borrar `themes` de `content/site.ts`.
- **Patterns to follow:** `border-t border-ink/15` de las filas de temas y talleres; `nav` horizontal de `components/header.tsx` para el ritmo de enlaces, no para el markup del menú.
- **Execution note:** Layout y recorte de secciones; la prueba es el navegador, no `npm test`.
- **Test scenarios:**
  - Covers AE3. En `/` no aparecen temas, videos destacados, segundo retrato ni Colaboremos; sí aparecen Talleres, Historia y Colaboraciones bajo el héroe.
  - Covers F1 / F2. Cada uno de los cinco destinos (videos, newsletter, talleres, historia, colaboraciones) abre la ruta correcta.
  - `/videos` sigue cargando el feed; `/newsletter` sigue mostrando el formulario.
- **Verification:** `npm run typecheck` y `npm run build` pasan. Recorrido de `/` y clic a las cinco salidas.

---

## Verification Contract

| Comando o revisión | Cuándo | Qué prueba |
|---|---|---|
| `npm run typecheck` | Después de cada unidad | Tipos de `app/page.tsx` |
| `npm run build` | Después de U2 | Home síncrono y videoteca intacta |
| Recorrido en el navegador con `npm run dev` | Después de U1 y U2 | AE1–AE4, F1, F2, overflow a 320px |
| `npm test` | No aplica a este trabajo | Solo valida solicitudes de talleres |

Rutas mínimas: `/` (escritorio y 320px), `/videos`, `/newsletter`, `/talleres`, `/sobre-mi`, `/colaboraciones`.

---

## Definition of Done

- U1 y U2 cumplen su Verification.
- El Product Contract (R1–R7, AE1–AE4) se sostiene en pantalla.
- No queda código de las secciones retiradas en `app/page.tsx`.
- Carolina da el visto en escritorio y en celular.
