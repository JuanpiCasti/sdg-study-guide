/**
 * Genera src/content/docs/herramientas/formulario.mdx a partir del registro
 * de fórmulas: un título por capítulo y un subtítulo por grupo, en orden.
 * Los títulos tienen que estar en el MDX para que Starlight arme el índice.
 *
 * Uso: pnpm dlx tsx scripts/formulario.ts
 */
import { writeFileSync } from 'node:fs';
import { formulas } from '../src/data/formulas';
import { estructura } from '../src/data/estructura';

const titulos = new Map<number, string>();
for (const g of estructura) for (const t of g.temas) titulos.set(t.cap, t.titulo);

const CURSADA = 99;
titulos.set(CURSADA, 'Complementos de la cursada');

const capDe = (id: string) => {
	if (id.startsWith('cu-')) return CURSADA;
	const m = id.match(/^c(\d\d)-/);
	return m ? Number(m[1]) : 15; // las fórmulas del piloto (cap. 15) no tienen prefijo
};

const porCap = new Map<number, string[]>();
for (const f of formulas) {
	const cap = capDe(f.id);
	const grupos = porCap.get(cap) ?? [];
	if (!grupos.includes(f.grupo)) grupos.push(f.grupo);
	porCap.set(cap, grupos);
}

const partes: string[] = [
	`---
title: Hoja de fórmulas
description: Todas las fórmulas de la guía, con la definición de cada variable y un enlace al tema donde se explican. Lista para imprimir.
---

{/* Archivo generado por scripts/formulario.ts: no editar a mano. */}

import Formulario from '../../../components/content/Formulario.astro';

Cada fórmula aparece con sus variables definidas y un enlace al tema donde se explica y se aplica. Al imprimir, la página se reorganiza en dos columnas y sin menús.

<Formulario boton />
`,
];

/** Los grupos de la cursada siguen el orden de la barra lateral; los que no figuran van al final. */
const ORDEN_CURSADA = [
	'Empresa e inversión',
	'Mercado y precios',
	'Elementos de economía',
	'Contabilidad básica',
	'Estados contables y ratios',
	'Balance y apalancamiento',
	'Costos y costeo',
	'Tasas equivalentes',
	'Créditos',
	'Capital de trabajo en la cursada',
	'Tasa de descuento según la cátedra',
	'Tipos de flujo y valuación',
	'Sensibilización probabilística',
	'Decisiones bajo incertidumbre',
	'Caso integral',
	'Business case y unit economics',
];
const rango = (g: string) => {
	const i = ORDEN_CURSADA.indexOf(g);
	return i < 0 ? ORDEN_CURSADA.length : i;
};
const cursada = porCap.get(CURSADA);
if (cursada) cursada.sort((a, b) => rango(a) - rango(b));

for (const cap of [...porCap.keys()].sort((a, b) => a - b)) {
	partes.push(`## ${titulos.get(cap) ?? `Capítulo ${cap}`}\n`);
	for (const g of porCap.get(cap)!) {
		partes.push(`### ${g}\n\n<Formulario grupo=${JSON.stringify(g)} />\n`);
	}
}

writeFileSync(new URL('../src/content/docs/herramientas/formulario.mdx', import.meta.url), partes.join('\n'));
console.log(`Hoja de fórmulas: ${formulas.length} fórmulas en ${porCap.size} capítulos.`);
