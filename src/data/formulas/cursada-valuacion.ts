/** Fórmulas de los complementos de la cursada (bloque valuacion). Ids con prefijo cu-va-. */
import type { FormulaDef } from './types';

const TF = '/cursada/tipos-de-flujo-y-valuacion/';
const DI = '/cursada/decisiones-bajo-incertidumbre/';
const SP = '/riesgo/analisis-de-riesgo/medicion/';
const CC = '/evaluacion/costo-de-capital/';
const DEU = '/evaluacion/costo-de-capital/costo-de-la-deuda/';
const PAT = '/evaluacion/costo-de-capital/costo-del-patrimonio/';
const CCPP = '/evaluacion/costo-de-capital/costo-promedio-ponderado/';
const CR = '/cursada/creditos/';

const G_TASA = 'Tasa de descuento según la cátedra';
const G_FLUJOS = 'Tipos de flujo y valuación';
const G_SENS = 'Sensibilización probabilística';
const G_DEC = 'Decisiones bajo incertidumbre';
const G_CRED = 'Créditos';

const t = { s: 't', d: 'tasa del impuesto a las ganancias' };
const E = { s: 'E', d: 'valor de mercado del patrimonio (equity)' };
const Dm = { s: 'D', d: 'valor de mercado de la deuda' };
const Ke = { s: 'K_e', d: 'rentabilidad exigida por el accionista' };
const Kd = { s: 'K_d', d: 'costo de la deuda antes de impuestos' };
const R = { s: 'R_{ij}', d: 'resultado (por ejemplo, el VAN) de la alternativa i si ocurre el estado j' };

