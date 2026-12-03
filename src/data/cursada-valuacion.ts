/**
 * Ejemplos de la cursada (tasa de descuento, tipos de flujo y valuación,
 * sensibilización probabilística, decisiones bajo incertidumbre y créditos).
 * Cada ejemplo guarda las entradas, el cálculo y, en `curso`, lo que imprime
 * el material de la cátedra, para mostrar las diferencias.
 */
import {
	betaApalancada,
	betaDesapalancada,
	capmPais,
	cft,
	gSostenible,
	kdPonderado,
	keDividendos,
	momentos,
	probVanPositivo,
	puntosBasicos,
	tablaConGracia,
	tasaPorComponentes,
	tiposDeFlujo,
	utilidadPorAccion,
	valorDCF,
	vanEsperado,
	varVanCorrelacionados,
	varVanIndependientes,
	wacc,
	waccAntes,
	ytm,
} from '../lib/cursada-valuacion';
import { tablaPrestamo } from '../lib/cap14';
import { annuityPV } from '../lib/finance';

const suma = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------------------
// Tasa de descuento
// ---------------------------------------------------------------------------

/** Tasa de corte por suma de componentes (ejercicio de la guía). */
export const componentes = (() => {
	const rf = 0.1;
	const riesgoPais = puntosBasicos(2000);
	const riesgoEmpresa = 0.02;
	return { rf, riesgoPais, riesgoEmpresa, beta: 1.3, k: tasaPorComponentes([rf, riesgoPais, riesgoEmpresa]), curso: { k: 0.32 } };
})();

/** CAPM con riesgo país (ejemplo ilustrativo con datos de la guía). */
export const capmConPais = (() => {
	const rf = 0.01;
	const beta = 1.2;
	const rm = 0.12;
	const riesgoPais = 0.15;
	return { rf, beta, rm, riesgoPais, ke: capmPais(rf, beta, rm, riesgoPais) };
})();

/** Costo de la deuda por el rendimiento al vencimiento de un bono. */
export const bono = (() => {
	const precio = 86;
	const cupon = 12;
	const nominal = 100;
	const n = 10;
	return { precio, cupon, nominal, n, plazoOriginal: 20, ytm: ytm(precio, cupon, nominal, n), curso: { ytm: 0.1476 } };
})();

/** Varias deudas con distinta tasa: las del balance del ejercicio de la guía. */
export const deudasBalance = (() => {
	const deudas = [
		{ label: 'Deudas bancarias (corto plazo)', monto: 50000, tasa: 0.15 },
		{ label: 'Deudas de largo plazo', monto: 150000, tasa: 0.09 },
	];
	const total = suma(deudas.map((d) => d.monto));
	return { deudas, total, proveedores: 30000, kd: kdPonderado(deudas), riesgoLibre: 0.03, t: 0.1 };
})();

/**
 * La misma empresa, que no cotiza en bolsa: costo del patrimonio con el ROE
 * (criterio de la cátedra) y WACC con ponderadores del balance. El enunciado
 * no trae estado de resultados: la utilidad es el resultado acumulado.
 */
export const keRoeBalance = (() => {
	const capital = 300000;
	const utilidad = 22500;
	const pn = capital + utilidad;
	const ke = utilidad / pn;
	const { total: d, kd, t } = deudasBalance;
	const v = pn + d;
	const parteE = (ke * pn) / v;
	const parteD = (kd * (1 - t) * d) / v;
	return { capital, utilidad, pn, ke, d, kd, t, v, parteE, parteD, wacc: parteE + parteD };
})();

