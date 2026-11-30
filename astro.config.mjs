// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';

const BASE = '/sdg-study-guide';

/**
 * En el contenido escribimos enlaces absolutos (/evaluacion/...) y este plugin
 * les antepone la base de GitHub Pages, para que funcionen igual en local y online.
 */
function rehypeBaseLinks() {
	/** @param {any} node */
	const visit = (node) => {
		// El código TeX que KaTeX deja para accesibilidad ensucia los resultados del buscador.
		if (node.type === 'element' && (node.properties?.className ?? []).includes?.('katex')) {
			node.properties['data-pagefind-ignore'] = '';
		}
		if (node.type === 'element' && node.tagName === 'a') {
			const href = node.properties?.href;
			if (
				typeof href === 'string' &&
				href.startsWith('/') &&
				!href.startsWith('//') &&
				!href.startsWith(`${BASE}/`)
			) {
				node.properties.href = BASE + href;
			}
		}
		(node.children ?? []).forEach(visit);
	};
	return /** @param {any} tree */ (tree) => visit(tree);
}

/**
 * Grupo de la barra lateral para un capítulo dividido en subpáginas:
 * la primera es el index del directorio. Se muestra plegado salvo que
 * contenga la página actual.
 */
const capitulo = (label, base, subpaginas) => ({
	label,
	collapsed: true,
	items: [{ slug: base }, ...subpaginas.map((s) => ({ slug: `${base}/${s}` }))],
});

