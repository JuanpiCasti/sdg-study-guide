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
					items: [{ slug: 'fundamentos/estudio-de-proyectos' }],
				},
				{
					label: 'Evaluación',
					items: [
						{
							label: 'Criterios de evaluación',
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
					],
				},
				{
					label: 'Herramientas',
					items: [{ slug: 'herramientas/formulario' }, { slug: 'herramientas/glosario' }],
				},
			],
		}),
	],
});
