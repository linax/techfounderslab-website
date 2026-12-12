---
title: Lenguaje visual del sitio - Plan
type: feat
date: 2026-12-12
topic: lenguaje-visual
artifact_contract: ce-unified-plan/v1
product_contract_source: ce-brainstorm
execution: code
---

# Lenguaje visual del sitio - Plan

## Goal Capsule

- **Objetivo:** quien abre cualquier página pública reconoce de inmediato el sitio de una ingeniera senior de software y magíster en innovación, no una landing de cursos ni una plantilla genérica.
- **Means:** tokens de Tailwind 4, Space Grotesk y Space Mono en el layout, un motivo SVG compartido y restilo de las piezas existentes (KTD1, KTD2, KTD3).
- **Autoridad de producto:** esta Product Contract y `STRATEGY.md` (marca TechFoundersLab, one-liner "Del código a la creación de oportunidades.", posicionamiento sin hype).
- **Condiciones de parada:** detenerse y preguntar si la implementación reescribe textos o el orden de secciones de la portada o de Sobre mí, introduce un segundo color de marca, o pone el motivo de líneas encima de la foto.
- **Quién termina:** `ce-work` implementa y verifica en el navegador; Carolina da el visto en pantalla.
- **Bloqueos abiertos:** ninguno.

---

## Product Contract

Product Contract preservation: unchanged.

### Summary

Un lenguaje visual común para todas las páginas públicas: portadas de tinta, naranja como única señal, títulos grandes y livianos, secciones de lectura sobre papel, y un motivo de líneas finas que nunca se dibuja encima de la foto.

### Problem Frame

El sitio ya tiene contenido y secciones que funcionan, pero se ve como una plantilla competente: Arial, azul, teal y amarillo, tarjetas redondeadas con sombra, y una franja azul de newsletter. Carolina quiere que se sienta innovación y criterio — los sitios que cita son IDEO, Strategyzer y x.company — y que no se parezca a un vendedor de cursos ni a una página hecha con IA.

Ese vacío de carácter es independiente de reescribir la portada o la historia de Sobre mí. Cambiar primero el lenguaje visual deja esas dos páginas listas para un rediseño de contenido posterior, sin mezclar estilos viejos y nuevos en cabecera y pie.

### Key Decisions

