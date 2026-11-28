/**
 * Funciones financieras usadas para recalcular los ejemplos del libro.
 * Convención: flows[0] es el momento cero (la inversión va con signo negativo).
 */

/** Factor de actualización 1/(1+i)^t */
export const discountFactor = (i: number, t: number) => 1 / Math.pow(1 + i, t);

/** Factor de capitalización (1+i)^t */
export const compoundFactor = (i: number, t: number) => Math.pow(1 + i, t);

/** Valor actual neto de un flujo que empieza en t = 0. */
export const npv = (i: number, flows: number[]) =>
	flows.reduce((acc, f, t) => acc + f * discountFactor(i, t), 0);

/** Valor actual de cada elemento del flujo. */
export const presentValues = (i: number, flows: number[]) =>
	flows.map((f, t) => f * discountFactor(i, t));

/** Σ 1/(1+i)^t para t = 1..n (factor de valor actual de una anualidad). */
export const annuityPV = (i: number, n: number) =>
	i === 0 ? n : (1 - Math.pow(1 + i, -n)) / i;

/** Σ (1+i)^t para t = 0..n-1 (factor de valor futuro de una anualidad). */
export const annuityFV = (i: number, n: number) => (i === 0 ? n : (Math.pow(1 + i, n) - 1) / i);

/** Cuota constante que equivale a un valor actual (función PAGO de Excel). */
export const paymentFromPV = (pv: number, i: number, n: number) => pv / annuityPV(i, n);

/** Cuota constante necesaria para acumular un valor futuro. */
export const paymentFromFV = (fv: number, i: number, n: number) => fv / annuityFV(i, n);

function bisect(f: (x: number) => number, lo: number, hi: number, tol = 1e-12): number {
	let flo = f(lo);
	for (let k = 0; k < 300; k++) {
		const mid = (lo + hi) / 2;
		const fm = f(mid);
		if (Math.abs(fm) < tol || hi - lo < tol) return mid;
		if (Math.sign(fm) === Math.sign(flo)) {
			lo = mid;
			flo = fm;
		} else {
			hi = mid;
		}
	}
	return (lo + hi) / 2;
}

/**
 * Todas las tasas que anulan el VAN dentro de [lo, hi].
 * Recorre una grilla fina buscando cambios de signo y los refina por bisección.
 */
export function irrAll(flows: number[], lo = -0.95, hi = 10, steps = 20000): number[] {
	const f = (r: number) => npv(r, flows);
	const roots: number[] = [];
	let prevX = lo;
	let prevY = f(lo);
	for (let k = 1; k <= steps; k++) {
		const x = lo + ((hi - lo) * k) / steps;
		const y = f(x);
		if (prevY === 0) roots.push(prevX);
		else if (Math.sign(y) !== Math.sign(prevY)) roots.push(bisect(f, prevX, x));
		prevX = x;
		prevY = y;
	}
	return roots;
}

/** TIR “convencional”: la menor tasa no negativa que anula el VAN, o null. */
export function irr(flows: number[]): number | null {
	const roots = irrAll(flows, -0.95, 10).filter((r) => r > -1e-9);
	return roots.length ? roots[0] : null;
}

/** Tasa a la que dos proyectos tienen el mismo VAN (intersección de Fisher). */
export function fisherRate(a: number[], b: number[]): number | null {
	const diff = a.map((v, t) => v - (b[t] ?? 0));
	return irr(diff);
}

/** Acumula un arreglo. */
export const cumulative = (xs: number[]) => {
	let s = 0;
	return xs.map((x) => (s += x));
};

/**
 * Periodo de recuperación con interpolación lineal dentro del año.
 * `flows` son los beneficios de los años 1..n (sin la inversión).
 */
export function payback(investment: number, flows: number[]): number | null {
	let acc = 0;
	for (let t = 0; t < flows.length; t++) {
		const next = acc + flows[t];
		if (next >= investment - 1e-9) {
			const fraction = (investment - acc) / flows[t];
			return t + fraction;
		}
		acc = next;
	}
	return null;
}

/** Tasa real a partir de una tasa nominal y la inflación: R = (r − f)/(1 + f). */
export const realRate = (nominal: number, inflation: number) => (nominal - inflation) / (1 + inflation);

export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
