/**
 * Lógica de los complementos de la cursada del bloque económico y contable:
 * elasticidad sobre una demanda lineal, oferta y demanda, métodos de
 * amortización, presupuesto, ratios, ciclo operativo, apalancamientos, costeo
 * e índice de rentabilidad. Se usa en el build (estado inicial y tablas) y en
 * el navegador (interactivos).
 */
import { esc, linear, niceTicks, lineChartSVG, type LineChartSpec } from './chart';
import { npv } from './finance';
import { num, pct } from './format';

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Número sin decimales si es entero (a dos decimales), con dos si no lo es. */
export const nAuto = (x: number) => (Math.abs(x - Math.round(x)) < 0.005 ? num(x, 0) : num(x, 2));

// ---------------------------------------------------------------------------
// Elasticidad precio sobre una demanda lineal
// ---------------------------------------------------------------------------

/** Demanda lineal Q = qMax · (1 − P / pMax): corta los ejes en pMax y qMax. */
export interface DemandaLineal {
	pMax: number;
	qMax: number;
}

export const cantidadDemandada = (d: DemandaLineal, p: number) => Math.max(0, d.qMax * (1 - p / d.pMax));
export const precioDemanda = (d: DemandaLineal, q: number) => Math.max(0, d.pMax * (1 - q / d.qMax));
/** Unidades que deja de comprar el mercado por cada peso que sube el precio. */
export const pendienteDemanda = (d: DemandaLineal) => d.qMax / d.pMax;
export const ingresoTotal = (d: DemandaLineal, p: number) => p * cantidadDemandada(d, p);

/** Elasticidad precio en un punto, en valor absoluto (convención de la cursada). */
export function elasticidadPunto(d: DemandaLineal, p: number): number {
	const q = cantidadDemandada(d, p);
	if (q <= 0) return Infinity;
	return (pendienteDemanda(d) * p) / q;
}

export type Tramo = 'elastica' | 'inelastica' | 'unitaria';
export const tramo = (e: number): Tramo => (Math.abs(e - 1) < 0.005 ? 'unitaria' : e > 1 ? 'elastica' : 'inelastica');

/** Elasticidad entre dos puntos, con variaciones simples (base: el punto inicial) y con punto medio. */
export function elasticidadArco(p0: number, q0: number, p1: number, q1: number) {
	const dp = (p1 - p0) / p0;
	const dq = (q1 - q0) / q0;
	const dpm = (p1 - p0) / ((p1 + p0) / 2);
	const dqm = (q1 - q0) / ((q1 + q0) / 2);
	return { dp, dq, simple: dp === 0 ? NaN : Math.abs(dq / dp), puntoMedio: dpm === 0 ? NaN : Math.abs(dqm / dpm) };
}

export interface PresetDemanda {
	id: string;
	nombre: string;
	d: DemandaLineal;
	/** precio del punto de partida */
	p0: number;
	/** precio inicial del control */
	p: number;
	paso: number;
}

/** Las dos demandas lineales que pasan por los ejemplos numéricos de la cursada. */
export const PRESETS_DEMANDA: PresetDemanda[] = [
	{
		id: 'elastica',
		nombre: 'Ejemplo elástico ($5 → $6)',
		d: { pMax: 7, qMax: 350 },
		p0: 5,
		p: 6,
		paso: 0.05,
	},
	{
		id: 'inelastica',
		nombre: 'Ejemplo inelástico ($2 → $5)',
		d: { pMax: 17, qMax: 340 / 3 },
		p0: 2,
		p: 5,
		paso: 0.1,
	},
];

export function lecturaTramo(e: number): string {
	const t = tramo(e);
	if (!Number.isFinite(e)) return 'Al precio máximo nadie compra: la elasticidad tiende a infinito.';
	if (t === 'unitaria')
		return 'Elasticidad unitaria: un cambio chico del precio deja el ingreso total igual. Es el punto de ingreso máximo.';
	if (t === 'elastica')
		return `Tramo elástico (|E| = ${num(e, 2)} > 1): si el precio sube 1%, la cantidad baja ${num(e, 2)}% y el ingreso total cae. Bajar el precio aumentaría el ingreso total.`;
	return `Tramo inelástico (|E| = ${num(e, 2)} < 1): si el precio sube 1%, la cantidad baja solo ${num(e, 2)}% y el ingreso total sube.`;
}

/** Escala del eje de cantidades del gráfico de elasticidad (la usa también el puntero). */
export function elasticidadEscalaQ(d: DemandaLineal, width = 560) {
	const m = { left: 58, right: 18 };
	const qTicks = niceTicks(0, d.qMax, width < 420 ? 4 : 6);
	const qHi = Math.max(d.qMax, qTicks[qTicks.length - 1]);
	return { m, qTicks, x: linear([0, qHi], [m.left, width - m.right]) };
}

/**
 * Dos paneles con el mismo eje de cantidades: arriba la demanda (con los
 * tramos elástico e inelástico y el rectángulo del ingreso total), abajo el
 * ingreso total según la cantidad vendida.
 */
