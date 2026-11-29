/**
 * Lógica de los complementos de la cursada sobre tasa de descuento, tipos de
 * flujo y valuación, sensibilización probabilística y decisiones bajo
 * incertidumbre. Se usa en el build (estado inicial) y en el navegador.
 */
import { irr, npv, discountFactor } from './finance';
import { tablaPrestamo, type FilaPrestamo, type Sistema } from './cap14';
import { esc, linear, niceDomain, niceTicks } from './chart';
import { num } from './format';

const suma = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const r1 = (v: number) => Math.round(v * 10) / 10;

// ---------------------------------------------------------------------------
// Tasa de descuento
// ---------------------------------------------------------------------------

/** Tasa de corte como suma de componentes: libre de riesgo más cada prima. */
export const tasaPorComponentes = (componentes: number[]) => suma(componentes);

/** Puntos básicos a tasa: 100 p.b. = 1%. */
export const puntosBasicos = (pb: number) => pb / 10000;

/** CAPM con riesgo país sumado, como lo arma la cursada. */
export const capmPais = (rf: number, beta: number, rm: number, riesgoPais = 0) => rf + beta * (rm - rf) + riesgoPais;

/** Precio de un bono que paga cupones anuales y devuelve el nominal al final. */
export function precioBono(y: number, cupon: number, nominal: number, n: number): number {
	let p = 0;
	for (let t = 1; t <= n; t++) p += cupon * discountFactor(y, t);
	return p + nominal * discountFactor(y, n);
}

/** Rendimiento al vencimiento (YTM): la tasa que iguala el precio con los pagos futuros. */
export function ytm(precio: number, cupon: number, nominal: number, n: number): number {
	let lo = -0.5;
	let hi = 2;
	for (let k = 0; k < 200; k++) {
		const m = (lo + hi) / 2;
		if (precioBono(m, cupon, nominal, n) > precio) lo = m;
		else hi = m;
	}
	return (lo + hi) / 2;
}

/** Costo promedio de varias deudas, ponderado por el monto de cada una. */
export function kdPonderado(deudas: { monto: number; tasa: number }[]): number {
	const total = suma(deudas.map((d) => d.monto));
	return suma(deudas.map((d) => d.monto * d.tasa)) / total;
}

/** WACC después de impuestos con la notación de la cursada: E y D a valores de mercado. */
export const wacc = (ke: number, kd: number, t: number, e: number, d: number) =>
	ke * (e / (e + d)) + kd * (1 - t) * (d / (e + d));

/** WACC antes de impuestos: la tasa del capital cash flow. */
export const waccAntes = (ke: number, kd: number, e: number, d: number) => ke * (e / (e + d)) + kd * (d / (e + d));

/** Beta sin deuda a partir de la beta observada y la relación D/E. */
export const betaDesapalancada = (beta: number, de: number, t: number) => beta / (1 + (1 - t) * de);

/** Beta con deuda para una relación D/E objetivo. */
export const betaApalancada = (betaU: number, de: number, t: number) => betaU * (1 + (1 - t) * de);

/** Modelo de crecimiento de dividendos: Ke = D1/P0 + g, con D1 = D0(1 + g). */
export const keDividendos = (d0: number, p0: number, g: number) => (d0 * (1 + g)) / p0 + g;

/** Crecimiento sostenible: ROE por la tasa de retención. */
export const gSostenible = (roe: number, payout: number) => roe * (1 - payout);

// ---------------------------------------------------------------------------
// Tipos de flujo
// ---------------------------------------------------------------------------

export interface EntradaFlujos {
	ebit: number;
	intereses: number;
	t: number;
	depreciacion: number;
	capex: number;
	/** aumento del capital de trabajo (positivo si se invierte) */
	capitalTrabajo: number;
	/** deuda nueva menos deuda cancelada */
	variacionDeuda: number;
}

