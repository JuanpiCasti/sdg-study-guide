/**
 * Cálculos del capítulo 5 (técnicas de proyección del mercado): tamaño de la
 * muestra, regresión lineal, promedios móviles, índices estacionales y
 * suavizado exponencial. Funciones puras: las usan los datos del capítulo
 * (en el build) y el gráfico interactivo (en el navegador).
 */
import { niceTicks, type LineChartSpec } from './chart';
import { num } from './format';

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const mean = (xs: number[]) => sum(xs) / xs.length;

/** Número formateado para KaTeX: −43,55 → -43{,}55 */
export const texNum = (x: number, decimals = 0) => num(x, decimals).replace('−', '-').replace(/,/g, '{,}');

// ---------------------------------------------------------------------------
// Muestreo
// ---------------------------------------------------------------------------

/** n = σ²Z²/e² (sin redondear). */
export const tamanoMuestra = (sigma: number, z: number, e: number) => (sigma * sigma * z * z) / (e * e);

// ---------------------------------------------------------------------------
// Regresión lineal simple por mínimos cuadrados
// ---------------------------------------------------------------------------

export interface Regresion {
	n: number;
	sx: number;
	sy: number;
	sxy: number;
	sx2: number;
	sy2: number;
	xm: number;
	ym: number;
	/** pendiente */
	b: number;
	/** intersección con el eje y */
	a: number;
	/** valores estimados ŷ */
	yhat: number[];
	/** Σ(y − ŷ)²: variación no explicada */
	sse: number;
	/** Σ(y − ȳ)²: variación total */
	sst: number;
	r2: number;
	/** error estándar de la estimación */
	se: number;
}

export function regresionLineal(x: number[], y: number[]): Regresion {
	const n = x.length;
	const sx = sum(x);
	const sy = sum(y);
	const sxy = sum(x.map((v, k) => v * y[k]));
	const sx2 = sum(x.map((v) => v * v));
	const sy2 = sum(y.map((v) => v * v));
	const b = (n * sxy - sx * sy) / (n * sx2 - sx * sx);
	const xm = sx / n;
	const ym = sy / n;
	const a = ym - b * xm;
	const yhat = x.map((v) => a + b * v);
	const sse = sum(y.map((v, k) => (v - yhat[k]) ** 2));
	const sst = sum(y.map((v) => (v - ym) ** 2));
	return {
		n,
		sx,
		sy,
		sxy,
		sx2,
		sy2,
		xm,
		ym,
		b,
		a,
		yhat,
		sse,
		sst,
		r2: 1 - sse / sst,
		se: Math.sqrt((sy2 - a * sy - b * sxy) / (n - 2)),
	};
}

// ---------------------------------------------------------------------------
// Series de tiempo
// ---------------------------------------------------------------------------

/** Promedios móviles de n períodos: el k-ésimo promedia los valores k … k+n−1. */
export const promediosMoviles = (serie: number[], n: number) =>
	serie.slice(0, serie.length - n + 1).map((_, k) => mean(serie.slice(k, k + n)));

/** Promedios móviles centrados: media de dos promedios móviles consecutivos. */
export const promediosCentrados = (pm: number[]) => pm.slice(0, -1).map((v, k) => (v + pm[k + 1]) / 2);

export interface AnalisisEstacional {
	/** promedio móvil de 4 períodos alineado con cada trimestre (null si no hay) */
	pm: (number | null)[];
	/** promedio móvil centrado alineado con cada trimestre */
	pmc: (number | null)[];
	/** índice estacional específico de cada trimestre */
	ie: (number | null)[];
	/** suma, cantidad y promedio de los índices por estación */
	sumas: number[];
	cantidades: number[];
	promedios: number[];
	sumaPromedios: number;
	/** índices ajustados para que sumen 4 */
	ajustados: number[];
}