export function elasticidadSVG(d: DemandaLineal, p: number, p0: number, width = 560): string {
	const { m, qTicks, x } = elasticidadEscalaQ(d, width);
	const H1 = 250;
	const gap = 46;
	const H2 = 170;
	const top1 = 22;
	const bot1 = top1 + H1 - 40;
	const top2 = bot1 + gap;
	const bot2 = top2 + H2 - 40;
	const height = bot2 + 40;
	const pTicks = niceTicks(0, d.pMax, 5);
	const pHi = Math.max(d.pMax, pTicks[pTicks.length - 1]);
	const y1 = linear([0, pHi], [bot1, top1]);
	const itMax = (d.pMax * d.qMax) / 4;
	const itTicks = niceTicks(0, itMax, 3);
	const itHi = Math.max(itMax * 1.05, itTicks[itTicks.length - 1]);
	const y2 = linear([0, itHi], [bot2, top2]);
	const q = cantidadDemandada(d, p);
	const q0 = cantidadDemandada(d, p0);
	const qm = d.qMax / 2;
	const out: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(
			`Demanda lineal: a un precio de $${num(p, 2)} se demandan ${nAuto(q)} unidades y el ingreso total es $${nAuto(p * q)}`
		)}">`,
	];
	// Tramos
	out.push(
		`<rect class="el-zona-e" x="${r1(x(0))}" y="${top1}" width="${r1(x(qm) - x(0))}" height="${r1(bot1 - top1)}"/>`,
		`<rect class="el-zona-i" x="${r1(x(qm))}" y="${top1}" width="${r1(x(d.qMax) - x(qm))}" height="${r1(bot1 - top1)}"/>`,
		`<text class="viz-band-label" x="${r1(x(qm) - 6)}" y="${top1 + 14}" text-anchor="end">Tramo elástico</text>`,
		`<text class="viz-band-label" x="${r1(x(qm) + 6)}" y="${top1 + 14}">Tramo inelástico</text>`
	);
	// Grilla y ejes del panel de demanda
	for (const t of pTicks) {
		out.push(
			`<line class="viz-grid" x1="${m.left}" x2="${width - m.right}" y1="${r1(y1(t))}" y2="${r1(y1(t))}"/>`,
			`<text class="viz-tick" x="${m.left - 8}" y="${r1(y1(t))}" text-anchor="end" dominant-baseline="middle">${esc(num(t, Number.isInteger(t) ? 0 : 1))}</text>`
		);
	}
	for (const t of qTicks) {
		out.push(`<text class="viz-tick" x="${r1(x(t))}" y="${bot1 + 18}" text-anchor="middle">${num(t)}</text>`);
	}
	out.push(
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${bot1}" y2="${bot1}"/>`,
		`<text class="viz-axis-label" x="${m.left}" y="${top1 - 8}">Precio ($)</text>`
	);
	// Rectángulos del ingreso total: punto de partida (contorno) y actual (relleno)
	if (q0 > 0)
		out.push(
			`<rect class="el-it-ref" x="${r1(x(0))}" y="${r1(y1(p0))}" width="${r1(x(q0) - x(0))}" height="${r1(bot1 - y1(p0))}"/>`
		);
	if (q > 0)
		out.push(
			`<rect class="el-it" x="${r1(x(0))}" y="${r1(y1(p))}" width="${r1(x(q) - x(0))}" height="${r1(bot1 - y1(p))}"><title>Ingreso total: ${num(p, 2)} × ${nAuto(q)} = ${nAuto(p * q)}</title></rect>`
		);
	// Demanda
	out.push(
		`<line class="el-demanda" x1="${r1(x(0))}" y1="${r1(y1(d.pMax))}" x2="${r1(x(d.qMax))}" y2="${r1(y1(0))}"/>`,
		`<text class="viz-end-label" x="${r1(x(d.qMax * 0.7))}" y="${r1(y1(d.pMax * 0.3)) - 10}" text-anchor="start">Demanda</text>`,
		`<line class="viz-ref s-muted" x1="${r1(x(qm))}" x2="${r1(x(qm))}" y1="${top1}" y2="${bot1}" stroke-dasharray="4 3"/>`,
		`<text class="viz-ref-label" x="${r1(x(qm) + 6)}" y="${r1(y1(d.pMax / 2)) - 8}">|E| = 1</text>`
	);
	if (q0 > 0 && Math.abs(p0 - p) > 1e-9)
		out.push(`<circle class="viz-dot el-dot-ref" cx="${r1(x(q0))}" cy="${r1(y1(p0))}" r="4"><title>Punto de partida: $${num(p0, 2)}; ${nAuto(q0)} unidades</title></circle>`);
	const derecha = x(q) > width * 0.6;
	// Cerca del borde superior el rótulo va a la altura del punto (arriba taparía el nombre del tramo).
	const yRotulo = y1(p) - top1 < 36 ? y1(p) + 4 : y1(p) - 10;
	const dxRotulo = y1(p) - top1 < 36 ? 12 : 10;
	out.push(
		`<circle class="viz-dot s-ink" cx="${r1(x(q))}" cy="${r1(y1(p))}" r="5"/>`,
		`<text class="viz-dot-label" x="${r1(x(q)) + (derecha ? -dxRotulo : dxRotulo)}" y="${r1(yRotulo)}" text-anchor="${derecha ? 'end' : 'start'}">$${num(p, 2)} · ${nAuto(q)} u.</text>`
	);
	// Panel del ingreso total
	for (const t of itTicks) {
		out.push(
			`<line class="viz-grid" x1="${m.left}" x2="${width - m.right}" y1="${r1(y2(t))}" y2="${r1(y2(t))}"/>`,
			`<text class="viz-tick" x="${m.left - 8}" y="${r1(y2(t))}" text-anchor="end" dominant-baseline="middle">${num(t)}</text>`
		);
	}
	for (const t of qTicks) {
		out.push(`<text class="viz-tick" x="${r1(x(t))}" y="${bot2 + 18}" text-anchor="middle">${num(t)}</text>`);
	}
	const pts: string[] = [];
	for (let k = 0; k <= 120; k++) {
		const qq = (d.qMax * k) / 120;
		pts.push(`${k ? 'L' : 'M'}${r1(x(qq))},${r1(y2(qq * precioDemanda(d, qq)))}`);
	}
	out.push(
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${bot2}" y2="${bot2}"/>`,
		`<text class="viz-axis-label" x="${m.left}" y="${top2 - 8}">Ingreso total ($)</text>`,
		`<text class="viz-axis-label" x="${width - m.right}" y="${height - 6}" text-anchor="end">Cantidad demandada</text>`,
		`<line class="viz-ref s-muted" x1="${r1(x(qm))}" x2="${r1(x(qm))}" y1="${top2}" y2="${bot2}" stroke-dasharray="4 3"/>`,
		`<path class="viz-line s-in" d="${pts.join('')}"><title>Ingreso total según la cantidad</title></path>`
	);
	if (q0 > 0 && Math.abs(p0 - p) > 1e-9)
		out.push(`<circle class="viz-dot el-dot-ref" cx="${r1(x(q0))}" cy="${r1(y2(p0 * q0))}" r="4"/>`);
	out.push(
		`<circle class="viz-dot s-in" cx="${r1(x(q))}" cy="${r1(y2(p * q))}" r="5"/>`,
		`<text class="viz-dot-label" x="${r1(x(q)) + (derecha ? -10 : 10)}" y="${r1(y2(p * q)) - 10}" text-anchor="${derecha ? 'end' : 'start'}">IT ${nAuto(p * q)}</text>`,
		'</svg>'
	);
	return out.join('');
}