/** FCF, CCF y ECF a partir del EBIT, con los impuestos que corresponden a cada uno. */
export function tiposDeFlujo(e: EntradaFlujos) {
	const ebitda = e.ebit + e.depreciacion;
	const operativoAntes = ebitda - e.capex - e.capitalTrabajo;
	const impuestoSinDeuda = e.ebit * e.t;
	const impuestoPagado = (e.ebit - e.intereses) * e.t;
	const ahorroFiscal = e.intereses * e.t;
	const fcf = operativoAntes - impuestoSinDeuda;
	const ccf = operativoAntes - impuestoPagado;
	const ecf = ccf - e.intereses + e.variacionDeuda;
	return { ebitda, operativoAntes, impuestoSinDeuda, impuestoPagado, ahorroFiscal, fcf, ccf, ecf, flujoDeuda: e.intereses - e.variacionDeuda };
}

/** Valor por flujo descontado con período explícito y valor terminal de Gordon. */
export function valorDCF(fcf: number[], k: number, g: number) {
	const n = fcf.length;
	const vaExplicito = suma(fcf.map((f, t) => f * discountFactor(k, t + 1)));
	const vt = (fcf[n - 1] * (1 + g)) / (k - g);
	const vaTerminal = vt * discountFactor(k, n);
	const v = vaExplicito + vaTerminal;
	return { vaExplicito, vt, vaTerminal, v, pesoTerminal: vaTerminal / v };
}

// ---------------------------------------------------------------------------
// Sensibilización probabilística
// ---------------------------------------------------------------------------

export type Distribucion = 'triangular' | 'beta' | 'rectangular';

/** Media y varianza de una variable estimada con escenarios (a pesimista, b más probable, c optimista). */
export function momentos(dist: Distribucion, a: number, b: number, c?: number) {
	if (dist === 'triangular') {
		const cc = c!;
		return { media: (a + b + cc) / 3, varianza: (a * a + b * b + cc * cc - a * b - a * cc - b * cc) / 18 };
	}
	if (dist === 'beta') {
		const cc = c!;
		return { media: (a + 4 * b + cc) / 6, varianza: ((cc - a) / 6) ** 2 };
	}
	// rectangular: a mínimo, b máximo
	return { media: (a + b) / 2, varianza: (b - a) ** 2 / 12 };
}

/** E(VAN) con los flujos esperados (el del momento 0 con su signo). */
export const vanEsperado = (k: number, esperados: number[]) => npv(k, esperados);

/** VAR(VAN) con flujos independientes: varianzas actualizadas con (1 + k)^(2t). */
export const varVanIndependientes = (k: number, varianzas: number[]) =>
	suma(varianzas.map((v, t) => v / Math.pow(1 + k, 2 * t)));

/** VAR(VAN) con flujos perfectamente correlacionados: suma de desvíos actualizados, al cuadrado. */
export const varVanCorrelacionados = (k: number, desvios: number[]) =>
	suma(desvios.map((s, t) => s / Math.pow(1 + k, t))) ** 2;

/** Función de distribución normal estándar (aproximación de Abramowitz y Stegun, error < 1e-7). */
export function normalAcumulada(z: number): number {
	const x = Math.abs(z) / Math.SQRT2;
	const t = 1 / (1 + 0.3275911 * x);
	const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
	return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}

/** P(VAN > 0) suponiendo VAN normal: 1 − Φ((0 − μ)/σ). */
export function probVanPositivo(media: number, desvio: number) {
	const z = (0 - media) / desvio;
	return { z, p: 1 - normalAcumulada(z) };
}

export interface CurvaNormal {
	media: number;
	desvio: number;
	label: string;
	cls: string;
}

