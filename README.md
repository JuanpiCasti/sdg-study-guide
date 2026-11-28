# Evaluación de Proyectos: guía de estudio

Guía de estudio no oficial de *Preparación y evaluación de proyectos* (Sapag Chain, Sapag Chain y Sapag P., 6.ª ed., McGraw-Hill, 2014), armada para la materia Sistemas de Gestión (UTN FRBA). El texto es una síntesis propia; las fórmulas y las cifras de los ejemplos siguen al libro y se recalculan en el build.

Sitio: https://juanpicasti.github.io/sdg-study-guide/

## Uso local

```bash
pnpm install
pnpm dev
```

Abre en `http://localhost:4321/sdg-study-guide/`. Para generar el sitio estático: `pnpm build` (sale en `dist/`).

## Cómo está hecho

- [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), con un tema visual basado en Docusaurus (`src/styles/theme.css`).
- Fórmulas con KaTeX, renderizadas en el build. Fuente única en `src/data/formulas.ts`.
- Ejemplos del libro como datos (`src/data/cap*.ts`): las tablas y los gráficos se calculan a partir de los datos de entrada, y `Verificacion.astro` muestra una fe de erratas si el valor del libro no coincide.
- Búsqueda con Pagefind. Publicación con GitHub Actions (`.github/workflows/deploy.yml`).
