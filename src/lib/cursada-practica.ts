/**
 * Lógica de los complementos prácticos de la cursada: el caso integral, las
 * formas de calcular el capital de trabajo y la tabla mensual del déficit
 * máximo con condiciones comerciales. Se usa en el build (tablas y estado
 * inicial de los interactivos) y en el navegador (redibujo).
 *
 * Convención de signos: las series tienen un valor por período, desde el
 * momento 0 hasta n, y los egresos se guardan con signo negativo.
 */
import { npv, cumulative } from './finance';
import { esc, linear, niceDomain, niceTicks } from './chart';
import { num } from './format';

export type Serie = number[];

export interface Partida {
	label: string;
	valores: Serie;
}

export const ceros = (n: number): Serie => Array.from({ length: n + 1 }, () => 0);

export const sumar = (...series: Serie[]): Serie =>
	series.length === 0 ? [] : series[0].map((_, t) => series.reduce((a, s) => a + (s[t] ?? 0), 0));

const total = (ps: Partida[], n: number): Serie => (ps.length ? sumar(...ps.map((p) => p.valores)) : ceros(n));

/** Serie con valores en los períodos indicados: serie(5, { 2: -8800 }). */
export function serie(n: number, valores: Record<number, number>): Serie {
	const s = ceros(n);
	for (const [k, v] of Object.entries(valores)) s[Number(k)] = v;
	return s;
}

// ---------------------------------------------------------------------------
// Datos de un enunciado
// ---------------------------------------------------------------------------

/** Precio sin IVA a partir del precio con IVA incluido. */
export const precioNeto = (conIva: number, iva = 0.21) => conIva / (1 + iva);

/**
 * Cantidad que hay que comprar para que, después de la merma, quede la
 * cantidad neta. `sobreEntrada`: la merma es un porcentaje de lo que entra al
 * proceso (se divide por 1 − m); si no, es un recargo sobre la cantidad neta
 * (se multiplica por 1 + m).
 */
export const cantidadBruta = (neta: number, merma: number, sobreEntrada = true) =>
	sobreEntrada ? neta / (1 - merma) : neta * (1 + merma);

/** Costo anual de un sueldo mensual bruto: 12 sueldos + SAC, más las cargas sociales. */
export const costoLaboralAnual = (sueldoMensual: number, cargas: number, sac = true) =>
	sueldoMensual * (sac ? 13 : 12) * (1 + cargas);

/** Valor de venta en el año n interpolando linealmente entre el valor de origen y el de reventa al año N. */
export const valorInterpolado = (origen: number, reventaN: number, N: number, n: number) =>
	origen - ((origen - reventaN) * n) / N;

// ---------------------------------------------------------------------------
// Impuesto a las ganancias con resultados negativos
// ---------------------------------------------------------------------------

/**
 * Cómo se trata un resultado antes de impuesto negativo:
 * - `ahorro`: la empresa tiene otras utilidades, así que el impuesto negativo es un ahorro del año;
 * - `quebranto`: no hay contra qué compensar en el año; la pérdida se acumula y se descuenta de las utilidades siguientes;
 * - `sinCredito`: la pérdida no paga impuesto y se pierde (no se traslada).
 */
export type ModoImpuesto = 'ahorro' | 'quebranto' | 'sinCredito';

export interface ResultadoImpuesto {
	/** impuesto con signo de egreso (negativo si se paga, positivo si es ahorro) */
	impuesto: Serie;
	/** base imponible de cada período, después de compensar quebrantos */
	base: Serie;
	/** quebranto acumulado que se usa en cada período (positivo) */
	compensado: Serie;
	/** quebranto acumulado pendiente al final de cada período (positivo) */
	pendiente: Serie;
}

export function impuestoGanancias(uai: Serie, t: number, modo: ModoImpuesto): ResultadoImpuesto {
	const impuesto: Serie = [];
	const base: Serie = [];
	const compensado: Serie = [];
	const pendiente: Serie = [];
	let acum = 0;
	for (const r of uai) {
		if (modo === 'ahorro') {
			base.push(r);
			compensado.push(0);
			impuesto.push(r === 0 ? 0 : -t * r);
		} else if (r < 0) {
			base.push(0);
			compensado.push(0);
			impuesto.push(0);
			if (modo === 'quebranto') acum += -r;
		} else {
			const usa = modo === 'quebranto' ? Math.min(acum, r) : 0;
			acum -= usa;
			base.push(r - usa);
			compensado.push(usa);
			impuesto.push(r - usa === 0 ? 0 : -t * (r - usa));
		}
		pendiente.push(acum);
	}
	return { impuesto, base, compensado, pendiente };
}