// ---------------------------------------------------------------------------
// Oferta y demanda (diagramas estáticos)
// ---------------------------------------------------------------------------

/** Mercado de los gráficos de la cursada: Qd = 175 − 25P, Qs = 25 + 25P (equilibrio en $3 y 100 unidades). */
export const MERCADO = { a: 175, b: 25, c: 25, e: 25 };
export const qDemanda = (p: number, a = MERCADO.a, b = MERCADO.b) => a - b * p;
export const qOferta = (p: number, c = MERCADO.c, e = MERCADO.e) => c + e * p;
export const equilibrio = (a: number, b: number, c: number, e: number) => {
	const p = (a - c) / (b + e);
	return { p, q: c + e * p };
};

export type CasoMercado = 'equilibrio' | 'maximo' | 'minimo' | 'desplazamiento';

/** Diagrama de oferta y demanda (cantidad en x, precio en y). */
export function mercadoSVG(caso: CasoMercado, width = 340): string {
	const H = 260;
	const m = { top: 18, right: 16, bottom: 40, left: 40 };
	const x = linear([0, 210], [m.left, width - m.right]);
	const y = linear([0, 6], [H - m.bottom, m.top]);
	const { a, b, c, e } = MERCADO;
	const eq = equilibrio(a, b, c, e);
	// Recta entre p = 0,4 y p = 5,6, recortada para no pasar de 205 unidades; rótulo arriba, junto al extremo superior.
	const linea = (cls: string, f: (p: number) => number, label: string, pIni = 0.4) =>
		[
			`<line class="${cls}" x1="${r1(x(f(pIni)))}" y1="${r1(y(pIni))}" x2="${r1(x(f(5.6)))}" y2="${r1(y(5.6))}"/>`,
			label ? `<text class="viz-end-label" x="${r1(x(f(5.4)) + 8)}" y="${r1(y(5.4))}" dominant-baseline="middle">${label}</text>` : '',
		].join('');
	const out: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${H}" role="img" aria-label="${esc(
			caso === 'equilibrio'
				? 'Equilibrio de oferta y demanda en $3 y 100 unidades'
				: caso === 'maximo'
					? 'Precio máximo de $2: se ofrecen 75 unidades y se demandan 125, falta de 50 unidades'
					: caso === 'minimo'
						? 'Precio mínimo de $4: se ofrecen 125 unidades y se demandan 75, excedente de 50 unidades'
						: 'Aumento de la demanda: el equilibrio pasa de $3 y 100 unidades a $4 y 125 unidades'
		)}">`,
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${H - m.bottom}" y2="${H - m.bottom}"/>`,
		`<line class="viz-axis" x1="${m.left}" x2="${m.left}" y1="${m.top}" y2="${H - m.bottom}"/>`,
		`<text class="viz-axis-label" x="${m.left}" y="${m.top - 6}">Precio</text>`,
		`<text class="viz-axis-label" x="${width - m.right}" y="${H - 6}" text-anchor="end">Cantidad</text>`,
	];
	const marcaP = (p: number, txt: string) =>
		`<text class="viz-tick" x="${m.left - 6}" y="${r1(y(p))}" text-anchor="end" dominant-baseline="middle">${txt}</text>`;
	const marcaQ = (q: number, txt: string) =>
		`<text class="viz-tick" x="${r1(x(q))}" y="${H - m.bottom + 16}" text-anchor="middle">${txt}</text>`;
	const guia = (q: number, p: number) =>
		`<line class="viz-grid" x1="${r1(x(q))}" x2="${r1(x(q))}" y1="${r1(y(p))}" y2="${H - m.bottom}" stroke-dasharray="3 3"/><line class="viz-grid" x1="${m.left}" x2="${r1(x(q))}" y1="${r1(y(p))}" y2="${r1(y(p))}" stroke-dasharray="3 3"/>`;

	out.push(linea('mer-oferta', (p) => qOferta(p), 'Oferta'));
	if (caso === 'desplazamiento') {
		out.push(linea('mer-demanda mer-tenue', (p) => qDemanda(p), ''), linea('mer-demanda', (p) => qDemanda(p, 225), '', 0.8));
		// El rótulo va centrado sobre el extremo de la recta: a la derecha chocaría con el de la oferta.
		out.push(`<text class="viz-end-label" x="${r1(x(qDemanda(5.6, 225)))}" y="${r1(y(5.6)) - 8}" text-anchor="middle">Demanda nueva</text>`);
	} else {
		out.push(linea('mer-demanda', (p) => qDemanda(p), 'Demanda'));
	}
	if (caso === 'equilibrio') {
		out.push(guia(eq.q, eq.p), marcaP(eq.p, '$3'), marcaQ(eq.q, '100'), `<circle class="viz-dot s-ink" cx="${r1(x(eq.q))}" cy="${r1(y(eq.p))}" r="5"/>`);
		out.push(`<text class="viz-dot-label" x="${r1(x(eq.q)) + 10}" y="${r1(y(eq.p)) + 18}">Equilibrio</text>`);
	}
	if (caso === 'desplazamiento') {
		const eq2 = equilibrio(225, b, c, e);
		out.push(
			guia(eq.q, eq.p),
			guia(eq2.q, eq2.p),
			marcaP(eq.p, '$3'),
			marcaP(eq2.p, '$4'),
			marcaQ(eq.q, '100'),
			marcaQ(eq2.q, '125'),
			`<circle class="viz-dot el-dot-ref" cx="${r1(x(eq.q))}" cy="${r1(y(eq.p))}" r="4"/>`,
			`<circle class="viz-dot s-ink" cx="${r1(x(eq2.q))}" cy="${r1(y(eq2.p))}" r="5"/>`
		);
	}
	if (caso === 'maximo' || caso === 'minimo') {
		const pc = caso === 'maximo' ? 2 : 4;
		const qd = qDemanda(pc);
		const qs = qOferta(pc);
		const lo = Math.min(qd, qs);
		const hi = Math.max(qd, qs);
		out.push(
			`<line class="mer-control" x1="${m.left}" x2="${width - m.right}" y1="${r1(y(pc))}" y2="${r1(y(pc))}"/>`,
			`<text class="viz-ref-label" x="${width - m.right}" y="${r1(y(pc)) + (caso === 'maximo' ? 16 : -8)}" text-anchor="end">${caso === 'maximo' ? 'Precio máximo' : 'Precio mínimo'}</text>`,
			`<line class="viz-grid" x1="${r1(x(lo))}" x2="${r1(x(lo))}" y1="${r1(y(pc))}" y2="${H - m.bottom}" stroke-dasharray="3 3"/>`,
			`<line class="viz-grid" x1="${r1(x(hi))}" x2="${r1(x(hi))}" y1="${r1(y(pc))}" y2="${H - m.bottom}" stroke-dasharray="3 3"/>`,
			marcaP(pc, `$${pc}`),
			marcaP(eq.p, '$3'),
			marcaQ(lo, caso === 'maximo' ? 'Qs 75' : 'Qd 75'),
			marcaQ(hi, caso === 'maximo' ? 'Qd 125' : 'Qs 125'),
			`<line class="mer-brecha" x1="${r1(x(lo))}" x2="${r1(x(hi))}" y1="${r1(y(pc)) + (caso === 'maximo' ? 10 : -10)}" y2="${r1(y(pc)) + (caso === 'maximo' ? 10 : -10)}"/>`,
			`<text class="viz-dot-label" x="${r1((x(lo) + x(hi)) / 2)}" y="${r1(y(pc)) + (caso === 'maximo' ? 24 : -16)}" text-anchor="middle">${caso === 'maximo' ? 'Escasez: 50' : 'Excedente: 50'}</text>`,
			`<circle class="viz-dot el-dot-ref" cx="${r1(x(eq.q))}" cy="${r1(y(eq.p))}" r="4"/>`
		);
	}
	out.push('</svg>');
	return out.join('');
}

