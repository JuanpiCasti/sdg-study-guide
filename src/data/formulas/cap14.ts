/** Fórmulas del capítulo 14 (Construcción de flujos de caja). Ids con prefijo c14-. */
import type { FormulaDef } from './types';

const BASE = '/estudio-financiero/flujos-de-caja/';
const IDX = BASE;
const EST = `${BASE}estructura/`;
const INV = `${BASE}flujo-del-inversionista/`;
const DEU = `${BASE}flujo-de-la-deuda/`;
const EM = `${BASE}empresas-en-marcha/`;
const EB = `${BASE}ebitda/`;

const G_EST = 'Estructura del flujo de caja';
const G_INV = 'Flujo del inversionista y deuda';
const G_EM = 'Flujos en empresas en marcha';
const G_EB = 'EBITDA';

const tc = { s: 't_c', d: 'tasa de impuesto a las utilidades' };
const Yt = { s: 'Y_t', d: 'ingresos afectos a impuesto del período t (ventas, venta de activos)' };
const Et = { s: 'E_t', d: 'egresos afectos a impuesto del período t (costos y gastos desembolsables)' };
const Gt = {
	s: 'G_t',
	d: 'gastos no desembolsables: depreciación, amortización de intangibles y valor libro de los activos vendidos',
};
const It = { s: 'I_t', d: 'egresos no afectos a impuesto: inversiones en activos y en capital de trabajo' };
const Bt = { s: 'B_t', d: 'beneficios no afectos a impuesto: valor de desecho y recuperación del capital de trabajo' };
const Intt = { s: 'Int_t', d: 'intereses del préstamo pagados en el período t' };
const At = { s: 'A_t', d: 'amortización de la deuda (devolución del capital) en el período t' };
const P = { s: 'P', d: 'monto del préstamo' };
const i = { s: 'i', d: 'tasa de interés del préstamo por período' };
const n = { s: 'n', d: 'número de cuotas' };

