/**
 * Lógica propia del capítulo 18 (Análisis de sensibilidad): el modelo del
 * flujo de caja del ejemplo unidimensional, los valores límite de cada
 * variable, la especificación del gráfico interactivo (la usan el servidor y
 * el navegador) y una simulación de Monte Carlo reproducible.
 */
import { npv } from './finance';
import { niceDomain, niceTicks, sample, type LineChartSpec } from './chart';
import { money, num, pct } from './format';

// ---------------------------------------------------------------------------
// Modelo del flujo de caja
// ---------------------------------------------------------------------------

export interface CasoSens {
	/** precio unitario */
	p: number;
	/** unidades producidas y vendidas por año */
	q: number;
	/** costo variable unitario */
	cv: number;
	/** costo fijo anual */
	cf: number;
	/** depreciación anual */
	dep: number;
	/** horizonte de evaluación (años) */
	n: number;
	/** año del reemplazo del activo */
	j: number;
	/** precio de venta del activo reemplazado */
	veq: number;
	/** valor libro del activo reemplazado */
	vl: number;
	/** inversión en la reposición */
	ij: number;
	/** inversión en capital fijo */
	inv: number;
	/** inversión en capital de trabajo */
	ct: number;
	/** valor de desecho del proyecto */
	vd: number;
	/** tasa de impuesto a las utilidades */
	k: number;
	/** tasa de costo de capital */
	i: number;
}

export const CASO_BASE: CasoSens = {
	p: 100,
	q: 10000,
	cv: 30,
	cf: 150000,
	dep: 100000,
	n: 10,
	j: 7,
	veq: 250000,
	vl: 150000,
	ij: 500000,
	inv: 1200000,
	ct: 300000,
	vd: 400000,
	k: 0.1,
	i: 0.2,
};

export interface Cuentas {
	ingresos: number[];
	ventaEq: number[];
	costoVar: number[];
	costoFijo: number[];
	dep: number[];
	vl: number[];
	uai: number[];
	impuesto: number[];
	un: number[];
	depSuma: number[];
	vlSuma: number[];
	inversion: number[];
	reemplazo: number[];
	capTrabajo: number[];
	desecho: number[];
	flujo: number[];
}

/**
 * Cuentas del flujo de caja, año por año (índice 0 = momento cero).
 * Si en algún año la utilidad fuera negativa, ese año no paga impuesto.
 */
export function cuentas(c: CasoSens): Cuentas {
	const anios = Array.from({ length: c.n + 1 }, (_, t) => t);
	const op = (f: (t: number) => number) => anios.map((t) => (t === 0 ? 0 : f(t)));
	const ingresos = op(() => c.p * c.q);
	const ventaEq = op((t) => (t === c.j ? c.veq : 0));
	const costoVar = op(() => -c.cv * c.q);
	const costoFijo = op(() => -c.cf);
	const dep = op(() => -c.dep);
	const vl = op((t) => (t === c.j ? -c.vl : 0));
	const uai = anios.map((t) => ingresos[t] + ventaEq[t] + costoVar[t] + costoFijo[t] + dep[t] + vl[t]);
	const impuesto = uai.map((u) => (u > 0 ? -c.k * u : 0));
	const un = uai.map((u, t) => u + impuesto[t]);
	const depSuma = dep.map((d) => -d);
	const vlSuma = vl.map((d) => -d);
	const inversion = anios.map((t) => (t === 0 ? -c.inv : 0));
	const reemplazo = anios.map((t) => (t === c.j ? -c.ij : 0));
	const capTrabajo = anios.map((t) => (t === 0 ? -c.ct : t === c.n ? c.ct : 0));
	const desecho = anios.map((t) => (t === c.n ? c.vd : 0));
	const flujo = anios.map(
		(t) => un[t] + depSuma[t] + vlSuma[t] + inversion[t] + reemplazo[t] + capTrabajo[t] + desecho[t]
	);
	return { ingresos, ventaEq, costoVar, costoFijo, dep, vl, uai, impuesto, un, depSuma, vlSuma, inversion, reemplazo, capTrabajo, desecho, flujo };
}