// https://astro.build/config
export default defineConfig({
	site: 'https://juanpicasti.github.io',
	base: BASE,
	markdown: {
		processor: unified({
			// `$` suelto es moneda; la matemática en línea va entre $$…$$
			remarkPlugins: [[remarkMath, { singleDollarTextMath: false }]],
			rehypePlugins: [[rehypeKatex, { strict: false }], rehypeBaseLinks],
		}),
	},
	integrations: [
		starlight({
			title: 'Evaluación de Proyectos',
			description:
				'Guía de estudio de “Preparación y evaluación de proyectos” (Sapag Chain, 6.ª ed.) para Sistemas de Gestión, UTN FRBA.',
			logo: { src: './src/assets/logo.svg', alt: '' },
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: { root: { label: 'Español', lang: 'es' } },
			head: [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }],
			customCss: ['katex/dist/katex.min.css', './src/styles/theme.css', './src/styles/charts.css'],
			components: {
				Footer: './src/components/overrides/Footer.astro',
				Hero: './src/components/landing/Hero.astro',
			},
			expressiveCode: false,
			lastUpdated: false,
			credits: false,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			sidebar: [
				{
					label: 'Fundamentos',
					items: [
						{ slug: 'fundamentos/estudio-de-proyectos' },
						{ slug: 'fundamentos/oportunidades-de-negocio' },
						{ slug: 'fundamentos/proceso-de-preparacion-y-evaluacion' },
					],
				},
				{
					label: 'Mercado',
					items: [
						{ slug: 'mercado/estudio-de-mercado' },
						capitulo('Técnicas de proyección del mercado', 'mercado/proyeccion-del-mercado', [
							'metodos-cualitativos',
							'modelos-causales',
							'series-de-tiempo',
						]),
					],
				},
				{
					label: 'Costos y estudio técnico',
					items: [
						capitulo('Estimación de costos', 'costos-y-estudio-tecnico/estimacion-de-costos', [
							'sustitucion-y-produccion',
							'funciones-de-costos',
							'punto-de-equilibrio',
							'costos-contables-e-iva',
						]),
						capitulo('Estudio técnico', 'costos-y-estudio-tecnico/estudio-tecnico', [
							'equipos-y-obras-fisicas',
							'personal-materiales-e-insumos',
							'alternativas-tecnologicas',
						]),
						capitulo('La determinación del tamaño', 'costos-y-estudio-tecnico/tamano', [
							'optimizacion',
							'demanda-creciente',
							'demanda-constante',
						]),
						capitulo('Decisiones de localización', 'costos-y-estudio-tecnico/localizacion', [
							'metodos-de-puntaje',
							'valor-actual-y-demanda',
						]),
					],
				},
				{
					label: 'Organización y legal',
					items: [
						{ slug: 'organizacion-y-legal/aspectos-organizacionales' },
						{ slug: 'organizacion-y-legal/estudio-legal' },
					],
				},
				{
					label: 'Estudio financiero',
					items: [
						capitulo('Las inversiones del proyecto', 'estudio-financiero/inversiones', [
							'calendario-de-inversiones',
							'capital-de-trabajo',
						]),
						capitulo('Beneficios del proyecto', 'estudio-financiero/beneficios', ['valores-de-desecho']),
						capitulo('Construcción de flujos de caja', 'estudio-financiero/flujos-de-caja', [
							'estructura',
							'flujo-del-inversionista',
							'flujo-de-la-deuda',
							'empresas-en-marcha',
							'ebitda',
						]),
					],
				},
				{
					label: 'Evaluación',
					items: [
						{
							label: 'Criterios de evaluación',
							collapsed: true,
							items: [
								{ slug: 'evaluacion/criterios/matematica-financiera' },
								{ slug: 'evaluacion/criterios/van-y-tir' },
								{ slug: 'evaluacion/criterios/van-vs-tir' },
								{ slug: 'evaluacion/criterios/van-y-tir-ajustados' },
								{ slug: 'evaluacion/criterios/payback-roa-roe-rbc' },
								{ slug: 'evaluacion/criterios/anualidad-equivalente' },
								{ slug: 'evaluacion/criterios/inflacion' },
							],
						},
						capitulo('Costo de capital', 'evaluacion/costo-de-capital', [
							'costo-de-la-deuda',
							'capm',
							'costo-del-patrimonio',
							'costo-promedio-ponderado',
							'escenarios',
						]),
					],
				},
				{
					label: 'Riesgo',
					items: [
						capitulo('Análisis de riesgo', 'riesgo/analisis-de-riesgo', ['medicion', 'metodos']),
						capitulo('Análisis de sensibilidad', 'riesgo/analisis-de-sensibilidad', [
							'bidimensional-y-multidimensional',
						]),
					],
				},
				{
					label: 'Evaluación social',
					items: [
						capitulo('Preparación y evaluación social', 'evaluacion-social/preparacion-y-evaluacion-social', [
							'del-flujo-privado-al-social',
							'aplicacion',
						]),
					],
				},
				{
					label: 'Complementos de la cursada',
					items: [
						{
							label: 'Empresa y entorno',
							collapsed: true,
							items: [
								{ slug: 'cursada/empresa-e-inversion' },
								{ slug: 'cursada/entorno-y-mercado' },
								{ slug: 'cursada/modelos-de-negocio' },
								{ slug: 'cursada/elementos-de-economia' },
							],
						},
						{
							label: 'Contabilidad y costos',
							collapsed: true,
							items: [
								{ slug: 'cursada/contabilidad-basica' },
								{ slug: 'cursada/estados-contables-y-ratios' },
								{ slug: 'cursada/balance' },
								{ slug: 'cursada/costos' },
							],
						},
						{
							label: 'Finanzas y evaluación',
							collapsed: true,
							items: [
								{ slug: 'cursada/tasas-equivalentes' },
								{ slug: 'cursada/creditos' },
								{ slug: 'cursada/capital-de-trabajo' },
								{ slug: 'cursada/tipos-de-flujo-y-valuacion' },
								{ slug: 'cursada/decisiones-bajo-incertidumbre' },
							],
						},
						{
							label: 'Práctica',
							collapsed: true,
							items: [{ slug: 'cursada/caso-integral' }, { slug: 'cursada/business-case' }],
						},
						{ slug: 'cursada/modulo-ii' },
					],
				},
				{
					label: 'Herramientas',
					items: [
						{ slug: 'herramientas/formulario' },
						{ slug: 'herramientas/machete' },
						{ slug: 'herramientas/glosario' },
					],
				},
			],
		}),
	],
});