/** Eastman Chemical: WACC a valores de mercado. Montos en millones de dólares. */
export const eastman = (() => {
	const acciones = 78.26;
	const precio = 58;
	const valorLibroAccion = 22.4;
	const beta = 0.9;
	const rf = 0.045;
	const prima = 0.092;
	const t = 0.35;
	const emisiones = [
		{ cupon: 0.06375, libro: 499, mercado: 501, ytm: 0.0632 },
		{ cupon: 0.0725, libro: 495, mercado: 463, ytm: 0.0783 },
		{ cupon: 0.07635, libro: 200, mercado: 221, ytm: 0.0676 },
		{ cupon: 0.076, libro: 296, mercado: 289, ytm: 0.0782 },
	];
	const ke = rf + beta * prima;
	const e = acciones * precio;
	const d = suma(emisiones.map((x) => x.mercado));
	const dLibro = suma(emisiones.map((x) => x.libro));
	const kd = kdPonderado(emisiones.map((x) => ({ monto: x.mercado, tasa: x.ytm })));
	const v = e + d;
	return {
		acciones, precio, valorLibroAccion, beta, rf, prima, t, emisiones,
		ke, e, d, dLibro, v, kd,
		eLibro: acciones * valorLibroAccion,
		pesoE: e / v,
		pesoD: d / v,
		wacc: wacc(ke, kd, t, e, d),
		waccPesosRedondeados: ke * 0.75 + kd * (1 - t) * 0.25,
		curso: { ke: 0.1278, kd: 0.0715, pesoE: 0.75, pesoD: 0.25, wacc: 0.1076 },
	};
})();

/** Acindar: costo del patrimonio con el modelo de crecimiento de dividendos. */
export const acindar = (() => {
	const d0 = 2.86;
	const p0 = 5.34;
	const g = 0.06;
	return { d0, p0, g, d1: d0 * (1 + g), ke: keDividendos(d0, p0, g), curso: { ke: 0.6282 } };
})();

/** Tasa de crecimiento de los dividendos a partir de la historia. */
export const dividendosHistoricos = (() => {
	const anios = [2000, 2001, 2002, 2003, 2004];
	const dividendos = [4, 4.4, 4.75, 5.25, 5.65];
	const variaciones = dividendos.slice(1).map((d, k) => d / dividendos[k] - 1);
	const promedio = suma(variaciones) / variaciones.length;
	const geometrico = Math.pow(dividendos[4] / dividendos[0], 1 / 4) - 1;
	return { anios, dividendos, variaciones, promedio, geometrico, curso: { promedio: 0.09025 } };
})();

/** Crecimiento sostenible: ROE por tasa de retención. */
export const crecimientoRoe = { roe: 0.1, payout: 0.5, g: gSostenible(0.1, 0.5) };

/** Beta de una empresa que no cotiza a partir de comparables (librería). */
export const comparables = (() => {
	const empresas = [
		{ nombre: 'Barnes & Noble', beta: 1.1, de: 0.2331 },
		{ nombre: 'Books-A-Million', beta: 1.3, de: 0.4435 },
		{ nombre: 'Borders Group', beta: 1.2, de: 0.0215 },
		{ nombre: 'Crown Books', beta: 0.8, de: 0.0303 },
	];
	const t = 0.36;
	const beta = suma(empresas.map((x) => x.beta)) / empresas.length;
	const de = suma(empresas.map((x) => x.de)) / empresas.length;
	const betaU = betaDesapalancada(beta, de, t);
	const deObjetivo = 0.25;
	return { empresas, t, beta, de, betaU, deObjetivo, betaL: betaApalancada(betaU, deObjetivo, t), betaLRedondeada: betaApalancada(Math.round(betaU * 100) / 100, deObjetivo, t), curso: { betaU: 0.99, betaL: 1.15 } };
})();

// ---------------------------------------------------------------------------
// Tipos de flujo y valuación
// ---------------------------------------------------------------------------

/** El ejemplo de la cátedra: V = 220 por todos los caminos. Flujos perpetuos. */
export const valuacion = (() => {
	const entrada = { ebit: 40, intereses: 10, t: 0.4, depreciacion: 10, capex: 10, capitalTrabajo: 0, variacionDeuda: 0 };
	const f = tiposDeFlujo(entrada);
	const rf = 0.05;
	const rm = 0.11;
	const betaE = 1.66;
	const keExacto = rf + betaE * (rm - rf);
	const ke = 0.15; // la cátedra redondea
	const kd = 0.1;
	const d = entrada.intereses / kd;
	const e = f.ecf / ke;
	const v = e + d;
	const w = wacc(ke, kd, entrada.t, e, d);
	const wBt = waccAntes(ke, kd, e, d);
	const vFcf = f.fcf / w;
	const vCcf = f.ccf / wBt;
	// VAN ajustado: tasa sin deuda que implica Modigliani-Miller con deuda perpetua
	const de = d / e;
	const ku = (ke + kd * (1 - entrada.t) * de) / (1 + (1 - entrada.t) * de);
	const vu = f.fcf / ku;
	const vaAhorro = f.ahorroFiscal / kd;
	return {
		entrada, ...f, rf, rm, betaE, keExacto, ke, kd, d, e, v, wacc: w, waccBt: wBt, vFcf, vCcf,
		ku, vu, vaAhorro, vApv: vu + vaAhorro,
		utilidadNeta: (entrada.ebit - entrada.intereses) * (1 - entrada.t),
		curso: { ccfEnFormula: 26, wacc: 0.109, waccBt: 0.1272 },
	};
})();