/** Densidades normales del VAN con el área de VAN negativo marcada. */
export function normalVanSVG(curvas: CurvaNormal[], titulo: string, width = 560): string {
	const H = 260;
	const m = { top: 18, right: 20, bottom: 40, left: 20 };
	const lo = Math.min(0, ...curvas.map((c) => c.media - 3.6 * c.desvio));
	const hi = Math.max(...curvas.map((c) => c.media + 3.6 * c.desvio));
	const ticks = niceTicks(lo, hi, 7);
	const x0 = Math.min(lo, ticks[0]);
	const x1 = Math.max(hi, ticks[ticks.length - 1]);
	const x = linear([x0, x1], [m.left, width - m.right]);
	const dens = (c: CurvaNormal, v: number) => Math.exp(-0.5 * ((v - c.media) / c.desvio) ** 2) / (c.desvio * Math.sqrt(2 * Math.PI));
	const yMax = Math.max(...curvas.map((c) => dens(c, c.media))) * 1.12;
	const y = linear([0, yMax], [H - m.bottom, m.top]);
	const out: string[] = [`<svg class="viz-svg" viewBox="0 0 ${width} ${H}" role="img" aria-label="${esc(titulo)}">`];
	// zona de VAN negativo
	if (x0 < 0) {
		out.push(`<rect class="viz-band" x="${m.left}" y="${m.top}" width="${r1(x(0) - m.left)}" height="${r1(H - m.bottom - m.top)}"/>`);
		out.push(`<text class="viz-band-label" x="${r1(x(0) - 6)}" y="${m.top + 14}" text-anchor="end">VAN &lt; 0</text>`);
	}
	for (const t of ticks) {
		out.push(`<text class="viz-tick" x="${r1(x(t))}" y="${H - m.bottom + 18}" text-anchor="middle">${esc(num(t))}</text>`);
	}
	out.push(`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${H - m.bottom}" y2="${H - m.bottom}"/>`);
	out.push(`<text class="viz-axis-label" x="${width - m.right}" y="${H - 4}" text-anchor="end">VAN</text>`);
	out.push(`<line class="viz-ref s-muted" x1="${r1(x(0))}" x2="${r1(x(0))}" y1="${m.top}" y2="${H - m.bottom}"/>`);
	for (const c of curvas) {
		const pts: string[] = [];
		for (let k = 0; k <= 160; k++) {
			const v = x0 + ((x1 - x0) * k) / 160;
			pts.push(`${k ? 'L' : 'M'}${r1(x(v))},${r1(y(dens(c, v)))}`);
		}
		out.push(`<path class="viz-line ${c.cls}" d="${pts.join('')}"><title>${esc(c.label)}</title></path>`);
		out.push(`<line class="viz-ref ${c.cls}" x1="${r1(x(c.media))}" x2="${r1(x(c.media))}" y1="${r1(y(dens(c, c.media)))}" y2="${H - m.bottom}" stroke-dasharray="3 3"/>`);
	}
	out.push('</svg>');
	return out.join('');
}

// ---------------------------------------------------------------------------
// Decisiones bajo incertidumbre
// ---------------------------------------------------------------------------

export type Matriz = number[][];

export const minimos = (r: Matriz) => r.map((f) => Math.min(...f));
export const maximos = (r: Matriz) => r.map((f) => Math.max(...f));

/** Laplace: todos los estados igual de probables, se compara el promedio. */
export const laplace = (r: Matriz) => r.map((f) => suma(f) / f.length);

/** Hurwicz con θ como índice de pesimismo: H = θ·mín + (1 − θ)·máx. */
export const hurwicz = (r: Matriz, theta: number) => r.map((f) => theta * Math.min(...f) + (1 - theta) * Math.max(...f));

/** Matriz de pérdidas de oportunidad (arrepentimiento): lo mejor del estado menos lo obtenido. */
export function arrepentimiento(r: Matriz): Matriz {
	const mejorEstado = r[0].map((_, j) => Math.max(...r.map((f) => f[j])));
	return r.map((f) => f.map((v, j) => mejorEstado[j] - v));
}

/** Savage: la máxima pérdida de oportunidad de cada alternativa (se elige la menor). */
export const savage = (r: Matriz) => maximos(arrepentimiento(r));

/** Índices de los mejores valores (pueden empatar). */
export function mejores(valores: number[], sentido: 'max' | 'min' = 'max'): number[] {
	const obj = sentido === 'max' ? Math.max(...valores) : Math.min(...valores);
	const tol = Math.max(1e-9, Math.abs(obj) * 1e-9);
	return valores.flatMap((v, k) => (Math.abs(v - obj) <= tol ? [k] : []));
}

export interface CriterioResultado {
	id: 'laplace' | 'wald' | 'maximax' | 'hurwicz' | 'savage';
	nombre: string;
	/** valor por alternativa */
	valores: number[];
	sentido: 'max' | 'min';
	elegidas: number[];
}

