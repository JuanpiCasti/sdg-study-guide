/**
 * Lógica de los complementos de la cursada: préstamos, tasas equivalentes y
 * apalancamiento. Se usa en el build (estado inicial) y en el navegador.
 */
import { tablaPrestamo, type FilaPrestamo, type Sistema } from './cap14';
import { npv } from './finance';
import { esc, linear, niceTicks, lineChartSVG, sample, type LineChartSpec } from './chart';
import { num, pct } from './format';

export { tablaPrestamo, type FilaPrestamo, type Sistema };

export const SISTEMAS: { id: Sistema; nombre: string; corto: string }[] = [
	{ id: 'frances', nombre: 'Francés: cuota constante', corto: 'Francés' },
	{ id: 'aleman', nombre: 'Alemán: amortización constante', corto: 'Alemán' },
	{ id: 'americano', nombre: 'Americano: capital al final', corto: 'Americano' },
];

// ---------------------------------------------------------------------------
// Préstamos
// ---------------------------------------------------------------------------

/**
 * Flujo de la deuda visto por quien toma el préstamo, después de impuestos:
 * recibe el préstamo en 0 y en cada período paga la amortización y el interés
 * neto del ahorro tributario.
 */
export function flujoDeuda(filas: FilaPrestamo[], p: number, t: number): number[] {
	return [p, ...filas.map((f) => -(f.amortizacion + f.interes * (1 - t)))];
}

export interface ResumenSistema {
	id: Sistema;
	corto: string;
	filas: FilaPrestamo[];
	primeraCuota: number;
	totalCuotas: number;
	totalIntereses: number;
	/** VAN del flujo de la deuda (después de impuestos) a la tasa k */
	van: number;
}

export function compararSistemas(p: number, i: number, n: number, t: number, k: number): ResumenSistema[] {
	return SISTEMAS.map((s) => {
		const filas = tablaPrestamo(p, i, n, s.id);
		return {
			id: s.id,
			corto: s.corto,
			filas,
			primeraCuota: filas[0].cuota,
			totalCuotas: filas.reduce((a, f) => a + f.cuota, 0),
			totalIntereses: filas.reduce((a, f) => a + f.interes, 0),
			van: npv(k, flujoDeuda(filas, p, t)),
		};
	});
}

/** Columnas apiladas (interés abajo, amortización arriba) de un sistema. */
export function cuotasSVG(filas: FilaPrestamo[], yMax: number, titulo: string, width = 300, height = 190): string {
	const m = { top: 12, right: 8, bottom: 26, left: 54 };
	const y = linear([0, yMax], [height - m.bottom, m.top]);
	const band = (width - m.left - m.right) / filas.length;
	const bw = Math.max(4, Math.min(22, band * 0.6));
	const r = (v: number) => Math.round(v * 10) / 10;
	const ticks = niceTicks(0, yMax, 4);
	const out: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(titulo)}">`,
	];
	for (const tk of ticks) {
		out.push(
			`<line class="viz-grid" x1="${m.left}" x2="${width - m.right}" y1="${r(y(tk))}" y2="${r(y(tk))}"/>`,
			`<text class="viz-tick" x="${m.left - 6}" y="${r(y(tk))}" text-anchor="end" dominant-baseline="middle">${num(tk)}</text>`
		);
	}
	const paso = Math.ceil(filas.length / 12);
	filas.forEach((f, k) => {
		const cx = m.left + band * (k + 0.5);
		const x0 = r(cx - bw / 2);
		const yI = y(f.interes);
		const yC = y(f.cuota);
		const base = y(0);
		// interés (abajo)
		out.push(
			`<rect class="viz-col s-2" x="${x0}" y="${r(yI)}" width="${r(bw)}" height="${r(Math.max(0, base - yI))}"><title>Período ${f.periodo}: interés ${num(f.interes)}</title></rect>`
		);
		// amortización (arriba), separada por 2px del interés
		const hA = Math.max(0, yI - yC - 2);
		if (hA > 0.5)
			out.push(
				`<rect class="viz-col s-1" x="${x0}" y="${r(yC)}" width="${r(bw)}" height="${r(hA)}" rx="2"><title>Período ${f.periodo}: amortización ${num(f.amortizacion)}</title></rect>`
			);
		if (k % paso === 0 || k === filas.length - 1)
			out.push(`<text class="viz-tick" x="${r(cx)}" y="${height - m.bottom + 16}" text-anchor="middle">${f.periodo}</text>`);
	});
	out.push(`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${r(y(0))}" y2="${r(y(0))}"/>`, '</svg>');
	return out.join('');
}

// ---------------------------------------------------------------------------
// Tasas
// ---------------------------------------------------------------------------

/** Tasa efectiva anual de una TNA que capitaliza m veces por año. */
export const teaDesdeTna = (tna: number, m: number) => Math.pow(1 + tna / m, m) - 1;

/** TNA con m capitalizaciones que equivale a una TEA. */
export const tnaDesdeTea = (tea: number, m: number) => m * (Math.pow(1 + tea, 1 / m) - 1);