/** DCF con período explícito y valor terminal (ilustración con la tasa del ejemplo). */
export const dcf = (() => {
	const fcf = [20, 21, 22, 23, 24];
	const k = valuacion.wacc;
	const g = 0.02;
	const deudaNeta = 100;
	const r = valorDCF(fcf, k, g);
	return { fcf, k, g, deudaNeta, ...r, patrimonio: r.v - deudaNeta };
})();

/** Múltiplos que implica el ejemplo de V = 220, y el del PER de la cátedra. */
export const multiplos = (() => {
	const ebitda = valuacion.ebitda;
	return {
		evEbitda: valuacion.v / ebitda,
		per: valuacion.e / valuacion.utilidadNeta,
		perMercado: 30,
		beneficio: 64,
		valorPer: 30 * 64,
		perEjemplo: 100 / 10,
	};
})();

/** Q de Tobin con el ejemplo (costo de reposición supuesto). */
export const tobin = (() => {
	const activos = 200;
	const vma = (valuacion.entrada.ebit * (1 - valuacion.entrada.t)) / valuacion.wacc;
	const roa = (valuacion.entrada.ebit * (1 - valuacion.entrada.t)) / activos;
	return { activos, vma, roa, q: vma / activos, qRoa: roa / valuacion.wacc, patrimonio: vma - valuacion.d };
})();

/** Ganancia económica con los mismos datos. */
export const gananciaEconomica = (() => {
	const capital = tobin.activos;
	const roic = tobin.roa;
	const ge = capital * (roic - valuacion.wacc);
	return { capital, roic, ge, vaGe: ge / valuacion.wacc, valor: capital + ge / valuacion.wacc };
})();

/** Air Touch: valor intrínseco, de mercado, precio de compra y sinergia (por acción y en miles de millones de dólares). */
export const airTouch = {
	intrinseco: 68,
	mercado: 73,
	compra: 97,
	premioMercado: 73 / 68 - 1,
	premioCompra: 97 - 68,
	ofertaInicial: 45,
	ofertaFinal: 62,
	sinergia: 20,
};

// ---------------------------------------------------------------------------
// Sensibilización probabilística
// ---------------------------------------------------------------------------

/** Proyecto a 3 años con escenarios pesimista, más probable y optimista. */
export const escenarios = (() => {
	const k = 0.1;
	const inversion = 300;
	const anios = [
		{ a: 120, b: 150, c: 210 },
		{ a: 70, b: 135, c: 200 },
		{ a: 100, b: 140, c: 180 },
	];
	const calc = (dist: 'triangular' | 'beta') => {
		const mom = anios.map((x) => momentos(dist, x.a, x.b, x.c));
		const evan = vanEsperado(k, [-inversion, ...mom.map((m) => m.media)]);
		const varIndep = varVanIndependientes(k, [0, ...mom.map((m) => m.varianza)]);
		const sigma = Math.sqrt(varIndep);
		const sigmaCorr = Math.sqrt(varVanCorrelacionados(k, [0, ...mom.map((m) => Math.sqrt(m.varianza))]));
		return { mom, evan, varIndep, sigma, ...probVanPositivo(evan, sigma), sigmaCorr, corr: probVanPositivo(evan, sigmaCorr) };
	};
	return {
		k, inversion, anios,
		triangular: calc('triangular'),
		beta: calc('beta'),
		curso: {
			triangular: { e: [160, 135, 140], v: [350, 704.16, 266.67], evan: 62.21, varvan: 920.73, sigma: 30.34, z: -2.05, p: 0.9798 },
			beta: { e: [155, 135, 123.33], v: [225, 469.45, 177.78], evan: 45.13, varvan: 606.94, sigma: 24.63 },
		},
	};
})();

