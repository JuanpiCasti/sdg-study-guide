/**
 * Especificaciones de los gráficos interactivos. Las usa el servidor para el
 * estado inicial (sin JS el gráfico igual se ve) y el navegador para redibujar.
 */
import { irrAll, npv, fisherRate, irr } from './finance';
import { niceDomain, niceTicks, sample, type LineChartSpec } from './chart';
import { num, pct } from './format';

export interface PresetFlujo {
	id: string;
	label: string;
	flujo: number[];
	dominio: [number, number];
	tasa: number;
	paso: number;
}

export const PRESETS_PERFIL: PresetFlujo[] = [
	{
		id: 'A',
		label: 'Proyecto A: −12.000 | 1.000 | 6.500 | 10.000',
		flujo: [-12000, 1000, 6500, 10000],
		dominio: [0, 0.3],
		tasa: 0.1,
		paso: 0.0025,
	},
	{
		id: 'B',
		label: 'Proyecto B: −12.000 | 10.000 | 4.500 | 1.000',
		flujo: [-12000, 10000, 4500, 1000],
		dominio: [0, 0.3],
		tasa: 0.1,
		paso: 0.0025,
	},
	{
		id: 'multiple',
		label: 'Tasas múltiples: −1.600 | 10.000 | −10.000',
		flujo: [-1600, 10000, -10000],
		dominio: [0, 5],
		tasa: 0.12,
		paso: 0.01,
	},
	{
		id: 'vanhorne',
		label: 'Dos cambios de signo, una TIR: −1.000 | 1.400 | −100',
		flujo: [-1000, 1400, -100],
		dominio: [0, 0.6],
		tasa: 0.12,
		paso: 0.0025,
	},
];

const pctTick = (v: number) => (Math.abs(v) >= 1 ? pct(v, 0) : pct(v, 0));

export function perfilSpec(p: PresetFlujo, tasa: number, width = 560): LineChartSpec {
	const pts = sample((r) => npv(r, p.flujo), p.dominio, 200);
	const ys = pts.map(([, y]) => y);
	const [y0, y1] = niceDomain(Math.min(0, ...ys), Math.max(0, ...ys), 5);
	const roots = irrAll(p.flujo, p.dominio[0], p.dominio[1] + 1e-9, 4000).filter(
		(r) => r >= p.dominio[0] - 1e-9 && r <= p.dominio[1] + 1e-9
	);
	const v = npv(tasa, p.flujo);
	return {
		title: `Perfil del VAN de ${p.label}`,
		width,
		height: 300,
		margin: { left: 68, right: 20 },
		xDomain: p.dominio,
		yDomain: [y0, y1],
		xTicks: niceTicks(p.dominio[0], p.dominio[1], width < 420 ? 4 : 6),
		yTicks: niceTicks(y0, y1, 5),
		xFormat: pctTick,
		yFormat: (y) => num(y),
		xLabel: 'Tasa de descuento',
		yLabel: 'VAN ($)',
		series: [{ id: 'van', label: 'VAN', cls: 's-1', points: pts }],
		vlines: [{ x: tasa, cls: 'cursor' }],
		dots: [
			...roots.map((r) => ({
				x: r,
				y: 0,
				cls: 's-ink',
				label: `TIR ${pct(r, r >= 1 ? 0 : 2)}`,
				dy: -10,
				dx: 6,
			})),
			{
				x: tasa,
				y: v,
				cls: v >= 0 ? 's-in' : 's-out',
				label: `VAN ${num(v)}`,
				dx: tasa > (p.dominio[0] + p.dominio[1]) / 2 ? -8 : 8,
				anchor: tasa > (p.dominio[0] + p.dominio[1]) / 2 ? ('end' as const) : ('start' as const),
				dy: v >= 0 ? -10 : 18,
			},
		],
	};
}

export function perfilDatos(p: PresetFlujo, tasa: number) {
	const roots = irrAll(p.flujo, -0.95, Math.max(10, p.dominio[1] + 1)).filter((r) => r > -1e-9);
	const filas = p.flujo.map((f, t) => {
		const factor = 1 / Math.pow(1 + tasa, t);
		return { t, f, factor, va: f * factor };
	});
	const van = npv(tasa, p.flujo);
	return { roots, filas, van };
}

export const FLUJO_A = [-12000, 1000, 6500, 10000];
export const FLUJO_B = [-12000, 10000, 4500, 1000];

export function fisherSpec(tasa: number, width = 560): LineChartSpec {
	const dom: [number, number] = [0, 0.25];
	const a = sample((r) => npv(r, FLUJO_A), dom, 160);
	const b = sample((r) => npv(r, FLUJO_B), dom, 160);
	const ys = [...a, ...b].map(([, y]) => y);
	const [y0, y1] = niceDomain(Math.min(0, ...ys), Math.max(...ys), 5);
	const f = fisherRate(FLUJO_A, FLUJO_B)!;
	const va = npv(tasa, FLUJO_A);
	const vb = npv(tasa, FLUJO_B);
	return {
		title: 'VAN de los proyectos A y B según la tasa de descuento',
		width,
		height: 320,
		margin: { left: 68, right: 84 },
		xDomain: dom,
		yDomain: [y0, y1],
		xTicks: niceTicks(dom[0], dom[1], width < 420 ? 4 : 5),
		xFormat: (v) => pct(v, 0),
		yFormat: (v) => num(v),
		xLabel: 'Tasa de descuento',
		yLabel: 'VAN ($)',
		bands: [{ x0: 0, x1: f, label: width < 420 ? 'VAN y TIR difieren' : 'Zona donde el VAN y la TIR ordenan distinto' }],
		series: [
			{ id: 'A', label: 'Proyecto A', cls: 's-1', points: a },
			{ id: 'B', label: 'Proyecto B', cls: 's-2', points: b },
		],
		vlines: [{ x: tasa, cls: 'cursor' }],
		dots: [
			{ x: f, y: npv(f, FLUJO_A), cls: 's-ink', label: `Fisher ${pct(f, 2)}`, dx: 8, dy: -10 },
			{ x: tasa, y: va, cls: 's-1' },
			{ x: tasa, y: vb, cls: 's-2' },
		],
	};
}

export function fisherDatos(tasa: number) {
	const va = npv(tasa, FLUJO_A);
	const vb = npv(tasa, FLUJO_B);
	const tirA = irr(FLUJO_A)!;
	const tirB = irr(FLUJO_B)!;
	const f = fisherRate(FLUJO_A, FLUJO_B)!;
	const vanElige = Math.abs(va - vb) < 0.5 ? 'Indiferente' : va > vb ? 'Proyecto A' : 'Proyecto B';
	const tirElige = tirA > tirB ? 'Proyecto A' : 'Proyecto B';
	return { va, vb, tirA, tirB, f, vanElige, tirElige, coinciden: vanElige === tirElige || vanElige === 'Indiferente' };
}
