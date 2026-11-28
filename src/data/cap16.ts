/**
 * Ejemplos del capítulo 16 (Costo de capital). Cada ejemplo guarda sus datos
 * de entrada, lo que imprime el libro (`libro`) y lo que se recalcula acá.
 * Las páginas leen todo de este módulo.
 */
import { fisherRate, irr, npv, sum } from '../lib/finance';
import {
	betaApalancado,
	betaDesapalancado,
	capm,
	costoEfectivoDeuda,
	covariance,
	dpDesdeDa,
	mean,
	tablaPrestamo,
	variance,
	wacc,
} from '../lib/cap16';

// ---------------------------------------------------------------------------
// Por qué importa la tasa: dos proyectos que se ordenan distinto según la tasa
// ---------------------------------------------------------------------------

export const proyectosAB = (() => {
	const A = [-200000, 83746, 100495, 120594, 144712];
	const B = [-540000, 200000, 204220, 304220, 214220];
	const tasas = [0.06, 0.1, 0.15, 0.2, 0.25];
	return {
		A,
		B,
		tasas,
		tirA: irr(A)!,
		tirB: irr(B)!,
		vanA: tasas.map((t) => npv(t, A)),
		vanB: tasas.map((t) => npv(t, B)),
		/** Tasa a la que ambos VAN se igualan */
		fisher: fisherRate(A, B)!,
		libro: {
			tirA: 0.38,
			tirB: 0.24,
			vanA: [184324, 148631, 110843, 79153, 52332],
			vanB: [255546, 185475, 110843, 47848, -5794],
		},
	};
})();

// ---------------------------------------------------------------------------
// CAPM: estimación de los parámetros con datos de Chile
// ---------------------------------------------------------------------------

export const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

type FilaMensual = { anio: number; valores: (number | null)[] };

/** Arma filas de 12 meses a partir de porcentajes; `desde` es el índice del primer mes con dato. */
const fila = (anio: number, pcts: (number | null)[], desde = 0): FilaMensual => {
	const valores: (number | null)[] = Array(12).fill(null);
	pcts.forEach((v, k) => (valores[desde + k] = v === null ? null : v / 100));
	return { anio, valores };
};
const datos = (filas: FilaMensual[]) =>
	filas.flatMap((f) => f.valores.filter((v): v is number => v !== null));

/** Rendimiento nominal mensual del índice bursátil general (diciembre 2002 a noviembre 2012). */
const mercadoFilas: FilaMensual[] = [
	fila(2002, [4.25], 11),
	fila(2003, [0.75, 1.29, 0.22, 12.31, 4.19, 0.85, 5.74, 6.63, 3.92, 6.59, -2.78, 1.27]),
	fila(2004, [-3.51, 7.77, -2.03, -1.8, -1.8, 4.32, 4.84, 4.51, 3.94, 2.84, 2.19, -0.4]),
	fila(2005, [-1.09, 3.54, 2.56, -1.59, -0.69, 3.5, 4.77, -2.18, 3.24, -2.85, -3.64, -2.38]),
	fila(2006, [3.34, 2.54, 1.8, 0.75, -0.83, -0.28, 0.34, 3.72, 3.69, 3.66, 5.74, 5.71]),
	fila(2007, [4.96, -1.1, 3.64, 6.98, 0.48, 5.65, -1.12, -1.27, -1.07, 5.09, -5.37, -3.07]),
	fila(2008, [-8.04, 1.96, 1.71, 4.18, 1.8, 2.9, -2.1, -3.94, -5.87, -9.11, -2.54, -1.42]),
	fila(2009, [6.98, -1.94, -0.15, 7.67, 14.97, 0.57, 3.53, -1.41, 5.34, -1.42, -1.79, 8.18]),
	fila(2010, [5.79, 1.11, -0.82, 2.25, 0.51, 3.96, 7.69, 4.65, 5.26, 2.32, 0.23, 1.34]),
	fila(2011, [-3.18, -4.58, 3.03, 4.17, 0.63, -1.25, -6.52, -3.32, -8.14, 10.18, -3.08, 0.28]),
	fila(2012, [1.61, 5.34, 3.07, -1.27, -5.12, 1.33, -3.0, -1.33, 1.86, -11.38, -3.15]),
];

