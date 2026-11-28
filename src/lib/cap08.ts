/**
 * Lógica del capítulo 8 (La determinación del tamaño).
 * Funciones puras que usan los datos (src/data/cap08.ts) y los gráficos.
 */
import { irrAll, npv } from './finance';

export interface Planta {
	id: string;
	/** capacidad máxima por año */
	capacidad: number;
	/** costo unitario trabajando a plena capacidad */
	costoUnitario: number;
	/** proporción fija del costo a plena capacidad */
	pctFijo: number;
	inversion: number;
}

/**
 * Flujo anual de una planta frente a una demanda: produce lo que pide el
 * mercado hasta su capacidad. El costo fijo es la parte fija del costo a plena
 * capacidad; el variable por unidad, la parte variable del costo unitario.
 */
export function flujoPlanta(p: Planta, demanda: number[], precio: number) {
	const cf = p.costoUnitario * p.capacidad * p.pctFijo;
	const cvu = p.costoUnitario * (1 - p.pctFijo);
	const filas = demanda.map((d, k) => {
		const q = Math.min(d, p.capacidad);
		const ingresos = precio * q;
		const cv = cvu * q;
		return { anio: k + 1, produccion: q, ingresos, cf, cv, flujo: ingresos - cf - cv };
	});
	return { cf, cvu, filas, flujo: [-p.inversion, ...filas.map((f) => f.flujo)] };
}

/**
 * Flujo diferencial (b − a), su VAN y su TIR: la TIR marginal de pasar de a a b.
 * Puede ser negativa; si el flujo no cambia de signo, no hay TIR (null).
 */
export function incremental(a: number[], b: number[], i: number) {
	const flujo = b.map((v, t) => v - (a[t] ?? 0));
	const tir: number | null = irrAll(flujo, -0.9, 5, 6000)[0] ?? null;
	return { flujo, van: npv(i, flujo), tir };
}

/** VAN acumulado si el horizonte termina en el año n (n = 1 … flujo.length − 1). */
export const vanSegunHorizonte = (i: number, flujo: number[]) =>
	flujo.slice(1).map((_, k) => ({ n: k + 1, van: npv(i, flujo.slice(0, k + 2)) }));

// ---------------------------------------------------------------------------
// Modelo ilustrativo del tamaño óptimo (no es del libro)
// ---------------------------------------------------------------------------

/**
 * Once tamaños posibles (T = 1 … 11, en miles de unidades por año). Hay
 * economías de escala en la inversión (factor 0,6) y, para vender más, hay que
 * bajar el precio, así que el beneficio neto crece cada vez menos.
 */
export const MODELO_TAMANO = {
	tamanos: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
	inversion: (T: number) => 150000 * Math.pow(T, 0.6),
	beneficio: (T: number) => 1000 * T * (40 - 2 * T) - 10000,
	n: 10,
};

export function modeloTamano(i: number) {
	const { tamanos, inversion, beneficio, n } = MODELO_TAMANO;
	const flujoDe = (T: number) => [-inversion(T), ...Array(n).fill(beneficio(T))] as number[];
	const filas = tamanos.map((T, k) => {
		const flujo = flujoDe(T);
		const van = npv(i, flujo);
		if (k === 0) return { T, inversion: inversion(T), beneficio: beneficio(T), van, dVan: null, tirMarginal: null };
		const inc = incremental(flujoDe(tamanos[k - 1]), flujo, i);
		return { T, inversion: inversion(T), beneficio: beneficio(T), van, dVan: inc.van, tirMarginal: inc.tir };
	});
	const optimo = filas.reduce((best, f) => (f.van > best.van ? f : best), filas[0]);
	return { i, filas, optimo, siguiente: filas.find((f) => f.T === optimo.T + 1) };
}

// ---------------------------------------------------------------------------
// Modelo ilustrativo de costo y utilidad según el volumen (no es del libro)
// ---------------------------------------------------------------------------

export const ECONOMIA_TAMANO = {
	precio: 10,
	/** el costo fijo sube de escalón al pasar q2 */
	q2: 60,
	costoFijo: (q: number) => (q < 60 ? 150 : 330),
	/** costo variable con economías de escala: más barato por unidad pasadas las 40 */
	costoVariable: (q: number) => (q <= 40 ? 7 * q : 280 + 4 * (q - 40)),
	q4: 85,
};

export function economiaTamano() {
	const m = ECONOMIA_TAMANO;
	const ingresos = (q: number) => m.precio * q;
	const costoTotal = (q: number) => m.costoFijo(q) + m.costoVariable(q);
	const utilidad = (q: number) => ingresos(q) - costoTotal(q);
	// Puntos de equilibrio de cada tramo (lineales por partes).
	const q1 = 270 / 6; // 6q − 270 = 0 en el tramo 40 < q < 60
	const q3 = 450 / 6; // 6q − 450 = 0 pasado q2
	return { ...m, ingresos, costoTotal, utilidad, q1, q3, uQ2: utilidad(m.q2 - 1e-9), uQ4: utilidad(m.q4) };
}