export const formulas: FormulaDef[] = [
	// ---------- Estructura del flujo de caja ----------
	{
		id: 'c14-depreciacion-lineal',
		nombre: 'Depreciación lineal y valor libro',
		tex: 'Dep = \\dfrac{I_a}{n_a} \\qquad VL_t = I_a - Dep \\cdot t',
		variables: [
			{ s: 'I_a', d: 'valor de compra del activo' },
			{ s: 'n_a', d: 'años en que la legislación permite depreciarlo' },
			{ s: 'Dep', d: 'depreciación anual (igual todos los años, sin valor residual)' },
			{ s: 'VL_t', d: 'valor libro o contable después de t años de uso' },
		],
		regla: 'Los terrenos no se deprecian. La depreciación no es un egreso de caja: solo cuenta por el impuesto que ahorra.',
		tema: IDX,
		grupo: G_EST,
	},
	{
		id: 'c14-flujo-proyecto',
		nombre: 'Flujo de caja del proyecto (estructura general)',
		tex: 'FC_t = \\underbrace{(Y_t - E_t - G_t)(1 - t_c) + G_t}_{\\text{resultado operacional neto}} - I_t + B_t',
		variables: [Yt, Et, Gt, tc, It, Bt, { s: 'FC_t', d: 'flujo de caja del período t' }],
		regla: 'Y − E es el EBITDA y Y − E − G, el resultado antes de impuesto. Los gastos no desembolsables se restan para calcular el impuesto y se vuelven a sumar.',
		tema: EST,
		grupo: G_EST,
	},
	{
		id: 'c14-flujo-escudo',
		nombre: 'Forma equivalente: ahorro tributario de los gastos no desembolsables',
		tex: 'FC_t = (Y_t - E_t)(1 - t_c) + t_c\\,G_t - I_t + B_t',
		variables: [
			{ s: 't_c\\,G_t', d: 'ahorro de impuesto que generan la depreciación, la amortización y el valor libro' },
			Yt,
			Et,
			Gt,
			tc,
		],
		regla: 'Vale si el impuesto se calcula sobre todo el resultado, también cuando es negativo (se supone que hay otras utilidades contra las que compensar).',
		tema: EST,
		grupo: G_EST,
	},
	{
		id: 'c14-capital-trabajo',
		nombre: 'Capital de trabajo como meses de costo desembolsable',
		tex: 'KT_t = C_t \\cdot \\dfrac{m}{12} \\qquad I^{KT}_{t-1} = KT_t - KT_{t-1}',
		variables: [
			{ s: 'C_t', d: 'costo anual desembolsable del año t (sin depreciación)' },
			{ s: 'm', d: 'meses de costo que hay que financiar' },
			{ s: 'KT_t', d: 'capital de trabajo necesario para operar el año t' },
			{ s: 'I^{KT}_{t-1}', d: 'inversión en capital de trabajo, registrada un período antes de que se necesite' },
		],
		regla: 'Si el nivel de operación baja, la diferencia es una recuperación. Con valor de desecho económico, el capital de trabajo no se recupera al final.',
		tema: EST,
		grupo: G_EST,
	},
	{
		id: 'c14-venta-activo',
		nombre: 'Flujo neto de la venta de un activo',
		tex: 'VV - t_c\\,(VV - VL)',
		variables: [
			{ s: 'VV', d: 'valor de venta del activo' },
			{ s: 'VL', d: 'valor libro al momento de la venta' },
			tc,
		],
		regla: 'En el flujo, VV va como ingreso afecto y VL como gasto no desembolsable, que después se vuelve a sumar. Si VV < VL, la pérdida contable ahorra impuesto.',
		tema: EM,
		grupo: G_EST,
	},

	// ---------- Flujo del inversionista y deuda ----------
	{
		id: 'c14-flujo-inversionista',
		nombre: 'Flujo de caja del inversionista',
		tex: 'FC^{\\,inv}_t = (Y_t - E_t - Int_t - G_t)(1 - t_c) + G_t - I_t + B_t + P_t - A_t',
		variables: [
			Intt,
			At,
			{ s: 'P_t', d: 'préstamo recibido (normalmente solo en t = 0)' },
			Yt,
			Et,
			Gt,
			It,
			Bt,
			tc,
		],
		regla: 'Los intereses se restan antes del impuesto; la amortización, después, porque no cambia la riqueza de la empresa. Se descuenta a la tasa exigida al patrimonio.',
		tema: INV,
		grupo: G_INV,
	},
	{
		id: 'c14-cuota',
		nombre: 'Cuota constante de un préstamo',
		tex: 'C = P \\cdot \\dfrac{i\\,(1+i)^{n}}{(1+i)^{n} - 1}',
		variables: [{ s: 'C', d: 'cuota (interés + amortización), igual en todos los períodos' }, P, i, n],
		regla: 'En Excel: =PAGO(i; n; −P).',
		tema: INV,
		grupo: G_INV,
	},
	{
		id: 'c14-desarrollo-credito',
		nombre: 'Tabla de desarrollo del crédito',
		tex: 'Int_t = S_{t-1} \\cdot i \\qquad A_t = C - Int_t \\qquad S_t = S_{t-1} - A_t',
		variables: [
			{ s: 'S_{t-1}', d: 'saldo de la deuda al inicio del período t (S₀ = P)' },
			{ s: 'Int_t', d: 'interés del período: saldo inicial por la tasa' },
			{ s: 'A_t', d: 'amortización: lo que queda de la cuota después de pagar el interés' },
			{ s: 'C', d: 'cuota constante' },
			i,
		],
		regla: 'Como el saldo baja, el interés baja y la amortización sube cada período.',
		tema: INV,
		grupo: G_INV,
	},
	{
		id: 'c14-ced',
		nombre: 'Costo efectivo de la deuda',
		tex: 'CED = CD\\,(1 - t_c)',
		variables: [
			{ s: 'CD', d: 'costo de la deuda: gasto financiero del período' },
			{ s: 'CED', d: 'costo efectivo, neto del ahorro de impuesto' },
			tc,
		],
		regla: 'El ahorro existe porque los intereses se deducen de la base imponible.',
		tema: INV,
		grupo: G_INV,
	},
	{
		id: 'c14-ted',
		nombre: 'Tasa efectiva de la deuda',
		tex: 'TED = TD\\,(1 - t_c)',
		variables: [
			{ s: 'TD', d: 'tasa de interés del préstamo' },
			{ s: 'TED', d: 'tasa que la empresa termina pagando después del ahorro tributario' },
			tc,
		],
		tema: INV,
		grupo: G_INV,
	},
	{
		id: 'c14-flujo-deuda',
		nombre: 'Flujo de caja de la deuda',
		tex: 'FC^{\\,d}_0 = P \\qquad FC^{\\,d}_t = -Int_t\\,(1 - t_c) - A_t',
		variables: [P, Intt, At, tc],
		regla: 'Descontado a la tasa del préstamo, su VAN es el valor actual del ahorro tributario de los intereses.',
		tema: DEU,
		grupo: G_INV,
	},
	{
		id: 'c14-flujo-inversionista-suma',
		nombre: 'Flujo del inversionista como suma de flujos',
		tex: 'FC^{\\,inv}_t = FC^{\\,a}_t + FC^{\\,d}_t',
		variables: [
			{ s: 'FC^{\\,a}_t', d: 'flujo de los activos (proyecto puro, sin financiamiento)' },
			{ s: 'FC^{\\,d}_t', d: 'flujo de la deuda' },
		],
		regla: 'Da el mismo resultado que armar el flujo del inversionista de una vez.',
		tema: DEU,
		grupo: G_INV,
	},

	// ---------- Empresas en marcha ----------
	{
		id: 'c14-flujo-incremental',
		nombre: 'Flujo incremental',
		tex: '\\Delta FC_t = FC^{\\,con}_t - FC^{\\,sin}_t',
		variables: [
			{ s: 'FC^{\\,con}_t', d: 'flujo de la situación con proyecto (por ejemplo, con el reemplazo)' },
			{ s: 'FC^{\\,sin}_t', d: 'flujo de la situación actual, sin proyecto' },
		],
		regla: 'Lo mismo se obtiene proyectando de una vez solo las diferencias de cada partida. Los costos y beneficios comunes a ambas situaciones se cancelan.',
		tema: EM,
		grupo: G_EM,
	},

	// ---------- EBITDA ----------
	{
		id: 'c14-ebitda',
		nombre: 'EBITDA',
		tex: 'EBITDA = \\text{ingresos de explotación} - \\text{costos y gastos desembolsables}',
		variables: [
			{ s: '\\text{EBITDA}', d: 'resultado antes de intereses, impuestos, depreciaciones y amortizaciones' },
		],
		regla: 'Mide el rendimiento operacional puro. No es un flujo de caja ni un resultado contable.',
		tema: EB,
		grupo: G_EB,
	},
	{
		id: 'c14-ebitda-a-flujo',
		nombre: 'Del EBITDA al flujo neto',
		tex: '\\begin{aligned} RAI &= EBITDA - Int - Dep - Amort \\\\ FN &= RAI\\,(1 - t_c) + Dep + Amort - I + VD + P - A \\end{aligned}',
		variables: [
			{ s: 'RAI', d: 'resultado antes de impuesto (base imponible del estado de resultados)' },
			{ s: 'Int', d: 'gastos financieros' },
			{ s: 'Dep,\\ Amort', d: 'depreciación y amortización de intangibles' },
			{ s: 'I,\\ VD', d: 'inversiones y valor de desecho' },
			{ s: 'P,\\ A', d: 'préstamo recibido y amortización de capital' },
			{ s: 'FN', d: 'flujo neto de caja (lo que queda para los dueños)' },
			tc,
		],
		tema: EB,
		grupo: G_EB,
	},
	{
		id: 'c14-multiplo-ebitda',
		nombre: 'Múltiplo de EBITDA',
		tex: '\\text{Múltiplo} = \\dfrac{VA\\ \\text{de los flujos de la empresa}}{EBITDA\\ \\text{actual}}',
		variables: [{ s: 'VA', d: 'valor actual de los flujos futuros de la empresa' }],
		regla: 'Se usa para valorar empresas: valor ≈ múltiplo × EBITDA. También se calcula EBITDA / ventas o EBITDA / inversión para comparar.',
		tema: EB,
		grupo: G_EB,
	},
];