// ---------------------------------------------------------------------------
// Amortización de bienes de uso
// ---------------------------------------------------------------------------

export type MetodoAmort = 'lineal' | 'sdCreciente' | 'sdDecreciente' | 'saldo' | 'linealSinVR';

export const METODOS_AMORT: { id: MetodoAmort; nombre: string; corto: string }[] = [
	{ id: 'lineal', nombre: 'Lineal con valor residual (cursada)', corto: 'Lineal' },
	{ id: 'sdCreciente', nombre: 'Suma de dígitos creciente', corto: 'SD creciente' },
	{ id: 'sdDecreciente', nombre: 'Suma de dígitos decreciente', corto: 'SD decreciente' },
	{ id: 'saldo', nombre: 'Porcentaje fijo sobre el saldo', corto: '% fijo' },
	{ id: 'linealSinVR', nombre: 'Lineal sin valor residual (libro)', corto: 'Lineal sin VR' },
];

export interface FilaAmort {
	anio: number;
	cuota: number;
	acumulada: number;
	valorLibro: number;
}

/** Tabla de amortización por año. En el método del saldo la cuota nunca baja el valor libro del residual. */
export function tablaAmortizacion(m: MetodoAmort, vo: number, vr: number, n: number, tasa = 0.2): FilaAmort[] {
	const amortizable = Math.max(0, vo - vr);
	const S = (n * (n + 1)) / 2;
	const filas: FilaAmort[] = [];
	let acum = 0;
	for (let k = 1; k <= n; k++) {
		let cuota = 0;
		switch (m) {
			case 'lineal':
				cuota = amortizable / n;
				break;
			case 'sdCreciente':
				cuota = (amortizable * k) / S;
				break;
			case 'sdDecreciente':
				cuota = (amortizable * (n - k + 1)) / S;
				break;
			case 'saldo':
				cuota = Math.max(0, Math.min((vo - acum) * tasa, vo - acum - vr));
				break;
			case 'linealSinVR':
				cuota = vo / n;
				break;
		}
		acum += cuota;
		filas.push({ anio: k, cuota, acumulada: acum, valorLibro: vo - acum });
	}
	return filas;
}