// ---------------------------------------------------------------------------
// Flujo de fondos con la estructura de la cursada
// ---------------------------------------------------------------------------

export interface EntradaCursada {
	n: number;
	t: number;
	modo: ModoImpuesto;
	/** ingresos afectos a impuesto (positivos) */
	ingresos: Partida[];
	/** egresos afectos a impuesto (negativos) */
	egresos: Partida[];
	/** intereses del préstamo (negativos), solo en el flujo del accionista */
	intereses?: Serie;
	/** gastos no desembolsables: depreciaciones y valor contable (negativos) */
	gnd: Partida[];
	/** egresos no afectos: inversiones, capital de trabajo, amortización de la deuda (negativos) */
	egresosNoAfectos: Partida[];
	/** ingresos no afectos: préstamo, recupero del capital de trabajo (positivos) */
	ingresosNoAfectos: Partida[];
}

export interface ResultadoCursada {
	ebitda: Serie;
	uai: Serie;
	impuesto: ResultadoImpuesto;
	un: Serie;
	ajuste: Serie;
	flujo: Serie;
}

export function flujoCursada(e: EntradaCursada): ResultadoCursada {
	const n = e.n;
	const ebitda = sumar(total(e.ingresos, n), total(e.egresos, n));
	const gnd = total(e.gnd, n);
	const uai = sumar(ebitda, e.intereses ?? ceros(n), gnd);
	const impuesto = impuestoGanancias(uai, e.t, e.modo);
	const un = sumar(uai, impuesto.impuesto);
	const ajuste = gnd.map((g) => -g);
	const flujo = sumar(un, ajuste, total(e.egresosNoAfectos, n), total(e.ingresosNoAfectos, n));
	return { ebitda, uai, impuesto, un, ajuste, flujo };
}

/** Fila compatible con <Tabla>. */
export interface FilaTabla {
	label: string;
	valores: (number | string | null)[];
	tipo?: 'subtotal' | 'total' | 'resultado' | 'seccion' | 'tenue';
}

const vacios = (s: Serie) => s.map((v) => (Math.abs(v) < 0.5 ? null : v));
const hay = (ps: Partida[]) => ps.filter((p) => p.valores.some((v) => Math.abs(v) > 1e-9));

export interface OpcionesCursada {
	/** mostrar la línea del EBITDA */
	ebitda?: boolean;
	/** mostrar la base imponible y el quebranto compensado */
	quebranto?: boolean;
	flujo?: string;
}

/** Filas del flujo con los rótulos que usan las respuestas de la guía. */
export function filasCursada(e: EntradaCursada, r: ResultadoCursada, o: OpcionesCursada = {}): FilaTabla[] {
	const filas: FilaTabla[] = [];
	const sec = (label: string) => filas.push({ label, valores: [], tipo: 'seccion' });
	const op = (s: Serie) => s.map((v, t) => (t === 0 && Math.abs(v) < 0.5 ? null : v));
	sec('Ingresos afectos a impuestos');
	for (const p of hay(e.ingresos)) filas.push({ label: p.label, valores: vacios(p.valores) });
	sec('Egresos afectos a impuestos');
	for (const p of hay(e.egresos)) filas.push({ label: p.label, valores: vacios(p.valores) });
	if (o.ebitda) filas.push({ label: 'EBITDA', valores: op(r.ebitda), tipo: 'subtotal' });
	if (e.intereses) filas.push({ label: 'Intereses del préstamo', valores: vacios(e.intereses) });
	sec('Gastos no desembolsables');
	for (const p of hay(e.gnd)) filas.push({ label: p.label, valores: vacios(p.valores) });
	filas.push({ label: 'Utilidad antes de impuestos', valores: op(r.uai), tipo: 'subtotal' });
	if (o.quebranto && e.modo === 'quebranto') {
		filas.push({ label: 'Quebranto que se compensa', valores: vacios(r.impuesto.compensado.map((v) => -v)), tipo: 'tenue' });
		filas.push({ label: 'Base imponible', valores: op(r.impuesto.base), tipo: 'tenue' });
	}
	filas.push({ label: `Impuesto a las ganancias (${Math.round(e.t * 100)}%)`, valores: op(r.impuesto.impuesto) });
	filas.push({ label: 'Utilidad neta', valores: op(r.un), tipo: 'subtotal' });
	filas.push({ label: 'Ajuste por gastos no desembolsables', valores: vacios(r.ajuste) });
	if (hay(e.egresosNoAfectos).length) sec('Egresos no afectos a impuestos');
	for (const p of hay(e.egresosNoAfectos)) filas.push({ label: p.label, valores: vacios(p.valores) });
	if (hay(e.ingresosNoAfectos).length) sec('Ingresos no afectos a impuestos');
	for (const p of hay(e.ingresosNoAfectos)) filas.push({ label: p.label, valores: vacios(p.valores) });
	filas.push({ label: o.flujo ?? 'Flujo de fondos', valores: r.flujo, tipo: 'total' });
	return filas;
}

