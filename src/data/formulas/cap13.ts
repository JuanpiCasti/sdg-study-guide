/** Fórmulas del capítulo 13 (Beneficios del proyecto). Ids con prefijo c13-. */
import type { FormulaDef } from './types';

const VD = '/estudio-financiero/beneficios/valores-de-desecho/';

const G_VD = 'Valores de desecho';

const Ij = { s: 'I_j', d: 'inversión en el activo j (valor de compra)' };
const nj = { s: 'n_j', d: 'años en que se deprecia el activo j (vida útil contable)' };
const dj = { s: 'd_j', d: 'años ya depreciados del activo j al calcular el valor de desecho' };
const i = { s: 'i', d: 'tasa exigida como costo de capital' };
const BCk = { s: '(B-C)_k', d: 'beneficio neto (flujo de caja) de un año normal k' };
const Depk = { s: 'Dep_k', d: 'depreciación del año k: aproxima la reinversión anual necesaria para mantener la capacidad productiva' };

export const formulas: FormulaDef[] = [
	{
		id: 'c13-valor-libro',
		nombre: 'Valor libro de un activo (depreciación lineal)',
		tex: 'VL_j = I_j - \\dfrac{I_j}{n_j}\\, d_j',
		variables: [
			Ij,
			nj,
			dj,
			{ s: '\\tfrac{I_j}{n_j}', d: 'depreciación anual' },
			{ s: 'VL_j', d: 'valor contable (valor libro) del activo j: compra menos depreciación acumulada' },
		],
		regla: 'Los terrenos no se deprecian: su valor libro es el de compra. Un activo totalmente depreciado tiene valor libro cero.',
		tema: VD,
		grupo: G_VD,
	},
	{
		id: 'c13-vd-contable',
		nombre: 'Valor de desecho contable',
		tex: 'VD = \\sum_{j=1}^{n}\\left(I_j - \\dfrac{I_j}{n_j}\\, d_j\\right)',
		variables: [Ij, nj, dj, { s: 'n', d: 'número de activos del proyecto' }],
		regla: 'Es la suma de los valores libro al final del horizonte. Conservador; para perfil y, a veces, prefactibilidad.',
		tema: VD,
		grupo: G_VD,
	},
	{
		id: 'c13-vd-comercial',
		nombre: 'Valor de desecho comercial (después de impuestos)',
		tex: 'VD_j = VC_j - t\\,\\left(VC_j - VL_j\\right)',
		variables: [
			{ s: 'VC_j', d: 'valor comercial: precio de venta esperado del activo j al final del horizonte' },
			{ s: 'VL_j', d: 'valor libro del activo j en ese momento' },
			{ s: 't', d: 'tasa de impuesto a las utilidades' },
		],
		regla: 'Equivale a sumar el valor libro a la utilidad neta de la venta. Si VC < VL, el impuesto es un ahorro y el valor de desecho supera al valor comercial.',
		tema: VD,
		grupo: G_VD,
	},
	{
		id: 'c13-vd-economico',
		nombre: 'Valor de desecho económico',
		tex: 'VD = \\sum_{t=1}^{n}\\dfrac{(B-C)_t}{(1+i)^{t}}',
		variables: [
			{ s: '(B-C)_t', d: 'beneficio neto (beneficio menos costo) del período t posterior al horizonte de evaluación' },
			i,
			{ s: 'n', d: 'períodos futuros que se valoran' },
		],
		regla: 'Obliga a estimar otra vez un valor de desecho al final de esos n períodos; por eso en la práctica se usa la perpetuidad.',
		tema: VD,
		grupo: G_VD,
	},
	{
		id: 'c13-vd-perpetuidad',
		nombre: 'Valor de desecho económico como perpetuidad',
		tex: 'VD = \\dfrac{(B-C)_k - Dep_k}{i}',
		variables: [BCk, Depk, i],
		regla: 'Es la utilidad neta de un año normal valorada como perpetuidad. No se suma la recuperación del capital de trabajo.',
		tema: VD,
		grupo: G_VD,
	},
	{
		id: 'c13-vd-gordon',
		nombre: 'Valor de desecho económico con crecimiento (modelo de Gordon)',
		tex: 'VD = \\dfrac{(B-C)_k - Dep_k}{i - g}',
		variables: [BCk, Depk, i, { s: 'g', d: 'tasa de crecimiento perpetuo del flujo (menor que i)' }],
		regla: 'Si el crecimiento exige más capacidad, conviene reemplazar la depreciación por la inversión anual equivalente de ese capex.',
		tema: VD,
		grupo: G_VD,
	},
];