/** Tasa del método del saldo que deja el valor libro justo en el residual al final de la vida útil. */
export const tasaSaldoExacta = (vo: number, vr: number, n: number) => (vr > 0 && vo > 0 ? 1 - Math.pow(vr / vo, 1 / n) : null);

export interface FilaUnidades {
	anio: number;
	producidas: number;
	computables: number;
	cuota: number;
	acumulada: number;
	valorLibro: number;
}

/** Amortización por unidades producidas: nunca se computan más unidades que la capacidad total. */
export function amortizacionUnidades(vo: number, vr: number, capacidad: number, produccion: number[]) {
	const porUnidad = (vo - vr) / capacidad;
	let usadas = 0;
	let acum = 0;
	const filas: FilaUnidades[] = produccion.map((u, k) => {
		const computables = Math.max(0, Math.min(u, capacidad - usadas));
		usadas += computables;
		const cuota = computables * porUnidad;
		acum += cuota;
		return { anio: k + 1, producidas: u, computables, cuota, acumulada: acum, valorLibro: vo - acum };
	});
	return { porUnidad, filas };
}

export function amortChartSpec(vo: number, vr: number, n: number, tasa: number, a: MetodoAmort, b: MetodoAmort, width = 560): LineChartSpec {
	const serie = (mt: MetodoAmort): [number, number][] => [[0, vo], ...tablaAmortizacion(mt, vo, vr, n, tasa).map((f) => [f.anio, f.valorLibro] as [number, number])];
	const nombre = (mt: MetodoAmort) => METODOS_AMORT.find((x) => x.id === mt)!.corto;
	const yTicks = niceTicks(0, vo, 5);
	const paso = n <= 10 ? 1 : n <= 20 ? 2 : 5;
	const xTicks: number[] = [];
	for (let k = 0; k <= n; k += paso) xTicks.push(k);
	if (xTicks[xTicks.length - 1] !== n) xTicks.push(n);
	const series = [
		{ id: 'libro', label: 'Lineal sin valor residual (libro)', cls: 's-muted', points: serie('linealSinVR') },
		{ id: 'b', label: nombre(b), cls: 's-2', points: serie(b) },
		{ id: 'a', label: nombre(a), cls: 's-1', points: serie(a) },
	];
	return {
		title: `Valor libro año por año: ${nombre(a)} y ${nombre(b)}`,
		width,
		height: 290,
		margin: { left: 66, right: 20 },
		xDomain: [0, n],
		yDomain: [0, Math.max(vo, yTicks[yTicks.length - 1])],
		xTicks,
		yTicks,
		xFormat: (v) => num(v),
		yFormat: (v) => num(v),
		xLabel: 'Año',
		yLabel: 'Valor libro ($)',
		series,
		hlines: vr > 0 ? [{ y: vr, cls: 's-muted' }] : [],
		endLabels: false,
		dots:
			n <= 12
				? series.filter((s) => s.id !== 'libro').flatMap((s) => s.points.slice(1).map(([px, py]) => ({ x: px, y: py, cls: s.cls })))
				: [],
	};
}