/** Variación mensual del índice de precios al consumidor, mismo período. */
const ipcFilas: FilaMensual[] = [
	fila(2002, [-0.44], 11),
	fila(2003, [0.1, 0.81, 1.17, -0.1, -0.38, 0.0, -0.09, 0.17, 0.19, -0.16, -0.3, -0.32]),
	fila(2004, [-0.18, 0.01, 0.42, 0.37, 0.52, 0.43, 0.23, 0.38, 0.05, 0.29, 0.26, -0.38]),
	fila(2005, [-0.32, -0.09, 0.64, 0.9, 0.27, 0.41, 0.61, 0.29, 0.99, 0.49, -0.24, -0.34]),
	fila(2006, [0.08, -0.09, 0.59, 0.64, 0.24, 0.59, 0.54, 0.27, 0.02, -0.26, -0.17, 0.1]),
	fila(2007, [0.31, -0.17, 0.43, 0.58, 0.62, 0.93, 1.13, 1.08, 1.13, 0.31, 0.76, 0.46]),
	fila(2008, [-0.04, 0.4, 0.83, 0.38, 1.15, 1.49, 1.13, 0.93, 1.07, 0.88, -0.13, -1.2]),
	fila(2009, [1.37, -1.3, 0.04, -0.15, -0.22, 0.34, -0.43, -0.46, 1.14, -0.01, -0.4, -0.38]),
	fila(2010, [0.52, 0.28, 0.08, 0.47, 0.36, 0.0, 0.64, -0.1, 0.4, 0.1, 0.07, 0.12]),
	fila(2011, [0.28, 0.21, 0.77, 0.32, 0.4, 0.17, 0.12, 0.16, 0.5, 0.48, 0.32, 0.61]),
	fila(2012, [0.08, 0.39, 0.16, 0.06, 0.03, -0.3, -0.01, 0.21, 0.77, 0.56, -0.5]),
];

/** Tasa anual real de los bonos del banco central a 10 años (meses sin licitación: null). */
const rfFilas: FilaMensual[] = [
	fila(2003, [4.05, 4.27], 10),
	fila(2004, [3.92, 3.79, 3.5, 3.82, 3.72, 3.79, 3.64, 3.15, 3.27, 3.25, 3.17, 3.23]),
	fila(2005, [3.1, 2.89, 2.78, 2.61, 2.38, 2.3, 2.38, 2.21, 2.18]),
	fila(2006, [2.93, 2.96, 3.01, 2.94, 3.15, 3.33, 3.21, 3.05, 3.03, 2.94, 2.72, 2.54]),
	fila(2007, [2.58, 2.81, 2.57, 2.59, 2.96, 3.21, 3.12, 3.14, 2.96, 3.01, 2.93]),
	fila(2008, [2.92, 2.84, 2.66, 2.67, 3.15, 3.38, 3.38, 3.33, 3.36, 3.22, 3.19, 3.29]),
	fila(2009, [2.71, 2.19, null, 2.56, 3.3]),
	fila(2010, []),
	fila(2011, [null, 3.17, 2.88, null, 2.85, 2.87, 2.88, 2.56, 2.26, 2.28, 2.77, 2.64]),
	fila(2012, [null, null, 2.58, 2.53, 2.45, 2.47, 2.46, 2.4, 2.3, 2.32]),
];

export const parametrosCapm = (() => {
	const m = datos(mercadoFilas);
	const p = datos(ipcFilas);
	const r = datos(rfFilas);
	const rmMensual = mean(m);
	const ipcMensual = mean(p);
	const libro = {
		rmMensual: 0.0119,
		rmAnual: 0.1423,
		ipcMensual: 0.0027,
		ipcAnual: 0.032,
		rf: 0.0295,
		rmReal: 0.1103,
		prima: 0.0808,
	};
	return {
		mercadoFilas,
		ipcFilas,
		rfFilas,
		nMercado: m.length,
		nIpc: p.length,
		nRf: r.length,
		rmMensual,
		/** Anualizado multiplicando por 12, el mismo método que reproduce el 3,20% del IPC */
		rmAnual: rmMensual * 12,
		ipcMensual,
		ipcAnual: ipcMensual * 12,
		rf: mean(r),
		/** Con las cifras del libro (resta directa, como hace el libro) */
		rmReal: libro.rmAnual - libro.ipcAnual,
		/** Con la relación exacta entre tasa nominal, real e inflación */
		rmRealExacta: (1 + libro.rmAnual) / (1 + libro.ipcAnual) - 1,
		prima: libro.rmAnual - libro.ipcAnual - libro.rf,
		libro,
	};
})();

