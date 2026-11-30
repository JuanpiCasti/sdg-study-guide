/**
 * Cálculos del capítulo 6 (Estimación de costos): funciones de costos de corto
 * plazo, análisis costo-volumen-utilidad y recuperación del IVA de la inversión.
 * Los usan los datos del capítulo (src/data/cap06.ts) y sus gráficos, tanto en
 * el build como en el navegador (interactivo del punto de equilibrio).
 */
import { niceDomain, niceTicks, type LineChartSpec } from './chart';
import { num } from './format';

// ---------------------------------------------------------------------------
// Funciones de costos de corto plazo
// ---------------------------------------------------------------------------

export interface FilaCostos {
	q: number;
	cft: number;
	cvt: number;
	ct: number;
	/** costos medios y marginal: null en q = 0 */
	cfme: number | null;
	cvme: number | null;
	cmet: number | null;
	cmg: number | null;
}

/**
 * Tabla completa de costos de corto plazo a partir del costo fijo total y de
 * los costos variables totales para q = 0, 1, 2, …
 */
export function tablaCostos(cft: number, cvt: number[]): FilaCostos[] {
	return cvt.map((v, q) => {
		const ct = cft + v;
		return {
			q,
			cft,
			cvt: v,
			ct,
			cfme: q ? cft / q : null,
			cvme: q ? v / q : null,
			cmet: q ? ct / q : null,
			cmg: q ? ct - (cft + cvt[q - 1]) : null,
		};
	});
}

// ---------------------------------------------------------------------------
// Análisis costo-volumen-utilidad
// ---------------------------------------------------------------------------

export interface Cvu {
	/** precio unitario */
	p: number;
	/** costo variable unitario (CVMe) */
	v: number;
	/** costos fijos totales del período */
	F: number;
}

/** Utilidad R = pq − vq − F */
export const utilidad = ({ p, v, F }: Cvu, q: number) => p * q - v * q - F;

/** Margen de contribución unitario p − v */
export const margen = ({ p, v }: Cvu) => p - v;

/** Cantidad que deja una utilidad R (con R = 0, la cantidad de equilibrio). */
export const cantidadParaUtilidad = (c: Cvu, R = 0) => (c.F + R) / margen(c);

/** Cantidad de equilibrio q = F / (p − v) */
export const equilibrio = (c: Cvu) => cantidadParaUtilidad(c, 0);

/** Apalancamiento operacional AO = q(p − v) / [q(p − v) − F] */
export const apalancamiento = (c: Cvu, q: number) => {
	const contribucion = q * margen(c);
	return contribucion / (contribucion - c.F);
};

/** Rango del eje x: el doble del equilibrio o algo más que la cantidad elegida. */
export function cvuQMax(c: Cvu, q: number) {
	const qe = margen(c) > 0 ? equilibrio(c) : 0;
	const bruto = Math.max(qe * 2, q * 1.15, 100);
	return niceDomain(0, bruto, 5)[1];
}

/** Especificación del gráfico de equilibrio para un estado (p, v, F) y un nivel q elegido. */
export function cvuSpec(c: Cvu, q: number, width = 560): LineChartSpec {
	const qMax = cvuQMax(c, q);
	const it = (x: number) => c.p * x;
	const ct = (x: number) => c.F + c.v * x;
	const [, yMax] = niceDomain(0, Math.max(it(qMax), ct(qMax)), 5);
	const hayEquilibrio = margen(c) > 0;
	const qe = hayEquilibrio ? equilibrio(c) : Infinity;
	const angosto = width < 420;
	const R = utilidad(c, q);
	return {
		title: 'Ingreso total, costo total y costo fijo según la cantidad vendida',
		width,
		height: 320,
		margin: { left: 72, right: angosto ? 20 : 100 },
		xDomain: [0, qMax],
		yDomain: [0, yMax],
		xTicks: niceTicks(0, qMax, angosto ? 4 : 6),
		yTicks: niceTicks(0, yMax, 5),
		xFormat: (x) => num(x),
		yFormat: (y) => num(y),
		xLabel: 'Cantidad (q)',
		yLabel: 'Pesos ($)',
		endLabels: !angosto,
		bands: hayEquilibrio && qe < qMax ? [{ x0: 0, x1: qe, label: 'Pérdida' }] : [],
		series: [
			{ id: 'it', label: 'Ingreso total', cls: 's-in', points: [[0, 0], [qMax, it(qMax)]] },
			{ id: 'ct', label: 'Costo total', cls: 's-out', points: [[0, ct(0)], [qMax, ct(qMax)]] },
			{ id: 'cf', label: 'Costo fijo', cls: 's-muted', points: [[0, c.F], [qMax, c.F]] },
		],
		vlines: [{ x: q, cls: 'cursor' }],
		dots: [
			...(hayEquilibrio && qe <= qMax
				? [
						{
							x: qe,
							y: it(qe),
							cls: 's-ink',
							label: `Equilibrio: q* = ${num(qe)}`,
							anchor: angosto ? ('start' as const) : ('end' as const),
							dx: angosto ? 8 : -10,
							dy: angosto ? 22 : -10,
						},
					]
				: []),
			{ x: q, y: it(q), cls: 's-in' },
			{
				x: q,
				y: ct(q),
				cls: 's-out',
				label: `R = ${num(R)}`,
				// En pantallas angostas, cerca del borde derecho el rótulo va a la izquierda del punto.
				anchor: angosto && q > qMax * 0.6 ? ('end' as const) : ('start' as const),
				dx: angosto && q > qMax * 0.6 ? -10 : 10,
				dy: R >= 0 ? 18 : -10,
			},
		],
	};
}

/** Datos del panel de lectura del interactivo. */
export function cvuDatos(c: Cvu, q: number) {
	const mc = margen(c);
	const qe = mc > 0 ? equilibrio(c) : null;
	const R = utilidad(c, q);
	const ao = R > 0 ? apalancamiento(c, q) : null;
	return { mc, qe, ingresoEq: qe === null ? null : c.p * qe, R, ao };
}

// ---------------------------------------------------------------------------
// IVA de la inversión
// ---------------------------------------------------------------------------

/**
 * Recuperación del IVA crédito de la inversión con el IVA neto de la operación.
 * Cada período el IVA neto (débito − crédito) se destina primero a recuperar
 * el saldo pendiente; lo que sobra se paga al fisco.
 */
export function recuperoIva(ivaInversion: number, debito: number[], credito: number[]) {
	let pendiente = ivaInversion;
	const neto = debito.map((d, k) => d - credito[k]);
	const recupero: number[] = [];
	const alFisco: number[] = [];
	const pendienteFinal: number[] = [];
	for (const n of neto) {
		const r = Math.max(0, Math.min(n, pendiente));
		pendiente -= r;
		recupero.push(r);
		alFisco.push(n - r);
		pendienteFinal.push(pendiente);
	}
	// Saldo acumulado: −crédito de la inversión + IVA neto de cada período.
	let acum = -ivaInversion;
	const saldoAcumulado = neto.map((n) => (acum += n));
	return { neto, recupero, alFisco, pendienteFinal, saldoAcumulado };
}
