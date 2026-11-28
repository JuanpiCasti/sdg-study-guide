/**
 * Lógica del capítulo 12: el método del déficit acumulado máximo y el gráfico
 * interactivo que lo muestra. El servidor dibuja el estado inicial con estas
 * funciones y el navegador las usa para redibujar.
 */
import { esc, linear, niceDomain, niceTicks } from './chart';
import { num } from './format';

/** Ingresos y egresos de cada mes, ambos como montos positivos. */
export interface SerieDeficit {
	ingresos: number[];
	egresos: number[];
}

export interface DeficitDatos {
	ingresos: number[];
	egresos: number[];
	/** ingresos − egresos de cada mes */
	saldos: number[];
	/** saldo acumulado al final de cada mes */
	acumulado: number[];
	/** déficit acumulado máximo (positivo); 0 si el saldo nunca es negativo */
	maximo: number;
	/** mes (1, 2, …) en que ocurre el déficit máximo; 0 si no hay déficit */
	mesMax: number;
	/** saldo acumulado al final del último mes */
	final: number;
}

/**
 * Corre una serie k meses hacia adelante dentro del mismo horizonte: lo que
 * correspondía al mes m pasa al mes m + k y lo que cae después del último mes
 * queda fuera (pertenece al período siguiente).
 */
export function correr(xs: number[], k: number): number[] {
	return xs.map((_, m) => (m - k >= 0 ? xs[m - k] : 0));
}

export function deficitDatos(base: SerieDeficit, atrasoCobro = 0, atrasoPago = 0): DeficitDatos {
	const ingresos = correr(base.ingresos, atrasoCobro);
	const egresos = correr(base.egresos, atrasoPago);
	const saldos = ingresos.map((v, k) => v - egresos[k]);
	let s = 0;
	const acumulado = saldos.map((v) => (s += v));
	const min = Math.min(...acumulado);
	const maximo = min < 0 ? -min : 0;
	const mesMax = min < 0 ? acumulado.indexOf(min) + 1 : 0;
	return { ingresos, egresos, saldos, acumulado, maximo, mesMax, final: acumulado[acumulado.length - 1] };
}

/** Dominio vertical fijo para todas las combinaciones de atrasos, así el gráfico no salta al mover los controles. */
export function deficitDominio(base: SerieDeficit, maxAtraso: number): [number, number] {
	let lo = 0;
	let hi = 0;
	for (let c = 0; c <= maxAtraso; c++) {
		for (let p = 0; p <= maxAtraso; p++) {
			const d = deficitDatos(base, c, p);
			lo = Math.min(lo, ...d.acumulado, ...d.egresos.map((e) => -e));
			hi = Math.max(hi, ...d.acumulado, ...d.ingresos);
		}
	}
	// Margen inferior para el rótulo del déficit máximo
	return niceDomain(lo * 1.15, hi * 1.05, 6);
}

const r = (v: number) => Math.round(v * 10) / 10;

/** Columna con extremo redondeado hacia afuera del eje (arriba si es ingreso, abajo si es egreso). */
function columna(cx: number, w: number, y0: number, y1: number): string {
	const h = Math.abs(y1 - y0);
	if (h < 0.5) return '';
	const rad = Math.min(3, h, w / 2);
	const x0 = cx - w / 2;
	const x1 = cx + w / 2;
	if (y1 < y0) {
		// hacia arriba
		return `M${r(x0)},${r(y0)}V${r(y1 + rad)}Q${r(x0)},${r(y1)} ${r(x0 + rad)},${r(y1)}H${r(x1 - rad)}Q${r(x1)},${r(y1)} ${r(x1)},${r(y1 + rad)}V${r(y0)}Z`;
	}
	return `M${r(x0)},${r(y0)}V${r(y1 - rad)}Q${r(x0)},${r(y1)} ${r(x0 + rad)},${r(y1)}H${r(x1 - rad)}Q${r(x1)},${r(y1)} ${r(x1)},${r(y1 - rad)}V${r(y0)}Z`;
}

export function deficitAria(d: DeficitDatos): string {
	const base = 'Ingresos, egresos y saldo acumulado de cada mes.';
	return d.maximo > 0
		? `${base} Déficit acumulado máximo: ${num(d.maximo)} en el mes ${d.mesMax}. Saldo acumulado al mes ${d.acumulado.length}: ${num(d.final)}.`
		: `${base} El saldo acumulado nunca es negativo: no hay déficit que financiar.`;
}

