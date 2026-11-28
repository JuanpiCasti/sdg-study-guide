/** Fórmulas del capítulo 17 (Análisis de riesgo). Ids con prefijo c17-. */
import type { FormulaDef } from './types';

const ME = '/riesgo/analisis-de-riesgo/medicion/';
const MT = '/riesgo/analisis-de-riesgo/metodos/';

const G_ME = 'Medición del riesgo';
const G_MT = 'Métodos para incorporar el riesgo';

const Ax = { s: 'A_x', d: 'flujo de caja (o resultado) de la posibilidad x' };
const Px = { s: 'P_x', d: 'probabilidad de ocurrencia de la posibilidad x' };
const n = { s: 'n', d: 'número de posibilidades consideradas' };

export const formulas: FormulaDef[] = [
	// ---------- Medición del riesgo ----------
	{
		id: 'c17-valor-esperado',
		nombre: 'Valor esperado de una distribución de probabilidades',
		tex: '\\bar{A} = \\sum_{x=1}^{n} A_x \\, P_x',
		variables: [{ s: '\\bar{A}', d: 'valor esperado (promedio ponderado por las probabilidades)' }, Ax, Px, n],
		regla: 'Las probabilidades suman 1. Ante igual riesgo, se prefiere el proyecto de mayor valor esperado.',
		tema: ME,
		grupo: G_ME,
	},
	{
		id: 'c17-desviacion-estandar',
		nombre: 'Desviación estándar',
		tex: '\\sigma = \\sqrt{\\sum_{x=1}^{n} \\left(A_x - \\bar{A}\\right)^{2} P_x}',
		variables: [
			{ s: '\\sigma', d: 'desviación estándar: dispersión absoluta de los resultados' },
			{ s: '\\sigma^{2}', d: 'varianza (lo que está bajo la raíz)' },
			{ s: '\\bar{A}', d: 'valor esperado de la distribución' },
			Ax,
			Px,
		],
		regla: 'A mayor desviación estándar, mayor dispersión y mayor riesgo. No sirve sola para comparar proyectos de distinto valor esperado.',
		tema: ME,
		grupo: G_ME,
	},
	{
		id: 'c17-coeficiente-variacion',
		nombre: 'Coeficiente de variación',
		tex: 'v = \\dfrac{\\sigma}{\\bar{A}}',
		variables: [
			{ s: 'v', d: 'coeficiente de variación: dispersión relativa, riesgo por unidad de valor esperado' },
			{ s: '\\sigma', d: 'desviación estándar' },
			{ s: '\\bar{A}', d: 'valor esperado' },
		],
		regla: 'A mayor coeficiente de variación, mayor riesgo relativo.',
		tema: ME,
		grupo: G_ME,
	},
	// ---------- Métodos para incorporar el riesgo ----------
	{
		id: 'c17-van-tasa-ajustada',
		nombre: 'VAN con tasa ajustada por riesgo',
		tex: 'VAN = \\sum_{t=1}^{n} \\frac{BN_t}{(1+f)^{t}} - I_0',
		variables: [
			{ s: 'BN_t', d: 'beneficio neto del período t' },
			{ s: 'f', d: 'tasa de descuento ajustada por riesgo' },
			{ s: 'I_0', d: 'inversión inicial' },
			{ s: 'n', d: 'horizonte de evaluación, en períodos' },
		],
		regla: 'El riesgo se castiga solo en la tasa; los flujos no se ajustan.',
		tema: MT,
		grupo: G_MT,
	},
	{
		id: 'c17-tasa-ajustada',
		nombre: 'Tasa de descuento ajustada por riesgo',
		tex: 'f = i + p',
		variables: [
			{ s: 'f', d: 'tasa ajustada por riesgo' },
			{ s: 'i', d: 'tasa libre de riesgo' },
			{ s: 'p', d: 'prima por riesgo que exige el inversionista para compensar retornos inciertos' },
		],
		regla: 'A mayor riesgo, mayor prima y mayor tasa.',
		tema: MT,
		grupo: G_MT,
	},
	{
		id: 'c17-ve-van',
		nombre: 'Valor esperado del VAN en un nodo de azar',
		tex: 'VE(VAN) = \\sum_{k} P_k \\cdot VAN_k',
		variables: [
			{ s: 'P_k', d: 'probabilidad de la rama k que sale del nodo de azar' },
			{ s: 'VAN_k', d: 'VAN de la rama k (o valor esperado del nodo al que lleva)' },
		],
		regla: 'El árbol se resuelve de derecha a izquierda: valor esperado en cada nodo de azar y, en cada nodo de decisión, la rama de mayor valor esperado.',
		tema: MT,
		grupo: G_MT,
	},
];