export const vanSens = (c: CasoSens) => npv(c.i, cuentas(c).flujo);

// ---------------------------------------------------------------------------
// Variables que se pueden sensibilizar
// ---------------------------------------------------------------------------

export interface VariableSens {
	id: string;
	label: string;
	/** nombre corto para rótulos */
	corto: string;
	base: number;
	dominio: [number, number];
	paso: number;
	fmt: (v: number) => string;
	tick: (v: number) => string;
	aplicar: (c: CasoSens, x: number) => CasoSens;
	/** rótulo del valor límite en la lectura */
	limiteLabel?: string;
}

/**
 * Los rangos se eligieron para que la utilidad antes de impuesto sea positiva
 * en todos los años: así el VAN es exactamente lineal en cada variable
 * (salvo en la tasa), como supone la ecuación del modelo.
 */
export const VARIABLES_SENS: VariableSens[] = [
	{
		id: 'precio',
		label: 'Precio de venta unitario (p)',
		corto: 'Precio',
		base: CASO_BASE.p,
		dominio: [60, 140],
		paso: 0.5,
		fmt: (v) => money(v, 2),
		tick: (v) => `$${num(v)}`,
		aplicar: (c, x) => ({ ...c, p: x }),
	},
	{
		id: 'cantidad',
		label: 'Unidades producidas y vendidas por año (q)',
		corto: 'Cantidad',
		base: CASO_BASE.q,
		dominio: [5000, 15000],
		paso: 50,
		fmt: (v) => `${num(v)} u.`,
		tick: (v) => num(v),
		aplicar: (c, x) => ({ ...c, q: x }),
	},
	{
		id: 'costo-variable',
		label: 'Costo variable unitario (cv)',
		corto: 'Costo variable',
		base: CASO_BASE.cv,
		dominio: [0, 70],
		paso: 0.5,
		fmt: (v) => money(v, 2),
		tick: (v) => `$${num(v)}`,
		aplicar: (c, x) => ({ ...c, cv: x }),
	},
	{
		id: 'costo-fijo',
		label: 'Costo fijo anual (Cf)',
		corto: 'Costo fijo',
		base: CASO_BASE.cf,
		dominio: [0, 500000],
		paso: 2500,
		fmt: (v) => money(v),
		tick: (v) => num(v / 1000),
		aplicar: (c, x) => ({ ...c, cf: x }),
	},
	{
		id: 'tasa',
		label: 'Tasa de costo de capital (i)',
		corto: 'Tasa',
		base: CASO_BASE.i,
		dominio: [0, 0.4],
		paso: 0.0025,
		fmt: (v) => pct(v, 2),
		tick: (v) => pct(v, 0),
		aplicar: (c, x) => ({ ...c, i: x }),
		limiteLabel: 'Valor límite: la TIR',
	},
];

export const variablePorId = (id: string) => VARIABLES_SENS.find((v) => v.id === id) ?? VARIABLES_SENS[0];

const limites = new Map<string, number | null>();

/** Valor de la variable que hace VAN = 0 en el caso base (el más cercano al valor base), o null. */
export function valorLimite(v: VariableSens): number | null {
	if (!limites.has(v.id)) limites.set(v.id, buscarLimite(v));
	return limites.get(v.id)!;
}

function buscarLimite(v: VariableSens): number | null {
	const g = (x: number) => vanSens(v.aplicar(CASO_BASE, x));
	const span = v.dominio[1] - v.dominio[0];
	const lo = v.id === 'tasa' ? 0 : v.dominio[0] - span;
	const hi = v.dominio[1] + span;
	const raices = irrAllGeneric(g, lo, hi);
	if (!raices.length) return null;
	return raices.reduce((a, b) => (Math.abs(b - v.base) < Math.abs(a - v.base) ? b : a));
}

