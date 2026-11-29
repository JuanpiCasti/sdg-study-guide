/**
 * Cálculos del capítulo 9 (decisiones de localización): costo de abastecerse
 * desde varias fuentes, método cualitativo por puntos, método de Brown y
 * Gibson y demanda potencial por áreas de influencia.
 */

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------------------
// Costo de la materia prima según la distancia
// ---------------------------------------------------------------------------

export interface Fuente {
	nombre: string;
	/** km hasta la planta */
	distancia: number;
	/** toneladas disponibles */
	produccion: number;
}

/**
 * Costo de abastecerse de cada fuente (materia prima en origen + flete) y
 * costo medio acumulado al ir sumando fuentes de la más cercana a la más lejana.
 */
export function costoAbastecimiento(fuentes: Fuente[], precioOrigen: number, fletePorTonKm: number) {
	let qAcum = 0;
	let ctAcum = 0;
	return fuentes.map((f) => {
		const materiaPrima = f.produccion * precioOrigen;
		const transporte = f.produccion * f.distancia * fletePorTonKm;
		const total = materiaPrima + transporte;
		qAcum += f.produccion;
		ctAcum += total;
		return {
			...f,
			materiaPrima,
			transporte,
			total,
			/** CTp / qp */
			marginal: total / f.produccion,
			qAcum,
			ctAcum,
			/** Σ CTp / q acumulada */
			medio: ctAcum / qAcum,
		};
	});
}

// ---------------------------------------------------------------------------
// Métodos de puntaje
// ---------------------------------------------------------------------------

/** Σ peso × calificación */
export const puntajePonderado = (pesos: number[], calificaciones: number[]) =>
	sum(pesos.map((w, k) => w * calificaciones[k]));

/** Cada valor dividido por la suma: los resultados suman 1. */
export const relativos = (xs: number[]) => {
	const s = sum(xs);
	return xs.map((v) => v / s);
};

/** FOi = (1/Ci) / Σ(1/Cj) */
export const factoresObjetivos = (costos: number[]) => relativos(costos.map((c) => 1 / c));

/** Una comparación pareada: [i, j, puntaje de i, puntaje de j]. */
export type Par = [number, number, number, number];

/**
 * Comparaciones pareadas: cada par otorga 1 al elemento preferido y 0 al
 * otro, o 1 a ambos si son equivalentes. Devuelve la matriz elemento × par
 * (null si el elemento no participa del par), las sumas y los índices.
 */
export function comparacionPareada(n: number, pares: Par[]) {
	const matriz = Array.from({ length: n }, (_, e) =>
		pares.map(([i, j, pi, pj]) => (e === i ? pi : e === j ? pj : null))
	);
	const sumas = matriz.map((fila) => sum(fila.map((v) => v ?? 0)));
	return { matriz, sumas, total: sum(sumas), indices: relativos(sumas) };
}

/** FSi = Σj Rij·Wj */
export const factorSubjetivo = (r: number[], w: number[]) => sum(r.map((v, j) => v * w[j]));

/** MPLi = K·FOi + (1 − K)·FSi */
export const medidaPreferencia = (k: number, fo: number, fs: number) => k * fo + (1 - k) * fs;

/** K para el que dos localizaciones tienen la misma MPL. */
export const kIndiferencia = (foA: number, fsA: number, foB: number, fsB: number) =>
	(fsB - fsA) / (foA - foB + (fsB - fsA));

// ---------------------------------------------------------------------------
// Áreas de influencia
// ---------------------------------------------------------------------------

/** Hogares potenciales por anillo y estrato (redondeados, como en el libro) y gasto anual. */
export function demandaPotencial(
	hogares: number[],
	capturaPct: number[],
	composicionPct: number[][],
	gastoPorHogar: number[]
) {
	const potenciales = hogares.map((h, k) => (h * capturaPct[k]) / 100);
	const porEstrato = composicionPct.map((fila) => fila.map((p, k) => Math.round((potenciales[k] * p) / 100)));
	const totalPorAnillo = potenciales.map((_, k) => sum(porEstrato.map((f) => f[k])));
	const gasto = porEstrato.map((fila, e) => fila.map((h) => h * gastoPorHogar[e]));
	const gastoPorAnillo = potenciales.map((_, k) => sum(gasto.map((f) => f[k])));
	return {
		potenciales,
		totalPotenciales: sum(potenciales),
		porEstrato,
		totalPorAnillo,
		gasto,
		gastoPorAnillo,
		ventas: sum(gastoPorAnillo),
	};
}

// ---------------------------------------------------------------------------
// Método del centro de gravedad (complemento de la cursada)
// ---------------------------------------------------------------------------

export interface PuntoCarga {
	nombre: string;
	/** coordenadas en un sistema de origen y escala arbitrarios */
	x: number;
	y: number;
	/** volumen que entra o sale del punto (demanda o abastecimiento) */
	volumen: number;
	/** costo unitario de transporte; si falta, vale 1 para todos */
	costo?: number;
}

/** x* = Σ xᵢcᵢvᵢ / Σ cᵢvᵢ ; y* = Σ yᵢcᵢvᵢ / Σ cᵢvᵢ */
export function centroDeGravedad(puntos: PuntoCarga[]) {
	const pesos = puntos.map((p) => (p.costo ?? 1) * p.volumen);
	const total = sum(pesos);
	const sumaX = sum(puntos.map((p, k) => p.x * pesos[k]));
	const sumaY = sum(puntos.map((p, k) => p.y * pesos[k]));
	return { pesos, total, sumaX, sumaY, x: sumaX / total, y: sumaY / total };
}

/** Σ cᵢvᵢ·dᵢ: volumen por distancia en línea recta hasta (x, y). */
export const cargaDistancia = (puntos: PuntoCarga[], x: number, y: number) =>
	sum(puntos.map((p) => (p.costo ?? 1) * p.volumen * Math.hypot(p.x - x, p.y - y)));

/**
 * Punto que minimiza exactamente Σ cᵢvᵢ·dᵢ con distancias en línea recta
 * (algoritmo de Weiszfeld, partiendo del centro de gravedad).
 */
export function puntoMinimaCarga(puntos: PuntoCarga[], iteraciones = 500) {
	let { x, y } = centroDeGravedad(puntos);
	for (let it = 0; it < iteraciones; it++) {
		const w = puntos.map((p) => ((p.costo ?? 1) * p.volumen) / Math.max(Math.hypot(p.x - x, p.y - y), 1e-9));
		const sw = sum(w);
		x = sum(puntos.map((p, k) => p.x * w[k])) / sw;
		y = sum(puntos.map((p, k) => p.y * w[k])) / sw;
	}
	return { x, y, carga: cargaDistancia(puntos, x, y) };
}
