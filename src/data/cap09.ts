/**
 * Ejemplos del capítulo 9 (Decisiones de localización).
 * Cada ejemplo guarda sus datos de entrada, lo que imprime el libro y lo que
 * se recalcula acá. Las páginas leen todo de este módulo.
 */
import { annuityPV, npv } from '../lib/finance';
import {
	cargaDistancia,
	centroDeGravedad,
	comparacionPareada,
	costoAbastecimiento,
	demandaPotencial,
	factorSubjetivo,
	factoresObjetivos,
	kIndiferencia,
	medidaPreferencia,
	puntajePonderado,
	puntoMinimaCarga,
	type Par,
	type PuntoCarga,
} from '../lib/cap09';

// ---------------------------------------------------------------------------
// Materia prima desde varios predios
// ---------------------------------------------------------------------------

/** Planta que necesita 300 t anuales de remolacha: $100/t en el predio y flete de $2 por t-km. */
export const remolacha = (() => {
	const requerido = 300;
	const precio = 100;
	const flete = 2;
	const fuentes = [
		{ nombre: 'A', distancia: 30, produccion: 150 },
		{ nombre: 'B', distancia: 40, produccion: 50 },
		{ nombre: 'C', distancia: 60, produccion: 100 },
	];
	const filas = costoAbastecimiento(fuentes, precio, flete);
	const ultimo = filas[filas.length - 1];
	return {
		requerido,
		precio,
		flete,
		filas,
		costoTotal: ultimo.ctAcum,
		costoMedio: ultimo.medio,
		precioPuestoEnPlanta: ultimo.marginal,
		costoPuestoEnPlanta: ultimo.marginal * requerido,
		libro: { total: [24000, 9000, 22000], marginal: [160, 180, 220], medio: [160, 165, 183] },
	};
})();

// ---------------------------------------------------------------------------
// Método cualitativo por puntos
// ---------------------------------------------------------------------------

export const ZONAS = ['A', 'B', 'C'];

export const puntos = (() => {
	const factores = [
		{ nombre: 'Materia prima disponible', peso: 0.35, calif: [5, 5, 4] },
		{ nombre: 'Cercanía del mercado', peso: 0.1, calif: [8, 3, 3] },
		{ nombre: 'Costo de los insumos', peso: 0.25, calif: [7, 8, 7] },
		{ nombre: 'Clima', peso: 0.1, calif: [2, 4, 7] },
		{ nombre: 'Mano de obra disponible', peso: 0.2, calif: [5, 6, 6] },
	];
	const pesos = factores.map((f) => f.peso);
	const totales = ZONAS.map((_, z) => puntajePonderado(pesos, factores.map((f) => f.calif[z])));
	const elegida = totales.indexOf(Math.max(...totales));
	return {
		factores,
		sumaPesos: pesos.reduce((a, b) => a + b, 0),
		totales,
		elegida,
		libro: { moB: 1.6, totales: [5.5, 6.05, 5.35] },
	};
})();

/** Ejemplo de factores ponderados de la cursada: cinco criterios y tres opciones (A, B y C). */
export const factoresCatedra = (() => {
	const factores = [
		{ nombre: 'Costo del lugar', peso: 0.35, calif: [6, 4, 5] },
		{ nombre: 'Planes de fomento a la industria', peso: 0.1, calif: [8, 9, 4] },
		{ nombre: 'Disponibilidad de recursos técnicos', peso: 0.25, calif: [7, 8, 9] },
		{ nombre: 'Acceso a rutas provinciales y nacionales', peso: 0.15, calif: [4, 6, 8] },
		{ nombre: 'Costo de los insumos', peso: 0.15, calif: [4, 5, 5] },
	];
	const pesos = factores.map((f) => f.peso);
	const totales = ZONAS.map((_, z) => puntajePonderado(pesos, factores.map((f) => f.calif[z])));
	return {
		factores,
		totales,
		elegida: totales.indexOf(Math.max(...totales)),
		/** Lo que muestra el material de la cátedra */
		catedra: { totales: [5.85, 5.95, 6.35] },
	};
})();

// ---------------------------------------------------------------------------
// Método de Brown y Gibson
// ---------------------------------------------------------------------------

export const FACTORES_SUBJETIVOS = ['Clima', 'Vivienda', 'Educación'];

