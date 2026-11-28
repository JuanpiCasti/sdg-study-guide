/** Fórmulas del capítulo 6 (Estimación de costos). Ids con prefijo c06-. */
import type { FormulaDef } from './types';

const BASE = '/costos-y-estudio-tecnico/estimacion-de-costos/';
const DIF = BASE;
const FC = `${BASE}funciones-de-costos/`;
const CVU = `${BASE}punto-de-equilibrio/`;
const CI = `${BASE}costos-contables-e-iva/`;

const SUS = `${BASE}sustitucion-y-produccion/`;

const G_DIF = 'Costos relevantes';
const G_FC = 'Funciones de costos de corto plazo';
const G_CVU = 'Análisis costo-volumen-utilidad';
const G_CI = 'Costos contables e IVA';

const q = { s: 'q', d: 'cantidad producida y vendida en el período' };
const p = { s: 'p', d: 'precio unitario de venta' };
const v = { s: 'v', d: 'costo variable unitario (costo variable medio, CVMe)' };
const F = { s: 'F', d: 'costos fijos totales del período' };
const tImp = { s: 't', d: 'tasa de impuesto a las utilidades' };

export const formulas: FormulaDef[] = [
	// ---------- Costos diferenciales ----------
	{
		id: 'c06-precio-minimo',
		nombre: 'Precio mínimo de un pedido adicional',
		tex: 'p_{\\min} = \\dfrac{\\Delta CT}{q_{\\text{pedido}}}',
		variables: [
			{ s: '\\Delta CT', d: 'aumento del costo total que provoca el pedido: solo los costos que cambian al aceptarlo (variables diferenciales y, si los hubiera, aumentos de costos fijos)' },
			{ s: 'q_{\\text{pedido}}', d: 'unidades del pedido' },
			{ s: 'p_{\\min}', d: 'precio por unidad desde el cual el pedido mejora el resultado (antes de impuestos)' },
		],
		regla: 'Con capacidad ociosa y costos fijos que no cambian, el piso es el costo variable diferencial unitario. Cualquier precio mayor conviene.',
		tema: DIF,
		grupo: G_DIF,
	},
	{
		id: 'c06-flujo-diferencial',
		nombre: 'Flujo relevante (diferencial)',
		tex: '\\Delta F_t = F_t^{\\,\\text{con}} - F_t^{\\,\\text{sin}} \\qquad VAN(\\Delta F) = VAN^{\\text{con}} - VAN^{\\text{sin}}',
		variables: [
			{ s: 'F_t^{\\,\\text{con}}', d: 'flujo neto del período t de la empresa con el proyecto' },
			{ s: 'F_t^{\\,\\text{sin}}', d: 'flujo neto del período t de la situación base (sin el proyecto)' },
			{ s: '\\Delta F_t', d: 'flujo relevante del proyecto: solo lo que cambia entre ambas situaciones' },
		],
		regla: 'Los costos que son iguales con y sin proyecto se cancelan en la resta: no hace falta proyectarlos.',
		tema: DIF,
		grupo: G_DIF,
	},
	{
		id: 'c06-van-sustitucion',
		nombre: 'VAN de una sustitución de equipos',
		tex: 'VAN = -\\left(I_N - VV_A\\right) + \\sum_{t=1}^{n} \\frac{\\Delta F_t}{(1+i)^t} + \\frac{VR_N - VR_A}{(1+i)^n}',
		variables: [
			{ s: 'I_N', d: 'inversión en el equipo nuevo' },
			{ s: 'VV_A', d: 'lo que se obtiene hoy por liquidar el equipo antiguo (con su efecto tributario, si lo tiene)' },
			{ s: '\\Delta F_t', d: 'flujo diferencial del período t: ahorro de costos de operación y, si aumenta la capacidad, ingreso diferencial, después de impuestos' },
			{ s: 'VR_N,\\ VR_A', d: 'valores residuales del equipo nuevo y del antiguo al final del período de evaluación' },
			{ s: 'i', d: 'tasa exigida, según el riesgo de la decisión' },
			{ s: 'n', d: 'período de evaluación' },
		],
		regla: 'Conviene reemplazar si el VAN es positivo: el ahorro cubre la inversión adicional y remunera el capital a la tasa exigida. El valor residual que el equipo antiguo tendría al final se pierde al reemplazarlo, por eso se resta.',
		tema: SUS,
		grupo: G_DIF,
	},

	// ---------- Funciones de costos de corto plazo ----------
	{
		id: 'c06-costo-total',
		nombre: 'Costo total de corto plazo',
		tex: 'CT = CFT + CVT',
		variables: [
			{ s: 'CFT', d: 'costos fijos totales: no dependen del nivel de producción dentro de la capacidad dada' },
			{ s: 'CVT', d: 'costos variables totales: dependen del nivel de producción (cero si no se produce)' },
			{ s: 'CT', d: 'costo total del período' },
		],
		tema: FC,
		grupo: G_FC,
	},
	{
		id: 'c06-costos-medios',
		nombre: 'Costos medios (unitarios)',
		tex: 'CFMe = \\dfrac{CFT}{Q} \\qquad CVMe = \\dfrac{CVT}{Q} \\qquad CMeT = \\dfrac{CT}{Q} = CFMe + CVMe',
		variables: [
			{ s: 'Q', d: 'nivel de producción' },
			{ s: 'CFMe', d: 'costo fijo medio: baja siempre al aumentar Q' },
			{ s: 'CVMe', d: 'costo variable medio' },
			{ s: 'CMeT', d: 'costo medio total' },
		],
		regla: 'La distancia entre CMeT y CVMe es el costo fijo medio.',
		tema: FC,
		grupo: G_FC,
	},
	{
		id: 'c06-costo-marginal',
		nombre: 'Costo marginal',
		tex: 'CMg = \\dfrac{\\Delta CT}{\\Delta Q} = \\dfrac{\\Delta CVT}{\\Delta Q}',
		variables: [
			{ s: '\\Delta CT', d: 'variación del costo total' },
			{ s: '\\Delta Q', d: 'variación de la producción (una unidad, en la tabla del ejemplo)' },
		],
		regla: 'Como el CFT no cambia en el corto plazo, el costo marginal depende solo de los costos variables.',
		tema: FC,
		grupo: G_FC,
	},

	// ---------- Análisis costo-volumen-utilidad ----------
	{
		id: 'c06-utilidad',
		nombre: 'Utilidad en el análisis costo-volumen-utilidad',
		tex: 'R = pq - vq - F',
		variables: [{ s: 'R', d: 'utilidad (resultado) del período' }, p, q, v, F],
		tema: CVU,
		grupo: G_CVU,
	},
	{
		id: 'c06-margen-contribucion',
		nombre: 'Margen de contribución unitario',
		tex: 'MC = p - v',
		variables: [p, v, { s: 'MC', d: 'lo que aporta cada unidad vendida a cubrir los costos fijos y, después, a generar utilidad' }],
		tema: CVU,
		grupo: G_CVU,
	},
	{
		id: 'c06-equilibrio',
		nombre: 'Cantidad de equilibrio',
		tex: 'q^{*} = \\dfrac{F}{p - v}',
		variables: [{ s: 'q^{*}', d: 'cantidad que hace R = 0' }, F, { s: 'p - v', d: 'margen de contribución unitario' }],
		regla: 'Por encima de q* hay utilidad; por debajo, pérdida.',
		tema: CVU,
		grupo: G_CVU,
	},
	{
		id: 'c06-cantidad-utilidad',
		nombre: 'Cantidad para lograr una utilidad deseada',
		tex: 'q = \\dfrac{F + R}{p - v}',
		variables: [{ s: 'R', d: 'utilidad que se quiere obtener' }, F, p, v],
		regla: 'Se suma la utilidad buscada a los costos fijos y se aplica la fórmula del equilibrio.',
		tema: CVU,
		grupo: G_CVU,
	},
	{
		id: 'c06-apalancamiento',
		nombre: 'Apalancamiento operacional',
		tex: 'AO = \\dfrac{q\\,(p - v)}{q\\,(p - v) - F}',
		variables: [
			{ s: 'AO', d: 'cambio porcentual de la utilidad por cada 1% de cambio en la producción y las ventas' },
			{ s: 'q\\,(p - v)', d: 'contribución total al nivel q' },
			F,
		],
		regla: 'Tiende a infinito cerca del punto de equilibrio y baja hacia 1 a medida que el nivel de operación se aleja de él.',
		tema: CVU,
		grupo: G_CVU,
	},

	// ---------- Costos contables e IVA ----------
	{
		id: 'c06-flujo-depreciacion',
		nombre: 'Flujo de caja con depreciación',
		tex: 'F = \\underbrace{(I - C - D)(1 - t)}_{\\text{utilidad neta}} + D',
		variables: [
			{ s: 'I', d: 'ingresos del período' },
			{ s: 'C', d: 'costos desembolsables' },
			{ s: 'D', d: 'depreciación (gasto contable, no es salida de caja)' },
			tImp,
		],
		regla: 'La depreciación se resta para calcular el impuesto y se vuelve a sumar porque no es un egreso de caja.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'c06-valor-libro',
		nombre: 'Valor libro de un activo',
		tex: 'VL = \\text{valor de compra} - \\text{depreciación acumulada}',
		variables: [
			{ s: 'VL', d: 'valor no depreciado del activo: el costo que el fisco acepta restar al venderlo' },
		],
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'c06-venta-activo',
		nombre: 'Flujo por la venta de un activo',
		tex: 'F_{\\text{venta}} = \\underbrace{(VV - VL)(1 - t)}_{\\text{utilidad neta de la venta}} + VL = VV - t\\,(VV - VL)',
		variables: [{ s: 'VV', d: 'precio de venta del activo' }, { s: 'VL', d: 'valor libro al momento de la venta' }, tImp],
		regla: 'Solo la utilidad contable de la venta (VV − VL) paga impuesto; el valor libro se resta para el cálculo y se vuelve a sumar.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'c06-efecto-tributario-costo',
		nombre: 'Efecto de un cambio de costos en el flujo',
		tex: '\\Delta F = -\\,\\Delta C\\,(1 - t)',
		variables: [
			{ s: '\\Delta C', d: 'aumento de costos (negativo si es un ahorro)' },
			tImp,
			{ s: '\\Delta F', d: 'cambio en el flujo de caja del período' },
		],
		regla: 'Supone que la empresa tiene utilidades contables: un mayor costo ahorra impuesto por t·ΔC; un ahorro de costo paga más impuesto.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'c06-iva-recupero',
		nombre: 'Recuperación del IVA crédito de la inversión',
		tex: '\\text{IVA}_t = D_t - C_t \\qquad \\text{Rec}_t = \\min\\left(\\text{IVA}_t,\\ S_{t-1}\\right) \\qquad S_t = S_{t-1} - \\text{Rec}_t',
		variables: [
			{ s: 'D_t', d: 'IVA débito del período t (cobrado en las ventas)' },
			{ s: 'C_t', d: 'IVA crédito del período t (pagado en las compras)' },
			{ s: '\\text{IVA}_t', d: 'IVA neto que genera la operación en t' },
			{ s: 'S_t', d: 'saldo de IVA de la inversión aún no recuperado; S₀ es el IVA pagado al invertir' },
			{ s: '\\text{Rec}_t', d: 'IVA que se recupera en t: entra al flujo después de impuestos' },
		],
		regla: 'Lo que excede al recupero se paga al fisco. La cuenta de IVA suma cero, pero su valor actual es negativo: es el costo de financiar el IVA.',
		tema: CI,
		grupo: G_CI,
	},
];
