/**
 * Ejemplos del capítulo 5 (Técnicas de proyección del mercado).
 * Cada ejemplo guarda sus datos de entrada, lo que imprime el libro y lo que
 * se recalcula acá. Las páginas leen todo de este módulo.
 */
import {
	analisisEstacional,
	desviacionTipica,
	errores,
	medidasError,
	pronosticoIngenuo,
	pronosticoPonderado,
	pronosticoPromedioMovil,
	regresionLineal,
	suavizadoExponencial,
	tamanoMuestra,
	promediosMoviles,
} from '../lib/cap05';

// ---------------------------------------------------------------------------
// Métodos cualitativos: tamaño de la muestra
// ---------------------------------------------------------------------------

/** Aceite de oliva y maíz: consumo medio 12 litros, σ = 3 (prueba piloto), e = 0,3, 95%. */
export const muestra = (() => {
	const media = 12;
	const sigma = 3;
	const z = 1.96;
	const e = 0.3;
	const exacto = tamanoMuestra(sigma, z, e);
	return { media, sigma, z, e, exacto, n: Math.ceil(exacto), libro: { n: 385 } };
})();

/** Valores críticos de la normal para los niveles de confianza usuales. */
export const valoresZ = [
	{ confianza: 0.9, z: 1.645 },
	{ confianza: 0.95, z: 1.96 },
	{ confianza: 0.99, z: 2.576 },
];

// ---------------------------------------------------------------------------
// Modelos causales: regresión lineal
// ---------------------------------------------------------------------------

/** Demanda histórica 2002–2012; el año se reemplaza por el número de observación (1 a 11). */
export const regresion = (() => {
	const anios = [2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012];
	const y = [10, 20, 30, 45, 70, 90, 125, 150, 180, 220, 270];
	const x = anios.map((_, k) => k + 1);
	const r = regresionLineal(x, y);
	// Con la variable centrada (x − x̄) la suma de x es cero: así calcula el libro.
	const xc = x.map((v) => v - r.xm);
	const sumXcY = xc.reduce((acc, v, k) => acc + v * y[k], 0);
	const sumXc2 = xc.reduce((acc, v) => acc + v * v, 0);
	const xProy = 12;
	const yProy = r.a + r.b * xProy;
	return {
		anios,
		x,
		y,
		...r,
		xc,
		sumXcY,
		sumXc2,
		xProy,
		anioProy: 2013,
		yProy,
		lo: yProy - 2 * r.se,
		hi: yProy + 2 * r.se,
		libro: {
			b: 25.59,
			a: -43.54,
			aCentrado: 110,
			yProy: 263.54,
			r2: 0.958,
			se: 18.6,
			lo: 226.34,
			hi: 300.74,
			// En el cálculo del error estándar el libro escribe 208.500 y 2.825
			sy2EnSe: 208500,
			sxyEnSe: 2825,
		},
	};
})();

// ---------------------------------------------------------------------------
// Series de tiempo: promedio móvil e índices estacionales
// ---------------------------------------------------------------------------

/** Demanda trimestral 180, 250, 210 y 150: pronóstico del trimestre siguiente. */
export const promedioSimple = (() => {
	const t = [180, 250, 210, 150];
	return { t, pm: promediosMoviles(t, 4)[0], libro: { pm: 197.5 } };
})();

export const ESTACIONES = ['Invierno', 'Primavera', 'Verano', 'Otoño'];