export function deficitSVG(d: DeficitDatos, dominio: [number, number], width = 600): string {
	const height = 340;
	const m = { top: 22, right: 16, bottom: 42, left: width < 420 ? 44 : 54 };
	const n = d.ingresos.length;
	const plotBottom = height - m.bottom;
	const y = linear(dominio, [plotBottom, m.top]);
	const band = (width - m.left - m.right) / n;
	const cx = (k: number) => m.left + band * (k + 0.5);
	const barW = Math.min(18, band * 0.55);
	const y0 = y(0);
	const parts: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(deficitAria(d))}" preserveAspectRatio="xMidYMid meet">`,
	];

	// Grilla y eje vertical
	for (const t of niceTicks(dominio[0], dominio[1], 6)) {
		const py = r(y(t));
		parts.push(
			`<line class="viz-grid${t === 0 ? ' viz-zero' : ''}" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`,
			`<text class="viz-tick" x="${m.left - 8}" y="${py}" text-anchor="end" dominant-baseline="middle">${esc(num(t))}</text>`
		);
	}
	parts.push(`<text class="viz-axis-label" x="${m.left}" y="${m.top - 8}">Monto ($)</text>`);

	// Columnas: ingresos hacia arriba, egresos hacia abajo
	for (let k = 0; k < n; k++) {
		const ing = d.ingresos[k];
		const egr = d.egresos[k];
		const pIng = columna(cx(k), barW, y0, y(ing));
		const pEgr = columna(cx(k), barW, y0, y(-egr));
		if (pIng) parts.push(`<path class="viz-col s-in dac-col" d="${pIng}"><title>Mes ${k + 1}: ingresos ${esc(num(ing))}</title></path>`);
		if (pEgr) parts.push(`<path class="viz-col s-out dac-col" d="${pEgr}"><title>Mes ${k + 1}: egresos ${esc(num(egr))}</title></path>`);
		parts.push(
			`<text class="viz-tick" x="${r(cx(k))}" y="${plotBottom + 18}" text-anchor="middle">${k + 1}</text>`
		);
	}
	parts.push(
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${plotBottom}" y2="${plotBottom}"/>`,
		`<text class="viz-axis-label" x="${width - m.right}" y="${height - 4}" text-anchor="end">Mes</text>`
	);

	// Línea del déficit máximo
	if (d.maximo > 0) {
		const py = r(y(-d.maximo));
		parts.push(
			`<line class="viz-ref s-muted dac-max" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`
		);
	}

	// Saldo acumulado
	const path = d.acumulado.map((v, k) => `${k ? 'L' : 'M'}${r(cx(k))},${r(y(v))}`).join('');
	parts.push(`<path class="viz-line s-1" d="${path}"><title>Saldo acumulado</title></path>`);
	d.acumulado.forEach((v, k) => {
		if (k + 1 === d.mesMax) return;
		parts.push(
			`<circle class="viz-dot s-1 dac-dot" cx="${r(cx(k))}" cy="${r(y(v))}" r="3.5"><title>Mes ${k + 1}: saldo acumulado ${esc(num(v))}</title></circle>`
		);
	});

	// Punto y rótulo del déficit máximo
	if (d.maximo > 0) {
		const px = r(cx(d.mesMax - 1));
		const py = r(y(-d.maximo));
		const texto = `Déficit máximo: ${num(d.maximo)}`;
		let anchor: 'start' | 'middle' | 'end';
		let lx: number;
		let ly: number;
		const espacio = plotBottom - py;
		if (espacio >= 20) {
			// Debajo del punto, centrado (o pegado al borde si no entra), sin pisar el eje
			anchor = px < m.left + 80 ? 'start' : px > width - m.right - 80 ? 'end' : 'middle';
			lx = px + (anchor === 'start' ? -6 : anchor === 'end' ? 6 : 0);
			ly = py + Math.min(22, espacio - 5);
		} else {
			// Muy cerca del eje: arriba y al costado, del lado donde la curva viene bajando
			anchor = d.mesMax > n / 2 ? 'end' : 'start';
			lx = px + (anchor === 'end' ? -10 : 10);
			ly = py - 12;
		}
		parts.push(
			`<circle class="viz-dot s-ink" cx="${px}" cy="${py}" r="5.5"><title>${esc(texto)} (mes ${d.mesMax})</title></circle>`,
			`<text class="viz-dot-label dac-label" x="${r(lx)}" y="${r(ly)}" text-anchor="${anchor}">${esc(texto)}</text>`
		);
	}

	parts.push('</svg>');
	return parts.join('');
}