/** Raíces de una función en [lo, hi] por barrido y bisección. */
function irrAllGeneric(f: (x: number) => number, lo: number, hi: number, steps = 800): number[] {
	const out: number[] = [];
	let px = lo;
	let py = f(lo);
	for (let k = 1; k <= steps; k++) {
		const x = lo + ((hi - lo) * k) / steps;
		const y = f(x);
		if (py === 0) out.push(px);
		else if (Math.sign(y) !== Math.sign(py)) {
			let a = px;
			let b = x;
			let fa = py;
			for (let it = 0; it < 100; it++) {
				const m = (a + b) / 2;
				const fm = f(m);
				if (Math.sign(fm) === Math.sign(fa)) {
					a = m;
					fa = fm;
				} else b = m;
			}
			out.push((a + b) / 2);
		}
		px = x;
		py = y;
	}
	return out;
}

/** Variación relativa respecto del caso base. */
export const variacion = (x: number, base: number) => (x - base) / base;

/** Porcentaje con signo explícito: +58,10% / −17,43%. */
export const pctSigno = (x: number, d = 2) => (x > 0 ? `+${pct(x, d)}` : pct(x, d));

export function sensDatos(id: string, x: number) {
	const v = variablePorId(id);
	const caso = v.aplicar(CASO_BASE, x);
	const cs = cuentas(caso);
	const van = npv(caso.i, cs.flujo);
	const limite = valorLimite(v);
	const filas = cs.flujo.map((f, t) => {
		const factor = 1 / Math.pow(1 + caso.i, t);
		return { t, f, factor, va: f * factor };
	});
	return {
		v,
		van,
		limite,
		variacionLimite: limite === null ? null : variacion(limite, v.base),
		variacionElegida: variacion(x, v.base),
		filas,
		tasa: caso.i,
	};
}

export function sensSpec(id: string, x: number, width = 560): LineChartSpec {
	const v = variablePorId(id);
	const g = (z: number) => vanSens(v.aplicar(CASO_BASE, z));
	const pts = sample(g, v.dominio, v.id === 'tasa' ? 160 : 40);
	const ys = pts.map(([, y]) => y);
	const [y0, y1] = niceDomain(Math.min(0, ...ys), Math.max(0, ...ys), 5);
	const limite = valorLimite(v);
	const van = g(x);
	const crece = g(v.dominio[1]) > g(v.dominio[0]);
	const angosto = width < 420;
	const enDominio = limite !== null && limite >= v.dominio[0] && limite <= v.dominio[1];
	const span = v.dominio[1] - v.dominio[0];
	// Rótulos del lado en que no los cruza la recta: si sube, arriba a la izquierda
	// o abajo a la derecha; si baja, arriba a la derecha o abajo a la izquierda.
	const arribaIzq = { anchor: 'end' as const, dx: -8, dy: -10 };
	const abajoDer = { anchor: 'start' as const, dx: 8, dy: 18 };
	const arribaDer = { anchor: 'start' as const, dx: 8, dy: -10 };
	const abajoIzq = { anchor: 'end' as const, dx: -8, dy: 18 };
	const cercaIzq = (z: number) => z < v.dominio[0] + 0.3 * span;
	const cercaDer = (z: number) => z > v.dominio[1] - 0.3 * span;
	const rotuloVan = crece ? (cercaIzq(x) ? abajoDer : arribaIzq) : cercaDer(x) ? abajoIzq : arribaDer;
	const rotuloLim =
		limite === null ? abajoDer : crece ? (cercaDer(limite) ? arribaIzq : abajoDer) : cercaIzq(limite) ? arribaDer : abajoIzq;
	return {
		title: `VAN del proyecto según ${v.label.toLowerCase()}`,
		width,
		height: 300,
		margin: { left: 64, right: 20 },
		xDomain: v.dominio,
		yDomain: [y0, y1],
		xTicks: niceTicks(v.dominio[0], v.dominio[1], angosto ? 4 : 6),
		yTicks: niceTicks(y0, y1, 5),
		xFormat: v.tick,
		yFormat: (y) => num(y / 1000),
		xLabel: v.id === 'costo-fijo' ? `${v.corto} (miles de $)` : v.corto,
		yLabel: 'VAN (miles de $)',
		bands: enDominio
			? [
					crece
						? { x0: v.dominio[0], x1: limite!, label: angosto ? 'VAN < 0' : 'VAN negativo' }
						: { x0: limite!, x1: v.dominio[1], label: angosto ? 'VAN < 0' : 'VAN negativo' },
				]
			: [],
		series: [{ id: 'van', label: 'VAN', cls: 's-1', points: pts }],
		vlines: [
			{ x: v.base, cls: 's-muted', label: 'Caso base' },
			{ x, cls: 'cursor' },
		],
		dots: [
			...(enDominio
				? [
						{ x: limite!, y: 0, cls: 's-ink', label: `Límite ${v.fmt(limite!)}`, ...rotuloLim },
					]
				: []),
			{ x, y: van, cls: van >= 0 ? 's-in' : 's-out', label: `VAN ${num(van / 1000)} mil`, ...rotuloVan },
		],
	};
}