export const amortChartSVG = (vo: number, vr: number, n: number, tasa: number, a: MetodoAmort, b: MetodoAmort, width = 560) =>
	lineChartSVG(amortChartSpec(vo, vr, n, tasa, a, b, width));

/** Tabla HTML con todos los métodos: cuota anual o valor libro al cierre. Resalta las columnas elegidas. */
export function amortTablaHTML(vo: number, vr: number, n: number, tasa: number, ver: 'cuota' | 'vl', a: MetodoAmort, b: MetodoAmort): string {
	const tablas = METODOS_AMORT.map((mt) => ({ ...mt, filas: tablaAmortizacion(mt.id, vo, vr, n, tasa) }));
	const dec = vo < 100000 ? 2 : 0;
	const f = (v: number) => num(v, dec);
	const cls = (id: MetodoAmort) => (id === a ? ' class="sel-a"' : id === b ? ' class="sel-b"' : '');
	const head = `<thead><tr><th scope="col" class="lbl">Año</th>${tablas.map((t) => `<th scope="col"${cls(t.id)}>${esc(t.corto)}</th>`).join('')}</tr></thead>`;
	const filas: string[] = [];
	if (ver === 'vl') filas.push(`<tr><th scope="row" class="lbl">0</th>${tablas.map((t) => `<td${cls(t.id)}>${f(vo)}</td>`).join('')}</tr>`);
	for (let k = 0; k < n; k++) {
		filas.push(
			`<tr><th scope="row" class="lbl">${k + 1}</th>${tablas.map((t) => `<td${cls(t.id)}>${f(ver === 'cuota' ? t.filas[k].cuota : t.filas[k].valorLibro)}</td>`).join('')}</tr>`
		);
	}
	if (ver === 'cuota')
		filas.push(
			`<tr class="total"><th scope="row" class="lbl">Total amortizado</th>${tablas.map((t) => `<td${cls(t.id)}>${f(t.filas[n - 1].acumulada)}</td>`).join('')}</tr>`,
			`<tr class="tenue"><th scope="row" class="lbl">Valor libro final</th>${tablas.map((t) => `<td${cls(t.id)}>${f(t.filas[n - 1].valorLibro)}</td>`).join('')}</tr>`
		);
	return `<table>${head}<tbody>${filas.join('')}</tbody></table>`;
}

// ---------------------------------------------------------------------------
// Presupuesto económico y financiero
// ---------------------------------------------------------------------------

export interface DatosPresupuesto {
	meses: string[];
	ventas: number[];
	/** proporción de las ventas que se cobra al contado (el resto, al mes siguiente) */
	contado: number;
	/** ventas del mes anterior al presupuesto, que se cobran en el primer mes */
	cxcInicial: number;
	/** costo de la mercadería vendida como proporción de las ventas */
	cmv: number;
	/** compras del mes anterior, que se pagan en el primer mes */
	provInicial: number;
	/** gastos fijos que salen de caja cada mes */
	fijosErogables: number;
	/** depreciación mensual de los bienes de uso existentes */
	depreciacion: number;
	inversion: { mes: number; monto: number };
	cajaInicial: number;
}

