/** Fórmulas del capítulo 8 (La determinación del tamaño). Ids con prefijo c08-. */
import type { FormulaDef } from './types';

const OP = '/costos-y-estudio-tecnico/tamano/optimizacion/';
const DC = '/costos-y-estudio-tecnico/tamano/demanda-constante/';

const IX = '/costos-y-estudio-tecnico/tamano/';

const G_CAP = 'Capacidad, utilización y eficiencia';
const G_OPT = 'Optimización del tamaño';
const G_CTE = 'Tamaño con demanda constante';

const i = { s: 'i', d: 'tasa de descuento exigida al proyecto' };
const n = { s: 'n', d: 'horizonte de evaluación' };
const sumaFactores = { s: '\\textstyle\\sum_{t=1}^{n} \\frac{1}{(1+i)^{t}}', d: 'factor de valor actual de una anualidad de n períodos' };
const qo = { s: 'q_o', d: 'demanda fija y conocida que hay que atender' };
const p = { s: 'p', d: 'precio unitario' };
const IT = { s: 'I(T_o)', d: 'inversión necesaria para el tamaño T_o' };
const CoT = { s: 'C_o(T_o)', d: 'costo de operación anual del tamaño T_o' };

export const formulas: FormulaDef[] = [
	// ---------- Capacidad (complemento de la cursada) ----------
	{
		id: 'c08-utilizacion',
		nombre: 'Tasa de utilización',
		tex: '\\text{Utilización} = \\dfrac{\\text{producción real}}{\\text{capacidad diseñada}} \\times 100\\%',
		variables: [
			{ s: '\\text{producción real}', d: 'unidades efectivamente producidas en el período' },
			{ s: '\\text{capacidad diseñada}', d: 'producción máxima teórica para la que se diseñó la instalación, en la misma unidad de tiempo' },
		],
		regla: 'Lo que falta para llegar al 100% es la capacidad ociosa, en proporción de la diseñada.',
		tema: IX,
		grupo: G_CAP,
	},
	{
		id: 'c08-eficiencia',
		nombre: 'Eficiencia',
		tex: '\\text{Eficiencia} = \\dfrac{\\text{producción real}}{\\text{capacidad efectiva}} \\times 100\\%',
		variables: [
			{ s: '\\text{producción real}', d: 'unidades efectivamente producidas en el período' },
			{ s: '\\text{capacidad efectiva}', d: 'producción que se espera alcanzar con las limitaciones operativas actuales (personal, equipos, mantenimiento); es menor que la diseñada' },
		],
		regla: 'Como la capacidad efectiva es menor que la diseñada, la eficiencia es siempre mayor o igual que la utilización.',
		tema: IX,
		grupo: G_CAP,
	},

	// ---------- Optimización ----------
	{
		id: 'c08-van-tamano',
		nombre: 'VAN en función del tamaño',
		tex: 'VAN(T) = \\sum_{t=1}^{n} \\frac{BN_t(T)}{(1+i)^{t}} - I(T)',
		variables: [
			{ s: 'T', d: 'tamaño (capacidad) de la planta' },
			{ s: 'BN_t(T)', d: 'beneficio neto del período t con ese tamaño' },
			{ s: 'I(T)', d: 'inversión necesaria para ese tamaño' },
			i,
			n,
		],
		regla: 'El tamaño óptimo es el de mayor VAN.',
		tema: OP,
		grupo: G_OPT,
	},
	{
		id: 'c08-condicion-optimo',
		nombre: 'Condición de tamaño óptimo (VAN marginal nulo)',
		tex: '\\frac{dVAN(T)}{dT} = \\sum_{t=1}^{n} \\frac{dBN_t(T)/dT}{(1+i)^{t}} - \\frac{dI(T)}{dT} = 0',
		variables: [
			{ s: 'dBN_t/dT', d: 'beneficio neto que agrega una unidad más de tamaño en el período t' },
			{ s: 'dI/dT', d: 'inversión que exige una unidad más de tamaño' },
		],
		regla: 'Para que sea un máximo, la segunda derivada tiene que ser negativa. Sirve cuando el tamaño varía de forma continua (un oleoducto, por ejemplo).',
		tema: OP,
		grupo: G_OPT,
	},
	{
		id: 'c08-van-incremental',
		nombre: 'VAN incremental de un aumento de tamaño',
		tex: '\\Delta VAN = \\sum_{t=1}^{n} \\frac{BN_t(T_2) - BN_t(T_1)}{(1+i)^{t}} - \\left[I(T_2) - I(T_1)\\right] = VAN(T_2) - VAN(T_1)',
		variables: [
			{ s: 'T_1,\\ T_2', d: 'tamaño menor y tamaño mayor que se comparan' },
			i,
		],
		regla: 'Conviene crecer mientras el VAN incremental sea positivo. En el óptimo es cero.',
		tema: OP,
		grupo: G_OPT,
	},
	{
		id: 'c08-tir-marginal',
		nombre: 'TIR marginal del tamaño',
		tex: '\\sum_{t=1}^{n} \\frac{BN_t(T_2) - BN_t(T_1)}{(1+r_m)^{t}} - \\left[I(T_2) - I(T_1)\\right] = 0',
		variables: [
			{ s: 'r_m', d: 'TIR marginal: la tasa que anula el flujo diferencial entre los dos tamaños' },
			{ s: 'T_1,\\ T_2', d: 'tamaño menor y tamaño mayor' },
		],
		regla: 'Conviene aumentar el tamaño mientras r_m supere la tasa de corte del proyecto. En el óptimo, r_m = i.',
		tema: OP,
		grupo: G_OPT,
	},

	// ---------- Demanda constante ----------
	{
		id: 'c08-van-demanda-constante',
		nombre: 'VAN de un tamaño con demanda constante',
		tex: 'VAN(T_o) = \\sum_{t=1}^{n} \\frac{p\\,q_o - C_o(T_o)}{(1+i)^{t}} - I(T_o)',
		variables: [{ s: 'T_o', d: 'tamaño de planta que se evalúa' }, p, qo, CoT, IT, i, n],
		tema: DC,
		grupo: G_CTE,
	},
	{
		id: 'c08-caei',
		nombre: 'Costo anual equivalente de la inversión',
		tex: 'CAEI = \\frac{I(T_o)}{\\displaystyle\\sum_{t=1}^{n} \\frac{1}{(1+i)^{t}}}',
		variables: [IT, i, n],
		regla: 'Convierte la inversión en una cuota anual constante. Excel: =PAGO(tasa; n; −I).',
		tema: DC,
		grupo: G_CTE,
	},
	{
		id: 'c08-van-caei',
		nombre: 'VAN con la inversión anualizada',
		tex: 'VAN(T_o) = \\sum_{t=1}^{n} \\frac{p\\,q_o - C_o(T_o) - CAEI}{(1+i)^{t}}',
		variables: [p, qo, CoT, { s: 'CAEI', d: 'costo anual equivalente de la inversión' }, i, n],
		tema: DC,
		grupo: G_CTE,
	},
	{
		id: 'c08-van-costo-medio',
		nombre: 'VAN en función del costo medio',
		tex: 'VAN(T_o) = q_o\\left(p - \\frac{CT}{q_o}\\right) \\sum_{t=1}^{n} \\frac{1}{(1+i)^{t}} \\qquad CT = C_o(T_o) + CAEI',
		variables: [
			{ s: 'CT', d: 'costo total anual: el de operación más la inversión anualizada' },
			{ s: 'CT/q_o', d: 'costo medio por unidad' },
			qo,
			p,
			sumaFactores,
		],
		regla: 'Como q_o, p y el factor de anualidad son constantes, el VAN máximo corresponde al costo medio mínimo.',
		tema: DC,
		grupo: G_CTE,
	},
];
