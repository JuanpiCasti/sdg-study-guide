/** Fórmulas del capítulo 19 (Preparación y evaluación social de proyectos). Ids con prefijo c19-. */
import type { FormulaDef } from './types';

const FS = '/evaluacion-social/preparacion-y-evaluacion-social/del-flujo-privado-al-social/';
const AP = '/evaluacion-social/preparacion-y-evaluacion-social/aplicacion/';

const G_FS = 'Del flujo privado al social';
const G_AP = 'Beneficios privados y sociales';

const Pm = { s: 'P_m', d: 'precio de mercado (el que paga o recibe el inversionista privado)' };
const a = { s: 'a', d: 'arancel a la importación, como proporción del precio' };
const d = { s: 'd', d: 'ajuste por el precio social de la divisa: el factor de ajuste es 1 + d' };
const P0 = { s: 'P_0', d: 'precio medio de la energía sin proyecto ($ por kW/mes)' };
const Q0 = { s: 'Q_0', d: 'consumo de energía por familia sin proyecto (kW/mes)' };
const F0 = { s: 'F_0', d: 'número de familias (unidades atendidas)' };

export const formulas: FormulaDef[] = [
	// ---------- Del flujo privado al social ----------
	{
		id: 'c19-beneficio-co2',
		nombre: 'Beneficio social por menor contaminación',
		tex: 'B_{CO_2} = (U \\cdot f \\cdot d_v)\\cdot e \\cdot p_{CO_2}',
		variables: [
			{ s: 'U', d: 'usuarios que dejan el automóvil para usar el proyecto' },
			{ s: 'f', d: 'viajes por usuario en el año' },
			{ s: 'd_v', d: 'distancia promedio de cada viaje (km)' },
			{ s: 'U \\cdot f \\cdot d_v', d: 'kilómetros que se transfieren del automóvil al proyecto' },
			{ s: 'e', d: 'emisión por kilómetro de un vehículo (0,17 kg de CO₂, es decir, 0,00017 t)' },
			{ s: 'p_{CO_2}', d: 'valor del derecho de emisión ($ por tonelada de CO₂)' },
		],
		regla: 'Es un beneficio que el privado no cobra, pero que la evaluación social incorpora.',
		tema: FS,
		grupo: G_FS,
	},
	{
		id: 'c19-precio-social',
		nombre: 'Precio social con un factor de ajuste',
		tex: 'P_s = FA \\cdot P_m',
		variables: [
			{ s: 'P_s', d: 'precio social (o sombra) del factor' },
			Pm,
			{
				s: 'FA',
				d: 'factor de ajuste que publica la autoridad: en Chile, 0,98 para la mano de obra calificada, 0,68 para la semicalificada, 0,62 para la no calificada y 1,01 para la divisa',
			},
		],
		regla: 'Un factor menor que 1 indica que usar el recurso le cuesta a la sociedad menos de lo que paga el privado (por ejemplo, mano de obra con desempleo).',
		tema: FS,
		grupo: G_FS,
	},
	{
		id: 'c19-precio-social-importado',
		nombre: 'Precio social de un bien importado',
		tex: 'P_s = P_m\\,(1 - a)\\,(1 + d)',
		variables: [
			{ s: 'P_s', d: 'precio social del bien' },
			{ s: 'P_m', d: 'precio de mercado, sin IVA' },
			a,
			d,
		],
		regla: 'El IVA y el arancel son transferencias al Estado y se descuentan; la divisa se valora a su precio social.',
		tema: FS,
		grupo: G_FS,
	},
	{
		id: 'c19-costo-social-mixto',
		nombre: 'Costo social con insumos nacionales e importados',
		tex: 'C_s = \\alpha\\,C + (1 - \\alpha)\\,C\\,(1 - a)\\,(1 + d)',
		variables: [
			{ s: 'C_s', d: 'costo social del ítem' },
			{ s: 'C', d: 'costo privado (de mercado)' },
			{ s: '\\alpha', d: 'proporción del costo que corresponde a insumos nacionales' },
			a,
			d,
		],
		tema: FS,
		grupo: G_FS,
	},
	{
		id: 'c19-van-social',
		nombre: 'VAN social',
		tex: 'VAN_s = \\sum_{t=1}^{n} \\frac{BS_t - CS_t}{(1+r_s)^{t}} - I_0^{s}',
		variables: [
			{ s: 'BS_t', d: 'beneficios sociales del período t, a precios sociales y con las externalidades que se pudieron cuantificar' },
			{ s: 'CS_t', d: 'costos sociales del período t, sin impuestos, subsidios ni depreciación' },
			{ s: 'I_0^{s}', d: 'inversión inicial a precios sociales' },
			{ s: 'r_s', d: 'tasa social de descuento' },
			{ s: 'n', d: 'horizonte de evaluación (el mismo que en la evaluación privada)' },
		],
		regla: 'Se acepta si VANₛ ≥ 0. La TIR social es la tasa que anula este VAN.',
		tema: FS,
		grupo: G_FS,
	},
	{
		id: 'c19-subsidio',
		nombre: 'Subsidio mínimo y criterio para otorgarlo',
		tex: 'S_{\\min} = -VAN_p \\qquad \\text{se justifica si } VAN_s > S_{\\min}',
		variables: [
			{ s: 'VAN_p', d: 'VAN privado (negativo), calculado a la tasa del inversionista' },
			{ s: 'S_{\\min}', d: 'subsidio mínimo, en valor actual, para que el privado llegue a un VAN igual a cero' },
			{ s: 'VAN_s', d: 'VAN social del proyecto' },
		],
		regla: 'El subsidio no es la inversión social: es el aporte del Estado para que el privado ejecute el proyecto.',
		tema: FS,
		grupo: G_FS,
	},

	// ---------- Beneficios privados y sociales (aplicación) ----------
	{
		id: 'c19-precio-medio-sin-proyecto',
		nombre: 'Precio medio de la energía sin proyecto',
		tex: 'P_0 = \\frac{G_0}{Q_0} = \\frac{\\sum_i q_i\\,p_i}{\\sum_i q_i\\,k_i}',
		variables: [
			P0,
			{ s: 'G_0', d: 'gasto mensual de una familia en energéticos sustitutos ($/mes)' },
			Q0,
			{ s: 'q_i', d: 'cantidad mensual del sustituto i (velas, cargas de batería, pilas, litros de parafina)' },
			{ s: 'p_i', d: 'precio unitario del sustituto i' },
			{ s: 'k_i', d: 'factor de conversión a kW de una unidad del sustituto i' },
		],
		tema: AP,
		grupo: G_AP,
	},
	{
		id: 'c19-beneficio-privado',
		nombre: 'Beneficio privado (ingreso por tarifa)',
		tex: 'BP = G_1 \\times F_0',
		variables: [
			{ s: 'BP', d: 'beneficio total privado del período' },
			{ s: 'G_1', d: 'cargo fijo mensual por familia: tarifa por kW por el consumo con proyecto' },
			F0,
		],
		tema: AP,
		grupo: G_AP,
	},
	{
		id: 'c19-beneficio-ahorro',
		nombre: 'Beneficio por ahorro (liberación) de recursos',
		tex: 'B_A = P_0 \\cdot Q_0 \\cdot F_0',
		variables: [P0, Q0, F0],
		regla: 'Es lo que la comunidad gastaba en sustitutos y deja de gastar: el área bajo el precio sin proyecto hasta el consumo actual.',
		tema: AP,
		grupo: G_AP,
	},
	{
		id: 'c19-beneficio-mayor-consumo',
		nombre: 'Beneficio por mayor consumo',
		tex: 'B_{MC} = P_1\\,\\Delta Q + \\tfrac{1}{2}\\,\\Delta Q\\,(P_0 - P_1), \\qquad \\Delta Q = F_0\\,(Q_1 - Q_0)',
		variables: [
			{ s: 'P_1', d: 'precio con proyecto (la tarifa por kW)' },
			P0,
			{ s: 'Q_1', d: 'consumo por familia con proyecto (kW/mes)' },
			Q0,
			F0,
			{ s: '\\Delta Q', d: 'aumento del consumo de la comunidad' },
		],
		regla: 'Rectángulo al precio con proyecto más el triángulo bajo la curva de demanda entre los dos consumos.',
		tema: AP,
		grupo: G_AP,
	},
	{
		id: 'c19-beneficio-social-bruto',
		nombre: 'Beneficio bruto social directo',
		tex: 'BBS = B_A + B_{MC}',
		variables: [
			{ s: 'BBS', d: 'beneficio bruto social directo del proyecto' },
			{ s: 'B_A', d: 'beneficio por ahorro de recursos' },
			{ s: 'B_{MC}', d: 'beneficio por mayor consumo' },
		],
		tema: AP,
		grupo: G_AP,
	},
];
