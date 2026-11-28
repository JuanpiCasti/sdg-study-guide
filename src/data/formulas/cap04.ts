/** Fórmulas del capítulo 4. Ids con prefijo c04-. */
import type { FormulaDef } from './types';

const EM = '/mercado/estudio-de-mercado/';
const G = 'Estudio de mercado';

const Pv = { s: 'P_v', d: 'precio de venta unitario' };
const Cu = { s: 'C_u', d: 'costo unitario total' };
const j = { s: 'j', d: 'margen sobre el precio de venta (fracción del precio)' };
const h = { s: 'h', d: 'margen sobre el costo (fracción del costo unitario)' };

export const formulas: FormulaDef[] = [
	{
		id: 'c04-markup-precio',
		nombre: 'Precio con margen sobre el precio (mark-up)',
		tex: 'P_v = j\\,P_v + C_u \\quad\\Longrightarrow\\quad P_v = \\dfrac{C_u}{1-j}',
		variables: [Pv, j, Cu],
		regla: 'El margen es un porcentaje del precio, que todavía no se conoce: por eso se despeja.',
		tema: EM,
		grupo: G,
	},
	{
		id: 'c04-markup-costo',
		nombre: 'Precio con margen sobre el costo (mark-up)',
		tex: 'P_v = C_u + C_u\\,h = C_u\\,(1+h)',
		variables: [Pv, Cu, h],
		tema: EM,
		grupo: G,
	},
	{
		id: 'c04-equivalencia-margenes',
		nombre: 'Equivalencia entre ambos márgenes',
		tex: 'h = \\dfrac{j}{1-j} \\qquad\\qquad j = \\dfrac{h}{1+h}',
		variables: [j, h],
		regla: 'Se obtiene igualando las dos expresiones del precio. Un mismo porcentaje da un precio mayor si se aplica sobre el precio.',
		tema: EM,
		grupo: G,
	},
	{
		id: 'c04-elasticidad-precio',
		nombre: 'Elasticidad-precio de la demanda',
		tex: '\\varepsilon_p = \\dfrac{\\Delta Q / Q}{\\Delta P / P}',
		variables: [
			{ s: '\\Delta Q / Q', d: 'cambio porcentual de la cantidad demandada' },
			{ s: '\\Delta P / P', d: 'cambio porcentual del precio' },
		],
		regla: 'Se mide con las demás variables de la demanda constantes. En los bienes normales es negativa: si sube el precio, baja la cantidad demandada.',
		tema: EM,
		grupo: G,
	},
];