export const formulas: FormulaDef[] = [
	// ---------- Tasa de descuento ----------
	{
		id: 'cu-va-tasa-componentes',
		nombre: 'Tasa de corte por suma de componentes',
		tex: 'k = k_{rf} + T_{rp} + T_{rs} + T_{re} + T_{dn}',
		variables: [
			{ s: 'k_{rf}', d: 'tasa libre de riesgo (bonos del Tesoro de EE. UU.)' },
			{ s: 'T_{rp}', d: 'riesgo país: los puntos básicos divididos por 100 dan la tasa en %' },
			{ s: 'T_{rs}', d: 'riesgo del sector' },
			{ s: 'T_{re}', d: 'riesgo de la empresa frente a su competencia' },
			{ s: 'T_{dn}', d: 'prima por desconocimiento del negocio' },
		],
		regla: 'No siempre se usan todos los componentes. 1.000 puntos básicos de riesgo país = 10%.',
		tema: CC,
		grupo: G_TASA,
	},
	{
		id: 'cu-va-capm-pais',
		nombre: 'CAPM con riesgo país',
		tex: 'K_e = R_f + \\beta\\,(R_m - R_f) + R_{\\text{país}}',
		variables: [
			{ s: 'R_f', d: 'tasa libre de riesgo de EE. UU.' },
			{ s: '\\beta', d: 'riesgo sistemático de la acción respecto del mercado' },
			{ s: 'R_m', d: 'retorno esperado del mercado' },
			{ s: 'R_{\\text{país}}', d: 'riesgo país, sistemático y no diversificable' },
		],
		regla: 'Si β < 0, la prima de mercado resta y la tasa puede quedar por debajo de la libre de riesgo.',
		tema: '/evaluacion/costo-de-capital/capm/',
		grupo: G_TASA,
	},
	{
		id: 'cu-va-dgm',
		nombre: 'Modelo de crecimiento de dividendos',
		tex: 'R_e = \\dfrac{D_1}{P_0} + g \\qquad D_1 = D_0\\,(1 + g)',
		variables: [
			{ s: 'D_0', d: 'dividendo por acción pagado el último año' },
			{ s: 'D_1', d: 'dividendo esperado del año próximo' },
			{ s: 'P_0', d: 'precio actual de la acción' },
			{ s: 'g', d: 'tasa de crecimiento constante de los dividendos' },
		],
		regla: 'Solo para empresas que cotizan y reparten dividendos. Si el dato es el dividendo pasado, primero se lo hace crecer un año.',
		tema: PAT,
		grupo: G_TASA,
	},
	{
		id: 'cu-va-g',
		nombre: 'Crecimiento sostenible de los dividendos',
		tex: 'g = ROE \\times (1 - \\text{payout})',
		variables: [
			{ s: 'ROE', d: 'rentabilidad del patrimonio' },
			{ s: '\\text{payout}', d: 'tasa de reparto: dividendo por acción / beneficio por acción' },
			{ s: '1 - \\text{payout}', d: 'tasa de retención de utilidades' },
		],
		regla: 'Vale si costos y gastos se mantienen como porcentaje de las ventas y el payout es estable. La otra forma es el promedio de los crecimientos históricos.',
		tema: PAT,
		grupo: G_TASA,
	},
	{
		id: 'cu-va-ke-roe',
		nombre: 'Costo del patrimonio de una empresa que no cotiza',
		tex: 'K_e = ROE = \\dfrac{\\text{Utilidad neta}}{PN}',
		variables: [
			{ s: '\\text{Utilidad neta}', d: 'resultado después de intereses e impuestos' },
			{ s: 'PN', d: 'patrimonio neto contable' },
		],
		regla: 'Criterio de la cátedra cuando la empresa no cotiza y no hay beta ni comparables. No cotizar no implica beta cero ni Ke igual a la tasa libre de riesgo.',
		tema: `${CCPP}#sin-datos-de-mercado-el-roe-como-costo-del-patrimonio`,
		grupo: G_TASA,
	},
	{
		id: 'cu-va-ytm',
		nombre: 'Costo de la deuda por el rendimiento al vencimiento (YTM)',
		tex: 'P_{\\text{bono}} = \\sum_{t=1}^{n} \\dfrac{C}{(1 + YTM)^{t}} + \\dfrac{N}{(1 + YTM)^{n}}',
		variables: [
			{ s: 'P_{\\text{bono}}', d: 'cotización actual del bono' },
			{ s: 'C', d: 'cupón de cada período (tasa del cupón por el nominal)' },
			{ s: 'N', d: 'valor nominal que se devuelve al vencimiento' },
			{ s: 'n', d: 'períodos que faltan hasta el vencimiento' },
		],
		regla: 'El costo de la deuda es la YTM a precio de mercado, no la tasa del cupón. Se despeja como una TIR.',
		tema: DEU,
		grupo: G_TASA,
	},
	{
		id: 'cu-va-kd-ponderado',
		nombre: 'Costo de varias deudas',
		tex: 'K_d = \\dfrac{\\displaystyle\\sum_j D_j\\,K_{d,j}}{\\displaystyle\\sum_j D_j}',
		variables: [
			{ s: 'D_j', d: 'monto de la deuda j (a valor de mercado si cotiza)' },
			{ s: 'K_{d,j}', d: 'tasa o YTM de la deuda j' },
		],
		regla: 'Solo deudas que pagan interés explícito: los proveedores sin recargo no entran.',
		tema: DEU,
		grupo: G_TASA,
	},
	{
		id: 'cu-va-wacc',
		nombre: 'WACC con la notación de la cátedra',
		tex: 'WACC = R_e\\,\\dfrac{E}{E + D} + R_d\\,(1 - t)\\,\\dfrac{D}{E + D}',
		variables: [
			{ s: 'R_e', d: 'costo del patrimonio' },
			{ s: 'R_d', d: 'costo de la deuda antes de impuestos' },
			E,
			Dm,
			t,
		],
		regla: 'Ponderadores a valores de mercado, no contables. Es la misma fórmula del libro con V = E + D en lugar de A = D + P.',
		tema: CCPP,
		grupo: G_TASA,
	},

	// ---------- Tipos de flujo y valuación ----------
	{
		id: 'cu-va-fcf',
		nombre: 'Free cash flow (flujo de fondos libre)',
		tex: 'FCF = EBIT\\,(1 - t) + Dep - CAPEX - \\Delta CT',
		variables: [
			{ s: 'EBIT', d: 'resultado operativo antes de intereses e impuestos' },
			{ s: 'Dep', d: 'depreciaciones y amortizaciones' },
			{ s: 'CAPEX', d: 'inversiones en activo fijo' },
			{ s: '\\Delta CT', d: 'aumento del capital de trabajo' },
			t,
		],
		regla: 'Impuesto hipotético de la empresa sin deuda (EBIT × t). Se descuenta al WACC después de impuestos.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-ccf',
		nombre: 'Capital cash flow',
		tex: 'CCF = FCF + I\\,t = ECF + I - \\Delta D',
		variables: [
			{ s: 'I', d: 'intereses de la deuda' },
			{ s: 'I\\,t', d: 'ahorro fiscal de los intereses' },
			{ s: '\\Delta D', d: 'deuda nueva menos deuda cancelada' },
		],
		regla: 'Lo que reciben accionistas y acreedores juntos, con el impuesto efectivamente pagado. Se descuenta al WACC antes de impuestos.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-ecf',
		nombre: 'Equity cash flow (flujo del accionista)',
		tex: 'ECF = CCF - I + \\Delta D = FCF - I\\,(1 - t) + \\Delta D',
		variables: [
			{ s: 'I\\,(1 - t)', d: 'intereses netos del ahorro fiscal' },
			{ s: '\\Delta D', d: 'préstamos recibidos menos amortizaciones de deuda' },
		],
		regla: 'Lo que queda para el accionista (dividendos posibles). Se descuenta a Ke y da el valor del patrimonio E.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-wacc-bt',
		nombre: 'WACC antes de impuestos',
		tex: 'WACC_{bt} = K_e\\,\\dfrac{E}{E + D} + K_d\\,\\dfrac{D}{E + D}',
		variables: [Ke, Kd, E, Dm],
		regla: 'Sin el factor (1 − t): el ahorro fiscal ya está en el CCF.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-tres-caminos',
		nombre: 'Valor de la empresa por los tres flujos (perpetuidad)',
		tex: 'V = E + D = \\dfrac{ECF}{K_e} + D = \\dfrac{FCF}{WACC} = \\dfrac{CCF}{WACC_{bt}}',
		variables: [
			{ s: 'V', d: 'valor de la empresa (deuda más patrimonio)' },
			E,
			Dm,
		],
		regla: 'Con flujos constantes a perpetuidad. Los tres caminos dan el mismo valor si las tasas son coherentes con la estructura E/D.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-dcf',
		nombre: 'Valor por flujos descontados con valor terminal',
		tex: 'V = \\sum_{t=1}^{T} \\dfrac{FCF_t}{(1 + WACC)^{t}} + \\dfrac{1}{(1 + WACC)^{T}} \\cdot \\dfrac{FCF_T\\,(1 + g)}{WACC - g}',
		variables: [
			{ s: 'T', d: 'último año del período de proyección explícito' },
			{ s: 'g', d: 'crecimiento perpetuo del flujo después de T (menor que el WACC)' },
			{ s: '\\tfrac{FCF_T(1+g)}{WACC-g}', d: 'valor terminal o valor continuo, ubicado en T' },
		],
		regla: 'El valor terminal se trae a hoy con el factor del año T. Suele pesar más de la mitad del valor.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-equity',
		nombre: 'Del valor de la empresa al valor del patrimonio',
		tex: 'E = EV - \\text{deuda neta} \\qquad \\text{deuda neta} = \\text{deuda financiera} - \\text{caja}',
		variables: [
			{ s: 'EV', d: 'valor de la empresa (enterprise value): el de los activos operativos, para accionistas y acreedores' },
			{ s: 'E', d: 'valor del patrimonio (equity value), el de las acciones' },
		],
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-multiplos',
		nombre: 'Valuación por múltiplos de comparables',
		tex: 'EV = \\left(\\tfrac{EV}{EBITDA}\\right)_{\\text{comp}} \\times EBITDA \\qquad P = PER_{\\text{comp}} \\times \\text{beneficio neto}',
		variables: [
			{ s: '(\\cdot)_{\\text{comp}}', d: 'múltiplo observado en empresas comparables de la industria' },
			{ s: 'PER', d: 'precio de la acción / beneficio por acción' },
		],
		regla: 'EV/EBITDA da el valor de la empresa (hay que restar la deuda neta); el PER da directamente el del patrimonio.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-tobin',
		nombre: 'Q de Tobin',
		tex: 'Q = \\dfrac{\\text{valor de mercado de los activos}}{\\text{costo de reposición}} \\approx \\dfrac{EBIT\\,(1-t)/WACC}{A} = \\dfrac{ROA}{WACC}',
		variables: [
			{ s: 'A', d: 'costo de reposición de los activos' },
			{ s: 'ROA', d: 'EBIT(1 − t) / A' },
		],
		regla: 'Q > 1: la empresa vale más que sus activos y conviene invertir. Q < 1: destruye valor.',
		tema: TF,
		grupo: G_FLUJOS,
	},
	{
		id: 'cu-va-ganancia-economica',
		nombre: 'Ganancia económica (EVA)',
		tex: 'GE = CI\\,(ROIC - WACC) = NOPLAT - CI \\times WACC',
		variables: [
			{ s: 'CI', d: 'capital invertido' },
			{ s: 'ROIC', d: 'rendimiento sobre el capital invertido, NOPLAT / CI' },
			{ s: 'NOPLAT', d: 'resultado operativo después de impuestos, EBIT(1 − t)' },
		],
		regla: 'Se crea valor solo si ROIC > WACC. Valor = CI + valor actual de las ganancias económicas futuras.',
		tema: TF,
		grupo: G_FLUJOS,
	},

	// ---------- Sensibilización probabilística ----------
	{
		id: 'cu-va-evan',
		nombre: 'Valor esperado del VAN',
		tex: 'E(VAN) = E(X_0) + \\sum_{t=1}^{n} \\dfrac{E(X_t)}{(1 + k)^{t}}',
		variables: [
			{ s: 'X_t', d: 'flujo neto del año t, variable aleatoria' },
			{ s: 'E(X_t)', d: 'su valor esperado según la distribución elegida' },
			{ s: 'k', d: 'costo de capital' },
		],
		regla: 'Es el VAN de los flujos esperados (el de la inversión, con su signo).',
		tema: SP,
		grupo: G_SENS,
	},
	{
		id: 'cu-va-varvan-indep',
		nombre: 'Varianza del VAN con flujos independientes',
		tex: 'VAR(VAN) = \\sigma^2(X_0) + \\sum_{t=1}^{n} \\dfrac{\\sigma^2(X_t)}{(1 + k)^{2t}}',
		variables: [{ s: '\\sigma^2(X_t)', d: 'varianza del flujo del año t' }],
		regla: 'El exponente es 2t porque VAR(aX) = a²·VAR(X).',
		tema: SP,
		grupo: G_SENS,
	},
	{
		id: 'cu-va-varvan-corr',
		nombre: 'Varianza del VAN con flujos perfectamente correlacionados',
		tex: 'VAR(VAN) = \\left[\\sigma(X_0) + \\sum_{t=1}^{n} \\dfrac{\\sigma(X_t)}{(1 + k)^{t}}\\right]^2',
		variables: [{ s: '\\sigma(X_t)', d: 'desvío estándar del flujo del año t (siempre positivo)' }],
		regla: 'Con ρ = 1 se suman los desvíos, no las varianzas: el riesgo es mayor que con flujos independientes.',
		tema: SP,
		grupo: G_SENS,
	},
	{
		id: 'cu-va-triangular',
		nombre: 'Distribución triangular',
		tex: 'E(x) = \\dfrac{a + b + c}{3} \\qquad VAR(x) = \\dfrac{a^2 + b^2 + c^2 - ab - ac - bc}{18}',
		variables: [
			{ s: 'a', d: 'valor pesimista' },
			{ s: 'b', d: 'valor más probable (realista)' },
			{ s: 'c', d: 'valor optimista' },
		],
		tema: SP,
		grupo: G_SENS,
	},
	{
		id: 'cu-va-beta',
		nombre: 'Distribución beta simplificada',
		tex: 'E(x) = \\dfrac{a + 4b + c}{6} \\qquad VAR(x) = \\left(\\dfrac{c - a}{6}\\right)^2',
		variables: [
			{ s: 'a,\\ b,\\ c', d: 'valores pesimista, más probable y optimista' },
		],
		regla: 'Le da cuatro veces más peso al valor más probable: concentra la distribución y tiene menos varianza que la triangular.',
		tema: SP,
		grupo: G_SENS,
	},
	{
		id: 'cu-va-rectangular',
		nombre: 'Distribución rectangular (uniforme)',
		tex: 'E(x) = \\dfrac{a + b}{2} \\qquad VAR(x) = \\dfrac{(b - a)^2}{12}',
		variables: [
			{ s: 'a,\\ b', d: 'valores mínimo y máximo, todos los intermedios igual de probables' },
		],
		tema: SP,
		grupo: G_SENS,
	},
	{
		id: 'cu-va-prob-van',
		nombre: 'Probabilidad de que el VAN sea positivo',
		tex: 'z = \\dfrac{0 - E(VAN)}{\\sigma(VAN)} \\qquad P(VAN > 0) = 1 - \\Phi(z) = \\Phi\\!\\left(\\tfrac{E(VAN)}{\\sigma(VAN)}\\right)',
		variables: [
			{ s: '\\sigma(VAN)', d: 'raíz cuadrada de VAR(VAN)' },
			{ s: '\\Phi', d: 'función de distribución normal estándar (tabla)' },
		],
		regla: 'Supone que el VAN se distribuye en forma normal. En Excel: DISTR.NORM.ESTAND.N(E/σ; VERDADERO).',
		tema: SP,
		grupo: G_SENS,
	},

	// ---------- Decisiones bajo incertidumbre ----------
	{
		id: 'cu-va-laplace',
		nombre: 'Criterio de Laplace',
		tex: '\\max_i \\; \\dfrac{1}{n} \\sum_{j=1}^{n} R_{ij}',
		variables: [R, { s: 'n', d: 'cantidad de estados de la naturaleza' }],
		regla: 'Sin información, todos los estados se suponen igual de probables.',
		tema: DI,
		grupo: G_DEC,
	},
	{
		id: 'cu-va-wald',
		nombre: 'Criterio de Wald (maximin)',
		tex: '\\max_i \\; \\min_j \\; R_{ij}',
		variables: [R],
		regla: 'Pesimista: elige el mejor de los peores resultados.',
		tema: DI,
		grupo: G_DEC,
	},
	{
		id: 'cu-va-maximax',
		nombre: 'Criterio maximax',
		tex: '\\max_i \\; \\max_j \\; R_{ij}',
		variables: [R],
		regla: 'Optimista: elige el mejor de los mejores resultados.',
		tema: DI,
		grupo: G_DEC,
	},
	{
		id: 'cu-va-hurwicz',
		nombre: 'Criterio de Hurwicz (θ de pesimismo)',
		tex: 'H(A_i) = \\theta \\, \\min_j R_{ij} + (1 - \\theta) \\, \\max_j R_{ij} \\qquad 0 \\le \\theta \\le 1',
		variables: [
			R,
			{ s: '\\theta', d: 'índice de pesimismo relativo: θ = 1 es Wald, θ = 0 es maximax' },
		],
		regla: 'Se elige el mayor H. Muchos textos usan α de optimismo sobre el máximo: α = 1 − θ.',
		tema: DI,
		grupo: G_DEC,
	},
	{
		id: 'cu-va-savage',
		nombre: 'Criterio de Savage (minimax de arrepentimiento)',
		tex: 'r_{ij} = \\max_k R_{kj} - R_{ij} \\qquad \\min_i \\; \\max_j \\; r_{ij}',
		variables: [
			R,
			{ s: 'r_{ij}', d: 'pérdida de oportunidad: lo que se deja de ganar por no haber elegido la mejor alternativa del estado j' },
		],
		regla: 'Se arma la matriz de arrepentimiento por columnas y se elige la menor de las pérdidas máximas.',
		tema: DI,
		grupo: G_DEC,
	},

	// ---------- Créditos ----------
	{
		id: 'cu-va-cft',
		nombre: 'Costo financiero total (CFT)',
		tex: 'P - G_0 = \\sum_{t=1}^{n} \\dfrac{C_t + S_t + O_t}{(1 + r)^{t}} \\qquad CFT = (1 + r)^{12} - 1',
		variables: [
			{ s: 'P - G_0', d: 'monto prestado menos los gastos que se pagan al otorgarlo' },
			{ s: 'C_t', d: 'cuota pura (amortización más interés)' },
			{ s: 'S_t,\\ O_t', d: 'seguros, IVA, comisiones y otros cargos de cada período' },
			{ s: 'r', d: 'TIR mensual del flujo del tomador' },
		],
		regla: 'Es la TEA de todo lo que realmente se paga. Para comparar créditos se usa el CFT, no la tasa de interés.',
		tema: CR,
		grupo: G_CRED,
	},
	{
		id: 'cu-va-gracia',
		nombre: 'Período de gracia',
		tex: '\\text{parcial: } C_t = P\\,i \\;\\; (t \\le g) \\qquad \\text{total: } S_g = P\\,(1 + i)^{g}',
		variables: [
			{ s: 'g', d: 'períodos de gracia, sin amortización de capital' },
			{ s: 'S_g', d: 'saldo al terminar la gracia total, que se devuelve en las cuotas siguientes' },
		],
		regla: 'Con gracia parcial se pagan los intereses; con gracia total se capitalizan. Después se aplica el sistema pactado.',
		tema: CR,
		grupo: G_CRED,
	},
	{
		id: 'cu-va-upa',
		nombre: 'Utilidad por acción',
		tex: 'UPA = \\dfrac{(EBIT - I)\\,(1 - t)}{N}',
		variables: [
			{ s: 'I', d: 'intereses de la deuda' },
			{ s: 'N', d: 'cantidad de acciones' },
		],
		regla: 'El interés es un costo fijo que funciona como palanca: con más deuda la UPA sube más en los años buenos y cae más en los malos.',
		tema: CR,
		grupo: G_CRED,
	},
];