// ---------------------------------------------------------------------------
// Indicadores
// ---------------------------------------------------------------------------

/**
 * Período de recuperación sobre un flujo completo (flujo[0] = momento 0),
 * interpolando dentro del año en que el acumulado cambia de signo:
 * años previos + |acumulado previo| / flujo del año siguiente.
 */
export function paybackFlujo(flujo: Serie): number | null {
	const acum = cumulative(flujo);
	for (let t = 1; t < flujo.length; t++) {
		if (acum[t] >= -1e-9 && acum[t - 1] < 0) return t - 1 + -acum[t - 1] / flujo[t];
	}
	return acum[0] >= 0 ? 0 : null;
}

/** Payback descontado: el mismo cálculo sobre los flujos actualizados a la tasa k. */
export const paybackDescontado = (flujo: Serie, k: number) =>
	paybackFlujo(flujo.map((f, t) => f / Math.pow(1 + k, t)));

export const vanFlujo = (k: number, flujo: Serie) => npv(k, flujo);

// ---------------------------------------------------------------------------
// Capital de trabajo
// ---------------------------------------------------------------------------

/**
 * Capital de trabajo de cada año con la relación KT / ventas del primer año.
 * Cada aumento se invierte un período antes del año que lo necesita y el total
 * se recupera al final del horizonte.
 */
export function ktPorRatio(ktInicial: number, ventas: Serie, recupera = 1) {
	const n = ventas.length - 1;
	const ratio = ktInicial / ventas[1];
	const requerido = ventas.map((v, t) => (t === 0 ? 0 : ratio * v));
	const inversion = ceros(n);
	for (let t = 1; t <= n; t++) inversion[t - 1] = -(requerido[t] - (requerido[t - 1] ?? 0));
	const recupero = serie(n, { [n]: recupera * requerido[n] });
	return { ratio, requerido, inversion, recupero };
}

/**
 * Capital de trabajo como meses de costo: KT_t = factor · meses/12 · costo anual del año t.
 * `factor` es 1 + el recargo cuando el enunciado pide «un X% más que N meses de costo».
 */
export function ktPorMeses(costoAnual: Serie, meses: number, factor = 1) {
	const n = costoAnual.length - 1;
	const requerido = costoAnual.map((c, t) => (t === 0 ? 0 : (factor * meses * c) / 12));
	const inversion = ceros(n);
	for (let t = 1; t <= n; t++) inversion[t - 1] = -(requerido[t] - requerido[t - 1]);
	const recupero = serie(n, { [n]: requerido[n] });
	return { requerido, inversion, recupero };
}

/** Plazo de cobro o pago, en meses. */
export type Plazo = 0 | 1 | 2 | 3;

export interface CondicionesKT {
	/** meses de operación que se muestran (12) */
	meses: number;
	/** venta mensual sin IVA (devengada), constante */
	ventaMes: number;
	/** fracción de la venta que se cobra al contado, a 30, a 60 y a 90 días */
	cobro: [number, number, number, number];
	/** compras de materiales del mes (para la venta de ese mes) */
	materialesMes: number;
	/** plazo de pago a los proveedores de materiales, en meses */
	plazoProveedores: Plazo;
	/** meses de stock que se compran antes de empezar a vender (0, 1 o 2) */
	stockMeses: number;
	/** otros egresos mensuales con su plazo de pago en meses (sueldos, IIBB, costos fijos) */
	otros: { label: string; montoMes: number; plazo: Plazo }[];
	/** egresos puntuales: mes y monto (por ejemplo, el SAC) */
	puntuales: { label: string; mes: number; monto: number }[];
}

export interface FilaKT {
	mes: number;
	cobranzas: number;
	materiales: number;
	otros: number[];
	puntuales: number;
	egresos: number;
	saldo: number;
	acumulado: number;
}

export interface ResultadoKT {
	filas: FilaKT[];
	/** déficit acumulado máximo (positivo) */
	maximo: number;
	/** mes en que se alcanza (0 = antes de arrancar) */
	mesMax: number;
	/** ventas del año (meses 1 a 12) */
	ventasAnio: number;
	/** KT / ventas del año */
	ratio: number;
}

