/** Fórmulas del capítulo 18 (Análisis de sensibilidad). Ids con prefijo c18-. */
import type { FormulaDef } from './types';

const UN = '/riesgo/analisis-de-sensibilidad/';

const G = 'Sensibilidad del VAN';

const i = { s: 'i', d: 'tasa de descuento (costo de capital)' };
const t = { s: 't', d: 'período (1, 2, …, n)' };

export const formulas: FormulaDef[] = [
	{
		id: 'c18-van-cero',
		nombre: 'Condición de VAN igual a cero',
		tex: '0 = \\sum_{t=1}^{n} \\frac{Y_t}{(1+i)^{t}} - \\sum_{t=1}^{n} \\frac{E_t}{(1+i)^{t}} - I_0',
		variables: [
			{ s: 'Y_t', d: 'ingresos del período t' },
			{ s: 'E_t', d: 'egresos del período t' },
			{ s: 'I_0', d: 'inversión inicial' },
			i,
			t,
		],
		regla: 'Se despeja la variable que se sensibiliza: su valor límite es el que deja el VAN en cero.',
		tema: UN,
		grupo: G,
	},
	{
		id: 'c18-van-desagregado',
		nombre: 'VAN = 0 desagregado por componentes del flujo',
		tex:
			'\\begin{aligned} 0 = {} & \\left( \\sum_{t=1}^{n} \\frac{p\\,q}{(1+i)^{t}} - \\sum_{t=1}^{n} \\frac{cv\\,q}{(1+i)^{t}} - \\sum_{t=1}^{n} \\frac{C_f}{(1+i)^{t}} - \\sum_{t=1}^{n} \\frac{Dep}{(1+i)^{t}} + \\frac{V_{eq} - VL}{(1+i)^{j}} \\right)(1 - K) \\\\ & + \\sum_{t=1}^{n} \\frac{Dep}{(1+i)^{t}} + \\frac{VL}{(1+i)^{j}} - I_0 - \\frac{I_j}{(1+i)^{j}} - I_{CT} + \\frac{I_{CT}}{(1+i)^{n}} + \\frac{VD}{(1+i)^{n}} \\end{aligned}',
		variables: [
			{ s: 'p', d: 'precio unitario de venta' },
			{ s: 'q', d: 'unidades producidas y vendidas por período' },
			{ s: 'cv', d: 'costo variable unitario' },
			{ s: 'C_f', d: 'costo fijo del período' },
			{ s: 'Dep', d: 'depreciación del período (se resta para calcular el impuesto y se vuelve a sumar porque no es egreso de caja)' },
			{ s: 'V_{eq},\\ VL', d: 'precio de venta y valor libro del activo que se reemplaza en el año j' },
			{ s: 'I_j', d: 'inversión en la reposición del activo, en el año j' },
			{ s: 'K', d: 'tasa de impuesto a las utilidades' },
			{ s: 'I_0', d: 'inversión en capital fijo, en el momento cero' },
			{ s: 'I_{CT}', d: 'inversión en capital de trabajo (se recupera al final)' },
			{ s: 'VD', d: 'valor de desecho del proyecto' },
			{ s: 'n', d: 'horizonte de evaluación' },
			i,
		],
		regla: 'Lo que está entre paréntesis es la utilidad antes de impuesto, en valor actual.',
		tema: UN,
		grupo: G,
	},
	{
		id: 'c18-variacion-limite',
		nombre: 'Variación hasta el valor límite',
		tex: '\\Delta\\% = \\frac{x^{*} - x_0}{x_0}',
		variables: [
			{ s: 'x^{*}', d: 'valor límite de la variable: el que hace VAN = 0' },
			{ s: 'x_0', d: 'valor de la variable en el caso base' },
		],
		regla: 'Cuanto menor es la variación en valor absoluto, más sensible es el proyecto a esa variable.',
		tema: UN,
		grupo: G,
	},
];
