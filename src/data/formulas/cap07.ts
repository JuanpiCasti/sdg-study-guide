/** Fórmulas del capítulo 7 (Antecedentes económicos del estudio técnico). Ids con prefijo c07-. */
import type { FormulaDef } from './types';

const BASE = '/costos-y-estudio-tecnico/estudio-tecnico/';
const EQ = '/costos-y-estudio-tecnico/estudio-tecnico/equipos-y-obras-fisicas/';
const OP = '/costos-y-estudio-tecnico/estudio-tecnico/personal-materiales-e-insumos/';
const AT = '/costos-y-estudio-tecnico/estudio-tecnico/alternativas-tecnologicas/';

const G_ESC = 'Economías de escala';
const G_BAL = 'Balances del estudio técnico';
const G_TEC = 'Alternativas tecnológicas';

const C12 = { s: 'C_1,\\ C_2', d: 'capacidad de la planta de referencia y de la planta que se estudia' };

export const formulas: FormulaDef[] = [
	// ---------- Economías de escala ----------
	{
		id: 'c07-escala-costo-unitario',
		nombre: 'Costo unitario de operación según la capacidad',
		tex: '\\frac{P_2}{P_1} = \\left(\\frac{C_2}{C_1}\\right)^{-a}',
		variables: [
			{ s: 'P_1,\\ P_2', d: 'costo unitario de operación con cada capacidad' },
			C12,
			{ s: 'a', d: 'factor de volumen del costo de operación' },
		],
		regla: 'Con a > 0, más capacidad implica menor costo por unidad producida.',
		tema: BASE,
		grupo: G_ESC,
	},
	{
		id: 'c07-escala-costo-equipo',
		nombre: 'Costo de los equipos por unidad de capacidad',
		tex: '\\frac{Q_2}{Q_1} = \\left(\\frac{C_2}{C_1}\\right)^{-b}',
		variables: [
			{ s: 'Q_1,\\ Q_2', d: 'costo de los equipos dividido por la capacidad que dan' },
			C12,
			{ s: 'b', d: 'factor de volumen del costo de los equipos' },
		],
		tema: BASE,
		grupo: G_ESC,
	},
	{
		id: 'c07-escala-inversion',
		nombre: 'Inversión total según la capacidad',
		tex: '\\frac{I_2}{I_1} = \\left(\\frac{C_2}{C_1}\\right)^{f} \\quad\\Longrightarrow\\quad I_2 = I_1\\left(\\frac{C_2}{C_1}\\right)^{f}',
		variables: [
			{ s: 'I_1', d: 'inversión conocida para la capacidad C₁' },
			{ s: 'I_2', d: 'inversión estimada para la capacidad C₂' },
			C12,
			{ s: 'f', d: 'factor de volumen (o de escala) de la industria; cuanto más cerca de 1, menores las economías de escala' },
		],
		regla: 'Con f = 0,5, duplicar la capacidad aumenta la inversión solo un 41,4% (2⁰·⁵ = 1,4142).',
		tema: BASE,
		grupo: G_ESC,
	},
	{
		id: 'c07-factor-volumen',
		nombre: 'Factor de volumen a partir de dos plantas conocidas',
		tex: 'f = \\frac{\\ln\\left(I_2 / I_1\\right)}{\\ln\\left(C_2 / C_1\\right)}',
		variables: [
			{ s: 'I_1,\\ I_2', d: 'inversiones de las dos plantas' },
			C12,
		],
		regla: 'Es la ecuación anterior despejada para f, tomando logaritmos.',
		tema: BASE,
		grupo: G_ESC,
	},

	// ---------- Balances ----------
	{
		id: 'c07-valor-desecho-comercial',
		nombre: 'Valor de desecho comercial de un activo',
		tex: 'VDC = (VM - VL)(1 - t_c) + VL',
		variables: [
			{ s: 'VM', d: 'valor de mercado del activo en el momento de venderlo' },
			{ s: 'VL', d: 'valor libro: valor de adquisición menos la depreciación acumulada a ese momento' },
			{ s: 't_c', d: 'tasa de impuesto a las utilidades' },
		],
		regla: 'Es lo que efectivamente entra a caja: la utilidad contable de la venta paga impuesto y el valor libro se recupera sin impuesto.',
		tema: EQ,
		grupo: G_BAL,
	},
	{
		id: 'c07-dotacion',
		nombre: 'Dotación necesaria de un cargo variable',
		tex: 'N_t = \\left\\lceil \\frac{D_t}{P} \\right\\rceil',
		variables: [
			{ s: 'N_t', d: 'puestos necesarios en el año t' },
			{ s: 'D_t', d: 'demanda proyectada que atiende ese cargo en el año t (clientes, cuentas, pedidos)' },
			{ s: 'P', d: 'productividad: capacidad máxima de atención por persona' },
			{ s: '\\lceil\\ \\rceil', d: 'redondeo al entero superior' },
		],
		regla: 'Los cargos fijos no dependen de la demanda; solo los variables se proyectan así.',
		tema: OP,
		grupo: G_BAL,
	},
	{
		id: 'c07-costo-directo',
		nombre: 'Costo directo variabilizado',
		tex: 'c = \\sum_{k} q_k\\, p_k \\qquad CD = c \\cdot Q',
		variables: [
			{ s: 'q_k', d: 'consumo del insumo k por unidad de producto' },
			{ s: 'p_k', d: 'precio del insumo k por su unidad de medida' },
			{ s: 'c', d: 'costo directo por unidad de producto' },
			{ s: 'Q', d: 'unidades producidas en el período' },
			{ s: 'CD', d: 'costo directo total del período' },
		],
		tema: OP,
		grupo: G_BAL,
	},

	// ---------- Alternativas tecnológicas ----------
	{
		id: 'c07-vac',
		nombre: 'Valor actual de costos de una alternativa',
		tex: 'VAC = I_0 + \\sum_{t=1}^{n} \\frac{C_t}{(1+i)^{t}}',
		variables: [
			{ s: 'I_0', d: 'inversión de la alternativa' },
			{ s: 'C_t', d: 'costo neto del período t, después del efecto tributario de los costos y la depreciación' },
			{ s: 'i', d: 'tasa de descuento (la misma con la que se evaluará el proyecto)' },
			{ s: 'n', d: 'horizonte de evaluación' },
		],
		regla: 'Con ingresos iguales, se elige la alternativa de menor VAC. Si los ingresos difieren, la de mayor VAN.',
		tema: AT,
		grupo: G_TEC,
	},
	{
		id: 'c07-costo-total-lineal',
		nombre: 'Costo total lineal de una tecnología',
		tex: 'CT(V) = CF + cv \\cdot V',
		variables: [
			{ s: 'CF', d: 'costo fijo: la ordenada en el origen' },
			{ s: 'cv', d: 'costo variable por unidad: la pendiente' },
			{ s: 'V', d: 'volumen de producción' },
		],
		tema: AT,
		grupo: G_TEC,
	},
	{
		id: 'c07-volumen-indiferencia',
		nombre: 'Volumen de indiferencia entre dos tecnologías',
		tex: 'V^{*} = \\frac{CF_j - CF_i}{cv_i - cv_j}',
		variables: [
			{ s: 'i', d: 'tecnología de menor costo fijo y mayor costo variable' },
			{ s: 'j', d: 'tecnología de mayor costo fijo y menor costo variable' },
			{ s: 'V^{*}', d: 'volumen en el que ambas tienen el mismo costo total' },
		],
		regla: 'Por debajo de V* conviene la tecnología i; por encima, la j.',
		tema: AT,
		grupo: G_TEC,
	},
];