/**
 * Tabla mensual del capital de trabajo con condiciones comerciales. El mes 0
 * es el momento previo al arranque: ahí se compra el stock inicial. Después,
 * cada mes se repone lo que se vende, de modo que el stock se mantiene. Lo que
 * vence después del mes 12 no entra en la tabla.
 */
export function ktMensual(c: CondicionesKT): ResultadoKT {
	const M = c.meses;
	const cobr = Array.from({ length: M + 1 }, () => 0);
	const mat = Array.from({ length: M + 1 }, () => 0);
	const otros = c.otros.map(() => Array.from({ length: M + 1 }, () => 0));
	const punt = Array.from({ length: M + 1 }, () => 0);
	// Cobranzas de las ventas de los meses 1..M
	for (let m = 1; m <= M; m++) {
		c.cobro.forEach((f, k) => {
			if (m + k <= M) cobr[m + k] += f * c.ventaMes;
		});
	}
	// Compras: la del mes de venta m se hace en max(0, m − stock); se reponen
	// también las ventas posteriores al mes M que caen dentro de la tabla.
	for (let m = 1; m <= M + c.stockMeses; m++) {
		const compra = Math.max(0, m - c.stockMeses);
		const pago = compra + c.plazoProveedores;
		if (compra <= M && pago <= M) mat[pago] += c.materialesMes;
	}
	// Otros egresos devengados en los meses 1..M
	c.otros.forEach((o, j) => {
		for (let m = 1; m <= M; m++) if (m + o.plazo <= M) otros[j][m + o.plazo] += o.montoMes;
	});
	for (const p of c.puntuales) if (p.mes <= M) punt[p.mes] += p.monto;

	let acum = 0;
	const filas: FilaKT[] = [];
	for (let m = 0; m <= M; m++) {
		const egresos = mat[m] + otros.reduce((a, o) => a + o[m], 0) + punt[m];
		const saldo = cobr[m] - egresos;
		acum += saldo;
		filas.push({
			mes: m,
			cobranzas: cobr[m],
			materiales: mat[m],
			otros: otros.map((o) => o[m]),
			puntuales: punt[m],
			egresos,
			saldo,
			acumulado: acum,
		});
	}
	const min = Math.min(0, ...filas.map((f) => f.acumulado));
	const mesMax = min < 0 ? filas.findIndex((f) => f.acumulado === min) : 0;
	const maximo = min < 0 ? -min : 0;
	const ventasAnio = c.ventaMes * M;
	return { filas, maximo, mesMax, ventasAnio, ratio: maximo / ventasAnio };
}

/**
 * Tabla mensual para <Tabla>, un mes por fila. `cortos` son los rótulos de
 * las columnas de otros egresos (en el mismo orden que `c.otros`).
 */
export function tablaKT(c: CondicionesKT, r: ResultadoKT, cortos: string[]) {
	const v = (x: number) => (Math.abs(x) < 0.5 ? null : x);
	const conPuntuales = c.puntuales.length > 0;
	const columnas = [
		'Cobranzas',
		'Materiales',
		...cortos,
		...(conPuntuales ? [c.puntuales[0].label] : []),
		'Saldo del mes',
		'Saldo acumulado',
	];
	const filas: FilaTabla[] = r.filas.map((f) => ({
		label: f.mes === 0 ? '0 (antes de arrancar)' : String(f.mes),
		valores: [
			v(f.cobranzas),
			v(-f.materiales),
			...f.otros.map((o) => v(-o)),
			...(conPuntuales ? [v(-f.puntuales)] : []),
			f.saldo,
			f.acumulado,
		],
		tipo: r.maximo > 0 && f.mes === r.mesMax ? 'resultado' : undefined,
	}));
	return { columnas, filas };
}

// ---------------------------------------------------------------------------
// Gráfico del interactivo de capital de trabajo
// ---------------------------------------------------------------------------

const r1 = (v: number) => Math.round(v * 10) / 10;

export function ktAria(r: ResultadoKT): string {
	const base = 'Cobranzas, egresos y saldo acumulado de cada mes, del mes 0 al 12.';
	return r.maximo > 0
		? `${base} Déficit acumulado máximo: ${num(r.maximo)} en el mes ${r.mesMax}.`
		: `${base} El saldo acumulado nunca es negativo: no hace falta capital de trabajo.`;
}

