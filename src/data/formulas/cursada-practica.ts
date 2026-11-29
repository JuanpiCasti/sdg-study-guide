/** Fórmulas de los complementos de la cursada (bloque practica). Ids con prefijo cu-pr-. */
import type { FormulaDef } from './types';

const CI = '/cursada/caso-integral/';
const KT = '/cursada/capital-de-trabajo/';
const BC = '/cursada/business-case/';

const G_CI = 'Caso integral';
const G_KT = 'Capital de trabajo en la cursada';
const G_BC = 'Business case y unit economics';

export const formulas: FormulaDef[] = [
	// ---------- Caso integral ----------
	{
		id: 'cu-pr-precio-neto',
		nombre: 'Precio sin IVA',
		tex: 'P_{\\text{neto}} = \\dfrac{P_{\\text{con IVA}}}{1 + \\text{IVA}}',
		variables: [
			{ s: 'P_{\\text{con IVA}}', d: 'precio de lista con el IVA incluido' },
			{ s: '\\text{IVA}', d: 'alícuota del impuesto (0,21 en general; 0,105 en algunos bienes)' },
		],
		regla: 'El flujo se arma sin IVA. Lo mismo vale para una inversión informada con IVA incluido.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'cu-pr-merma',
		nombre: 'Cantidad a comprar con merma',
		tex: 'Q_{\\text{bruta}} = \\dfrac{Q_{\\text{neta}}}{1 - m} \\qquad \\text{o} \\qquad Q_{\\text{bruta}} = Q_{\\text{neta}}\\,(1 + m)',
		variables: [
			{ s: 'Q_{\\text{neta}}', d: 'cantidad que queda en el producto terminado' },
			{ s: 'm', d: 'merma o desperdicio' },
		],
		regla: 'La primera forma si se pierde el m% de lo que entra al proceso; la segunda si el enunciado pide comprar un m% más que lo necesario.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'cu-pr-costo-laboral',
		nombre: 'Costo laboral anual',
		tex: 'CL = S \\cdot 13 \\cdot (1 + cs)',
		variables: [
			{ s: 'S', d: 'sueldo bruto mensual' },
			{ s: '13', d: 'doce sueldos más el SAC (aguinaldo), que equivale a un sueldo más por año' },
			{ s: 'cs', d: 'cargas sociales a cargo del empleador, sobre sueldos y SAC' },
		],
		regla: 'Si el enunciado dice que las cargas ya están incluidas en el monto, no se vuelven a sumar.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'cu-pr-valor-interpolado',
		nombre: 'Valor de venta interpolado',
		tex: 'VV_n = VO - (VO - VV_N)\\,\\dfrac{n}{N}',
		variables: [
			{ s: 'VO', d: 'valor de origen del activo' },
			{ s: 'VV_N', d: 'valor de reventa informado al final de su vida útil (año N)' },
			{ s: 'n', d: 'año en que termina el horizonte de evaluación' },
		],
		regla: 'Con n = N/2 es el promedio simple entre el valor de compra y el de reventa.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'cu-pr-fin-horizonte',
		nombre: 'Activos al final del horizonte',
		tex: '\\underbrace{VV - t\\,(VV - VL)}_{\\text{si se vende}} \\qquad \\underbrace{t \\cdot VL}_{\\text{si no se vende}}',
		variables: [
			{ s: 'VV', d: 'valor de venta del activo' },
			{ s: 'VL', d: 'valor contable (libro) que queda sin depreciar' },
			{ s: 't', d: 'tasa del impuesto a las ganancias' },
		],
		regla: 'Convención de la cátedra: el valor contable de lo que no se vende se da de baja como gasto no desembolsable. El método contable del libro, en cambio, suma VL como beneficio no afecto.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'cu-pr-quebranto',
		nombre: 'Base imponible con quebranto trasladable',
		tex: 'BI_t = \\max\\left(0,\\; UAI_t - Q_{t-1}\\right) \\qquad Q_t = \\begin{cases} Q_{t-1} - UAI_t & \\text{si } UAI_t < 0 \\\\ Q_{t-1} - (UAI_t - BI_t) & \\text{si } UAI_t \\ge 0 \\end{cases}',
		variables: [
			{ s: 'UAI_t', d: 'utilidad antes de impuestos del año t' },
			{ s: 'Q_{t}', d: 'quebranto acumulado que todavía no se compensó al final del año t' },
			{ s: 'BI_t', d: 'base sobre la que se paga el impuesto del año t' },
		],
		regla: 'Si la empresa tiene otras utilidades en el año de la pérdida, en cambio, el impuesto negativo se toma como ahorro de ese mismo año.',
		tema: CI,
		grupo: G_CI,
	},
	{
		id: 'cu-pr-payback',
		nombre: 'Payback simple y descontado',
		tex: 'PR = (T - 1) + \\dfrac{\\lvert A_{T-1} \\rvert}{F_T}',
		variables: [
			{ s: 'A_{T-1}', d: 'flujo acumulado (negativo) al final del año anterior a la recuperación' },
			{ s: 'F_T', d: 'flujo del año T, el primero en que el acumulado se vuelve positivo' },
		],
		regla: 'En el descontado, A y F son los flujos actualizados a la tasa de corte. Siempre da más largo que el simple.',
		tema: CI,
		grupo: G_CI,
	},

	// ---------- Capital de trabajo ----------
	{
		id: 'cu-pr-kt-meses',
		nombre: 'Capital de trabajo como meses de costo',
		tex: 'KT_t = (1 + r)\\,\\dfrac{M}{12}\\,C_t \\qquad \\Delta KT_t = KT_{t+1} - KT_t \\;\\;\\text{en el momento } t',
		variables: [
			{ s: 'M', d: 'meses de costo que pide el enunciado' },
			{ s: 'C_t', d: 'costo anual del año t que indica el enunciado (variable, total desembolsable, etc.)' },
			{ s: 'r', d: 'recargo si se pide «un r% más» que esos meses (si no, r = 0)' },
		],
		regla: 'El KT del año 1 se invierte en el momento 0; cada aumento, un período antes de necesitarlo; el total se recupera al final.',
		tema: KT,
		grupo: G_KT,
	},
	{
		id: 'cu-pr-kt-incremental',
		nombre: 'Aumento del capital de trabajo actual con recupero parcial',
		tex: 'I_0 = a \\cdot KT_{\\text{actual}} \\qquad R_n = \\rho \\cdot I_0',
		variables: [
			{ s: 'KT_{\\text{actual}}', d: 'capital de trabajo que la empresa ya tiene' },
			{ s: 'a', d: 'aumento que requiere el proyecto (por ejemplo, 50%)' },
			{ s: '\\rho', d: 'fracción que se espera recuperar al final' },
		],
		regla: 'Solo el aumento es del proyecto: el KT actual no se invierte ni se recupera en este flujo.',
		tema: KT,
		grupo: G_KT,
	},
	{
		id: 'cu-pr-kt-mensual',
		nombre: 'Tabla mensual con condiciones comerciales',
		tex: 'Cobr_m = \\sum_{j} f_j\\,V_{m-j} \\qquad KT = \\max_m\\left(-\\sum_{\\tau=0}^{m} (Cobr_\\tau - Pag_\\tau)\\right)',
		variables: [
			{ s: 'f_j', d: 'fracción de la venta que se cobra j meses después (contado, 30, 60 días)' },
			{ s: 'V_{m-j}', d: 'venta devengada en el mes m − j' },
			{ s: 'Pag_\\tau', d: 'pagos del mes τ según el plazo de cada proveedor, sueldos a mes vencido, impuestos del mes siguiente' },
		],
		regla: 'Cobrar lo antes posible y pagar lo más tarde posible achica el KT; el stock comprado por adelantado lo agranda.',
		tema: KT,
		grupo: G_KT,
	},
	{
		id: 'cu-pr-kt-ratio',
		nombre: 'Capital de trabajo de los años siguientes',
		tex: 'KT_t = \\dfrac{KT_1}{V_1}\\,V_t \\qquad \\Delta KT_{t-1} = KT_t - KT_{t-1}',
		variables: [
			{ s: 'KT_1', d: 'déficit máximo del año 1' },
			{ s: 'V_t', d: 'ventas del año t' },
		],
		regla: 'Cada aumento se invierte un período antes del año que lo necesita y el total se recupera en el último año.',
		tema: KT,
		grupo: G_KT,
	},

	// ---------- Business case ----------
	{
		id: 'cu-pr-unit-economics',
		nombre: 'CAC, LTV y su relación',
		tex: 'CAC = \\dfrac{\\text{gasto de adquisición}}{\\text{clientes nuevos}} \\qquad LTV = \\dfrac{ARPU \\cdot mb}{churn} \\qquad \\dfrac{LTV}{CAC}',
		variables: [
			{ s: 'ARPU', d: 'ingreso promedio por cliente en el período (mes o año)' },
			{ s: 'mb', d: 'margen bruto sobre ese ingreso' },
			{ s: 'churn', d: 'fracción de clientes que se dan de baja en cada período; 1/churn es la vida media' },
		],
		regla: 'Como referencia habitual, LTV/CAC por encima de 3 y CAC recuperado en menos de 12 meses.',
		tema: BC,
		grupo: G_BC,
	},
	{
		id: 'cu-pr-fcf',
		nombre: 'Del EBIT al flujo de fondos libre',
		tex: 'NOPAT = EBIT\\,(1 - t) \\qquad FCF = NOPAT + D\\&A - Capex - \\Delta KT',
		variables: [
			{ s: 'EBIT', d: 'resultado operativo: EBITDA menos depreciaciones y amortizaciones' },
			{ s: 'D\\&A', d: 'depreciaciones y amortizaciones (gastos no desembolsables)' },
			{ s: 'Capex', d: 'inversiones en activos fijos e intangibles' },
			{ s: '\\Delta KT', d: 'aumento del capital de trabajo (con signo contrario si se recupera)' },
		],
		regla: 'Con quebrantos, el impuesto no es t · EBIT en todos los años: la pérdida de un año baja el impuesto de los siguientes.',
		tema: BC,
		grupo: G_BC,
	},
];