/** Los cinco criterios sobre una matriz de resultados. */
export function criterios(r: Matriz, theta: number): CriterioResultado[] {
	const lista: Omit<CriterioResultado, 'elegidas'>[] = [
		{ id: 'laplace', nombre: 'Laplace (promedio)', valores: laplace(r), sentido: 'max' },
		{ id: 'wald', nombre: 'Wald (maximin)', valores: minimos(r), sentido: 'max' },
		{ id: 'maximax', nombre: 'Maximax', valores: maximos(r), sentido: 'max' },
		{ id: 'hurwicz', nombre: `Hurwicz (θ = ${num(theta, 2)})`, valores: hurwicz(r, theta), sentido: 'max' },
		{ id: 'savage', nombre: 'Savage (minimax de arrepentimiento)', valores: savage(r), sentido: 'min' },
	];
	return lista.map((c) => ({ ...c, elegidas: mejores(c.valores, c.sentido) }));
}

export interface TramoHurwicz {
	desde: number;
	hasta: number;
	/** alternativas que maximizan H en el tramo (más de una solo si sus rectas coinciden) */
	alt: number[];
}

/**
 * Envolvente superior de las rectas H_i(θ) = máx_i − θ (máx_i − mín_i) en [0, 1]:
 * qué alternativa elige Hurwicz en cada tramo de θ y dónde cambia la elección.
 */
export function tramosHurwicz(r: Matriz): TramoHurwicz[] {
	const a = maximos(r);
	const b = minimos(r).map((mn, k) => mn - a[k]); // pendiente (≤ 0)
	const H = (k: number, th: number) => a[k] + b[k] * th;
	const iguales = (k: number, j: number) => Math.abs(a[k] - a[j]) < 1e-9 && Math.abs(b[k] - b[j]) < 1e-9;
	const arg = (th: number) => {
		const vals = a.map((_, k) => H(k, th));
		return mejores(vals, 'max');
	};
	const tramos: TramoHurwicz[] = [];
	let th = 0;
	// la que gana justo a la derecha de th: entre las empatadas, la de mayor pendiente
	const ganadora = (th0: number) => {
		const cand = arg(th0);
		const kMax = cand.reduce((best, k) => (b[k] > b[best] ? k : best), cand[0]);
		return a.map((_, k) => k).filter((k) => iguales(k, kMax));
	};
	let actual = ganadora(0);
	for (let guard = 0; guard < 20 && th < 1; guard++) {
		const k0 = actual[0];
		let prox = 1;
		let sig: number[] | null = null;
		for (let j = 0; j < a.length; j++) {
			if (b[j] <= b[k0] + 1e-12) continue;
			const cruce = (a[k0] - a[j]) / (b[j] - b[k0]);
			if (cruce > th + 1e-9 && cruce < prox - 1e-12) {
				prox = cruce;
				sig = null;
			}
		}
		if (prox < 1) sig = ganadora(prox);
		tramos.push({ desde: th, hasta: prox, alt: actual });
		if (!sig) break;
		th = prox;
		actual = sig;
	}
	return tramos;
}

/** θ con hasta tres decimales, sin ceros de más: 0, 0,375, 1. */
export const fmtTheta = (x: number) => num(x, 3).replace(/,?0+$/, '');

/** Lectura del criterio de Hurwicz para un θ: qué se elige y en qué tramos conviene cada alternativa. */
export function veredictoHurwicz(r: Matriz, theta: number, nombres: string[]): string {
	const hs = hurwicz(r, theta);
	const elegidas = mejores(hs, 'max');
	const nom = (ks: number[]) => ks.map((k) => nombres[k]).join(' = ');
	const tramos = tramosHurwicz(r);
	const lista =
		tramos.length === 1
			? `conviene ${nom(tramos[0].alt)} con cualquier θ`
			: `conviene ${tramos.map((t) => `${nom(t.alt)} para θ entre ${fmtTheta(t.desde)} y ${fmtTheta(t.hasta)}`).join('; ')}`;
	const nunca = nombres.filter((_, k) => !tramos.some((t) => t.alt.includes(k)));
	const cierre = nunca.length ? ` ${nunca.join(' y ')} no se elige con ningún θ.` : '';
	return `Con θ = ${num(theta, 2)} se elige ${nom(elegidas)} (H = ${num(hs[elegidas[0]], 1)}). Según θ, ${lista}.${cierre}`;
}

export interface OpcionesHurwiczSVG {
	nombres: string[];
	/** clases de color por alternativa */
	clases: string[];
	width?: number;
}