/** Demanda trimestral 2002–2012 (cada año suma la demanda anual usada en la regresión). */
export const estacional = (() => {
	const anios = regresion.anios;
	const tabla = [
		[2, 3, 4, 1],
		[5, 6, 7, 2],
		[7, 10, 10, 3],
		[10, 17, 16, 2],
		[13, 20, 28, 9],
		[19, 34, 34, 3],
		[27, 39, 48, 11],
		[26, 44, 58, 22],
		[38, 51, 70, 21],
		[44, 67, 81, 28],
		[51, 79, 107, 33],
	];
	const serie = tabla.flat();
	const a = analisisEstacional(serie, 4);
	const anual = regresion.yProy;
	const base = anual / 4;
	const proyeccion = a.ajustados.map((ie) => base * ie);
	const filas = serie.map((v, q) => ({
		anio: anios[Math.floor(q / 4)],
		estacion: ESTACIONES[q % 4],
		demanda: v,
		pm: a.pm[q],
		pmc: a.pmc[q],
		ie: a.ie[q],
	}));
	// Índices específicos ordenados por año (filas) y estación (columnas)
	const iePorAnio = anios.map((_, k) => a.ie.slice(k * 4, k * 4 + 4));
	return {
		anios,
		tabla,
		totales: tabla.map((r) => r.reduce((s, v) => s + v, 0)),
		serie,
		...a,
		filas,
		iePorAnio,
		anual,
		base,
		proyeccion,
		libro: {
			// El cuadro de promedios móviles usa 56 (verano 2009) y 26 (otoño 2011)
			veranoAnio2009: 56,
			otonoAnio2011: 26,
			promedios: [0.912, 1.283, 1.434, 0.342],
			sumaPromedios: 3.972,
			ajustados: [0.918, 1.289, 1.446, 0.347],
			proyeccion: [60.482, 84.926, 95.27, 22.862],
		},
	};
})();

// ---------------------------------------------------------------------------
// Series de tiempo: promedio móvil vs. suavizado exponencial
// ---------------------------------------------------------------------------

/** Demanda global del mercado 2004–2011; se pronostica 2012. */
export const mercado = { anios: [2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011], y: [38, 42, 45, 48, 38, 45, 35, 29] };

const pronosticoPM = (n: number) => {
	const pron = pronosticoPromedioMovil(mercado.y, n);
	const err = errores(mercado.y, pron);
	return { n, pron, err, ...desviacionTipica(err), proximo: pron[pron.length - 1]! };
};

const pronosticoSuavizado = (alfa: number) => {
	const inicial = mercado.y.reduce((s, v) => s + v, 0) / mercado.y.length;
	const pron = suavizadoExponencial(mercado.y, alfa, inicial);
	const err = errores(mercado.y, pron);
	return { alfa, inicial, pron, err, ...desviacionTipica(err), proximo: pron[pron.length - 1] };
};

export const comparacion = (() => {
	const pm3 = pronosticoPM(3);
	const pm5 = pronosticoPM(5);
	const s03 = pronosticoSuavizado(0.3);
	const s04 = pronosticoSuavizado(0.4);
	// Recorrido de α para el comentario del interactivo
	const recorrido = Array.from({ length: 19 }, (_, k) => pronosticoSuavizado((k + 1) * 0.05));
	const dts = recorrido.map((r) => r.dt);
	return {
		pm3,
		pm5,
		s03,
		s04,
		dtMin: Math.min(...dts),
		dtMax: Math.max(...dts),
		libro: {
			pm3: { total: 272.78, dt: 7.39, proximo: 36 },
			pm5: { total: 256.04, dt: 9.24, proximo: 39 },
			s03: { total: 307.65, dt: 6.2, proximo: 37.03 },
			s04: { total: 304.36, dt: 6.17, proximo: 35.53 },
		},
	};
})();

/** Las cuatro medidas de error aplicadas a las cuatro alternativas del libro. */
export const erroresMercado = (() => {
	const alternativas = [
		{ label: 'Promedio móvil de 3 años', pron: comparacion.pm3.pron },
		{ label: 'Promedio móvil de 5 años', pron: comparacion.pm5.pron },
		{ label: 'Afinamiento, α = 0,30', pron: comparacion.s03.pron },
		{ label: 'Afinamiento, α = 0,40', pron: comparacion.s04.pron },
	].map((a) => ({ ...a, ...medidasError(mercado.y, a.pron) }));
	const mejor = (f: (a: (typeof alternativas)[number]) => number) => {
		const v = alternativas.map(f);
		return v.indexOf(Math.min(...v));
	};
	return {
		alternativas,
		mejorMad: mejor((a) => a.mad),
		mejorMse: mejor((a) => a.mse),
		mejorMape: mejor((a) => a.mape),
	};
})();

