/**
 * Funciones propias del capítulo 16 (Costo de capital): CAPM, betas con y sin
 * deuda, costo promedio ponderado, estadística básica para estimar el beta y
 * la tabla de desarrollo de un préstamo de cuota constante.
 */
import { paymentFromPV } from './finance';
import { niceTicks, sample, type LineChartSpec } from './chart';
import { num, pct } from './format';

// ---------------------------------------------------------------------------
// Estadística
// ---------------------------------------------------------------------------

export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Covarianza. `muestral` divide por n − 1; si no, por n (poblacional). */
export function covariance(xs: number[], ys: number[], muestral = false): number {
	const mx = mean(xs);
	const my = mean(ys);
	const s = xs.reduce((acc, x, k) => acc + (x - mx) * (ys[k] - my), 0);
	return s / (muestral ? xs.length - 1 : xs.length);
}

/** Varianza. `muestral` divide por n − 1; si no, por n (poblacional). */
export const variance = (xs: number[], muestral = false) => covariance(xs, xs, muestral);

// ---------------------------------------------------------------------------
// CAPM y betas
// ---------------------------------------------------------------------------

/** Rentabilidad exigida según el CAPM: Rf + β [E(Rm) − Rf]. */
export const capm = (rf: number, rm: number, beta: number) => rf + beta * (rm - rf);

/** Beta con deuda (apalancado) a partir del beta sin deuda: βs/d [1 + (1 − t) D/P]. */
export const betaApalancado = (betaSD: number, t: number, dp: number) => betaSD * (1 + (1 - t) * dp);

/** Beta sin deuda (desapalancado) a partir del beta con deuda: βc/d / [1 + (1 − t) D/P]. */
export const betaDesapalancado = (betaCD: number, t: number, dp: number) => betaCD / (1 + (1 - t) * dp);

/** Relación deuda/patrimonio a partir de la relación deuda/activos. */
export const dpDesdeDa = (da: number) => da / (1 - da);

// ---------------------------------------------------------------------------
// Costo de la deuda y costo promedio ponderado
// ---------------------------------------------------------------------------

/** Costo efectivo de la deuda: kd (1 − t). */
export const costoEfectivoDeuda = (kd: number, t: number) => kd * (1 - t);

/** Costo promedio ponderado: kd (1 − t) D/A + ke P/A. */
export const wacc = (kd: number, t: number, ke: number, da: number) => kd * (1 - t) * da + ke * (1 - da);

// ---------------------------------------------------------------------------
// Préstamo de cuota constante
// ---------------------------------------------------------------------------

export interface FilaPrestamo {
	t: number;
	saldoInicial: number;
	cuota: number;
	interes: number;
	amortizacion: number;
	saldoFinal: number;
}

/** Tabla de desarrollo de un préstamo con cuotas anuales iguales (sistema francés). */
export function tablaPrestamo(monto: number, i: number, n: number): { cuota: number; filas: FilaPrestamo[] } {
	const cuota = paymentFromPV(monto, i, n);
	const filas: FilaPrestamo[] = [];
	let saldo = monto;
	for (let t = 1; t <= n; t++) {
		const interes = saldo * i;
		const amortizacion = cuota - interes;
		const saldoFinal = t === n ? 0 : saldo - amortizacion;
		filas.push({ t, saldoInicial: saldo, cuota, interes, amortizacion, saldoFinal });
		saldo = saldoFinal;
	}
	return { cuota, filas };
}

// ---------------------------------------------------------------------------
// Interactivo: retorno exigido al patrimonio según el endeudamiento
// ---------------------------------------------------------------------------

export interface ParamsKe {
	rf: number;
	rm: number;
	betaSD: number;
	t: number;
}

export const DA_MAX = 0.8;

export function keDatos(p: ParamsKe, da: number) {
	const dp = dpDesdeDa(da);
	const betaCD = betaApalancado(p.betaSD, p.t, dp);
	const ke = capm(p.rf, p.rm, betaCD);
	const kActivos = capm(p.rf, p.rm, p.betaSD);
	return { da, dp, betaCD, ke, kActivos };
}

/** Texto del cálculo paso a paso para la proporción de deuda elegida. */
export function keCalculo(p: ParamsKe, da: number): string[] {
	const d = keDatos(p, da);
	return [
		`β con deuda = ${num(p.betaSD, 2)} × [1 + (1 − ${pct(p.t, 0)}) × ${num(d.dp, 2)}] = ${num(d.betaCD, 2)}`,
		`ke = ${pct(p.rf, 2)} + (${pct(p.rm, 2)} − ${pct(p.rf, 2)}) × ${num(d.betaCD, 2)} = ${pct(d.ke, 2)}`,
	];
}

export function keSpec(p: ParamsKe, da: number, width = 560): LineChartSpec {
	const dom: [number, number] = [0, DA_MAX];
	const d = keDatos(p, da);
	const derecha = da > 0.55;
	return {
		title: 'Retorno exigido al patrimonio según la proporción de deuda',
		width,
		height: 300,
		margin: { left: 56, right: 24 },
		xDomain: dom,
		yDomain: [0, 0.45],
		xTicks: niceTicks(0, DA_MAX, width < 420 ? 4 : 8),
		yTicks: [0, 0.1, 0.2, 0.3, 0.4],
		xFormat: (v) => pct(v, 0),
		yFormat: (v) => pct(v, 0),
		xLabel: 'Deuda / activos',
		yLabel: 'Rentabilidad exigida',
		series: [
			{ id: 'ke', label: 'Patrimonio', cls: 's-2', points: sample((x) => keDatos(p, x).ke, dom, 160) },
			{ id: 'k0', label: 'Activos', cls: 's-1', points: [[0, d.kActivos], [DA_MAX, d.kActivos]] },
		],
		endLabels: false,
		vlines: [{ x: da, cls: 'cursor' }],
		dots: [
			{
				x: da,
				y: d.ke,
				cls: 's-2',
				label: `ke ${pct(d.ke, 2)}`,
				anchor: derecha ? 'end' : 'start',
				dx: derecha ? -8 : 8,
				dy: -10,
			},
		],
	};
}