export const brownGibson = (() => {
	// Factores objetivos: costos anuales en millones
	const costos = [
		{ mo: 9.1, mp: 10.7, transporte: 3.2, otros: 7.5 },
		{ mo: 9.7, mp: 10.3, transporte: 3.8, otros: 7.5 },
		{ mo: 8.9, mp: 11.8, transporte: 3.9, otros: 7.5 },
	];
	const C = costos.map((c) => c.mo + c.mp + c.transporte + c.otros);
	const reciprocos = C.map((c) => 1 / c);
	const sumaReciprocos = reciprocos.reduce((a, b) => a + b, 0);
	const fo = factoresObjetivos(C);

	// Factores subjetivos. Pares de factores: 1 = clima-vivienda, 2 = clima-educación, 3 = vivienda-educación
	const paresW: Par[] = [
		[0, 1, 1, 0],
		[0, 2, 1, 0],
		[1, 2, 1, 1],
	];
	const w = comparacionPareada(3, paresW);
	// Pares de localizaciones: 1 = A-B, 2 = A-C, 3 = B-C
	const paresR: Par[][] = [
		[
			[0, 1, 1, 1],
			[0, 2, 1, 0],
			[1, 2, 1, 0],
		], // clima
		[
			[0, 1, 0, 1],
			[0, 2, 0, 1],
			[1, 2, 1, 1],
		], // vivienda
		[
			[0, 1, 0, 1],
			[0, 2, 0, 1],
			[1, 2, 0, 1],
		], // educación
	];
	const r = paresR.map((p) => comparacionPareada(3, p));
	// R[i][j]: localización i, factor j
	const R = ZONAS.map((_, i) => r.map((f) => f.indices[i]));
	const fs = R.map((ri) => factorSubjetivo(ri, w.indices));

	// Medida de preferencia: los objetivos valen tres veces los subjetivos → K = 3(1 − K)
	const K = 0.75;
	const mpl = ZONAS.map((_, i) => medidaPreferencia(K, fo[i], fs[i]));
	const elegida = mpl.indexOf(Math.max(...mpl));
	const kAB = kIndiferencia(fo[0], fs[0], fo[1], fs[1]);
	return {
		costos,
		C,
		reciprocos,
		sumaReciprocos,
		fo,
		w,
		r,
		R,
		fs,
		K,
		mpl,
		elegida,
		kAB,
		libro: {
			reciprocos: [0.03279, 0.03195, 0.03115],
			sumaReciprocos: 0.09589,
			fo: [0.34195, 0.33319, 0.32485],
			fs: [0.25, 0.4575, 0.2925],
			mpl: [0.31895, 0.36427, 0.31678],
		},
	};
})();

// ---------------------------------------------------------------------------
// Maximización del valor actual: flujo de costos de dos localizaciones
// ---------------------------------------------------------------------------

/** Dos localizaciones para 2.000 t anuales; flete $2 por t-km; impuesto 20%; 4 años; 12%. Montos en miles de pesos. */
export const vacLocalizacion = (() => {
	const toneladas = 2000;
	const flete = 2;
	const t = 0.2;
	const i = 0.12;
	const n = 4;
	const base = [
		{ nombre: 'A', transporte: 120, remuneraciones: 150, terreno: 300 },
		{ nombre: 'B', transporte: 200, remuneraciones: 100, terreno: 250 },
	];
	const alts = base.map((a) => {
		const rai = -(a.transporte + a.remuneraciones);
		const imp = -rai * t;
		const rdi = rai + imp;
		const flujo = [-a.terreno, ...Array.from({ length: n }, () => rdi)];
		return {
			...a,
			// distancia implícita: costo de transporte anual / (toneladas × flete)
			distancia: (a.transporte * 1000) / (toneladas * flete),
			rai,
			imp,
			rdi,
			flujo,
			vac: npv(i, flujo),
		};
	});
	const dif = alts[0].flujo.map((v, k) => v - alts[1].flujo[k]);
	return {
		toneladas,
		flete,
		t,
		i,
		n,
		factor: annuityPV(i, n),
		A: alts[0],
		B: alts[1],
		dif,
		vanDif: npv(i, dif),
		libro: { vacA: -956, vacB: -979, vanDif: 23 },
	};
})();

// ---------------------------------------------------------------------------
// Demanda y áreas de influencia
// ---------------------------------------------------------------------------

export const ESTRATOS = ['ABC1', 'C2', 'C3', 'D', 'E'];

/** Centro de productos para el hogar con un área de influencia de 4 km. */
export const areas = (() => {
	const anillos = ['1 km', '2 km', '3 km', '4 km'];
	const hogares = [500, 450, 400, 480];
	const captura = [50, 30, 16, 10];
	const composicion = [
		[15, 12, 10, 16],
		[35, 32, 38, 34],
		[30, 35, 30, 28],
		[15, 12, 17, 20],
		[5, 9, 5, 2],
	];
	const gastoPorHogar = [500, 450, 300, 220, 150];
	const d = demandaPotencial(hogares, captura, composicion, gastoPorHogar);
	return {
		anillos,
		hogares,
		captura,
		composicion,
		gastoPorHogar,
		...d,
		libro: {
			totalPotenciales: 497,
			totalPorAnillo: [252, 134, 63, 8],
			gastoPorAnillo: [91410, 46770, 22370, 17450],
			ventas: 178000,
		},
	};
})();

// ---------------------------------------------------------------------------
// Método del centro de gravedad (complemento de la cursada)
// ---------------------------------------------------------------------------

/** Empresa con demanda en cuatro localidades, ubicadas en una grilla de 0 a 100. Mismo costo unitario de transporte. */
export const gravedad = (() => {
	const ciudades: PuntoCarga[] = [
		{ nombre: 'Buenos Aires', x: 95, y: 30, volumen: 2500 },
		{ nombre: 'Santa Fe', x: 70, y: 60, volumen: 1500 },
		{ nombre: 'Córdoba', x: 50, y: 60, volumen: 1000 },
		{ nombre: 'La Pampa', x: 45, y: 25, volumen: 800 },
	];
	const cg = centroDeGravedad(ciudades);
	const optimo = puntoMinimaCarga(ciudades);
	const cargaCg = cargaDistancia(ciudades, cg.x, cg.y);
	// La diapositiva escribe 2.500 × 25 en el numerador de x*, aunque Buenos Aires está en x = 95
	const xConErrata = (cg.sumaX - 2500 * 95 + 2500 * 25) / cg.total;
	return {
		ciudades,
		...cg,
		cargaCg,
		optimo,
		cargaEnBuenosAires: cargaDistancia(ciudades, 95, 30),
		xConErrata,
		/** Lo que muestra el material de la cátedra */
		catedra: { x: 73.87, y: 42.24 },
	};
})();