/** Rectas H(θ) de cada alternativa, el θ elegido y los umbrales donde cambia la elección. */
export function hurwiczSVG(r: Matriz, theta: number, o: OpcionesHurwiczSVG): string {
	const width = o.width ?? 560;
	const H = 316;
	const m = { top: 30, right: 44, bottom: 60, left: 56 };
	const mn = minimos(r);
	const mx = maximos(r);
	const lo = Math.min(...mn);
	const hi = Math.max(...mx);
	const dom = niceDomain(lo === hi ? lo - 1 : lo, lo === hi ? hi + 1 : hi, 5);
	const yTicks = niceTicks(dom[0], dom[1], 5);
	const x = linear([0, 1], [m.left, width - m.right]);
	const y = linear(dom, [H - m.bottom, m.top]);
	const tramos = tramosHurwicz(r);
	const hs = hurwicz(r, theta);
	const elegidas = mejores(hs, 'max');
	const out: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${H}" role="img" aria-label="Criterio de Hurwicz: valor de cada alternativa según el índice de pesimismo θ">`,
	];
	for (const t of yTicks) {
		out.push(
			`<line class="viz-grid${t === 0 ? ' viz-zero' : ''}" x1="${m.left}" x2="${width - m.right}" y1="${r1(y(t))}" y2="${r1(y(t))}"/>`,
			`<text class="viz-tick" x="${m.left - 8}" y="${r1(y(t))}" text-anchor="end" dominant-baseline="middle">${esc(num(t))}</text>`
		);
	}
	for (const t of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
		out.push(`<text class="viz-tick" x="${r1(x(t))}" y="${H - m.bottom + 18}" text-anchor="middle">${esc(num(t, 1))}</text>`);
	}
	out.push(
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${H - m.bottom}" y2="${H - m.bottom}"/>`,
		`<text class="viz-axis-label" x="${r1((m.left + width - m.right) / 2)}" y="${H - 6}" text-anchor="middle">θ, índice de pesimismo</text>`,
		`<text class="viz-axis-label" x="8" y="${m.top - 14}">H</text>`,
		`<text class="viz-tick" x="${m.left}" y="${H - m.bottom + 34}" text-anchor="start">optimista (maximax)</text>`,
		`<text class="viz-tick" x="${width - m.right}" y="${H - m.bottom + 34}" text-anchor="end">pesimista (Wald)</text>`
	);
	// tramos: qué alternativa conviene en cada uno, y umbrales
	tramos.forEach((tr, k) => {
		const cx = (x(tr.desde) + x(tr.hasta)) / 2;
		const ancho = x(tr.hasta) - x(tr.desde);
		if (ancho > 36)
			out.push(
				`<text class="viz-ref-label" x="${r1(cx)}" y="${m.top - 8}" text-anchor="middle">${esc(ancho > 90 ? 'Conviene ' : '')}${esc(tr.alt.map((i) => o.nombres[i]).join(' = '))}</text>`
			);
		if (k > 0) {
			const px = r1(x(tr.desde));
			out.push(
				`<line class="viz-ref s-muted" x1="${px}" x2="${px}" y1="${m.top}" y2="${H - m.bottom}" stroke-dasharray="4 3"/>`,
				`<text class="viz-ref-label" x="${px + 5}" y="${H - m.bottom - 8}">θ = ${esc(fmtTheta(tr.desde))}</text>`
			);
		}
	});
	// rectas
	r.forEach((_, k) => {
		out.push(
			`<path class="viz-line ${o.clases[k]}" d="M${r1(x(0))},${r1(y(mx[k]))}L${r1(x(1))},${r1(y(mn[k]))}"><title>${esc(`${o.nombres[k]}: H = ${num(mx[k])} − ${num(mx[k] - mn[k])} θ`)}</title></path>`
		);
	});
	// rótulos al final de cada recta, separados si caen en el mismo lugar
	const rotulos = r.map((_, k) => ({ k, y: y(mn[k]) })).sort((p, q) => p.y - q.y);
	for (let i = 1; i < rotulos.length; i++) {
		const d = rotulos[i].y - rotulos[i - 1].y;
		if (d < 13) {
			rotulos[i - 1].y -= (13 - d) / 2;
			rotulos[i].y = rotulos[i - 1].y + 13;
		}
	}
	for (const p of rotulos) {
		out.push(`<text class="viz-end-label" x="${r1(x(1)) + 6}" y="${r1(p.y)}" dominant-baseline="middle">${esc(o.nombres[p.k])}</text>`);
	}
	// cursor y puntos
	const cx = r1(x(theta));
	out.push(`<line class="viz-ref cursor" x1="${cx}" x2="${cx}" y1="${m.top}" y2="${H - m.bottom}"/>`);
	hs.forEach((h, k) => {
		out.push(`<circle class="viz-dot ${o.clases[k].split(' ')[0]}" cx="${cx}" cy="${r1(y(h))}" r="${elegidas.includes(k) ? 6 : 4}"/>`);
	});
	const kE = elegidas[0];
	const derecha = theta > 0.62;
	out.push(
		`<text class="viz-dot-label" x="${cx + (derecha ? -10 : 10)}" y="${r1(y(hs[kE])) - 10}" text-anchor="${derecha ? 'end' : 'start'}">${esc(`${elegidas.map((i) => o.nombres[i]).join(' = ')}: H = ${num(hs[kE], 1)}`)}</text>`,
		'</svg>'
	);
	return out.join('');
}

