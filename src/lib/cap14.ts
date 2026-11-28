/**
 * Lógica del capítulo 14 (Construcción de flujos de caja).
 *
 * - `armarFlujo` arma un flujo con la estructura general del libro:
 *   ingresos y egresos afectos → EBITDA → intereses y gastos no desembolsables
 *   → resultado antes de impuesto → impuesto → resultado después de impuesto
 *   → ajustes por gastos no desembolsables → egresos y beneficios no afectos
 *   → préstamo y amortización de la deuda → flujo de caja.
 * - `filasFlujo` lo convierte en filas para <Tabla>.
 * - Tablas de desarrollo de préstamos (sistema francés, y alemán y americano
 *   para el interactivo).
 *
 * Convención de signos: todo se guarda con su signo (egresos negativos) y las
 * series tienen un valor por período, desde el momento 0 hasta n.
 */
import { paymentFromPV } from './finance';

export type Serie = number[];

export interface Partida {
	label: string;
	valores: Serie;
}

export interface EntradaFlujo {
	/** último período (las series tienen n + 1 valores) */
	n: number;
	/** tasa de impuesto a las utilidades */
	t: number;
	/** ingresos afectos a impuesto (positivos) */
	ingresos: Partida[];
	/** egresos afectos a impuesto (negativos) */
	egresos: Partida[];
	/** intereses del préstamo (negativos), solo en el flujo del inversionista */
	intereses?: Serie;
	/** gastos no desembolsables: depreciación, amortización de intangibles, valor libro (negativos) */
	noDesembolsables: Partida[];
	/** egresos no afectos a impuesto: inversiones y capital de trabajo (negativos) */
	inversiones: Partida[];
	/** beneficios no afectos a impuesto: valor de desecho, recuperación del capital de trabajo (positivos) */
	beneficios: Partida[];
	/** préstamo recibido (positivo) */
	prestamo?: Serie;
	/** amortización de la deuda (negativa) */
	amortizacion?: Serie;
}

export interface ResultadoFlujo {
	ebitda: Serie;
	rai: Serie;
	impuesto: Serie;
	rdi: Serie;
	/** suma de los ajustes por gastos no desembolsables (positiva) */
	ajustes: Serie;
	/** resultado después de impuesto + ajustes */
	ron: Serie;
	flujo: Serie;
}

export const ceros = (n: number): Serie => Array.from({ length: n + 1 }, () => 0);

/** Serie con valores en los períodos indicados: serie(10, { 8: 2500 }). */
export function serie(n: number, valores: Record<number, number>): Serie {
	const s = ceros(n);
	for (const [k, v] of Object.entries(valores)) s[Number(k)] = v;
	return s;
}

/** Serie constante en un rango de períodos [desde, hasta]. */
export function tramo(n: number, desde: number, hasta: number, valor: number | ((t: number) => number)): Serie {
	return ceros(n).map((_, t) => (t >= desde && t <= hasta ? (typeof valor === 'function' ? valor(t) : valor) : 0));
}

export const sumar = (...series: Serie[]): Serie =>
	series.length === 0 ? [] : series[0].map((_, t) => series.reduce((a, s) => a + (s[t] ?? 0), 0));

const total = (ps: Partida[], n: number): Serie => (ps.length ? sumar(...ps.map((p) => p.valores)) : ceros(n));

export function armarFlujo(e: EntradaFlujo): ResultadoFlujo {
	const n = e.n;
	const int = e.intereses ?? ceros(n);
	const gnd = total(e.noDesembolsables, n);
	const ebitda = sumar(total(e.ingresos, n), total(e.egresos, n));
	const rai = sumar(ebitda, int, gnd);
	// El impuesto se calcula sobre el resultado del período; si es negativo, el libro
	// lo registra como un ahorro (supone que hay otras utilidades contra las que compensar).
	const impuesto = rai.map((r) => (r === 0 ? 0 : -e.t * r));
	const rdi = sumar(rai, impuesto);
	const ajustes = gnd.map((g) => -g);
	const ron = sumar(rdi, ajustes);
	const flujo = sumar(
		ron,
		total(e.inversiones, n),
		total(e.beneficios, n),
		e.prestamo ?? ceros(n),
		e.amortizacion ?? ceros(n)
	);
	return { ebitda, rai, impuesto, rdi, ajustes, ron, flujo };
}

/** Fila compatible con <Tabla>. */
export interface FilaTabla {
	label: string;
	valores: (number | string | null)[];
	tipo?: 'subtotal' | 'total' | 'resultado' | 'seccion' | 'tenue';
}

export interface OpcionesFilas {
	/** rótulo del impuesto, p. ej. «Impuesto (20%)» */
	impuesto?: string;
	/** incluir la línea «Resultado operacional neto» (estructura del flujo del proyecto) */
	ron?: boolean;
	/** rótulo del flujo final */
	flujo?: string;
	/** agregar líneas de sección (Operación, Inversiones, Financiamiento) */
	secciones?: boolean;
	/** rótulo de los intereses */
	intereses?: string;
	/** rótulo del préstamo y de la amortización */
	prestamo?: string;
	amortizacion?: string;
	/** mostrar la línea del EBITDA (por defecto sí) */
	ebitda?: boolean;
}

const vacios = (s: Serie) => s.map((v) => (Math.abs(v) < 1e-9 ? null : v));
/** Subtotales: vacíos solo en los períodos sin ninguna partida que los forme. */
const sub = (s: Serie, hay: boolean[]) => s.map((v, t) => (hay[t] ? v : null));

