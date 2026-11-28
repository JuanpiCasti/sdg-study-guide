/**
 * Fuente única de fórmulas: las usan las páginas de cada tema (<Formula id="…" />)
 * y la hoja de fórmulas. Notación: coma decimal en KaTeX con {,}.
 */

export interface Variable {
	/** símbolo en TeX */
	s: string;
	/** definición */
	d: string;
}

export interface FormulaDef {
	id: string;
	nombre: string;
	tex: string;
	variables: Variable[];
	/** Regla de uso o lectura rápida (se muestra debajo) */
	regla?: string;
	/** Página del tema (sin base) */
	tema: string;
	/** Agrupación en la hoja de fórmulas */
	grupo: string;
}

const MF = '/evaluacion/criterios/matematica-financiera/';
const VT = '/evaluacion/criterios/van-y-tir/';
const VV = '/evaluacion/criterios/van-vs-tir/';
const AJ = '/evaluacion/criterios/van-y-tir-ajustados/';
const OC = '/evaluacion/criterios/payback-roa-roe-rbc/';
const AE = '/evaluacion/criterios/anualidad-equivalente/';
const IN = '/evaluacion/criterios/inflacion/';

const G_MF = 'Matemática financiera';
const G_VT = 'VAN y TIR';
const G_OC = 'Payback, tasas de retorno y RBC';
const G_AE = 'Anualidad equivalente';
const G_IN = 'Inflación';

const i = { s: 'i', d: 'tasa de interés o de descuento por período' };
const n = { s: 'n', d: 'número de períodos' };
const t = { s: 't', d: 'período (1, 2, …, n)' };
const I0 = { s: 'I_0', d: 'inversión inicial, en el momento cero' };
const BNt = { s: 'BN_t', d: 'beneficio neto del período t (ingresos − egresos); puede ser negativo' };
const C = { s: 'C', d: 'cuota o anualidad constante' };
const phi = { s: '\\phi', d: 'tasa de inflación por período' };

