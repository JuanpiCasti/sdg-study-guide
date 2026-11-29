/** Fórmulas de los complementos de la cursada (bloque entorno). Ids con prefijo cu-en-. */
import type { FormulaDef } from './types';

const EI = '/cursada/empresa-e-inversion/';
const EM = '/cursada/entorno-y-mercado/';

const GE = 'Empresa e inversión';
const GM = 'Mercado y precios';

export const formulas: FormulaDef[] = [
	// ---------- Empresa e inversión ----------
	{
		id: 'cu-en-ciclo-operativo',
		nombre: 'Ciclo operativo y ciclo de caja',
		tex: '\\begin{aligned} \\text{Ciclo operativo} &= d_{\\text{stock}} + d_{\\text{cobro}} \\\\ \\text{Ciclo de caja} &= d_{\\text{stock}} + d_{\\text{cobro}} - d_{\\text{pago}} \\end{aligned}',
		variables: [
			{ s: 'd_{\\text{stock}}', d: 'días que la mercadería o los insumos quedan en inventario, desde que ingresan hasta que se vende' },
			{ s: 'd_{\\text{cobro}}', d: 'días de crédito a los clientes, desde la venta hasta la cobranza' },
			{ s: 'd_{\\text{pago}}', d: 'días de crédito de los proveedores, desde que ingresan los bienes hasta que se pagan' },
		],
		regla: 'El ciclo de caja son los días que la empresa tiene que financiar con capital de trabajo. Cuanto más largo, más inversión en capital de trabajo.',
		tema: EI,
		grupo: GE,
	},
	{
		id: 'cu-en-margen-rotacion',
		nombre: 'Rendimiento operativo: margen por rotación',
		tex: '\\dfrac{U}{A} = \\dfrac{U}{V} \\times \\dfrac{V}{A}',
		variables: [
			{ s: 'U', d: 'utilidad operativa del período' },
			{ s: 'V', d: 'ventas del período' },
			{ s: 'A', d: 'activos invertidos en la operación' },
			{ s: 'U / V', d: 'margen sobre ventas' },
			{ s: 'V / A', d: 'rotación de los activos: cuántas veces se venden los activos en el período' },
		],
		regla: 'El mismo rendimiento se logra con margen alto y rotación baja o con margen bajo y rotación alta.',
		tema: EI,
		grupo: GE,
	},

	// ---------- Mercado y precios ----------
	{
		id: 'cu-en-tamano-oferta',
		nombre: 'Tamaño del mercado por el lado de la oferta',
		tex: 'T_o = P + (I - E) + (I_i - I_f)',
		variables: [
			{ s: 'T_o', d: 'tamaño del mercado (unidades disponibles para el consumo en el período)' },
			{ s: 'P', d: 'producción local' },
			{ s: 'I,\\ E', d: 'importaciones y exportaciones' },
			{ s: 'I_i,\\ I_f', d: 'inventario inicial y final del período' },
		],
		regla: 'Es el consumo aparente: lo que se produce, más lo que entra del exterior neto de lo que sale, más lo que se saca de los inventarios.',
		tema: EM,
		grupo: GM,
	},
	{
		id: 'cu-en-tamano-demanda',
		nombre: 'Tamaño del mercado por el lado de la demanda',
		tex: 'T_d = n \\cdot p \\cdot q \\qquad q = f \\cdot a',
		variables: [
			{ s: 'T_d', d: 'tamaño del mercado en valor (pesos por período)' },
			{ s: 'n', d: 'penetración: número de consumidores' },
			{ s: 'p', d: 'precio promedio pagado' },
			{ s: 'q', d: 'unidades que compra cada consumidor en el período' },
			{ s: 'f', d: 'frecuencia: cantidad de compras en el período' },
			{ s: 'a', d: 'unidades promedio por compra' },
		],
		tema: EM,
		grupo: GM,
	},
	{
		id: 'cu-en-precios-referencia',
		nombre: 'Precio mínimo y precio técnico',
		tex: '\\begin{aligned} P_{\\min} &= CV_u \\\\ P_{\\text{téc}} &= CT_u = CV_u + \\dfrac{CF}{Q} \\end{aligned}',
		variables: [
			{ s: 'CV_u', d: 'costo variable unitario' },
			{ s: 'CF', d: 'costos fijos del período' },
			{ s: 'Q', d: 'unidades vendidas en el período' },
			{ s: 'CT_u', d: 'costo total unitario' },
		],
		regla: 'Por debajo del mínimo cada venta agrega pérdida. Al precio técnico el beneficio es nulo. El costo pone el piso; el mercado, el techo.',
		tema: EM,
		grupo: GM,
	},
	{
		id: 'cu-en-precio-objetivo',
		nombre: 'Precio objetivo (fijación por ROI)',
		tex: '\\begin{aligned} P_{\\text{obj}} &= CT_u + \\dfrac{r \\cdot I}{Q} \\\\ m &= \\dfrac{P_{\\text{obj}}}{CT_u} - 1 \\end{aligned}',
		variables: [
			{ s: 'r', d: 'rentabilidad buscada sobre la inversión en el período (ROI)' },
			{ s: 'I', d: 'inversión o capital invertido' },
			{ s: 'Q', d: 'unidades vendidas en el período' },
			{ s: 'm', d: 'markup sobre el costo total unitario que equivale a ese precio' },
		],
		regla: 'Se suma a los costos la ganancia que da el ROI buscado y se reparte entre las unidades. Supone que se vende la cantidad Q a ese precio.',
		tema: EM,
		grupo: GM,
	},
];
