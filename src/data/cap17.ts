/**
 * Ejemplos del capítulo 17 (Análisis de riesgo). Cada ejemplo guarda sus
 * datos de entrada, lo que muestra el libro y lo que se recalcula acá.
 */
import { estadistica, normalCdf, resolverArbol, nodoPorId, type Nodo } from '../lib/cap17';

// ---------------------------------------------------------------------------
// Clasificación: variables que más explican el VAN (planta de cemento)
// ---------------------------------------------------------------------------

/**
 * Correlación por rangos de cada variable con el VAN, según la simulación de
 * Monte Carlo del proyecto de una planta de cemento (10.000 iteraciones).
 * Se muestran las ocho primeras; el resto no supera 0,04 en valor absoluto.
 */
export const sensibilidadCemento = [
	{ variable: 'Precio del saco de cemento especial', r: 0.6 },
	{ variable: 'Costo de la tonelada de klinker', r: -0.46 },
	{ variable: 'Precio del cemento especial a granel', r: 0.45 },
	{ variable: 'Meta de ventas de largo plazo', r: 0.28 },
	{ variable: 'Factor de inversión', r: -0.18 },
	{ variable: 'Costo de transporte por tonelada', r: -0.13 },
	{ variable: 'Flete del producto terminado', r: -0.08 },
	{ variable: 'Costo del kWh', r: -0.05 },
];

// ---------------------------------------------------------------------------
// Medición: valor esperado, desviación estándar y coeficiente de variación
// ---------------------------------------------------------------------------

/** Distribución de probabilidades de los flujos de caja de un proyecto. */
export const distribucion = (() => {
	const filas = [
		{ x: 1, p: 0.3, a: 2000 },
		{ x: 2, p: 0.4, a: 2500 },
		{ x: 3, p: 0.3, a: 3000 },
	];
	const e = estadistica(filas);
	const detalle = filas.map((f) => ({
		...f,
		pa: f.p * f.a,
		desvio: f.a - e.ve,
		desvio2: (f.a - e.ve) ** 2,
		ponderado: (f.a - e.ve) ** 2 * f.p,
	}));
	return {
		filas: detalle,
		...e,
		libro: { ve: 2500, varianza: 150000, sigma: 387.3, cv: 0.15, pa: [600, 1000, 900] },
	};
})();

/**
 * Ilustrativo (no está en el libro): dos proyectos con el mismo VAN esperado
 * y distinta dispersión, con VAN distribuido normalmente.
 */
export const proyectosRiesgo = [
	{ id: 'A', label: 'Proyecto A', ve: 1000, sigma: 500 },
	{ id: 'B', label: 'Proyecto B', ve: 1000, sigma: 1000 },
].map((p) => ({ ...p, cv: p.sigma / p.ve, pNegativo: normalCdf(0, p.ve, p.sigma) }));

/** Ilustrativo: igual desviación estándar, distinto valor esperado. */
export const mismaSigma = [
	{ label: 'El proyecto del ejemplo', ve: distribucion.ve, sigma: distribucion.sigma },
	{ label: 'Un proyecto que espera el doble', ve: 2 * distribucion.ve, sigma: distribucion.sigma },
].map((p) => ({ ...p, cv: p.sigma / p.ve }));

// ---------------------------------------------------------------------------
// Ajuste a la tasa de descuento: curva de indiferencia del mercado
// ---------------------------------------------------------------------------

export const curvaIndiferencia = (() => {
	const libre = 0.05;
	// Puntos tal como aparecen en el gráfico del libro (riesgo medido por el coeficiente de variación).
	const puntos = [
		{ id: 'B', cv: 0.6, tasa: 0.08 },
		{ id: 'C', cv: 1.0, tasa: 0.1 },
		{ id: 'D', cv: 1.4, tasa: 0.12 },
	];
	// La curva del libro es una recta: tasa = libre + pendiente · v
	const pendiente = (puntos[2].tasa - puntos[0].tasa) / (puntos[2].cv - puntos[0].cv);
	const tasa = (cv: number) => libre + pendiente * cv;
	return {
		libre,
		pendiente,
		tasa,
		puntos: puntos.map((p) => ({ ...p, prima: p.tasa - libre, enRecta: tasa(p.cv) })),
	};
})();

// ---------------------------------------------------------------------------
// Árbol de decisión: lanzamiento regional o nacional de un producto
// ---------------------------------------------------------------------------

const demanda = (alta: number, media: number, baja: number, vans: [number, number, number]) =>
	[
		{ label: 'Demanda alta', p: alta, hijo: { tipo: 'final', van: vans[0] } as Nodo },
		{ label: 'Demanda media', p: media, hijo: { tipo: 'final', van: vans[1] } as Nodo },
		{ label: 'Demanda baja', p: baja, hijo: { tipo: 'final', van: vans[2] } as Nodo },
	];

export const arbol: Nodo = {
	tipo: 'decision',
	id: '1',
	ramas: [
		{
			label: 'Introducción\nregional',
			hijo: {
				tipo: 'azar',
				id: 'A',
				ramas: [
					{
						label: 'Demanda alta',
						p: 0.7,
						hijo: {
							tipo: 'decision',
							id: '2',
							ramas: [
								{
									label: 'Ampliar al\námbito nacional',
									hijo: { tipo: 'azar', id: 'C', ramas: demanda(0.6, 0.1, 0.3, [4000, 1000, -2000]) },
								},
								{
									label: 'Continuar en el\námbito regional',
									hijo: { tipo: 'azar', id: 'D', ramas: demanda(0.6, 0.1, 0.3, [2000, 1500, 1000]) },
								},
							],
						},
					},
					{ label: 'Demanda media', p: 0.1, hijo: { tipo: 'final', van: 2000 } },
					{ label: 'Demanda baja', p: 0.2, hijo: { tipo: 'final', van: 1000 } },
				],
			},
		},
		{
			label: 'Introducción\nnacional',
			hijo: { tipo: 'azar', id: 'B', ramas: demanda(0.5, 0.2, 0.3, [5000, 100, -3000]) },
		},
	],
};

export const arbolResuelto = (() => {
	const r = resolverArbol(arbol);
	const ve = (id: string) => nodoPorId(r, id)!.valor;
	/** Detalle del cálculo de un nodo de azar: probabilidad × VAN de cada rama. */
	const detalle = (id: string) =>
		nodoPorId(r, id)!.ramas.map((x) => ({ label: x.label, p: x.p!, van: x.hijo.valor, producto: x.p! * x.hijo.valor }));
	const n2 = nodoPorId(r, '2')!;
	// Dispersión de las dos alternativas de la decisión 2 (no está en el libro).
	const riesgo = (id: string) => estadistica(detalle(id).map((x) => ({ p: x.p, a: x.van })));
	return {
		riesgoC: riesgo('C'),
		riesgoD: riesgo('D'),
		raiz: r,
		C: ve('C'),
		D: ve('D'),
		decision2: n2.valor,
		eligeEn2: n2.ramas[n2.elegida!].label.replace('\n', ' '),
		A: ve('A'),
		B: ve('B'),
		decision1: r.valor,
		eligeEn1: r.ramas[r.elegida!].label.replace('\n', ' '),
		detalle,
		libro: { C: 1900, D: 1650, A: 1730, B: 1620 },
	};
})();
