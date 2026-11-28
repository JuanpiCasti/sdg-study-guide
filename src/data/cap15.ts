/**
 * Ejemplos del capítulo 15 (Criterios de evaluación de proyectos).
 * Cada ejemplo guarda sus datos de entrada, lo que muestra el libro y lo que
 * se recalcula acá. Las páginas leen todo de este módulo.
 */
import {
	annuityFV,
	annuityPV,
	cumulative,
	discountFactor,
	fisherRate,
	irr,
	irrAll,
	npv,
	payback,
	paymentFromFV,
	paymentFromPV,
	presentValues,
	sum,
} from '../lib/finance';

// ---------------------------------------------------------------------------
// Matemática financiera
// ---------------------------------------------------------------------------

/** $1.000 depositados al 10% durante 1 y 2 años. */
export const depositoUnico = {
	va: 1000,
	i: 0.1,
	vf1: 1000 * 1.1,
	vf2: 1000 * Math.pow(1.1, 2),
};

/** Cuadro “Cálculo del valor futuro”: tres depósitos de $1.000 al final de cada año, 10%. */
export const vfAnualidad = (() => {
	const c = 1000;
	const i = 0.1;
	const n = 3;
	const filas = Array.from({ length: n }, (_, k) => {
		const periodo = k + 1;
		const exp = n - periodo;
		return { periodo, inversion: c, exp, factor: Math.pow(1 + i, exp), vf: c * Math.pow(1 + i, exp) };
	});
	return { c, i, n, filas, total: sum(filas.map((f) => f.vf)), libro: { total: 3310 } };
})();

/** Cuadro “Cálculo del valor presente”: los mismos tres depósitos traídos a hoy. */
export const vaAnualidad = (() => {
	const c = 1000;
	const i = 0.1;
	const n = 3;
	const filas = Array.from({ length: n }, (_, k) => {
		const periodo = k + 1;
		return { periodo, inversion: c, factor: discountFactor(i, periodo), va: c * discountFactor(i, periodo) };
	});
	return {
		c,
		i,
		n,
		filas,
		total: sum(filas.map((f) => f.va)),
		formula: c * annuityPV(i, n),
		libro: { filas: [909.09, 826.45, 751.31], total: 2486.85 },
	};
})();

/** Cuota anual para reunir $5.000 en 3 años al 10%. */
export const cuotaParaAcumular = {
	vf: 5000,
	i: 0.1,
	n: 3,
	suma: annuityFV(0.1, 3),
	cuota: paymentFromFV(5000, 0.1, 3),
	libro: { cuota: 1510.57 },
};

/** Consumo intertemporal (ilustrativo, no del libro): Y0 = 1.000, Y1 = 1.100, i = 10%. */
export const consumo = (() => {
	const y0 = 1000;
	const y1 = 1100;
	const i = 0.1;
	const maxFuturo = y0 * (1 + i) + y1; // 2.200
	const maxPresente = y0 + y1 / (1 + i); // 2.000
	const ahorroC0 = 600;
	const ahorroC1 = y1 + (y0 - ahorroC0) * (1 + i); // 1.540
	const deudaC0 = 1500;
	const deudaC1 = y1 - (deudaC0 - y0) * (1 + i); // 550
	return { y0, y1, i, maxFuturo, maxPresente, ahorroC0, ahorroC1, deudaC0, deudaC1 };
})();

// ---------------------------------------------------------------------------
// VAN y TIR
// ---------------------------------------------------------------------------

/** Proyectos excluyentes A y B (igual inversión, distinta distribución en el tiempo). */
export const proyectosAB = (() => {
	const A = [-12000, 1000, 6500, 10000];
	const B = [-12000, 10000, 4500, 1000];
	const tirA = irr(A)!;
	const tirB = irr(B)!;
	const fisher = fisherRate(A, B)!;
	const tasas = [0.05, 0.1, fisher, 0.15];
	return {
		A,
		B,
		tirA,
		tirB,
		fisher,
		tasas,
		vanA: tasas.map((t) => npv(t, A)),
		vanB: tasas.map((t) => npv(t, B)),
		sumaA: sum(A),
		sumaB: sum(B),
		libro: {
			tirA: 0.1639,
			tirB: 0.2027,
			fisher: 0.1172,
			vanA: [3486, 1947, 1274, 360],
			vanB: [2469, 1561, 1274, 756],
		},
	};
})();

/** Tasas múltiples: invertir 1.600 para adelantar un año el cobro de 10.000. */
export const lorieSavage = (() => {
	const flujo = [-1600, 10000, -10000];
	const raices = irrAll(flujo, -0.5, 6);
	// (1+r) = x;  1.600x² − 10.000x + 10.000 = 0
	const a = 1600;
	const b = -10000;
	const c = 10000;
	const disc = Math.sqrt(b * b - 4 * a * c);
	return { flujo, raices, a, b, c, disc, x1: (-b - disc) / (2 * a), x2: (-b + disc) / (2 * a) };
})();

/** Dos cambios de signo pero una sola TIR positiva. */
export const vanHorne = (() => {
	const flujo = [-1000, 1400, -100];
	const raices = irrAll(flujo, -0.99, 3);
	return { flujo, raices, positiva: raices.find((r) => r > 0)!, libro: { tir: 0.325 } };
})();

// ---------------------------------------------------------------------------
// VAN y TIR ajustados
// ---------------------------------------------------------------------------