/** Expansión con flujos de distribución rectangular. */
export const rectangular = (() => {
	const inversion = 200000;
	const a = 50000;
	const b = 100000;
	const n = 5;
	const k = 0.1;
	const m = momentos('rectangular', a, b);
	const evan = -inversion + m.media * annuityPV(k, n);
	const varvan = varVanIndependientes(k, [0, ...Array(n).fill(m.varianza)]);
	const sigma = Math.sqrt(varvan);
	return { inversion, a, b, n, k, ...m, evan, varvan, sigma, ...probVanPositivo(evan, sigma), curso: { evan: 84309, varvan: 609580070, sigma: 24690, z: -3.41, p: 0.9997 } };
})();

// ---------------------------------------------------------------------------
// Decisiones bajo incertidumbre
// ---------------------------------------------------------------------------

/** Tres proyectos cuyo VAN depende de la inflación del año próximo. */
export const matrizInflacion = {
	alternativas: ['A', 'B', 'C'],
	estados: ['E1: sube la inflación', 'E2: inflación estable', 'E3: baja la inflación'],
	corto: ['E1', 'E2', 'E3'],
	r: [
		[106, 60, 20],
		[60, 100, 30],
		[20, 40, 80],
	],
	curso: { laplace: [62, 63, 46.67], wald: [20, 30, 20], maximax: [106, 100, 80], savage: [60, 50, 86] },
};

// ---------------------------------------------------------------------------
// Créditos
// ---------------------------------------------------------------------------

/** Costo financiero total: dos bancos, $30.000 a 10 años en cuotas mensuales. */
export const cftBancos = (() => {
	const base = { monto: 30000, meses: 120 };
	const a = { ...base, tna: 0.1, seguroSaldo: 0.0005, gastosIniciales: 0, cargoMensual: 0 };
	const b = { ...base, tna: 0.09, seguroSaldo: 0.0012, gastosIniciales: 1000, cargoMensual: 2 };
	return { a, b, ra: cft(a), rb: cft(b), curso: { a: 0.1112, b: 0.12 } };
})();

/** Comparación francés-alemán de la cátedra: $120.000 en 3 cuotas anuales al 40%. */
export const comparativa = (() => {
	const p = 120000;
	const i = 0.4;
	const n = 3;
	const resumen = (s: 'frances' | 'aleman') => {
		const f = tablaPrestamo(p, i, n, s);
		return { intereses: suma(f.map((x) => x.interes)), primera: f[0].cuota, ultima: f[n - 1].cuota };
	};
	return {
		p, i, n,
		frances: resumen('frances'),
		aleman: resumen('aleman'),
		curso: { frances: { intereses: 106568.81, primera: 75522.94, ultima: 75522.94 }, aleman: { intereses: 96000, primera: 88000, ultima: 56000 } },
	};
})();

/** Período de gracia con el mismo préstamo (ilustración). */
export const gracia = (() => {
	const p = 120000;
	const i = 0.4;
	const n = 3;
	const g = 1;
	return { p, i, n, g, parcial: tablaConGracia(p, i, n, g, 'parcial'), total: tablaConGracia(p, i, n, g, 'total') };
})();

/** Utilidad por acción con distintas estructuras de financiamiento. */
export const upa = (() => {
	const activo = 10000;
	const kd = 0.1;
	const t = 0.4;
	const vn = 10;
	const estructuras = [0, 0.2, 0.5, 0.8];
	const rops = [-0.2, 0.2, 0.6];
	return {
		activo, kd, t, vn, estructuras, rops,
		tabla: estructuras.map((d) => ({ d, filas: rops.map((r) => utilidadPorAccion(activo, d, r, kd, t, vn)) })),
		curso: [
			[-1.2, 1.2, 3.6],
			[-1.65, 1.35, 4.35],
			[-3, 1.8, 6.6],
			[-8.4, 3.6, 15.6],
		],
	};
})();