/** Dominio vertical que cubre todas las combinaciones del interactivo, para que el gráfico no salte. */
export function ktDominio(base: CondicionesKT): [number, number] {
	let lo = 0;
	let hi = 0;
	for (const contado of [0, 1]) {
		for (const plazo of [0, 1, 2, 3] as Plazo[]) {
			for (const stock of [0, 1, 2]) {
				const r = ktMensual({ ...base, cobro: contado ? [1, 0, 0, 0] : [0, 0, 1, 0], plazoProveedores: plazo, stockMeses: stock });
				lo = Math.min(lo, ...r.filas.map((f) => f.acumulado), ...r.filas.map((f) => -f.egresos));
				hi = Math.max(hi, ...r.filas.map((f) => f.acumulado), ...r.filas.map((f) => f.cobranzas));
			}
		}
	}
	return niceDomain(lo * 1.08, hi * 1.05, 6);
}

export function ktSVG(r: ResultadoKT, dominio: [number, number], width = 600): string {
	const height = 320;
	const m = { top: 24, right: 14, bottom: 40, left: width < 420 ? 46 : 58 };
	const n = r.filas.length;
	const plotBottom = height - m.bottom;
	const y = linear(dominio, [plotBottom, m.top]);
	const band = (width - m.left - m.right) / n;
	const cx = (k: number) => m.left + band * (k + 0.5);
	const bw = Math.min(16, band * 0.5);
	const y0 = y(0);
	const out: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(ktAria(r))}" preserveAspectRatio="xMidYMid meet">`,
	];
	for (const tk of niceTicks(dominio[0], dominio[1], 6)) {
		const py = r1(y(tk));
		out.push(
			`<line class="viz-grid${tk === 0 ? ' viz-zero' : ''}" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`,
			`<text class="viz-tick" x="${m.left - 8}" y="${py}" text-anchor="end" dominant-baseline="middle">${esc(num(tk / 1000))}</text>`
		);
	}
	out.push(`<text class="viz-axis-label" x="${m.left}" y="${m.top - 10}">Miles de $</text>`);
	r.filas.forEach((f, k) => {
		const x0 = r1(cx(k) - bw / 2);
		if (f.cobranzas > 0) {
			const yt = y(f.cobranzas);
			out.push(
				`<rect class="viz-col s-in kt-col" x="${x0}" y="${r1(yt)}" width="${r1(bw)}" height="${r1(Math.max(0, y0 - yt))}" rx="2"><title>Mes ${f.mes}: cobranzas ${esc(num(f.cobranzas))}</title></rect>`
			);
		}
		if (f.egresos > 0) {
			const yb = y(-f.egresos);
			out.push(
				`<rect class="viz-col s-out kt-col" x="${x0}" y="${r1(y0)}" width="${r1(bw)}" height="${r1(Math.max(0, yb - y0))}" rx="2"><title>Mes ${f.mes}: egresos ${esc(num(f.egresos))}</title></rect>`
			);
		}
		out.push(`<text class="viz-tick" x="${r1(cx(k))}" y="${plotBottom + 18}" text-anchor="middle">${f.mes}</text>`);
	});
	out.push(
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${plotBottom}" y2="${plotBottom}"/>`,
		`<text class="viz-axis-label" x="${width - m.right}" y="${height - 4}" text-anchor="end">Mes</text>`
	);
	if (r.maximo > 0) {
		const py = r1(y(-r.maximo));
		out.push(`<line class="viz-ref s-muted kt-max" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`);
	}
	const path = r.filas.map((f, k) => `${k ? 'L' : 'M'}${r1(cx(k))},${r1(y(f.acumulado))}`).join('');
	out.push(`<path class="viz-line s-1" d="${path}"><title>Saldo acumulado</title></path>`);
	r.filas.forEach((f, k) => {
		if (r.maximo > 0 && k === r.mesMax) return;
		out.push(
			`<circle class="viz-dot s-1" cx="${r1(cx(k))}" cy="${r1(y(f.acumulado))}" r="3"><title>Mes ${f.mes}: saldo acumulado ${esc(num(f.acumulado))}</title></circle>`
		);
	});
	if (r.maximo > 0) {
		const px = r1(cx(r.mesMax));
		const py = r1(y(-r.maximo));
		const texto = `KT = ${num(r.maximo)}`;
		const anchor = px < m.left + 90 ? 'start' : px > width - m.right - 90 ? 'end' : 'middle';
		const lx = anchor === 'start' ? px - 4 : anchor === 'end' ? px + 4 : px;
		const espacio = plotBottom - py;
		const ly = espacio >= 24 ? py + 18 : py - 12;
		out.push(
			`<circle class="viz-dot s-ink" cx="${px}" cy="${py}" r="5"><title>${esc(texto)} (mes ${r.mesMax})</title></circle>`,
			`<text class="viz-tick kt-label" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(texto)}</text>`
		);
	}
	out.push('</svg>');
	return out.join('');
}