/** Tasa efectiva para otro plazo: (1 + i)^(plazo destino / plazo origen) − 1. */
export const equivalente = (i: number, plazoOrigen: number, plazoDestino: number) =>
	Math.pow(1 + i, plazoDestino / plazoOrigen) - 1;

/** Límite con capitalización continua. */
export const teaContinua = (tna: number) => Math.exp(tna) - 1;

/** Tasa real a partir de la nominal y la inflación. */
export const tasaReal = (nominal: number, inflacion: number) => (1 + nominal) / (1 + inflacion) - 1;

export const CAPITALIZACIONES = [
	{ m: 1, nombre: 'Anual' },
	{ m: 2, nombre: 'Semestral' },
	{ m: 3, nombre: 'Cuatrimestral' },
	{ m: 4, nombre: 'Trimestral' },
	{ m: 6, nombre: 'Bimestral' },
	{ m: 12, nombre: 'Mensual' },
	{ m: 365 / 30, nombre: 'Cada 30 días' },
	{ m: 52, nombre: 'Semanal' },
	{ m: 365, nombre: 'Diaria' },
];

/** TEA según la cantidad de capitalizaciones por año (eje x logarítmico). */
export function teaCapitalizacionSVG(tna: number, mActual: number, width = 560): string {
	const H = 260;
	const m0 = { top: 16, right: 24, bottom: 44, left: 60 };
	const lx = (v: number) => Math.log10(v);
	const x = linear([0, lx(365)], [m0.left, width - m0.right]);
	const lim = teaContinua(tna);
	const yMaxRaw = Math.max(lim, tna) * 1.08;
	const ticksY = niceTicks(tna * 0.98, yMaxRaw, 4);
	const yMin = Math.min(tna, ticksY[0]);
	const y = linear([yMin, ticksY[ticksY.length - 1] ?? yMaxRaw], [H - m0.bottom, m0.top]);
	const r = (v: number) => Math.round(v * 10) / 10;
	const pts: string[] = [];
	for (let k = 0; k <= 200; k++) {
		const mv = Math.pow(10, (lx(365) * k) / 200);
		pts.push(`${k ? 'L' : 'M'}${r(x(lx(mv)))},${r(y(teaDesdeTna(tna, mv)))}`);
	}
	const out: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${H}" role="img" aria-label="Tasa efectiva anual según la cantidad de capitalizaciones por año">`,
	];
	for (const tk of ticksY) {
		out.push(
			`<line class="viz-grid" x1="${m0.left}" x2="${width - m0.right}" y1="${r(y(tk))}" y2="${r(y(tk))}"/>`,
			`<text class="viz-tick" x="${m0.left - 8}" y="${r(y(tk))}" text-anchor="end" dominant-baseline="middle">${pct(tk, 1)}</text>`
		);
	}
	for (const [v, lbl] of [[1, '1'], [2, '2'], [4, '4'], [12, '12'], [52, '52'], [365, '365']] as const) {
		out.push(`<text class="viz-tick" x="${r(x(lx(v)))}" y="${H - m0.bottom + 18}" text-anchor="middle">${lbl}</text>`);
	}
	out.push(
		`<line class="viz-axis" x1="${m0.left}" x2="${width - m0.right}" y1="${H - m0.bottom}" y2="${H - m0.bottom}"/>`,
		`<text class="viz-axis-label" x="${width - m0.right}" y="${H - 6}" text-anchor="end">Capitalizaciones por año (escala logarítmica)</text>`,
		`<text class="viz-axis-label" x="${m0.left}" y="${m0.top - 4}">TEA</text>`,
		`<line class="viz-ref s-muted" x1="${m0.left}" x2="${width - m0.right}" y1="${r(y(lim))}" y2="${r(y(lim))}"/>`,
		`<text class="viz-ref-label" x="${m0.left + 6}" y="${r(y(lim)) - 6}">Límite con capitalización continua: ${pct(lim, 2)}</text>`,
		`<path class="viz-line s-1" d="${pts.join('')}"><title>TEA según capitalizaciones</title></path>`
	);
	const ya = teaDesdeTna(tna, mActual);
	out.push(
		`<circle class="viz-dot s-1" cx="${r(x(lx(mActual)))}" cy="${r(y(ya))}" r="5"/>`,
		`<text class="viz-dot-label" x="${r(x(lx(mActual))) + (mActual > 60 ? -8 : 8)}" y="${r(y(ya)) + 18}" text-anchor="${mActual > 60 ? 'end' : 'start'}">TEA ${pct(ya, 2)}</text>`,
		'</svg>'
	);
	return out.join('');
}

// ---------------------------------------------------------------------------
// Balance y apalancamiento financiero
// ---------------------------------------------------------------------------

export interface Apalancamiento {
	activo: number;
	/** proporción de deuda sobre activos */
	da: number;
	/** rendimiento operativo de los activos antes de impuestos (EBIT / Activo) */
	r: number;
	kd: number;
	t: number;
}