export const formulas: FormulaDef[] = [
	// ---------- Matemática financiera ----------
	{
		id: 'consumo-futuro-max',
		nombre: 'Consumo futuro máximo (valor capitalizado)',
		tex: 'Y_1^{2} = Y_0^{0}\\,(1+i) + Y_1^{0}',
		variables: [
			{ s: 'Y_0^{0}', d: 'ingreso disponible hoy' },
			{ s: 'Y_1^{0}', d: 'ingreso disponible en el período siguiente' },
			{ s: 'Y_1^{2}', d: 'máximo consumo futuro si se ahorra todo el ingreso actual' },
			i,
		],
		tema: MF,
		grupo: G_MF,
	},
	{
		id: 'consumo-presente-max',
		nombre: 'Consumo presente máximo (valor actualizado)',
		tex: 'Y_0^{2} = Y_0^{0} + \\dfrac{Y_1^{0}}{1+i}',
		variables: [
			{ s: 'Y_0^{2}', d: 'máximo consumo actual si se pide prestado contra el ingreso futuro' },
			{ s: 'Y_0^{0},\\ Y_1^{0}', d: 'ingresos de hoy y del período siguiente' },
			i,
		],
		tema: MF,
		grupo: G_MF,
	},
	{
		id: 'vf',
		nombre: 'Valor futuro de un monto único',
		tex: 'VF = VA\\,(1+i)^{n}',
		variables: [
			{ s: 'VA', d: 'valor actual (monto de hoy)' },
			{ s: 'VF', d: 'valor futuro al cabo de n períodos' },
			i,
			n,
		],
		regla: 'Excel: =VF(tasa; nper; ; −VA)',
		tema: MF,
		grupo: G_MF,
	},
	{
		id: 'va',
		nombre: 'Valor actual de un monto único',
		tex: 'VA = \\dfrac{VF}{(1+i)^{n}}',
		variables: [
			{ s: 'VF', d: 'monto que se recibirá dentro de n períodos' },
			{ s: '\\tfrac{1}{(1+i)^{n}}', d: 'factor de actualización (o de descuento)' },
			i,
			n,
		],
		regla: 'Excel: =VA(tasa; nper; ; −VF)',
		tema: MF,
		grupo: G_MF,
	},
	{
		id: 'vf-anualidad',
		nombre: 'Valor futuro de una anualidad',
		tex: 'VF = C\\sum_{t=0}^{n-1}(1+i)^{t} = C\\,\\dfrac{(1+i)^{n}-1}{i}',
		variables: [C, i, n, { s: 't', d: 'períodos que capitaliza cada cuota (la última, cero)' }],
		regla: 'Cuotas al final de cada período. Excel: =VF(tasa; nper; −C)',
		tema: MF,
		grupo: G_MF,
	},
	{
		id: 'va-anualidad',
		nombre: 'Valor actual de una anualidad',
		tex: 'VA = C\\sum_{t=1}^{n}\\dfrac{1}{(1+i)^{t}} = C\\,\\dfrac{1-(1+i)^{-n}}{i}',
		variables: [C, i, n, t],
		regla: 'La primera cuota llega al final del período 1. Excel: =VA(tasa; nper; −C)',
		tema: MF,
		grupo: G_MF,
	},
	{
		id: 'cuota-vf',
		nombre: 'Cuota para acumular un valor futuro',
		tex: 'C = \\dfrac{VF}{\\displaystyle\\sum_{t=0}^{n-1}(1+i)^{t}}',
		variables: [{ s: 'VF', d: 'monto que se quiere reunir al final' }, i, n],
		regla: 'Excel: =PAGO(tasa; nper; ; −VF)',
		tema: MF,
		grupo: G_MF,
	},
	{
		id: 'cuota-va',
		nombre: 'Cuota equivalente a un valor actual',
		tex: 'C = \\dfrac{VA}{\\displaystyle\\sum_{t=1}^{n}\\dfrac{1}{(1+i)^{t}}}',
		variables: [{ s: 'VA', d: 'monto disponible hoy (depósito, préstamo, inversión)' }, i, n],
		regla: 'Es la cuota de un préstamo de sistema francés. Excel: =PAGO(tasa; nper; −VA)',
		tema: MF,
		grupo: G_MF,
	},

	// ---------- VAN y TIR ----------
	{
		id: 'van-ye',
		nombre: 'Valor actual neto (ingresos y egresos por separado)',
		tex: 'VAN = \\sum_{t=1}^{n}\\dfrac{Y_t}{(1+i)^{t}} - \\sum_{t=1}^{n}\\dfrac{E_t}{(1+i)^{t}} - I_0',
		variables: [
			{ s: 'Y_t', d: 'ingresos del período t' },
			{ s: 'E_t', d: 'egresos del período t' },
			I0,
			{ s: 'i', d: 'tasa de descuento (rentabilidad exigida)' },
		],
		tema: VT,
		grupo: G_VT,
	},
	{
		id: 'van',
		nombre: 'Valor actual neto (VAN)',
		tex: 'VAN = \\sum_{t=1}^{n}\\dfrac{BN_t}{(1+i)^{t}} - I_0',
		variables: [BNt, I0, { s: 'i', d: 'tasa de descuento: lo que exige el inversionista' }, n],
		regla: 'Aceptar si VAN ≥ 0. Excel: =VNA(tasa; F1:Fn) + F0',
		tema: VT,
		grupo: G_VT,
	},
	{
		id: 'tir',
		nombre: 'Tasa interna de retorno (TIR)',
		tex: '\\sum_{t=1}^{n}\\dfrac{BN_t}{(1+r)^{t}} - I_0 = 0',
		variables: [{ s: 'r', d: 'tasa interna de retorno: la que hace VAN = 0' }, BNt, I0],
		regla: 'Aceptar si r ≥ tasa de descuento. Excel: =TIR(F0:Fn)',
		tema: VT,
		grupo: G_VT,
	},
	{
		id: 'fisher',
		nombre: 'Tasa de indiferencia entre dos proyectos (intersección de Fisher)',
		tex: '\\sum_{t=1}^{n}\\dfrac{BN^{A}_t - BN^{B}_t}{(1+i^{*})^{t}} - \\left(I^{A}_0 - I^{B}_0\\right) = 0',
		variables: [
			{ s: 'i^{*}', d: 'tasa a la que ambos proyectos tienen el mismo VAN' },
			{ s: 'BN^{A}_t,\\ BN^{B}_t', d: 'beneficios netos de cada proyecto' },
		],
		regla: 'Es la TIR del flujo diferencial A − B. Por debajo de i*, el VAN y la TIR pueden ordenar distinto.',
		tema: VV,
		grupo: G_VT,
	},
	{
		id: 'van-ajustado',
		nombre: 'VAN ajustado',
		tex: 'VAN_{\\text{ajustado}} = VAN_{\\text{proyecto}} + VAN_{\\text{deuda}}',
		variables: [
			{ s: 'VAN_{\\text{proyecto}}', d: 'flujo del proyecto puro, a la tasa exigida al proyecto' },
			{ s: 'VAN_{\\text{deuda}}', d: 'flujo de la deuda (préstamo, intereses netos de impuesto y amortizaciones) a la tasa de la deuda' },
		],
		tema: AJ,
		grupo: G_VT,
	},

	// ---------- Payback, ROA/ROE, RBC ----------
	{
		id: 'payback',
		nombre: 'Periodo de recuperación (flujos constantes)',
		tex: 'PR = \\dfrac{I_0}{BN}',
		variables: [
			{ s: 'PR', d: 'períodos necesarios para recuperar la inversión' },
			{ s: 'BN', d: 'beneficio neto constante por período' },
			I0,
		],
		regla: 'Con flujos distintos: acumular hasta igualar I₀.',
		tema: OC,
		grupo: G_OC,
	},
	{
		id: 'payback-descontado',
		nombre: 'Periodo de recuperación descontado',
		tex: 'PR_d = \\min\\left\\{\\,k : \\sum_{t=1}^{k}\\dfrac{BN_t}{(1+i)^{t}} \\ge I_0\\right\\}',
		variables: [{ s: 'k', d: 'períodos acumulados' }, BNt, i, I0],
		regla: 'Igual que el simple pero acumulando flujos actualizados.',
		tema: OC,
		grupo: G_OC,
	},
	{
		id: 'tasa-retorno',
		nombre: 'Tasa de retorno contable',
		tex: 'TR = \\dfrac{BN}{I_0}',
		variables: [
			{ s: 'BN', d: 'resultado operacional neto de un período (después de impuestos, más depreciaciones)' },
			I0,
		],
		tema: OC,
		grupo: G_OC,
	},
	{
		id: 'roa',
		nombre: 'Retorno sobre los activos (ROA)',
		tex: 'ROA = \\dfrac{BN_{\\text{sin deuda}}}{\\text{Activos}}',
		variables: [
			{ s: 'BN_{\\text{sin deuda}}', d: 'flujo operacional neto sin gastos financieros' },
			{ s: '\\text{Activos}', d: 'inversión total en activos' },
		],
		tema: OC,
		grupo: G_OC,
	},
	{
		id: 'roe',
		nombre: 'Retorno sobre el patrimonio (ROE)',
		tex: 'ROE = \\dfrac{BN_{\\text{con deuda}}}{\\text{Patrimonio}},\\qquad \\text{Patrimonio} = I_0 - \\text{Préstamo}',
		variables: [
			{ s: 'BN_{\\text{con deuda}}', d: 'flujo operacional neto incluyendo los intereses de la deuda' },
			{ s: '\\text{Patrimonio}', d: 'aporte propio del inversionista' },
		],
		tema: OC,
		grupo: G_OC,
	},
	{
		id: 'rbc',
		nombre: 'Razón beneficio-costo (RBC)',
		tex: 'RBC = \\dfrac{\\displaystyle\\sum_{t=1}^{n}\\dfrac{Y_t}{(1+i)^{t}}}{\\displaystyle\\sum_{t=0}^{n}\\dfrac{E_t}{(1+i)^{t}}}',
		variables: [
			{ s: 'Y_t', d: 'ingresos (beneficios) del período t' },
			{ s: 'E_t', d: 'egresos del período t, incluida la inversión en t = 0' },
			i,
		],
		regla: 'RBC > 1 ⇔ VAN > 0; RBC = 1 ⇔ VAN = 0.',
		tema: OC,
		grupo: G_OC,
	},

	// ---------- Anualidad equivalente ----------
	{
		id: 'cae',
		nombre: 'Costo (o beneficio) anual equivalente',
		tex: 'CAE = \\dfrac{VA}{\\displaystyle\\sum_{t=1}^{n}\\dfrac{1}{(1+i)^{t}}}',
		variables: [{ s: 'VA', d: 'valor actual del flujo de costos (o beneficios) desiguales' }, i, n],
		regla: 'No es el promedio aritmético: respeta el valor del dinero en el tiempo.',
		tema: AE,
		grupo: G_AE,
	},
	{
		id: 'vae',
		nombre: 'Valor anual equivalente (VAE)',
		tex: 'VAE = \\dfrac{VAN}{\\displaystyle\\sum_{t=1}^{n}\\dfrac{1}{(1+i)^{t}}}',
		variables: [{ s: 'VAN', d: 'valor actual neto del proyecto' }, n, i],
		regla: 'Para comparar proyectos de distinta vida útil, si se puede suponer que se repiten.',
		tema: AE,
		grupo: G_AE,
	},

	// ---------- Inflación ----------
	{
		id: 'van-inflacion',
		nombre: 'VAN con flujos que incluyen inflación',
		tex: 'VAN = \\sum_{t=1}^{n}\\dfrac{BN_t\\,(1+\\phi)^{t}}{\\left[(1+i)(1+\\phi)\\right]^{t}} - I_0',
		variables: [
			{ s: 'BN_t\\,(1+\\phi)^{t}', d: 'flujo expresado en moneda corriente (nominal)' },
			phi,
			{ s: 'i', d: 'tasa de descuento real' },
		],
		regla: 'Si todo se ajusta por igual, el resultado es el mismo que en moneda constante.',
		tema: IN,
		grupo: G_IN,
	},
	{
		id: 'van-monetarios',
		nombre: 'VAN con inversión en activos monetarios',
		tex: 'VAN = \\sum_{t=1}^{n}\\dfrac{BN_t - \\left[\\dfrac{I_0^{m}}{(1+\\phi)^{t}}\\right]\\phi}{(1+i)^{t}} - I_0',
		variables: [
			{ s: 'I_0^{m}', d: 'parte de la inversión inicial que es monetaria (caja, cuentas por cobrar)' },
			{ s: '\\tfrac{I_0^{m}}{(1+\\phi)^{t}}\\,\\phi', d: 'pérdida de poder adquisitivo de esa parte en el período t' },
			phi,
		],
		tema: IN,
		grupo: G_IN,
	},
	{
		id: 'van-prestamo-inflacion',
		nombre: 'VAN con préstamo a tasa nominal fija e inflación',
		tex: 'VAN = \\sum_{t=1}^{n}\\dfrac{BN_t - \\dfrac{j\\,I_0^{p}}{(1+\\phi)^{t}}}{(1+i)^{t}} - \\dfrac{I_0^{p}/(1+\\phi)^{n}}{(1+i)^{n}} - \\left(I_0 - I_0^{p}\\right)',
		variables: [
			{ s: 'I_0^{p}', d: 'parte de la inversión financiada con préstamo' },
			{ s: 'j', d: 'tasa de interés nominal del préstamo' },
			{ s: '(1+\\phi)^{t}', d: 'deflactor: lleva cada pago a moneda del momento cero' },
			phi,
		],
		regla: 'Préstamo con intereses anuales y devolución total en n. Si se amortiza en cuotas, cada amortización se deflacta en su propio t.',
		tema: IN,
		grupo: G_IN,
	},
	{
		id: 'tir-real-ecuacion',
		nombre: 'TIR real',
		tex: '\\sum_{t=1}^{n}\\dfrac{BN_t}{(1+R)^{t}(1+\\phi)^{t}} - I_0 = 0',
		variables: [
			{ s: 'R', d: 'tasa interna de retorno real' },
			{ s: 'r', d: 'tasa nominal, con (1+r)^t = (1+R)^t(1+φ)^t' },
			phi,
		],
		tema: IN,
		grupo: G_IN,
	},
	{
		id: 'tasa-real',
		nombre: 'Tasa real a partir de la nominal',
		tex: 'R = \\dfrac{r - \\phi}{1+\\phi}',
		variables: [
			{ s: 'R', d: 'tasa real' },
			{ s: 'r', d: 'tasa nominal' },
			phi,
		],
		regla: 'Alternativa: comparar la tasa nominal con una tasa de corte incrementada por la inflación.',
		tema: IN,
		grupo: G_IN,
	},
];

export const formulaById = (id: string) => {
	const f = formulas.find((x) => x.id === id);
	if (!f) throw new Error(`Fórmula desconocida: ${id}`);
	return f;
};