/**
 * Índices estacionales trimestrales por promedios móviles centrados.
 * El promedio móvil k (trimestres k…k+3) queda entre los trimestres k+1 y k+2;
 * el centrado k (promedios k y k+1) cae justo en el trimestre k+2.
 */
export function analisisEstacional(serie: number[], estaciones = 4): AnalisisEstacional {
	const pmRaw = promediosMoviles(serie, estaciones);
	const pmcRaw = promediosCentrados(pmRaw);
	const offset = estaciones / 2;
	const pm = serie.map((_, q) => pmRaw[q - offset] ?? null);
	const pmc = serie.map((_, q) => pmcRaw[q - offset] ?? null);
	const ie = serie.map((v, q) => (pmc[q] ? v / pmc[q]! : null));
	const sumas = Array.from({ length: estaciones }, () => 0);
	const cantidades = Array.from({ length: estaciones }, () => 0);
	ie.forEach((v, q) => {
		if (v === null) return;
		sumas[q % estaciones] += v;
		cantidades[q % estaciones] += 1;
	});
	const promedios = sumas.map((s, k) => s / cantidades[k]);
	const sumaPromedios = sum(promedios);
	const ajustados = promedios.map((p) => (p * estaciones) / sumaPromedios);
	return { pm, pmc, ie, sumas, cantidades, promedios, sumaPromedios, ajustados };
}

/**
 * Pronóstico por promedio móvil de n períodos: el pronóstico del período t es
 * el promedio de los n anteriores. Devuelve un valor por período más el
 * pronóstico del período siguiente (null donde no hay n datos previos).
 */
export const pronosticoPromedioMovil = (serie: number[], n: number): (number | null)[] =>
	Array.from({ length: serie.length + 1 }, (_, t) => (t < n ? null : mean(serie.slice(t - n, t))));

/**
 * Suavizado exponencial: Ŷ(t+1) = α·Y(t) + (1 − α)·Ŷ(t), partiendo de un
 * pronóstico inicial para el primer período. Devuelve n + 1 pronósticos.
 */
export function suavizadoExponencial(serie: number[], alfa: number, inicial: number): number[] {
	const f = [inicial];
	serie.forEach((y) => f.push(alfa * y + (1 - alfa) * f[f.length - 1]));
	return f;
}

/** Errores (real − pronóstico) en los períodos con pronóstico. */
export const errores = (serie: number[], pron: (number | null)[]) =>
	serie.map((y, t) => (pron[t] === null || pron[t] === undefined ? null : y - pron[t]!));

/** Desviación típica de los errores de pronóstico: √(Σ e² / n). */
export function desviacionTipica(errs: (number | null)[]) {
	const e = errs.filter((v): v is number => v !== null);
	const total = sum(e.map((v) => v * v));
	return { n: e.length, total, dt: Math.sqrt(total / e.length) };
}

// ---------------------------------------------------------------------------
// Interactivo: suavizado exponencial con α variable
// ---------------------------------------------------------------------------

export interface DatosSuavizado {
	anios: number[];
	y: number[];
}

export function suavizadoDatos(d: DatosSuavizado, alfa: number) {
	const inicial = mean(d.y);
	const pron = suavizadoExponencial(d.y, alfa, inicial);
	const err = errores(d.y, pron);
	return { inicial, pron, err, ...desviacionTipica(err) };
}