/** Parámetros con los que siguen los ejemplos del libro. */
export const RF = parametrosCapm.libro.rf;
export const RM = parametrosCapm.libro.rmReal;

// ---------------------------------------------------------------------------
// Cálculo del beta: sector pesquero frente al mercado
// ---------------------------------------------------------------------------

export const betaPesquero = (() => {
	const anios = [2008, 2009, 2010, 2011, 2012];
	const ri = [-0.01, 0.04, 0.07, 0.09, 0.12];
	const rm = [0.09, 0.08, 0.11, 0.18, 0.15];
	const n = ri.length;
	const mi = mean(ri);
	const mm = mean(rm);
	const filas = anios.map((anio, k) => {
		const di = ri[k] - mi;
		const dm = rm[k] - mm;
		return { anio, ri: ri[k], rm: rm[k], di, dm, prod: di * dm, dm2: dm * dm };
	});
	const sumaProd = sum(filas.map((f) => f.prod));
	const sumaDm2 = sum(filas.map((f) => f.dm2));
	const covN = covariance(ri, rm);
	const varN = variance(rm);
	const varN1 = variance(rm, true);
	return {
		n,
		ri,
		rm,
		mi,
		mm,
		filas,
		sumaRi: sum(ri),
		sumaRm: sum(rm),
		sumaProd,
		sumaDm2,
		covN,
		covN1: covariance(ri, rm, true),
		varN,
		varN1,
		/** Beta con el mismo denominador en la covarianza y en la varianza */
		beta: covN / varN,
		/** Lo que da mezclar covarianza poblacional (÷ n) y varianza muestral (÷ n − 1) */
		betaMezclado: covN / varN1,
		libro: { sumaProd: 0.00638, cov: 0.001276, varianza: 0.00177, beta: 0.720904, mi: 0.062, mm: 0.122 },
	};
})();

// ---------------------------------------------------------------------------
// Desapalancar el beta: una empresa del sector retail
// ---------------------------------------------------------------------------

export const betaRetail = (() => {
	const betaCD = 1.48;
	const activos = 1096;
	const patrimonio = 630;
	const deuda = activos - patrimonio;
	const t = 0.2;
	const dp = deuda / patrimonio;
	const betaSD = betaDesapalancado(betaCD, t, dp);
	return {
		betaCD,
		activos,
		patrimonio,
		deuda,
		t,
		dp,
		factor: 1 + (1 - t) * dp,
		betaSD,
		/** El libro redondea el beta a 0,93 antes de usarlo en el CAPM */
		ke: capm(RF, RM, Math.round(betaSD * 100) / 100),
		libro: { dp: 0.74, betaSD: 0.93, ke: 0.1046 },
	};
})();

// ---------------------------------------------------------------------------
// Riesgo país y premio por liquidez
// ---------------------------------------------------------------------------

export const riesgoPais = (() => {
	/** Sobretasa sobre los bonos del Tesoro de EE. UU. a cinco años, en puntos básicos (enero de 2013). */
	const spreads = [
		{ pais: 'Chile', pb: 72.5 },
		{ pais: 'Perú', pb: 98 },
		{ pais: 'Colombia', pb: 98.81 },
		{ pais: 'México', pb: 98.95 },
		{ pais: 'Brasil', pb: 114 },
		{ pais: 'Venezuela', pb: 700.62 },
		{ pais: 'Argentina', pb: 1954 },
	];
	const kEEUU = 0.1224;
	const spreadEjemplo = 0.024;
	const spreadPeru = 98 / 10000;
	return {
		spreads,
		kEEUU,
		spreadEjemplo,
		k: kEEUU + spreadEjemplo,
		spreadPeru,
		kConPeru: kEEUU + spreadPeru,
		liquidez: [
			{ tipo: 'Sociedad anónima que no cotiza en bolsa', rango: '0,5% a 1%' },
			{ tipo: 'Empresa de responsabilidad limitada de tamaño mediano', rango: '1% a 2%' },
			{ tipo: 'Empresa familiar', rango: '2% a 3%' },
		],
		libro: { k: 0.1464 },
	};
})();

// ---------------------------------------------------------------------------
// Costo del patrimonio
// ---------------------------------------------------------------------------

