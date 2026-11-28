/**
 * Lógica propia del capítulo 19 (evaluación social): correcciones a precios
 * sociales, beneficio por mayor consumo, agrupación de años iguales para los
 * cuadros de flujo y el gráfico en cascada (de VAN privado a VAN social).
 */
import { esc, linear, niceTicks } from './chart';
import { num } from './format';

/** Número con formato argentino listo para TeX: 1.346{,}39 y signo menos ASCII. */
export const texNum = (v: number, decimales = 0) =>
	num(v, decimales).replace('−', '-').replace(',', '{,}');

/** Precio social de un bien importado: sin arancel y ajustado por el precio social de la divisa. */
export const precioSocialImportado = (precio: number, arancel: number, divisa: number) =>
	precio * (1 - arancel) * (1 + divisa);

/** Costo social de un ítem con una parte de insumos nacionales y otra importada. */
export const costoSocialMixto = (costo: number, nacional: number, arancel: number, divisa: number) =>
	nacional * costo + (1 - nacional) * precioSocialImportado(costo, arancel, divisa);

/**
 * Beneficio por consumir más a un precio menor: el rectángulo que se paga al
 * precio con proyecto más el triángulo bajo la curva de demanda.
 */
export function beneficioMayorConsumo(p0: number, p1: number, dq: number) {
	const rect = p1 * dq;
	const tri = (dq * (p0 - p1)) / 2;
	return { rect, tri, total: rect + tri };
}

export interface GrupoAnios {
	desde: number;
	hasta: number;
	etiqueta: string;
}

/**
 * Agrupa los años consecutivos en los que todas las filas valen lo mismo,
 * como hacen los cuadros del libro (0, 1–3, 4–5, 6…).
 */
export function agruparAnios(filas: number[][]): GrupoAnios[] {
	const n = filas[0].length;
	const grupos: GrupoAnios[] = [];
	let desde = 0;
	for (let t = 1; t <= n; t++) {
		const corta = t === n || t === 1 || filas.some((f) => Math.abs(f[t] - f[t - 1]) > 1e-6);
		if (corta) {
			const hasta = t - 1;
			grupos.push({ desde, hasta, etiqueta: desde === hasta ? String(desde) : `${desde}–${hasta}` });
			desde = t;
		}
	}
	return grupos;
}

/** Valores de una fila anual en las columnas agrupadas (null si es cero). */
export const valoresAgrupados = (fila: number[], grupos: GrupoAnios[], ceros = false) =>
	grupos.map((g) => {
		const v = fila[g.desde];
		return !ceros && Math.abs(v) < 0.5 ? null : v;
	});

// ---------------------------------------------------------------------------
// Gráfico en cascada horizontal
// ---------------------------------------------------------------------------

export interface PasoCascada {
	label: string;
	valor: number;
	/** total: barra desde cero; delta: variación sobre el acumulado */
	tipo: 'total' | 'delta';
}

export interface CascadaSpec {
	title: string;
	pasos: PasoCascada[];
	width?: number;
	/** Formato de los valores a la derecha de cada barra */
	valueFormat: (v: number) => string;
	/** Formato de las marcas del eje */
	tickFormat: (v: number) => string;
	/** Encabezado de la columna de valores */
	unidad?: string;
}

const rd = (v: number) => Math.round(v * 10) / 10;

/**
 * Cascada horizontal: una fila por paso, con el rótulo a la izquierda, la
 * barra en el centro y el valor en una columna fija a la derecha. Los totales
 * van en azul y las variaciones en verde (suman) o rojo (restan); el signo del
 * valor repite esa información para no depender del color.
 */
export function cascadaSVG(spec: CascadaSpec): string {
	const width = spec.width ?? 640;
	const labelW = 200;
	const valueW = 72;
	const rowH = 30;
	const barH = 18;
	const top = 26;
	const bottom = 30;
	const height = top + rowH * spec.pasos.length + bottom;

	let acc = 0;
	const barras = spec.pasos.map((p) => {
		const desde = p.tipo === 'total' ? 0 : acc;
		const hasta = p.tipo === 'total' ? p.valor : acc + p.valor;
		acc = hasta;
		return { ...p, desde, hasta };
	});
	const extremos = barras.flatMap((b) => [b.desde, b.hasta]);
	const ticks = niceTicks(Math.min(0, ...extremos), Math.max(0, ...extremos), 6);
	const step = ticks[1] - ticks[0];
	const lo = Math.min(ticks[0], Math.floor(Math.min(0, ...extremos) / step) * step);
	const hi = Math.max(ticks[ticks.length - 1], Math.ceil(Math.max(0, ...extremos) / step) * step);
	const x = linear([lo, hi], [labelW + 8, width - valueW - 8]);
	const plotBottom = top + rowH * barras.length;

	const parts: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(spec.title)}" preserveAspectRatio="xMidYMid meet">`,
	];
	for (const t of ticks) {
		if (t < lo || t > hi) continue;
		const px = rd(x(t));
		parts.push(
			`<line class="viz-grid${t === 0 ? ' viz-zero' : ''}" x1="${px}" x2="${px}" y1="${top - 6}" y2="${plotBottom}"/>`,
			`<text class="viz-tick" x="${px}" y="${plotBottom + 18}" text-anchor="middle">${esc(spec.tickFormat(t))}</text>`
		);
	}
	if (spec.unidad)
		parts.push(
			`<text class="viz-axis-label" x="${width}" y="${top - 10}" text-anchor="end">${esc(spec.unidad)}</text>`
		);

	barras.forEach((b, k) => {
		const cy = top + rowH * k + rowH / 2;
		const x0 = x(Math.min(b.desde, b.hasta));
		const x1 = x(Math.max(b.desde, b.hasta));
		const w = Math.max(2, x1 - x0);
		const cls = b.tipo === 'total' ? 's-1' : b.valor >= 0 ? 's-in' : 's-out';
		const signo = b.tipo === 'delta' && b.valor > 0 ? '+' : '';
		const valor = `${signo}${spec.valueFormat(b.valor)}`;
		parts.push(
			`<text class="viz-tick" x="${labelW}" y="${rd(cy)}" text-anchor="end" dominant-baseline="middle">${esc(b.label)}</text>`,
			`<rect class="viz-col ${cls}" x="${rd(x0)}" y="${rd(cy - barH / 2)}" width="${rd(w)}" height="${barH}" rx="3"><title>${esc(`${b.label}: ${valor}`)}</title></rect>`,
			`<text class="viz-value" x="${width}" y="${rd(cy)}" text-anchor="end" dominant-baseline="middle">${esc(valor)}</text>`
		);
		const sig = barras[k + 1];
		if (sig && sig.tipo === 'delta') {
			const px = rd(x(b.hasta));
			parts.push(
				`<line class="viz-ref s-muted" stroke-dasharray="3 3" x1="${px}" x2="${px}" y1="${rd(cy + barH / 2)}" y2="${rd(cy + rowH - barH / 2)}"/>`
			);
		}
	});
	parts.push('</svg>');
	return parts.join('');
}