export function resultadoApalancado(a: Apalancamiento) {
	const deuda = a.activo * a.da;
	const pn = a.activo - deuda;
	const ebit = a.activo * a.r;
	const intereses = deuda * a.kd;
	const ebt = ebit - intereses;
	const impuesto = Math.max(0, ebt) * a.t;
	const un = ebt - impuesto;
	const roa = a.r * (1 - a.t); // rendimiento de los activos sin deuda, después de impuestos
	const roe = pn > 0 ? un / pn : NaN;
	return { deuda, pn, ebit, intereses, ebt, impuesto, un, roa, roe, dp: pn > 0 ? deuda / pn : Infinity };
}

export function roeChartSpec(a: Apalancamiento, width = 560): LineChartSpec {
	const dom: [number, number] = [0, 0.9];
	const pts = sample((da) => resultadoApalancado({ ...a, da }).roe, dom, 90);
	const ys = pts.map(([, v]) => v).concat([a.r * (1 - a.t), 0]);
	const lo = Math.min(...ys);
	const hi = Math.max(...ys);
	const pad = (hi - lo) * 0.08 || 0.05;
	const yTicks = niceTicks(lo - pad, hi + pad, 5);
	const actual = resultadoApalancado(a);
	const positivo = a.r > a.kd;
	return {
		title: 'Rentabilidad del patrimonio según la proporción de deuda',
		width,
		height: 290,
		margin: { left: 60, right: 20 },
		xDomain: dom,
		yDomain: [yTicks[0], yTicks[yTicks.length - 1]],
		yTicks,
		xTicks: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9],
		xFormat: (v) => pct(v, 0),
		yFormat: (v) => pct(v, 0),
		xLabel: 'Deuda / Activo',
		yLabel: 'Rentabilidad',
		series: [{ id: 'roe', label: 'ROE', cls: positivo ? 's-1' : 's-2', points: pts }],
		hlines: [{ y: actual.roa, cls: 's-muted', label: `ROA ${pct(actual.roa, 1)}` }],
		vlines: [{ x: a.da, cls: 'cursor' }],
		dots: [
			{
				x: a.da,
				y: actual.roe,
				cls: positivo ? 's-1' : 's-2',
				label: `ROE ${pct(actual.roe, 1)}`,
				anchor: a.da > 0.6 ? 'end' : 'start',
				dx: a.da > 0.6 ? -8 : 8,
				dy: positivo ? -10 : 18,
			},
		],
	};
}

export const roeChartSVG = (a: Apalancamiento, width = 560) => lineChartSVG(roeChartSpec(a, width));

/** Balance en dos columnas apiladas: Activo | Deuda + PN. */
export function balanceSVG(activo: number, deuda: number, width = 260, height = 220): string {
	const m = { top: 10, bottom: 26 };
	const h = height - m.top - m.bottom;
	const colW = 70;
	const gap = 46;
	const x1 = (width - 2 * colW - gap) / 2;
	const x2 = x1 + colW + gap;
	const hD = (deuda / activo) * h;
	const r = (v: number) => Math.round(v * 10) / 10;
	const pn = activo - deuda;
	return [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Balance: activo ${num(activo)}, deuda ${num(deuda)}, patrimonio neto ${num(pn)}">`,
		`<rect class="bal-activo" x="${r(x1)}" y="${m.top}" width="${colW}" height="${r(h)}" rx="3"/>`,
		`<text class="bal-txt" x="${r(x1 + colW / 2)}" y="${r(m.top + h / 2)}" text-anchor="middle" dominant-baseline="middle">Activo</text>`,
		hD > 1
			? `<rect class="viz-col s-out" x="${r(x2)}" y="${m.top}" width="${colW}" height="${r(Math.max(0, hD - 1))}" rx="3"><title>Deuda ${num(deuda)}</title></rect>`
			: '',
		hD > 18 ? `<text class="bal-txt claro" x="${r(x2 + colW / 2)}" y="${r(m.top + hD / 2)}" text-anchor="middle" dominant-baseline="middle">Deuda</text>` : '',
		h - hD > 1
			? `<rect class="viz-col s-in" x="${r(x2)}" y="${r(m.top + hD + 1)}" width="${colW}" height="${r(Math.max(0, h - hD - 1))}" rx="3"><title>Patrimonio neto ${num(pn)}</title></rect>`
			: '',
		h - hD > 18
			? `<text class="bal-txt claro" x="${r(x2 + colW / 2)}" y="${r(m.top + hD + (h - hD) / 2)}" text-anchor="middle" dominant-baseline="middle">PN</text>`
			: '',
		`<text class="viz-tick" x="${r(x1 + colW / 2)}" y="${height - 8}" text-anchor="middle">Lo que tiene</text>`,
		`<text class="viz-tick" x="${r(x2 + colW / 2)}" y="${height - 8}" text-anchor="middle">Cómo lo financió</text>`,
		'</svg>',
	].join('');
}