/** Posición apalancada cinco veces, deuda sin costo. */
export const posicionApalancada = (() => {
	const capital = 1000;
	const veces = 5;
	const posicion = capital * veces;
	const deuda = posicion - capital;
	const escenario = (r: number) => {
		const valor = posicion * (1 + r);
		const patrimonio = Math.max(0, valor - deuda);
		return { r, valor, patrimonio, rentabilidad: patrimonio / capital - 1 };
	};
	return {
		capital,
		veces,
		posicion,
		deuda,
		sube: escenario(0.2),
		baja: escenario(-0.2),
		/** Caída del activo que hace desaparecer el patrimonio con distintos apalancamientos */
		extincion: [5, 10, 20].map((v) => ({ veces: v, caida: 1 / v })),
		libro: { valorSube: 6000, rentabilidadSube: 1, valorBaja: 4000 },
	};
})();

/** Retorno exigido a los activos y al patrimonio con 40% de deuda. */
export const kePatrimonio = (() => {
	const activos = 10000;
	const betaSD = 1.2;
	const t = 0.2;
	const deuda = 0.4 * activos;
	const patrimonio = activos - deuda;
	const dp = deuda / patrimonio;
	const kActivos = capm(RF, RM, betaSD);
	const betaCD = betaApalancado(betaSD, t, dp);
	return {
		activos,
		betaSD,
		t,
		deuda,
		patrimonio,
		dp,
		kActivos,
		betaCD,
		/** El libro no lo calcula: se completa con el mismo CAPM */
		ke: capm(RF, RM, betaCD),
		libro: { kActivos: 0.1265, betaCD: 1.84 },
	};
})();

/** Curva del retorno exigido al patrimonio según el endeudamiento (para el interactivo). */
export function kePorEndeudamiento(da: number, p = kePatrimonio) {
	const dp = dpDesdeDa(da);
	const betaCD = betaApalancado(p.betaSD, p.t, dp);
	return { da, dp, betaCD, ke: capm(RF, RM, betaCD) };
}

/** Modelo de dividendos: ke = D/P + g. */
export const dividendos = (() => {
	const D = 184;
	const P = 2165;
	const g = 0.04;
	return {
		D,
		P,
		g,
		ke: D / P + g,
		/** En la fórmula del libro aparece 2.160 en lugar de 2.165 */
		precioFormula: 2160,
		keFormula: D / 2160 + g,
		libro: { ke: 0.125 },
	};
})();

// ---------------------------------------------------------------------------
// Costo promedio ponderado: los ponderadores cambian al amortizar la deuda
// ---------------------------------------------------------------------------

export const ccppAmortizacion = (() => {
	const inversion = 12000;
	const patrimonio0 = 7000;
	const credito = inversion - patrimonio0;
	const n = 8;
	const kd = 0.12;
	const kActivos = 0.14;
	/** El ejemplo no considera impuestos y usa para el patrimonio la tasa exigida a los activos */
	const t = 0;
	const ke = kActivos;
	const { cuota, filas: prestamo } = tablaPrestamo(credito, kd, n);
	const inicio = {
		t: 0,
		cuota: 0,
		interes: 0,
		amortizacion: 0,
		deuda: credito,
		patrimonio: patrimonio0,
		da: credito / inversion,
		tasa: wacc(kd, t, ke, credito / inversion),
	};
	const anios = Array.from({ length: 10 }, (_, k) => {
		const p = prestamo[k];
		const deuda = p ? p.saldoFinal : 0;
		const da = deuda / inversion;
		return {
			t: k + 1,
			cuota: p ? p.cuota : 0,
			interes: p ? p.interes : 0,
			amortizacion: p ? p.amortizacion : 0,
			deuda,
			patrimonio: inversion - deuda,
			da,
			tasa: wacc(kd, t, ke, da),
		};
	});
	return {
		inversion,
		patrimonio0,
		credito,
		n,
		kd,
		kActivos,
		t,
		ke,
		cuota,
		inicio,
		anios,
		libro: {
			cuota: 1007,
			interes: [600, 551, 497, 435, 367, 290, 204, 108],
			amortizacion: [407, 455, 510, 571, 640, 716, 802, 899],
			deuda: [4593, 4138, 3628, 3057, 2417, 1701, 899, 0],
			/** Columna del libro: saldo al inicio de cada año (desfasado respecto de la deuda) */
			patrimonio: [7000, 7407, 7862, 8372, 8943, 9583, 10299, 11101, 12000, 12000],
			da: [0.3828, 0.3448, 0.3024, 0.2548, 0.2015, 0.1418, 0.0749, 0, 0, 0],
			tasa: [0.132, 0.133, 0.134, 0.135, 0.136, 0.137, 0.139, 0.14, 0.14, 0.14],
		},
	};
})();