// ---------------------------------------------------------------------------
// Créditos: CFT, período de gracia y utilidad por acción
// ---------------------------------------------------------------------------

export interface CondicionesCredito {
	monto: number;
	/** tasa nominal anual de interés (cuotas mensuales, sistema francés) */
	tna: number;
	meses: number;
	/** seguro mensual como fracción del saldo */
	seguroSaldo: number;
	/** gastos que se descuentan al otorgar el crédito */
	gastosIniciales: number;
	/** cargo fijo mensual */
	cargoMensual: number;
}

/** Costo financiero total: TIR mensual del flujo real del tomador, expresada como TEA. */
export function cft(c: CondicionesCredito) {
	const i = c.tna / 12;
	const filas = tablaPrestamo(c.monto, i, c.meses, 'frances');
	const flujo = [c.monto - c.gastosIniciales, ...filas.map((f) => -(f.cuota + f.saldoInicial * c.seguroSaldo + c.cargoMensual))];
	const tirMensual = irr(flujo) ?? NaN;
	return {
		cuotaPura: filas[0].cuota,
		primerPago: -flujo[1],
		tirMensual,
		teaPura: Math.pow(1 + i, 12) - 1,
		cft: Math.pow(1 + tirMensual, 12) - 1,
	};
}

export type ModoGracia = 'parcial' | 'total';

export interface FilaGracia extends FilaPrestamo {
	enGracia: boolean;
}

/**
 * Préstamo con período de gracia: durante `gracia` períodos no se amortiza capital.
 * - parcial: se pagan los intereses;
 * - total: no se paga nada y los intereses se capitalizan.
 * Después, el saldo se devuelve en `n` cuotas con el sistema elegido.
 */
export function tablaConGracia(p: number, i: number, n: number, gracia: number, modo: ModoGracia, sistema: Sistema = 'frances'): FilaGracia[] {
	const filas: FilaGracia[] = [];
	let saldo = p;
	for (let k = 1; k <= gracia; k++) {
		const interes = saldo * i;
		const saldoFinal = modo === 'parcial' ? saldo : saldo + interes;
		filas.push({ periodo: k, saldoInicial: saldo, cuota: modo === 'parcial' ? interes : 0, interes, amortizacion: modo === 'parcial' ? 0 : -interes, saldoFinal, enGracia: true });
		saldo = saldoFinal;
	}
	for (const f of tablaPrestamo(saldo, i, n, sistema)) filas.push({ ...f, periodo: f.periodo + gracia, enGracia: false });
	return filas;
}

/** Utilidad por acción con una estructura D/PN y un rendimiento operativo dado. */
export function utilidadPorAccion(activo: number, deudaPct: number, rop: number, kd: number, t: number, valorNominal: number) {
	const deuda = activo * deudaPct;
	const acciones = (activo - deuda) / valorNominal;
	const ebit = activo * rop;
	const intereses = deuda * kd;
	const uai = ebit - intereses;
	const impuesto = uai * t; // con pérdida, crédito fiscal (supone otras ganancias)
	const neta = uai - impuesto;
	return { deuda, acciones, ebit, intereses, uai, impuesto, neta, upa: neta / acciones };
}
