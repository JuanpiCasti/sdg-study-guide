# Guía para escribir capítulos

Sitio de estudio de *Preparación y evaluación de proyectos* (Sapag Chain, 6.ª ed.). Astro 7 + Starlight 0.43. Antes de escribir, leer el piloto: `src/content/docs/fundamentos/estudio-de-proyectos.mdx` (conceptual) y las páginas de `src/content/docs/evaluacion/criterios/` (técnico). Son la referencia de tono, profundidad y uso de componentes.

## Decisiones editoriales (fijas)

- **Texto propio.** Síntesis con redacción propia, nunca párrafos copiados del libro ni citas largas. Lo que sí se mantiene fiel: fórmulas, cifras de los ejemplos, terminología.
- **Español neutro e impersonal**, con la terminología del libro ("se calcula", "el inversionista"). Nada de voseo ("podés", "mirá") ni "acá".
- **Sin referencias al libro dentro del contenido:** no poner números de sección, de página, de ecuación ni de cuadro ("Cuadro 6.3", "p. 95", "ec. 15.17"). La fuente se cita sola en el pie de cada página.
- **Organización por tema**, no espejo de las secciones del libro. Se puede reordenar si queda más claro.
- **No se incluyen** las "Preguntas y problemas" del final de capítulo.
- **Niveles:**
  - *Conceptual* (caps. 1–4, 10, 11): claro y conciso, cubriendo todos los conceptos del capítulo. Definiciones en `<Definicion>`, diagramas cuando una figura del libro ayude. Termina con `## Ideas clave`.
  - *Intermedio* (caps. 5, 7, 8, 9, 17, 18, 19): todas las fórmulas con sus variables definidas, y el ejemplo principal de cada tema resuelto con tablas y gráfico.
  - *Técnico completo* (caps. 6, 12, 13, 14, 16): todas las fórmulas y **todos** los ejemplos del libro, paso a paso, con tablas y gráficos.
- **Fe de erratas:** los ejemplos se cargan como datos y se recalculan. Si el libro difiere más allá del redondeo, se muestra con `<Verificacion>` (automático) o `<Errata>` (para errores en fórmulas o texto). Antes de declarar una errata, confirmar mirando la página renderizada del PDF.
- **Puente con la cursada:** solo donde la cursada usa otro nombre o arma el cálculo de otra forma. Va en `<Puente>`, breve y sin mezclar con el contenido del libro.

## Estructura de archivos

- Páginas: `src/content/docs/<grupo>/<capitulo>.mdx` (una página) o `src/content/docs/<grupo>/<capitulo>/index.mdx` + subpáginas `<capitulo>/<tema>.mdx` (capítulo dividido). En los dos casos la URL base del capítulo es `/<grupo>/<capitulo>/`.
- Datos de ejemplos: `src/data/capNN.ts` (dos dígitos). Entradas + cálculo + `libro: {...}` con lo que imprime el libro. Ver `src/data/cap15.ts`.
- Fórmulas: `src/data/formulas/capNN.ts` (ids con prefijo `cNN-`). Glosario: `src/data/glosario/capNN.ts`.
- Componentes propios del capítulo: `src/components/capNN/`. Lógica propia: `src/lib/capNN.ts`.
- **No editar** archivos compartidos: `astro.config.mjs`, `src/data/estructura.ts`, `src/data/formulas.ts`, `src/data/glosario.ts`, `src/content/docs/herramientas/*`, `src/lib/{chart,finance,format,interactive,url}.ts`, `src/styles/*`, ni componentes existentes. Se pueden importar y usar libremente.

## Frontmatter

```yaml
---
title: Estimación de costos
description: Una oración sin ": " (rompe el YAML) que resume la página.
sidebar:
  label: Costos diferenciales   # opcional, si el título es largo
  order: 2                      # orden dentro del capítulo dividido
---
```

## Matemática y moneda

- `$` suelto es moneda (`$1.000`). La matemática en línea va entre `$$…$$` dentro de la línea de texto; en bloque, `$$` en líneas propias.
- Coma decimal en TeX: `1{,}10`. Miles con punto: `5.000`.
- Fracciones en línea: `\tfrac`. En denominadores con sumatorias: `\displaystyle\sum`.
- Formato de números en datos: `num`, `acc` (negativos entre paréntesis), `money`, `pct`, `years`, `sup` de `src/lib/format.ts`.

## Enlaces

Enlaces absolutos sin la base: `[VAN](/evaluacion/criterios/van-y-tir/)`. Un plugin agrega `/sdg-study-guide`. En componentes, usar `url()` de `src/lib/url.ts`. Enlazar solo a páginas que existen o a la URL base de otro capítulo:

| Cap. | URL base |
| --- | --- |
| 1 | `/fundamentos/estudio-de-proyectos/` |
| 2 | `/fundamentos/oportunidades-de-negocio/` |
| 3 | `/fundamentos/proceso-de-preparacion-y-evaluacion/` |
| 4 | `/mercado/estudio-de-mercado/` |
| 5 | `/mercado/proyeccion-del-mercado/` |
| 6 | `/costos-y-estudio-tecnico/estimacion-de-costos/` |
| 7 | `/costos-y-estudio-tecnico/estudio-tecnico/` |
| 8 | `/costos-y-estudio-tecnico/tamano/` |
| 9 | `/costos-y-estudio-tecnico/localizacion/` |
| 10 | `/organizacion-y-legal/aspectos-organizacionales/` |
| 11 | `/organizacion-y-legal/estudio-legal/` |
| 12 | `/estudio-financiero/inversiones/` |
| 13 | `/estudio-financiero/beneficios/` |
| 14 | `/estudio-financiero/flujos-de-caja/` |
| 15 | `/evaluacion/criterios/matematica-financiera/` (y demás páginas de `evaluacion/criterios/`) |
| 16 | `/evaluacion/costo-de-capital/` |
| 17 | `/riesgo/analisis-de-riesgo/` |
| 18 | `/riesgo/analisis-de-sensibilidad/` |
| 19 | `/evaluacion-social/preparacion-y-evaluacion-social/` |

## Componentes de contenido (`src/components/content/`)

- `<Definicion termino="…">` · `<Atencion titulo?>` · `<Nota titulo?>` · `<Errata titulo?>` · `<Puente titulo?>`: recuadros.
- `<Formula id="cNN-…" />`: toma la fórmula de los datos. Cada variable con su definición; `regla` opcional (criterio de decisión, función de Excel).
- `<Ejemplo titulo="…">…</Ejemplo>`: marco de un ejemplo resuelto.
- `<Tabla columnas={[…]} filas={[{ label, valores, tipo? }]} primera? decimales? contable? separarCero? resaltarCol? titulo? nota? />`. `tipo`: `subtotal`, `total`, `resultado`, `seccion`, `tenue`. Valores numéricos o texto ya formateado.
- `<Resultado etiqueta="…" valor="…" nota? />` o `tex="…"`: resultado clave.
- `<Verificacion chequeos={[{ que, libro, calculado, decimales?, formato?: 'pct' }]}>explicación opcional</Verificacion>`: muestra fe de erratas solo si hay diferencias.

## Gráficos (`src/components/charts/` y `src/lib/chart.ts`)

- `<FlujoDiagrama flujos={[…]} titulo="…" alto? caption? />`: diagrama de flujo de caja (flechas).
- `lineChartSVG(spec)` y `columnChartSVG(spec)` generan SVG en el build; ver `PaybackChart.astro` y `CaeChart.astro` como ejemplos de un componente de gráfico. Para formas nuevas (dispersión con recta de regresión, tornado, árbol de decisión), SVG propio en `src/components/capNN/`, usando `linear` y `niceTicks`.
- Colores por clase CSS: `s-1` (azul) y `s-2` (naranja) para series; `s-in` (ingresos) y `s-out` (egresos); `s-muted` para referencias. Leyenda con `<ul class="viz-legend">` cuando hay 2 o más series. Texto siempre en colores de texto, nunca del color de la serie.
- Interactivos: elemento personalizado con `<script>` dentro del componente, que dibuja el estado inicial en el servidor y lo redibuja en el cliente (ver `PerfilVan.astro`). Los rótulos y textos van en español neutro.

## Complementos de la cursada

Las páginas de `src/content/docs/cursada/` no resumen el libro: cubren lo que el programa y los ejercicios de la cursada necesitan y el libro no trata, o trata distinto. Empiezan con una `<Nota titulo="Complemento de la cursada">`. Sus fórmulas van en `src/data/formulas/cursada*.ts` (ids `cu-…`; cada bloque tiene su archivo: `cursada-entorno`, `cursada-contable`, `cursada-valuacion`, `cursada-practica`) y lo mismo el glosario en `src/data/glosario/cursada*.ts`. La lógica compartida está en `src/lib/cursada.ts`; la de cada bloque, en `src/lib/cursada-<bloque>.ts`, y sus componentes en `src/components/cursada/`. Cuando la cátedra define o resuelve algo distinto que el libro, se explican las dos versiones: la de la cátedra (con la que se corrige el parcial) y la del libro, sin declarar una "incorrecta" salvo que haya un error de cálculo. El machete de una hoja se arma desde `src/data/machete.ts`; la versión para imprimir es `src/pages/machete/imprimir.astro` y tiene que seguir saliendo en una sola hoja A4.

## Integración (la hace quien coordina)

- Barra lateral: `astro.config.mjs`, con el helper `capitulo(label, base, subpaginas)` para capítulos divididos.
- Portada: `href` de cada capítulo en `src/data/estructura.ts`.
- Hoja de fórmulas: se genera desde el registro con `pnpm dlx tsx scripts/formulario.ts` (no editar el MDX a mano).

## Verificación antes de terminar

```bash
pnpm install --frozen-lockfile   # si el worktree no tiene node_modules
pnpm build
```

Sin errores. Cada aviso `[verificación]` del build debe ser una errata real, confirmada contra la página del PDF.