// ---------------------------------------------------------------------------
// Costo promedio ponderado versus CAPM: la línea del mercado de valores
// ---------------------------------------------------------------------------

export const lineaMercado = (() => {
	const tasaCorporativa = 0.15; // empresa con beta 1
	/** El libro no informa Rf ni los betas: se supone Rf = 5% solo para dibujar la recta */
	const rfSupuesta = 0.05;
	const prima = tasaCorporativa - rfSupuesta;
	const exigida = (beta: number) => rfSupuesta + beta * prima;
	const A = { id: 'A', esperada: 0.16, exigida: 0.17 };
	const B = { id: 'B', esperada: 0.14, exigida: 0.12 };
	const betaDe = (k: number) => (k - rfSupuesta) / prima;
	return {
		tasaCorporativa,
		rfSupuesta,
		prima,
		exigida,
		A: { ...A, beta: betaDe(A.exigida) },
		B: { ...B, beta: betaDe(B.exigida) },
	};
})();

// ---------------------------------------------------------------------------
// Escenario D: VAN ajustado con el flujo del proyecto puro y el de la deuda
// ---------------------------------------------------------------------------

export const escenarioD = (() => {
	const ventas = [80000, 85000, 90000, 100000, 100000];
	const costoVenta = [-24000, -25500, -27000, -30000, -30000];
	const gastosAdm = [-20000, -20000, -20000, -20000, -20000];
	const dep = [-24000, -24000, -24000, -24000, -24000];
	const t = 0.15;
	const inversion = -120000;
	const k0 = 0.13;

	const uai = ventas.map((v, k) => v + costoVenta[k] + gastosAdm[k] + dep[k]);
	const imp = uai.map((u) => -u * t);
	const udi = uai.map((u, k) => u + imp[k]);
	const flujo = [inversion, ...udi.map((u, k) => u - dep[k])];
	const vanProyecto = npv(k0, flujo);

	const proporcionDeuda = 0.4;
	const prestamo = -inversion * proporcionDeuda;
	const kd = 0.1;
	const n = 5;
	const { cuota, filas } = tablaPrestamo(prestamo, kd, n);
	const gastosFin = filas.map((f) => -f.interes);
	const ahorro = gastosFin.map((g) => -g * t);
	const rdi = gastosFin.map((g, k) => g + ahorro[k]);
	const amort = filas.map((f) => -f.amortizacion);
	const flujoDeuda = [prestamo, ...rdi.map((r, k) => r + amort[k])];
	const vanDeuda = npv(kd, flujoDeuda);
	/** Valor presente del ahorro tributario a la tasa de la deuda: coincide con el VAN de la deuda */
	const vaAhorro = npv(kd, [0, ...ahorro]);
	const inversionista = flujo.map((f, k) => f + flujoDeuda[k]);

	return {
		ventas,
		costoVenta,
		gastosAdm,
		dep,
		t,
		inversion,
		k0,
		uai,
		imp,
		udi,
		flujo,
		vanProyecto,
		tirProyecto: irr(flujo)!,
		proporcionDeuda,
		prestamo,
		aporte: -inversion - prestamo,
		kd,
		kdEfectivo: costoEfectivoDeuda(kd, t),
		n,
		cuota,
		filas,
		gastosFin,
		ahorro,
		rdi,
		amort,
		flujoDeuda,
		vanDeuda,
		vaAhorro,
		vanAjustado: vanProyecto + vanDeuda,
		inversionista,
		libro: {
			uai: [12000, 15500, 19000, 26000, 26000],
			flujo: [-120000, 34200, 37175, 40150, 46100, 46100],
			vanProyecto: 20500,
			gastosFin: [-4800, -4014, -3149, -2198, -1151],
			ahorro: [720, 602, 472, 330, 173],
			amort: [-7862, -8649, -9513, -10465, -11511],
			flujoDeuda: [48000, -11942, -12060, -12190, -12333, -12490],
			vanDeuda: 1839,
			vanAjustado: 22340,
			/** En el texto que sigue a los cuadros */
			vanAjustadoTexto: 22359,
		},
	};
})();