// ---------------------------------------------------------------------------
// Complemento de la cursada: modelos ingenuos y medidas de error
// ---------------------------------------------------------------------------

export const TRIMESTRES = ['T1', 'T2', 'T3', 'T4'];

/** Ventas trimestrales de una estación de servicio, del primer trimestre de 2005 al primero de 2010. */
export const estacionServicio = (() => {
	const anios = [2005, 2006, 2007, 2008, 2009, 2010];
	const tabla = [
		[500000, 350000, 250000, 400000],
		[450000, 350000, 200000, 300000],
		[350000, 200000, 150000, 400000],
		[550000, 350000, 250000, 550000],
		[550000, 400000, 350000, 600000],
		[750000],
	];
	const serie = tabla.flat();
	const etiquetas = serie.map((_, q) => `${anios[Math.floor(q / 4)]} ${TRIMESTRES[q % 4]}`);
	const modelos = ([1, 2, 3] as const).map((m) => {
		const pron = pronosticoIngenuo(serie, m);
		return {
			modelo: m,
			pron,
			err: errores(serie, pron),
			...medidasError(serie, pron),
			/** Mismo cálculo dividiendo siempre por los 21 trimestres del rango, como el material de la cátedra */
			rango: medidasError(serie, pron, serie.length),
		};
	});
	const mejor = (f: (m: (typeof modelos)[number]) => number) => {
		const v = modelos.map(f);
		return v.indexOf(Math.min(...v));
	};
	return {
		anios,
		tabla,
		serie,
		etiquetas,
		modelos,
		mejorMad: mejor((m) => m.mad),
		mejorMse: mejor((m) => m.mse),
		mejorMape: mejor((m) => m.mape),
		menorSesgo: mejor((m) => Math.abs(m.me)),
		/** Lo que muestra el material de la cátedra */
		catedra: {
			me: [12500, 14286, 28571],
			mad: [126190, 161905, 76190],
			mse: [22023809524, 39523809524, 10000000000],
			mape: [0.36, 0.44, 0.22],
		},
	};
})();

/** Llamadas diarias a un centro de atención: pronóstico del día 13 con media móvil de 5 días y con pesos fijos. */
export const llamadas = (() => {
	const y = [159, 217, 186, 161, 173, 157, 203, 195, 188, 168, 198, 159];
	const dias = y.map((_, k) => k + 1);
	const pesos = [0.5, 0.25, 0.125, 0.0625, 0.0625];
	const ultimos = y.slice(-pesos.length).reverse(); // días 12, 11, 10, 9 y 8
	const pm5 = pronosticoPromedioMovil(y, 5)[y.length]!;
	const ponderado = pronosticoPonderado(y, pesos)[y.length]!;
	// Afinamiento con α = 0,5 que arranca con el pronóstico del día 9 igual al dato real del día 8
	const corto = suavizadoExponencial(y.slice(8), 0.5, y[7]);
	// Afinamiento con α = 0,5 desde el día 1, con el promedio de los 12 días como pronóstico inicial (como el libro)
	const inicial = y.reduce((s, v) => s + v, 0) / y.length;
	const largo = suavizadoExponencial(y, 0.5, inicial);
	return {
		dias,
		y,
		pesos,
		ultimos,
		productos: pesos.map((w, k) => w * ultimos[k]),
		pm5,
		ponderado,
		recursivoCorto: corto[corto.length - 1],
		inicial,
		recursivoLibro: largo[largo.length - 1],
	};
})();