export function filasFlujo(e: EntradaFlujo, r: ResultadoFlujo, o: OpcionesFilas = {}): FilaTabla[] {
	const n = e.n;
	const tiene = (ps: Serie[]) => ceros(n).map((_, t) => ps.some((s) => Math.abs(s[t] ?? 0) > 1e-9));
	const operativas = [
		...e.ingresos.map((p) => p.valores),
		...e.egresos.map((p) => p.valores),
		...(e.intereses ? [e.intereses] : []),
		...e.noDesembolsables.map((p) => p.valores),
	];
	const hayOp = tiene(operativas);
	const hayEbitda = tiene([...e.ingresos.map((p) => p.valores), ...e.egresos.map((p) => p.valores)]);
	const filas: FilaTabla[] = [];
	const sec = (label: string) => o.secciones && filas.push({ label, valores: [], tipo: 'seccion' });
	// Las partidas sin ningún valor no se muestran (por ejemplo, un valor libro que es cero).
	const vis = (ps: Partida[]) => ps.filter((p) => p.valores.some((v) => Math.abs(v) > 1e-9));

	sec('Partidas afectas a impuesto');
	for (const p of vis([...e.ingresos, ...e.egresos])) filas.push({ label: p.label, valores: vacios(p.valores) });
	if (o.ebitda !== false) filas.push({ label: 'EBITDA', valores: sub(r.ebitda, hayEbitda), tipo: 'subtotal' });
	if (e.intereses) filas.push({ label: o.intereses ?? 'Intereses del préstamo', valores: vacios(e.intereses) });
	for (const p of vis(e.noDesembolsables)) filas.push({ label: p.label, valores: vacios(p.valores) });
	filas.push({ label: 'Resultado antes de impuesto', valores: sub(r.rai, hayOp), tipo: 'subtotal' });
	filas.push({ label: o.impuesto ?? `Impuesto (${Math.round(e.t * 100)}%)`, valores: vacios(r.impuesto) });
	filas.push({ label: 'Resultado después de impuesto', valores: sub(r.rdi, hayOp), tipo: 'subtotal' });
	if (vis(e.noDesembolsables).length) sec('Ajustes por gastos no desembolsables');
	for (const p of vis(e.noDesembolsables))
		filas.push({ label: p.label, valores: vacios(p.valores.map((v) => -v)) });
	if (o.ron) filas.push({ label: 'Resultado operacional neto', valores: sub(r.ron, hayOp), tipo: 'subtotal' });
	if (vis([...e.inversiones, ...e.beneficios]).length) sec('Partidas no afectas a impuesto');
	for (const p of vis([...e.inversiones, ...e.beneficios])) filas.push({ label: p.label, valores: vacios(p.valores) });
	if (e.prestamo || e.amortizacion) sec('Financiamiento');
	if (e.prestamo) filas.push({ label: o.prestamo ?? 'Préstamo', valores: vacios(e.prestamo) });
	if (e.amortizacion) filas.push({ label: o.amortizacion ?? 'Amortización de la deuda', valores: vacios(e.amortizacion) });
	const hayAlgo = tiene([
		...operativas,
		...e.inversiones.map((p) => p.valores),
		...e.beneficios.map((p) => p.valores),
		...(e.prestamo ? [e.prestamo] : []),
		...(e.amortizacion ? [e.amortizacion] : []),
	]);
	filas.push({ label: o.flujo ?? 'Flujo de caja', valores: sub(r.flujo, hayAlgo), tipo: 'total' });
	return filas;
}

// ---------------------------------------------------------------------------
// Préstamos
// ---------------------------------------------------------------------------

export type Sistema = 'frances' | 'aleman' | 'americano';

export interface FilaPrestamo {
	periodo: number;
	saldoInicial: number;
	cuota: number;
	interes: number;
	amortizacion: number;
	saldoFinal: number;
}

/** Cuota constante del sistema francés: P · i(1+i)^n / ((1+i)^n − 1). */
export const cuotaFrances = (p: number, i: number, n: number) => paymentFromPV(p, i, n);

/**
 * Tabla de desarrollo de un préstamo. El interés de cada período es el saldo
 * al inicio por la tasa; la amortización es lo que resta de la cuota.
 * - francés: cuota constante (el del libro);
 * - alemán: amortización constante, cuota decreciente;
 * - americano: solo intereses y todo el capital en la última cuota.
 */
export function tablaPrestamo(p: number, i: number, n: number, sistema: Sistema = 'frances'): FilaPrestamo[] {
	const filas: FilaPrestamo[] = [];
	let saldo = p;
	const c = cuotaFrances(p, i, n);
	for (let k = 1; k <= n; k++) {
		const interes = saldo * i;
		const amortizacion =
			sistema === 'frances' ? c - interes : sistema === 'aleman' ? p / n : k === n ? saldo : 0;
		const saldoFinal = k === n ? 0 : saldo - amortizacion;
		filas.push({ periodo: k, saldoInicial: saldo, cuota: interes + amortizacion, interes, amortizacion, saldoFinal });
		saldo = saldoFinal;
	}
	return filas;
}

/** Series del préstamo para un flujo de n períodos: préstamo en 0, intereses y amortización después. */
export function seriesPrestamo(filas: FilaPrestamo[], p: number, n: number) {
	const intereses = ceros(n);
	const amortizacion = ceros(n);
	for (const f of filas) {
		if (f.periodo > n) continue;
		intereses[f.periodo] = -f.interes;
		amortizacion[f.periodo] = -f.amortizacion;
	}
	return { prestamo: serie(n, { 0: p }), intereses, amortizacion };
}