- **Dirección A con el naranja de C, no lima ni un color propio ni editorial claro.** Tinta oscura, una sola señal, títulos livianos, líneas de pelo. Governs R1, R5, R7. (session-settled: user-directed — chosen over dirección B color propio y dirección C editorial claro: Carolina eligió A y pidió el naranja de C en lugar del lima)
- **Oscuro en portadas y momentos de marca; claro en lectura, formularios y listas.** Sin interruptor claro/oscuro. Governs R6, R11. (session-settled: user-directed — chosen over sitio entero oscuro o un botón para cambiar de tema: mezcla el carácter de A con páginas que se pueden leer)
- **Space Grotesk para títulos y texto, Space Mono para etiquetas.** Governs R4, R5. (session-settled: user-directed — chosen over IBM Plex (técnica y seria) y Newsreader+Inter (editorial con serif): más personalidad de laboratorio, sin serif de publicación)
- **La portada y Sobre mí heredan el lenguaje y conservan estructura y contenido.** Governs R12. (session-settled: user-directed — chosen over no tocarlas o rediseñarlas ahora: evita un sitio a dos estilos y deja su rediseño para un brainstorm propio)
- **Un motivo de marca (curva, círculos, triángulo) en la portada de cada página, con variaciones.** Governs R8. (session-settled: user-directed — chosen over usarlo solo sobre la foto o no usarlo: da firma de innovación sin recargar las páginas de lectura)
- **La foto de Carolina no lleva el motivo de líneas encima.** El motivo va al lado o alrededor del título, nunca sobre el retrato. Governs R9. (session-settled: user-directed — chosen over el overlay de la muestra A: Carolina pidió la foto limpia)
- **El naranja de señal no es texto de lectura sobre papel.** Sobre papel el texto naranja es el tono más oscuro; un control relleno de naranja lleva texto tinta, no blanco. Governs R2. (session-settled: user-approved — chosen over usar #e4572e como texto sobre claro: #e4572e sobre blanco queda en 3.68:1 y no cumple AA)

<!-- ce-section: work-relationships -->
### How This Work Fits Together

Este plan cubre solo el lenguaje visual compartido. Lo que sigue es cómo se entiende hoy el trabajo alrededor, no un roadmap comprometido.

- Rediseño de contenido y estructura de la portada (a quién le habla el sitio).
  - Depends on este lenguaje.
  - Can proceed independently of este plan una vez que el lenguaje esté aplicado.
  - Still to decide: quién es el interlocutor de la portada y qué bloques la componen.
- Rediseño de contenido de Sobre mí (historia, logros, proyectos, empresas, podcast).
  - Depends on este lenguaje.
  - Shares la foto y el motivo con la portada.
  - Still to decide: qué se cuenta y en qué orden.
- Sección de talleres ya publicada (`docs/plans/2026-12-12-1243-feat-pagina-talleres-plan.md`).
  - Este plan la reestiliza; no cambia temas, textos ni el formulario.

### Requirements

**Paleta y contraste**

- R1. Las superficies de marca son tinta `#121826` y papel `#fbfaf7`; la única señal es naranja `#e4572e`; el naranja para texto sobre papel es `#c2410c`. Azul, teal y amarillo dejan de ser color de marca en páginas públicas, cabecera, pie, ícono y vista previa al compartir.
- R2. Todo texto de lectura y de interfaz cumple WCAG AA contra su fondo. El naranja `#e4572e` no se usa como texto de lectura sobre papel o blanco. Un control relleno de `#e4572e` usa texto tinta, no blanco.
- R3. El anillo de foco visible usa naranja, no amarillo.

**Tipografia**

- R4. Títulos y texto de lectura usan Space Grotesk. Etiquetas, cejas y metadatos usan Space Mono.
- R5. Los títulos de portada son grandes y de peso liviano, con tracking cerrado, no extra-bold.

**Ritmo de superficies**

- R6. Cada página pública abre con una portada de tinta y sigue en papel o blanco para lectura, listas y formularios. La tinta vuelve solo en momentos de marca: pie, bloque de newsletter, CTAs de cierre.

```mermaid
flowchart TB
  H[Cabecera papel]
  D[Portada tinta: titulo liviano + motivo]
  L[Lectura papel: listas, formularios]
  B[Momento de marca tinta]
  F[Pie tinta]
  H --> D --> L --> B --> F
```

- R7. Listas, filas de hechos y grupos de tarjetas se separan con líneas de pelo, no con tarjetas elevadas y muy redondeadas.

**Motivo y foto**

- R8. Un motivo de trazo fino — curva, círculos y triángulo — aparece en la portada de cada página pública, con variación por página, como dibujo junto al título.
- R9. La foto de Carolina aparece solo en la portada del sitio y en Sobre mí. No lleva motivo de líneas, ni trazo, ni dibujo sobre el rostro o el pelo. Nombre y cargo van al lado o debajo, no como recubrimiento de la imagen.

```mermaid
flowchart TB
  subgraph home [Portada y Sobre mi]
    P[Foto limpia]
    M1[Motivo al lado del titulo]
  end
  subgraph other [Resto de paginas]
    M2[Motivo en la portada]
  end
```

**Piezas compartidas**

- R10. Cabecera, pie, portadas de página, tarjetas de video, tarjetas de tema, formularios, bloque de newsletter, botones y foco usan este lenguaje en todas las páginas públicas.
- R11. El bloque de newsletter es un momento de marca en tinta con señal naranja, no una franja azul.
- R12. La portada del sitio y Sobre mí conservan el orden de secciones y los textos actuales. Este trabajo solo les aplica el lenguaje.
- R13. El ícono del sitio y la imagen al compartir un enlace usan tinta y naranja de señal.

### Acceptance Examples

- AE1. **Covers R9.** **Given** alguien abre la portada o Sobre mí, **when** mira la foto, **then** no hay curva, círculos ni triángulo dibujados encima, y el nombre no tapa el rostro.
- AE2. **Covers R8.** **Given** alguien abre `/talleres` o `/videos`, **when** mira la portada, **then** ve el motivo de líneas y no ve la foto.
- AE3. **Covers R2.** **Given** una etiqueta naranja sobre papel, **when** se mide el contraste, **then** el color es `#c2410c` (o más oscuro), no `#e4572e`.
- AE4. **Covers R2.** **Given** un botón relleno naranja, **when** se lee su etiqueta, **then** el texto es tinta, no blanco.
- AE5. **Covers R12.** **Given** la portada después de este trabajo, **when** se recorre de arriba abajo, **then** las secciones siguen en el mismo orden y con los mismos textos, solo restilizadas.
- AE6. **Covers R11.** **Given** el bloque de newsletter en la portada o en `/newsletter`, **when** se mira el fondo, **then** es tinta, no azul.

### Success Criteria

- Carolina recorre portada, talleres, videos, newsletter, Sobre mí, colaboraciones, libros y privacidad y reconoce el mismo lenguaje, sin restos de azul, teal o amarillo de marca.
- Una persona que conoce IDEO o Strategyzer no confunde el sitio con una academia de cursos ni con una landing genérica.
- El contraste de R2 se cumple en portada oscura y en lectura clara, comprobado al menos en los títulos, el cuerpo, las etiquetas naranjas y los botones.

### Scope Boundaries

**Deferred for later**

- Rediseño de contenido y estructura de la portada.
- Rediseño de contenido de Sobre mí.
- Textos finales pendientes de talleres y anuncio del libro.
- Tema claro/oscuro a elección de quien visita.

**Outside this product's identity**

- Estética de vendedor de cursos (academia.holamundo.io, midu.dev).
- Estética infantil o de portfolio lúdico (frani.be), aunque se conserve la libertad creativa del motivo.
- Lima de la muestra A, paleta de varios colores, o títulos con serif editorial.

### Dependencies / Assumptions

- Space Grotesk y Space Mono están disponibles para uso en la web (SIL Open Font License, Google Fonts).
- La foto a usar es la que ya está en el sitio (`public/images/clagos.jpeg`).
- Contraste medido sobre `#121826` y blanco: `#e4572e` sobre tinta 4.81:1 (pasa AA); `#e4572e` sobre blanco 3.68:1 (no pasa); `#c2410c` sobre blanco 5.18:1 (pasa); blanco sobre `#e4572e` 3.68:1 (no pasa); tinta sobre `#e4572e` 4.81:1 (pasa).
- Las páginas de talleres ya usan portada oscura, filas regladas y columna de etiqueta; este trabajo las alinea a la paleta, la tipografía y el motivo, no inventa un tercer esqueleto.
- Space Grotesk es variable (eje 300–700). Space Mono solo tiene pesos 400 y 700.
- Los colores semánticos de éxito y error en los formularios (verde, ámbar de aviso) no son color de marca.

### Sources / Research

- `app/globals.css`: Arial global; tokens `--ink` `#101827`, `--blue`, `--teal`, `--paper`, `--yellow`; foco amarillo. Sin bloque `@theme`, así que Tailwind 4 no expone esos tokens como utilidades.
- `app/page.tsx`: portada oscura con foto, tarjetas redondeadas, franja `bg-blue-600` de newsletter, segundo uso de la foto, CTA oscuro de cierre.
- `components/page-hero.tsx`: portada oscura compartida por Sobre mí, libros, videos y colaboraciones.
- `components/workshop-layout.tsx`: portada oscura con filas regladas; referencia de ritmo a extender, no a sustituir.
- `components/header.tsx` y `components/footer.tsx`: "Lab" en azul; pie ya oscuro.
- `app/icon.tsx` y `app/opengraph-image.tsx`: tinta `#101827` y blanco, sin naranja. `ImageResponse` de `next/og`, flex only.
- `STRATEGY.md`: one-liner y posicionamiento sin hype.
- `docs/plans/2026-12-12-1243-feat-pagina-talleres-plan.md`: el rediseño del sitio quedó como trabajo posterior independiente.
- Next.js 16.5.1: `next/font/google` vigente; `@next/font` retirado. Space Grotesk variable; Space Mono exige `weight` `400` y/o `700`.
- Tailwind 4.3.3: `@theme inline` para `--color-*` y `--font-*`. No hay `tailwind.config`.

---

## Planning Contract

### Key Technical Decisions

- KTD1. **Los colores de marca viven en `@theme` de Tailwind 4 y se usan como utilidades.** `--color-ink`, `--color-paper`, `--color-signal`, `--color-signal-text`. Cambiar solo `:root` no pinta el sitio: el color real está en `bg-blue-*`, `text-teal-*` y hex `#101827`.
- KTD2. **Las fuentes se cargan con `next/font/google` en `app/layout.tsx`.** `Space_Grotesk` variable (latin) y `Space_Mono` pesos 400 y 700, expuestas como `--font-space-grotesk` y `--font-space-mono`, mapeadas en `@theme` a `font-sans` y `font-mono`. Se elige esto frente a un `<link>` a Google Fonts porque Next las descarga en el build y las sirve desde el origen.
- KTD3. **Un componente de motivo y dos portadas, más héroes locales en home y newsletter.** `BrandMotif` es nuevo. `PageHero` y `WorkshopHero` comparten tratamiento (tinta, título liviano, ceja mono, motivo) y siguen siendo dos piezas. Home y `/newsletter` no usan `PageHero`; sí reciben `BrandMotif`.
- KTD4. **`NewsletterForm` en variante oscura sobre tinta; los demás formularios sobre papel.** Home y `/newsletter` son el momento de marca de R11. Colaboraciones y talleres dejan el panel tinta. (session-settled: user-approved — chosen over formulario de papel debajo de la portada de `/newsletter`: el bloque de newsletter es el momento de marca)
- KTD5. **Ícono y Open Graph cambian color, no tipografía.** Siguen con flex e `ImageResponse`. No se embeben TTF. (session-settled: user-approved — chosen over cargar Space Grotesk en Satori: R13 pide tinta y naranja, no la cara)
- KTD6. **Sin framework de pruebas visuales.** La prueba es typecheck, build y recorrido en el navegador. `npm test` no cubre esto.

### High-Level Technical Design

```mermaid
flowchart TB
  Tokens["globals.css @theme + layout fonts"]
  Tokens --> Chrome[Header Footer]
  Tokens --> Motif[BrandMotif]
  Motif --> PageHero
  Motif --> WorkshopHero
  Motif --> HomeHero[Home hero local]
  Motif --> NewsHero[Newsletter hero local]
  PageHero --> Inner[videos libros colaboraciones privacidad sobre-mi]
  WorkshopHero --> Talleres
  Tokens --> Shared[VideoCard NewsletterForm forms]
  Shared --> Inner
  Shared --> HomeHero
  Shared --> NewsHero
  Tokens --> OG[icon.tsx opengraph-image.tsx]
```

### Assumptions

- El motivo se escala o reordena dentro de `.container-page` y sigue visible a 320px. `overflow-hidden` solo recorta trazo que sobresale, no esconde la marca.
- Nombre y cargo pasan a debajo de la foto, dentro del mismo bloque, en todos los anchos. No hay fila de pie de foto al lado de la imagen. Eso no reordena secciones (R9, R12).
- `/privacidad` recibe `PageHero` y conserva el artículo legal.

### Sequencing

U1 primero. U2 y U3 dependen de U1 y pueden ir en paralelo. U4 y U5 dependen de U2 y U3. U6 depende de U1.

### Risks

- Dejar `font-black` o peso 850 sobre Space Grotesk produce negrita falsa: los títulos de portada bajan a peso liviano (R5).
- Un botón naranja dentro de un formulario tinta hereda `text-white` y falla R2 si no se fija texto tinta.
- `.grid-lines` en home y newsletter compite con el motivo; se retira, no se combina.

---

## Implementation Units

### U1. Tokens, fuentes y clases globales

- **Goal:** el sitio tiene tinta, papel, naranja y las dos caras disponibles en utilidades, antes de tocar páginas.
- **Requirements:** R1, R3, R4, R5 (KTD1, KTD2).
- **Dependencies:** ninguna.
- **Files:** modificar `app/globals.css`, `app/layout.tsx`.
- **Approach:**
  1. Declarar `@theme inline` con `--color-ink` `#121826`, `--color-paper` `#fbfaf7`, `--color-signal` `#e4572e`, `--color-signal-text` `#c2410c`, `--font-sans` y `--font-mono`.
  2. Cargar `Space_Grotesk` y `Space_Mono` en el layout según KTD2 y poner las clases `variable` en `<html>`.
  3. Body usa `font-sans` y color tinta. `.eyebrow` pasa a Space Mono y deja el color al contexto (`text-signal` en tinta, `text-signal-text` en papel).
  4. `.display` y `.section-title` bajan a peso liviano. Foco a `--color-signal`. Quitar o neutralizar `.card-lift` y `.grid-lines`.
  5. Retirar `--blue`, `--teal`, `--yellow` del chrome público.
- **Patterns to follow:** Tailwind 4 `@theme` en CSS; `next/font/google` con `variable` y `subsets: ['latin']`.
- **Execution note:** Esto es configuración visual; la prueba es humo en el navegador, no `npm test`.
- **Test scenarios:**
  - Tras U1, inspeccionar el HTML: `--font-space-grotesk` y `--font-space-mono` existen en el documento.
  - El anillo de foco de un enlace es naranja, no amarillo.
- **Verification:** `npm run typecheck` pasa. El body ya no declara Arial.

### U2. Motivo, portadas, cabecera y pie

- **Goal:** cada página puede abrir en tinta con el motivo, y cabecera y pie ya no usan azul.
- **Requirements:** R5, R6, R8, R10 (KTD3).
- **Dependencies:** U1.
- **Files:** crear `components/brand-motif.tsx`. Modificar `components/page-hero.tsx`, `components/workshop-layout.tsx`, `components/header.tsx`, `components/footer.tsx`.
- **Approach:**
  1. `BrandMotif` dibuja curva, círculos y triángulo en SVG, `aria-hidden`, con una variante por página. El trazo es señal. Se escala o reordena dentro de `.container-page` y sigue visible a 320px. `overflow-hidden` solo recorta trazo que sobresale.
  2. `PageHero` usa tokens, título liviano, ceja mono y el motivo. Sigue sin foto.
  3. `WorkshopHero` aplica el mismo tratamiento y conserva `back` y el `dl` de hechos. `WorkshopSection` solo recolorea.
  4. Cabecera papel: "Lab" y hovers a señal. Marca TF en tinta. Pie tinta: "Lab" a señal. No poner `"use client"` en layout ni en páginas.
- **Patterns to follow:** `components/workshop-layout.tsx` para el ritmo de portada; `components/icons.tsx` no se reutiliza para el motivo.
- **Test scenarios:**
  - Covers AE2. `/videos` y `/talleres` muestran el motivo y no muestran la foto.
  - "Lab" en cabecera y pie no es azul.
  - En 320px no hay scroll horizontal en `/videos` ni en `/talleres`, y el motivo sigue visible.
- **Verification:** `npm run typecheck` pasa. Revisión en el navegador de una página `PageHero` y una `WorkshopHero`.

### U3. Tarjetas, formularios y newsletter

- **Goal:** las piezas que se repiten usan naranja, líneas de pelo y el contraste de R2.
- **Requirements:** R2, R7, R10, R11 (KTD4).
- **Dependencies:** U1.
- **Files:** modificar `components/video-card.tsx`, `components/video-library.tsx`, `components/newsletter-form.tsx`, `components/collaboration-form.tsx`, `components/workshop-request-form.tsx`.
- **Approach:**
  1. `VideoCard` pierde elevación redondeada; el play badge es señal con texto tinta (R2, AE4).
  2. `VideoLibrary`: panel de búsqueda y estado vacío a papel y líneas de pelo (R7). No cambia el comportamiento de búsqueda.
  3. Formularios de colaboración y talleres pasan a papel. Botón relleno señal con texto tinta explícito, no heredado.
  4. `NewsletterForm` conserva `dark` para home y `/newsletter` según KTD4. El botón oscuro también es señal con texto tinta.
  5. Estados de éxito y error de los formularios pueden seguir en verde/ámbar semántico.
- **Patterns to follow:** las clases locales actuales; no extraer un `<Button>` genérico.
- **Test scenarios:**
  - Covers AE4. El botón de enviar de newsletter, colaboraciones y talleres tiene texto tinta sobre naranja.
  - Covers AE3. Una ceja o etiqueta naranja sobre papel usa `signal-text`, no `signal`.
- **Verification:** `npm run typecheck` pasa. Un envío de prueba en cada formulario sigue funcionando.

### U4. Paginas interiores

- **Goal:** videos, libros, colaboraciones, talleres, newsletter y privacidad abren en tinta y leen en papel.
- **Requirements:** R6, R7, R8, R10, R11 (KTD3, KTD4).
- **Dependencies:** U2, U3.
- **Files:** modificar `app/videos/page.tsx`, `app/libros/page.tsx`, `app/colaboraciones/page.tsx`, `app/talleres/page.tsx`, `app/talleres/[slug]/page.tsx`, `app/newsletter/page.tsx`, `app/privacidad/page.tsx`.
- **Approach:**
  1. Sustituir `blue`/`teal`/hex y tarjetas elevadas por tokens y líneas de pelo. No cambiar copy ni slugs.
  2. `/privacidad` gana `PageHero` y conserva el artículo.
  3. `/newsletter` usa portada local de tinta (no `PageHero`) con `BrandMotif`, título liviano, ceja mono y `NewsletterForm dark`. Se retira la tarjeta blanca y `.grid-lines`.
  4. Talleres: `WorkshopHero` con motivo; el formulario de tema queda en papel (U3).
  5. Libros: la pastilla ámbar deja de ser color de marca.
- **Patterns to follow:** `app/talleres/page.tsx` para listas regladas.
- **Test scenarios:**
  - Covers AE2. `/talleres` y `/videos` muestran motivo y no foto.
  - Covers AE6. El bloque de newsletter en `/newsletter` es tinta, no azul ni tarjeta blanca. Muestra el motivo y no muestra foto.
  - `/privacidad` abre con portada tinta y el texto legal sigue debajo.
  - Ninguna de estas rutas muestra azul o teal de marca.
- **Verification:** recorrido en el navegador de las siete rutas: `/videos`, `/libros`, `/colaboraciones`, `/talleres`, `/talleres/ia-para-desarrollar-software`, `/newsletter`, `/privacidad`. `npm run build` pasa.

### U5. Portada y Sobre mi

- **Goal:** home y Sobre mí heredan el lenguaje, conservan orden y textos, y la foto queda limpia.
- **Requirements:** R8, R9, R11, R12 (KTD3, KTD4).
- **Dependencies:** U2, U3.
- **Files:** modificar `app/page.tsx`, `app/sobre-mi/page.tsx`.
- **Approach:**
  1. Home sigue con hero local de dos columnas. Motivo junto al título, no hijo del `Image`. Retirar `.grid-lines`.
  2. Nombre y cargo salen de encima de `clagos.jpeg` y quedan debajo de la imagen, en el mismo bloque, en todos los anchos. El segundo retrato de home (ceja "La persona detrás del laboratorio") igual. No hay fila de pie de foto al lado de la imagen. La columna de foto del hero de home sigue `hidden lg:block`.
  3. Tarjetas de tema a filas de pelo. Franja de newsletter a tinta con `NewsletterForm dark`. CTA de cierre a tokens, sin radio de plantilla.
  4. Sobre mí: `PageHero` con motivo; foto limpia; copy intacto.
- **Patterns to follow:** el hero actual de `app/page.tsx` para la estructura de dos columnas.
- **Execution note:** Esta unidad es el filo de R9/R12; no reordenar secciones para "arreglar" la foto.
- **Test scenarios:**
  - Covers AE1. En home y Sobre mí la foto no tiene motivo ni nombre encima del rostro.
  - Covers AE5. Las secciones de home siguen en el mismo orden y con los mismos textos.
  - Covers AE6. La franja de newsletter de home es tinta, no `bg-blue-600`.
  - En viewport menor que `lg` la foto del hero puede seguir oculta; Sobre mí muestra la foto limpia.
- **Verification:** recorrido de `/` y `/sobre-mi` en escritorio y 320px.

### U6. Icono y Open Graph

- **Goal:** al compartir un enlace y en la pestaña se ve tinta y naranja.
- **Requirements:** R13 (KTD5).
- **Dependencies:** U1.
- **Files:** modificar `app/icon.tsx`, `app/opengraph-image.tsx`.
- **Approach:**
  1. Fondos `#121826`, señal `#e4572e` en un acento. Flex only, sin grid.
  2. No pasar `fonts` a `ImageResponse`. No importar `next/font` aquí.
  3. El ícono 32px es la marca TF; el OG 1200×630 puede un bloque de acento, no el SVG del motivo.
- **Patterns to follow:** el `ImageResponse` actual con `{ ...size }` e estilos inline.
- **Test scenarios:**
  - El PNG de `/opengraph-image` es tinta con naranja, sin azul.
  - `/icon` es tinta con TF; no usa CSS grid.
- **Verification:** `npm run build` genera los PNG. Abrir `/icon` y `/opengraph-image` en el navegador.

---

## Verification Contract

| Comando o revisión | Cuándo | Qué prueba |
|---|---|---|
| `npm run typecheck` | Después de cada unidad | Tipos de layout, componentes y páginas |
| `npm run build` | Después de U4 y al final | App, ícono y OG |
| Recorrido en el navegador con `npm run dev` | Después de U4, U5 y U6 | AE1–AE6, overflow a 320px, foco naranja, botones con texto tinta |
| `npm test` | No aplica a este trabajo | Solo valida solicitudes de talleres |

Rutas mínimas del recorrido: `/`, `/sobre-mi`, `/talleres`, `/talleres/ia-para-desarrollar-software`, `/videos`, `/newsletter`, `/colaboraciones`, `/libros`, `/privacidad`.

---

## Definition of Done

- Todas las unidades cumplen su Verification.
- `npm run typecheck` y `npm run build` pasan.
- AE1–AE6 se cumplen en el recorrido.
- No queda azul, teal o amarillo de marca en páginas públicas, cabecera, pie, ícono u Open Graph.
- No queda código de intentos descartados en el diff.