export function suavizadoSpec(d: DatosSuavizado, alfa: number, width = 560): LineChartSpec {
	const { pron } = suavizadoDatos(d, alfa);
	const x0 = d.anios[0];
	const xN = d.anios[d.anios.length - 1] + 1;
	const narrow = width < 420;
	return {
		title: `Mercado y pronóstico por suavizado exponencial con α = ${num(alfa, 2)}`,
		width,
		height: 300,
		margin: { left: 48, right: narrow ? 16 : 24 },
		xDomain: [x0 - 0.3, xN + 0.3],
		yDomain: [20, 55],
		xTicks: narrow ? d.anios.filter((_, k) => k % 2 === 0).concat(xN) : [...d.anios, xN],
		yTicks: niceTicks(20, 55, 5),
		xFormat: (v) => (narrow ? `’${String(v).slice(2)}` : String(v)),
		yFormat: (v) => num(v),
		yLabel: 'Demanda del mercado',
		endLabels: false,
		series: [
			{ id: 'real', label: 'Mercado', cls: 's-1', points: d.y.map((v, k) => [d.anios[k], v]) },
			{ id: 'pron', label: 'Pronóstico', cls: 's-2', points: pron.map((v, k) => [x0 + k, v]) },
		],
		dots: [
			...d.y.map((v, k) => ({ x: d.anios[k], y: v, cls: 's-1' })),
			{
				x: xN,
				y: pron[pron.length - 1],
				cls: 's-2',
				label: num(pron[pron.length - 1], 2),
				anchor: 'end' as const,
				dx: -8,
				dy: -10,
			},
		],
	};
}

// ---------------------------------------------------------------------------
// Complemento de la cursada: modelos ingenuos, pesos fijos y medidas de error
// ---------------------------------------------------------------------------

export type ModeloIngenuo = 1 | 2 | 3;

/**
 * Pronósticos ingenuos (naive) para cada período, más el del período siguiente
 * (null donde faltan datos previos):
 * 1) F(t+1) = Y(t); 2) F(t+1) = Y(t) + (Y(t) − Y(t−1)); 3) F(t+1) = Y(t−3).
 */
export function pronosticoIngenuo(serie: number[], modelo: ModeloIngenuo): (number | null)[] {
	return Array.from({ length: serie.length + 1 }, (_, t) => {
		if (modelo === 1) return t >= 1 ? serie[t - 1] : null;
		if (modelo === 2) return t >= 2 ? serie[t - 1] + (serie[t - 1] - serie[t - 2]) : null;
		return t >= 4 ? serie[t - 4] : null;
	});
}

/**
 * Promedio móvil ponderado: pesos[0] corresponde al último período, pesos[1]
 * al anterior, y así. Devuelve un pronóstico por período más el siguiente.
 */
export const pronosticoPonderado = (serie: number[], pesos: number[]): (number | null)[] =>
	Array.from({ length: serie.length + 1 }, (_, t) =>
		t < pesos.length ? null : sum(pesos.map((w, k) => w * serie[t - 1 - k]))
	);

export interface MedidasError {
	/** cantidad de períodos con pronóstico */
	k: number;
	/** divisor usado (k, salvo que se indique otro) */
	divisor: number;
	/** error medio: Σe / k */
	me: number;
	/** error medio absoluto: Σ|e| / k */
	mad: number;
	/** error cuadrático medio: Σe² / k */
	mse: number;
	/** error porcentual absoluto medio: Σ|e / Y| / k */
	mape: number;
	/** raíz del MSE (la desviación típica del libro) */
	rmse: number;
}

/**
 * Medidas de error de un pronóstico (e = real − pronóstico) sobre los períodos
 * que tienen pronóstico. El divisor por defecto es la cantidad de errores.
 */
export function medidasError(serie: number[], pron: (number | null)[], divisor?: number): MedidasError {
	const pares = serie
		.map((y, t) => ({ y, f: pron[t] }))
		.filter((p): p is { y: number; f: number } => p.f !== null && p.f !== undefined)
		.map(({ y, f }) => ({ y, e: y - f }));
	const k = pares.length;
	const d = divisor ?? k;
	const mse = sum(pares.map((p) => p.e * p.e)) / d;
	return {
		k,
		divisor: d,
		me: sum(pares.map((p) => p.e)) / d,
		mad: sum(pares.map((p) => Math.abs(p.e))) / d,
		mse,
		mape: sum(pares.map((p) => Math.abs(p.e / p.y))) / d,
		rmse: Math.sqrt(mse),
	};
}