export function presupuesto(d: DatosPresupuesto) {
	const n = d.meses.length;
	const ventas = d.ventas;
	const cmv = ventas.map((v) => v * d.cmv);
	const margen = ventas.map((v, k) => v - cmv[k]);
	const fijos = ventas.map(() => d.fijosErogables + d.depreciacion);
	const resultado = margen.map((mb, k) => mb - fijos[k]);
	// Financiero
	const cobroContado = ventas.map((v) => v * d.contado);
	const cobroCredito = ventas.map((_, k) => (k === 0 ? d.cxcInicial * (1 - d.contado) : ventas[k - 1] * (1 - d.contado)));
	const cobros = cobroContado.map((c, k) => c + cobroCredito[k]);
	// Se compra lo que se vende (stock constante) y se paga a 30 días
	const compras = cmv;
	const pagoProveedores = compras.map((_, k) => (k === 0 ? d.provInicial : compras[k - 1]));
	const pagoFijos = ventas.map(() => d.fijosErogables);
	const pagoInversion = ventas.map((_, k) => (k === d.inversion.mes ? d.inversion.monto : 0));
	const pagos = pagoProveedores.map((p, k) => p + pagoFijos[k] + pagoInversion[k]);
	const neto = cobros.map((c, k) => c - pagos[k]);
	const saldoFinal: number[] = [];
	let saldo = d.cajaInicial;
	for (let k = 0; k < n; k++) {
		saldo += neto[k];
		saldoFinal.push(saldo);
	}
	const saldoInicial = [d.cajaInicial, ...saldoFinal.slice(0, -1)];
	const sum = (xs: number[]) => xs.reduce((s, v) => s + v, 0);
	// Conciliación del resultado con la variación de caja
	const cxcFinal = ventas[n - 1] * (1 - d.contado);
	const cxcIni = d.cxcInicial * (1 - d.contado);
	const provFinal = compras[n - 1];
	const conc = {
		resultado: sum(resultado),
		depreciacion: d.depreciacion * n,
		inversion: -d.inversion.monto,
		deltaCxc: -(cxcFinal - cxcIni),
		deltaProv: provFinal - d.provInicial,
		cxcIni,
		cxcFinal,
		provIni: d.provInicial,
		provFinal,
	};
	const variacionCaja = conc.resultado + conc.depreciacion + conc.inversion + conc.deltaCxc + conc.deltaProv;
	return {
		economico: { ventas, cmv, margen, fijos, resultado, total: { ventas: sum(ventas), cmv: sum(cmv), margen: sum(margen), fijos: sum(fijos), resultado: sum(resultado) } },
		financiero: { saldoInicial, cobroContado, cobroCredito, cobros, pagoProveedores, pagoFijos, pagoInversion, pagos, neto, saldoFinal, minimo: Math.min(...saldoFinal) },
		conciliacion: { ...conc, variacionCaja, cajaInicial: d.cajaInicial, cajaFinal: saldoFinal[n - 1] },
	};
}

// ---------------------------------------------------------------------------
// Ratios, DuPont y apalancamientos
// ---------------------------------------------------------------------------

export interface DatosRatios {
	activoCorriente: number;
	inventario: number;
	cxc: number;
	activoFijo: number;
	activo: number;
	pasivoCorriente: number;
	pasivo: number;
	pn: number;
	proveedores: number;
	ventas: number;
	cmv: number;
	compras: number;
	resultadoOperativo: number;
	intereses: number;
	resultadoNeto: number;
	/** cuota de capital de las deudas del año */
	amortizacionDeuda: number;
	t: number;
}

export function ratios(d: DatosRatios) {
	const rotInv = d.cmv / d.inventario;
	const rotCxc = d.ventas / d.cxc;
	const rotCxp = d.compras / d.proveedores;
	return {
		liquidez: d.activoCorriente / d.pasivoCorriente,
		acida: (d.activoCorriente - d.inventario) / d.pasivoCorriente,
		endeudamiento: d.pasivo / d.pn,
		multiplicador: d.activo / d.pn,
		solvencia: d.pn / d.pasivo,
		deudaActivo: d.pasivo / d.activo,
		roa: d.resultadoOperativo / d.activo,
		roe: d.resultadoNeto / d.pn,
		ros: d.resultadoOperativo / d.ventas,
		margenNeto: d.resultadoNeto / d.ventas,
		rotActivo: d.ventas / d.activo,
		rotFijo: d.ventas / d.activoFijo,
		rotInv,
		rotCxc,
		rotCxp,
		diasInv: 365 / rotInv,
		diasCxc: 365 / rotCxc,
		diasCxp: 365 / rotCxp,
		coberturaIntereses: d.resultadoOperativo / d.intereses,
		coberturaTotal: d.resultadoOperativo / (d.intereses + d.amortizacionDeuda / (1 - d.t)),
	};
}

export interface DatosApalancamiento {
	ventas: number;
	costosVariables: number;
	costosFijos: number;
	intereses: number;
	t: number;
}

export function apalancamientos(d: DatosApalancamiento) {
	const mc = d.ventas - d.costosVariables;
	const uaii = mc - d.costosFijos;
	const uai = uaii - d.intereses;
	const impuesto = uai * d.t;
	const un = uai - impuesto;
	return { mc, uaii, uai, impuesto, un, gao: mc / uaii, gaf: uaii / uai, gat: mc / uai };
}

/** Mismo negocio con las ventas multiplicadas por (1 + delta): los costos variables acompañan, los fijos no. */
export function escenarioVentas(d: DatosApalancamiento, delta: number) {
	const base = apalancamientos(d);
	const nuevo = apalancamientos({ ...d, ventas: d.ventas * (1 + delta), costosVariables: d.costosVariables * (1 + delta) });
	const v = (a: number, b: number) => b / a - 1;
	return { base, nuevo, dVentas: delta, dUaii: v(base.uaii, nuevo.uaii), dUai: v(base.uai, nuevo.uai), dUn: v(base.un, nuevo.un) };
}

