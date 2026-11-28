/**
 * Ejemplos del capítulo 10 (Efectos económicos de los aspectos organizacionales).
 * Cada ejemplo guarda sus datos de entrada, lo que muestra el libro y lo que se recalcula.
 */
import { annuityPV, npv } from '../lib/finance';

/**
 * ¿Internalizar o externalizar la logística? Flujos relevantes de cada opción,
 * tasa de impuesto 17% y tasa de descuento 13%, a cinco años.
 */
export const logistica = (() => {
	const t = 0.17;
	const i = 0.13;
	const n = 5;
	const anios = [1, 2, 3, 4, 5];

	// Internalización: costos en los años 1 a 5 (negativos)
	const chofer = anios.map(() => -28800);
	const mantencion = [-1000, -3500, -5000, -8000, -10000];
	const seguros = anios.map(() => -5000);
	const combustible = anios.map(() => -21600);
	const indemnizaciones = [0, 0, 0, 0, -12000];
	const depreciacion = anios.map(() => -10000);
	const rai = anios.map((_, k) => chofer[k] + mantencion[k] + seguros[k] + combustible[k] + indemnizaciones[k] + depreciacion[k]);
	const ahorro = rai.map((r) => -r * t);
	const rdi = rai.map((r, k) => r + ahorro[k]);
	// Años 0 a 5
	const inversion = [-50000, 0, 0, -50000, 0, 0];
	const desecho = [0, 0, 0, 12500, 0, 12500];
	const flujoInt = [0, ...rdi].map((v, k) => v - (k === 0 ? 0 : depreciacion[k - 1]) + inversion[k] + desecho[k]);
	const vacInt = npv(i, flujoInt);
	const caeInt = vacInt / annuityPV(i, n);

	// Externalización
	const servicio = anios.map(() => -72000);
	const raiExt = servicio;
	const ahorroExt = raiExt.map((r) => -r * t);
	const rdiExt = raiExt.map((r, k) => r + ahorroExt[k]);
	const flujoExt = [0, ...rdiExt];
	const vacExt = npv(i, flujoExt);
	const caeExt = vacExt / annuityPV(i, n);

	return {
		t,
		i,
		n,
		int: { chofer, mantencion, seguros, combustible, indemnizaciones, depreciacion, rai, ahorro, rdi, inversion, desecho, flujo: flujoInt, vac: vacInt, cae: caeInt },
		ext: { servicio, rai: raiExt, ahorro: ahorroExt, rdi: rdiExt, flujo: flujoExt, vac: vacExt, cae: caeExt },
		difVA: vacExt - vacInt,
		difCAE: caeExt - caeInt,
		libro: {
			flujoInt: [-50000, -45112, -47187, -85932, -50922, -50042],
			vacInt: -244824,
			caeInt: -69607,
			vacExt: -210190,
			caeExt: -59760,
			/** El texto llama “diferencial de valor en valor presente” a esta cifra */
			difVA: 9847,
		},
	};
})();

/** Área de recursos humanos: 3 profesionales para 240 funcionarios; el proyecto suma 30. */
export const recursosHumanos = {
	profesionales: 3,
	funcionarios: 240,
	adicionales: 30,
	porProfesional: 240 / 3,
	porProfesionalCon: (240 + 30) / 3,
};