export const ajustado = (() => {
	const activos = [-40000, 10960, 12696, 14606, 16706, 29017];
	const deuda = [16000, -3571, -3602, -3636, -3671, -3708];
	const kProyecto = 0.13;
	const kDeuda = 0.055;
	const vanActivos = npv(kProyecto, activos);
	const tirActivos = irr(activos)!;
	const vanDeuda = npv(kDeuda, deuda);
	const ajustadoFlujo = [activos[0] + vanDeuda, ...activos.slice(1)];
	const tirAjustada = irr(ajustadoFlujo)!;
	return {
		activos,
		deuda,
		kProyecto,
		kDeuda,
		vanActivos,
		tirActivos,
		vanDeuda,
		vanAjustado: vanActivos + vanDeuda,
		ajustadoFlujo,
		tirAjustada,
		libro: { vanActivos: 15760, tirActivos: 0.257, vanDeuda: 483, tirAjustada: 0.263 },
	};
})();

// ---------------------------------------------------------------------------
// Payback, ROA/ROE, RBC
// ---------------------------------------------------------------------------

export const paybackSimple = { inversion: 2000, bn: 400, pr: 2000 / 400 };

export const paybackFlujos = (() => {
	const inversion = 3000;
	const i = 0.1;
	const flujos = [500, 700, 800, 1000, 1200, 1600];
	const acum = cumulative(flujos);
	const actualizados = presentValues(i, [0, ...flujos]).slice(1);
	const acumAct = cumulative(actualizados);
	return {
		inversion,
		i,
		flujos,
		acum,
		actualizados,
		acumAct,
		pr: payback(inversion, flujos)!,
		prDescontado: payback(inversion, actualizados)!,
		libro: {
			actualizados: [454.54, 578.48, 601.04, 683.0, 745.08],
			acumAct: [454.54, 1033.02, 1634.06, 2317.06, 3062.14],
		},
	};
})();

export const roaRoe = (() => {
	const ingresos = 12000;
	const costoVenta = -7800;
	const gav = -2500;
	const ebitda = ingresos + costoVenta + gav;
	const dep = -200;
	const t = 0.2;
	const activos = 20000;
	const deuda = 11000;
	const intereses = -605;
	const patrimonio = activos - deuda;

	const sin = (() => {
		const rai = ebitda + dep;
		const imp = -rai * t;
		const rdi = rai + imp;
		const flujo = rdi - dep;
		return { intereses: 0, rai, imp, rdi, flujo };
	})();
	const con = (() => {
		const rai = ebitda + intereses + dep;
		const imp = -rai * t;
		const rdi = rai + imp;
		const flujo = rdi - dep;
		return { intereses, rai, imp, rdi, flujo };
	})();
	return {
		ingresos,
		costoVenta,
		gav,
		ebitda,
		dep,
		t,
		activos,
		deuda,
		patrimonio,
		sin,
		con,
		roa: sin.flujo / activos,
		roe: con.flujo / patrimonio,
		libro: { roa: 0.07, roe: 0.102, impCon: -179, flujoCon: 916 },
	};
})();

// ---------------------------------------------------------------------------
// Anualidad equivalente
// ---------------------------------------------------------------------------

export const cae = (() => {
	const i = 0.1;
	const flujos = [100, 180, 230, 300, 450, 600];
	const n = flujos.length;
	const va = npv(i, [0, ...flujos]);
	const factor = annuityPV(i, n);
	const cuota = paymentFromPV(va, i, n);
	const media = sum(flujos) / n;
	const vaMedia = media * factor;
	const cruce = flujos.findIndex((f) => f > cuota) + 1; // primer año con costo > CAE
	return {
		i,
		flujos,
		n,
		va,
		factor,
		cuota,
		media,
		vaMedia,
		cruce,
		libro: { va: 1235, cae: 284, media: 310, vaMedia: 1350, valorCuotaRecuadro: 310 },
	};
})();

export const vae = (() => {
	const i = 0.15;
	const A = { vida: 9, van: 3006 };
	const B = { vida: 6, van: 2975 };
	return {
		i,
		A: { ...A, vae: A.van / annuityPV(i, A.vida) },
		B: { ...B, vae: B.van / annuityPV(i, B.vida) },
		libro: { vaeA: 630, vaeB: 786 },
	};
})();

// ---------------------------------------------------------------------------
// Inflación
// ---------------------------------------------------------------------------

export const inflacion = (() => {
	const proyecto = [-1000, 200, 400, 700];
	const prestamo = 200; // 20% de la inversión
	const j = 0.15;
	const f = 0.1;
	const interes = prestamo * j;
	const nominal = [prestamo, -interes, -interes, -interes - prestamo];
	const filasFin = [
		{ periodo: 0, intereses: 0, amortizacion: 0, prestamo, total: prestamo },
		{ periodo: 1, intereses: -interes, amortizacion: 0, prestamo: 0, total: -interes },
		{ periodo: 2, intereses: -interes, amortizacion: 0, prestamo: 0, total: -interes },
		{ periodo: 3, intereses: -interes, amortizacion: -prestamo, prestamo: 0, total: -interes - prestamo },
	];
	const real = nominal.map((v, t) => v / Math.pow(1 + f, t));
	const neto = proyecto.map((v, t) => v + real[t]);
	return {
		proyecto,
		prestamo,
		j,
		f,
		interes,
		nominal,
		filasFin,
		real,
		neto,
		libro: { real: [200, -27.07, -24.79, -172.8], neto: [-800, 172.93, 375.21, 527.2] },
	};
})();