// ---------------------------------------------------------------------------
// Ciclo operativo y ciclo de efectivo
// ---------------------------------------------------------------------------

export interface DatosCiclo {
	invIni: number;
	invFin: number;
	cxcIni: number;
	cxcFin: number;
	cxpIni: number;
	cxpFin: number;
	ventas: number;
	/** factor para llevar las ventas a importes con impuestos (1,21 si se agrega el IVA) */
	factorVentas: number;
	cmv: number;
	dias?: number;
}

export function cicloOperativo(d: DatosCiclo) {
	const dias = d.dias ?? 365;
	const invProm = (d.invIni + d.invFin) / 2;
	const cxcProm = (d.cxcIni + d.cxcFin) / 2;
	const cxpProm = (d.cxpIni + d.cxpFin) / 2;
	const ventasCredito = d.ventas * d.factorVentas;
	const compras = d.invFin - d.invIni + d.cmv;
	const rotInv = d.cmv / invProm;
	const rotCxc = ventasCredito / cxcProm;
	const rotCxp = compras / cxpProm;
	const pInv = dias / rotInv;
	const pCxc = dias / rotCxc;
	const pCxp = dias / rotCxp;
	return { invProm, cxcProm, cxpProm, ventasCredito, compras, rotInv, rotCxc, rotCxp, pInv, pCxc, pCxp, operativo: pInv + pCxc, efectivo: pInv + pCxc - pCxp };
}

// ---------------------------------------------------------------------------
// Costeo variable y costeo por absorción
// ---------------------------------------------------------------------------

export interface DatosCosteo {
	precio: number;
	/** costo variable de producción por unidad */
	cvProd: number;
	/** gasto variable de comercialización por unidad vendida */
	cvVenta: number;
	/** costos fijos de producción del período */
	cfProd: number;
	/** gastos fijos de administración y comercialización del período */
	cfAdm: number;
	periodos: { produccion: number; ventas: number }[];
}

interface Capa {
	u: number;
	cAbs: number;
	cVar: number;
}

export function costeo(d: DatosCosteo) {
	let capas: Capa[] = [];
	return d.periodos.map((per) => {
		const invIniU = capas.reduce((s, c) => s + c.u, 0);
		const invIniAbs = capas.reduce((s, c) => s + c.u * c.cAbs, 0);
		const invIniVar = capas.reduce((s, c) => s + c.u * c.cVar, 0);
		const cAbs = d.cvProd + d.cfProd / per.produccion;
		capas.push({ u: per.produccion, cAbs, cVar: d.cvProd });
		// Salen primero las unidades más antiguas (PEPS)
		let resta = per.ventas;
		let cmvAbs = 0;
		let cmvVar = 0;
		const quedan: Capa[] = [];
		for (const c of capas) {
			const sale = Math.min(c.u, resta);
			resta -= sale;
			cmvAbs += sale * c.cAbs;
			cmvVar += sale * c.cVar;
			if (c.u - sale > 0) quedan.push({ ...c, u: c.u - sale });
		}
		capas = quedan;
		const ventas = per.ventas * d.precio;
		const gastosVar = per.ventas * d.cvVenta;
		const absorcion = {
			ventas,
			cmv: cmvAbs,
			margenBruto: ventas - cmvAbs,
			gastosVar,
			gastosFijos: d.cfAdm,
			resultado: ventas - cmvAbs - gastosVar - d.cfAdm,
			invFinal: capas.reduce((s, c) => s + c.u * c.cAbs, 0),
			invInicial: invIniAbs,
			costoUnitario: cAbs,
		};
		const cm = ventas - cmvVar - gastosVar;
		const variable = {
			ventas,
			cvProd: cmvVar,
			gastosVar,
			cm,
			cfProd: d.cfProd,
			cfAdm: d.cfAdm,
			resultado: cm - d.cfProd - d.cfAdm,
			invFinal: capas.reduce((s, c) => s + c.u * c.cVar, 0),
			invInicial: invIniVar,
		};
		const invFinU = capas.reduce((s, c) => s + c.u, 0);
		return {
			...per,
			invIniU,
			invFinU,
			absorcion,
			variable,
			diferencia: absorcion.resultado - variable.resultado,
			cfDiferido: absorcion.invFinal - variable.invFinal - (absorcion.invInicial - invIniVar),
		};
	});
}

// ---------------------------------------------------------------------------
// Índice de rentabilidad
// ---------------------------------------------------------------------------

/** IR = VA de los flujos posteriores a la inversión / inversión inicial. */
export function indiceRentabilidad(flujo: number[], i: number) {
	const va = npv(i, [0, ...flujo.slice(1)]);
	return { va, ir: va / -flujo[0], van: npv(i, flujo) };
}

// ---------------------------------------------------------------------------
// Utilidades de formato para las tablas
// ---------------------------------------------------------------------------

/** Variación relativa como texto; sin base, «n/c». */
export const variacionPct = (a: number, b: number, dec = 0) => (a === 0 ? 'n/c' : pct(b / a - 1, dec));
