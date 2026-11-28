/**
 * Lógica del capítulo 7 (Antecedentes económicos del estudio técnico).
 * Funciones puras: las usan los datos (src/data/cap07.ts) y los gráficos,
 * y el interactivo de economías de escala las vuelve a usar en el navegador.
 */
import { sample, type LineChartSpec } from './chart';
import { num, pct } from './format';

// ---------------------------------------------------------------------------
// Economías de escala
// ---------------------------------------------------------------------------

/** I₂ = I₁ · (C₂/C₁)^f */
export const inversionEscalada = (i1: number, c1: number, c2: number, f: number) =>
	i1 * Math.pow(c2 / c1, f);

/** Factor de volumen implícito entre dos plantas: f = ln(I₂/I₁) / ln(C₂/C₁). */
export const factorDeVolumen = (i1: number, c1: number, i2: number, c2: number) =>
	Math.log(i2 / i1) / Math.log(c2 / c1);

/** Industrias de referencia para el factor de volumen. */
export const INDUSTRIAS_ESCALA = [
	{ id: 'amoniaco', label: 'Amoníaco (petroquímica)', f: 0.5 },
	{ id: 'cemento', label: 'Cemento', f: 0.6 },
	{ id: 'motores', label: 'Motores eléctricos', f: 0.7 },
	{ id: 'hilanderia', label: 'Hilanderías', f: 1 },
];

export function escalaDatos(f: number) {
	const duplicar = Math.pow(2, f);
	return {
		f,
		/** aumento de la inversión al duplicar la capacidad */
		aumento: duplicar - 1,
		/** variación de la inversión por unidad de capacidad al duplicarla */
		porUnidad: duplicar / 2 - 1,
	};
}

/** Inversión relativa (I₂/I₁) e inversión por unidad de capacidad, según C₂/C₁. */
export function escalaSpec(f: number, width = 560): LineChartSpec {
	const dom: [number, number] = [1, 4];
	const d = escalaDatos(f);
	return {
		title: `Inversión relativa según la capacidad relativa, con factor de volumen ${num(f, 2)}`,
		width,
		height: 300,
		margin: { left: 56, right: width < 440 ? 20 : 84 },
		xDomain: dom,
		yDomain: [0, 4],
		xTicks: [1, 1.5, 2, 2.5, 3, 3.5, 4],
		yTicks: [0, 1, 2, 3, 4],
		xFormat: (v) => `${num(v, v % 1 ? 1 : 0)}×`,
		yFormat: (v) => `${num(v, 0)}×`,
		xLabel: 'Capacidad relativa C₂/C₁',
		yLabel: 'Inversión relativa',
		endLabels: width >= 440,
		series: [
			{ id: 'prop', label: 'f = 1', cls: 's-muted', points: sample((x) => x, dom, 2) },
			{ id: 'total', label: 'Total', cls: 's-1', points: sample((x) => Math.pow(x, f), dom, 120) },
			{
				id: 'unidad',
				label: 'Por unidad',
				cls: 's-2',
				points: sample((x) => Math.pow(x, f - 1), dom, 120),
			},
		],
		vlines: [{ x: 2, cls: 's-muted' }],
		dots: [
			{
				x: 2,
				y: Math.pow(2, f),
				cls: 's-1',
				label: `${pct(d.aumento, 1)} más inversión`,
				anchor: 'end',
				dx: -10,
				dy: -10,
			},
		],
	};
}

// ---------------------------------------------------------------------------
// Balances
// ---------------------------------------------------------------------------

/** Valor de desecho comercial: (VM − VL)(1 − t) + VL */
export const valorDesechoComercial = (vm: number, vl: number, t: number) => (vm - vl) * (1 - t) + vl;

/**
 * Momentos de reemplazo de un activo comprado en el momento 0, si se lo
 * reemplaza al término de cada vida útil técnica, dentro del horizonte.
 */
export function momentosReemplazo(vida: number, horizonte: number): number[] {
	const out: number[] = [];
	for (let m = vida; m <= horizonte; m += vida) out.push(m);
	return out;
}

/** Puestos necesarios: la demanda dividida por la productividad, al entero superior. */
export const puestosNecesarios = (demanda: number, productividad: number) =>
	Math.ceil(demanda / productividad - 1e-9);

// ---------------------------------------------------------------------------
// Alternativas tecnológicas
// ---------------------------------------------------------------------------

export interface CostosTecnologia {
	mantenimiento: number;
	materiales: number;
	remuneraciones: number;
	inversion: number;
	/** años de operación (= años de depreciación lineal, sin valor de desecho) */
	n: number;
	t: number;
}

/** Flujo de costos de una alternativa, con el efecto tributario de costos y depreciación. */
export function flujoCostos(c: CostosTecnologia) {
	const dep = c.inversion / c.n;
	const rai = -(c.mantenimiento + c.materiales + c.remuneraciones + dep);
	const imp = -rai * c.t; // positivo: ahorro tributario si la empresa tiene otras utilidades
	const rdi = rai + imp;
	const anual = rdi + dep;
	return { dep, rai, imp, rdi, anual, flujo: [-c.inversion, ...Array(c.n).fill(anual)] as number[] };
}

/** Costo total lineal: CF + cv · V */
export const costoTotal = (cf: number, cv: number, v: number) => cf + cv * v;

/** Volumen al que dos tecnologías tienen el mismo costo total. */
export const volumenIndiferencia = (a: { cf: number; cv: number }, b: { cf: number; cv: number }) =>
	(b.cf - a.cf) / (a.cv - b.cv);