// ---------------------------------------------------------------------------
// Simulación de Monte Carlo (reproducible: generador con semilla)
// ---------------------------------------------------------------------------

/** Generador pseudoaleatorio mulberry32: misma semilla, misma secuencia. */
export function generador(semilla: number) {
	let a = semilla >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export interface Supuestos {
	precio: { media: number; desvio: number };
	cantidad: { min: number; moda: number; max: number };
	costoVariable: { min: number; max: number };
}

export function simular(sup: Supuestos, iteraciones: number, semilla: number) {
	const rnd = generador(semilla);
	const normal = (m: number, s: number) => {
		let u = 0;
		while (u === 0) u = rnd();
		return m + s * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
	};
	const triangular = (a: number, c: number, b: number) => {
		const u = rnd();
		const F = (c - a) / (b - a);
		return u < F ? a + Math.sqrt(u * (b - a) * (c - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - c));
	};
	const uniforme = (a: number, b: number) => a + (b - a) * rnd();
	const vans: number[] = [];
	for (let k = 0; k < iteraciones; k++) {
		const caso = {
			...CASO_BASE,
			p: normal(sup.precio.media, sup.precio.desvio),
			q: triangular(sup.cantidad.min, sup.cantidad.moda, sup.cantidad.max),
			cv: uniforme(sup.costoVariable.min, sup.costoVariable.max),
		};
		vans.push(vanSens(caso));
	}
	const media = vans.reduce((s, x) => s + x, 0) / iteraciones;
	const desvio = Math.sqrt(vans.reduce((s, x) => s + (x - media) ** 2, 0) / iteraciones);
	const orden = [...vans].sort((a, b) => a - b);
	const percentil = (q: number) => orden[Math.min(iteraciones - 1, Math.floor(q * iteraciones))];
	return {
		vans,
		media,
		desvio,
		cv: desvio / media,
		pExito: vans.filter((x) => x >= 0).length / iteraciones,
		min: orden[0],
		max: orden[iteraciones - 1],
		p5: percentil(0.05),
		p50: percentil(0.5),
		p95: percentil(0.95),
	};
}

/** Histograma con clases de ancho fijo que arrancan en un múltiplo del ancho. */
export function histograma(xs: number[], ancho: number) {
	const lo = Math.floor(Math.min(...xs) / ancho) * ancho;
	const hi = Math.ceil(Math.max(...xs) / ancho) * ancho;
	const n = Math.round((hi - lo) / ancho);
	const conteo = new Array(n).fill(0);
	for (const x of xs) conteo[Math.min(n - 1, Math.floor((x - lo) / ancho))]++;
	return conteo.map((c, k) => ({ desde: lo + k * ancho, hasta: lo + (k + 1) * ancho, n: c, f: c / xs.length }));
}
