/** Fórmulas del capítulo 16 (Costo de capital). Ids con prefijo c16-. */
import type { FormulaDef } from './types';

const DEU = '/evaluacion/costo-de-capital/costo-de-la-deuda/';
const CAPM = '/evaluacion/costo-de-capital/capm/';
const PAT = '/evaluacion/costo-de-capital/costo-del-patrimonio/';
const CCPP = '/evaluacion/costo-de-capital/costo-promedio-ponderado/';

const G_DEU = 'Costo de la deuda';
const G_CAPM = 'CAPM y beta';
const G_PAT = 'Costo del patrimonio';
const G_CCPP = 'Costo promedio ponderado';

const tc = { s: 't_c', d: 'tasa de impuesto a las utilidades de las empresas' };
const Rf = { s: 'R_f', d: 'tasa libre de riesgo (rendimiento de bonos del Estado), en términos reales' };
const ERm = { s: 'E(R_m)', d: 'retorno esperado del mercado (índice bursátil general), en términos reales' };
const D = { s: 'D', d: 'deuda en la estructura de financiamiento' };
const P = { s: 'P', d: 'patrimonio (recursos propios) en la estructura de financiamiento' };
const bsd = { s: '\\beta^{s/d}', d: 'beta sin deuda, desapalancado o de los activos: solo riesgo operacional' };
const bcd = { s: '\\beta^{c/d}', d: 'beta con deuda, apalancado o del patrimonio: riesgo operacional y financiero' };

export const formulas: FormulaDef[] = [
	// ---------- Costo de la deuda ----------
	{
		id: 'c16-ced',
		nombre: 'Costo efectivo de la deuda',
		tex: 'CED = k_d\\,(1 - t_c)',
		variables: [
			{ s: 'k_d', d: 'costo de la deuda antes de impuesto: la tasa de interés del préstamo o del bono' },
			tc,
			{ s: 'CED', d: 'costo de la deuda después de impuesto' },
		],
		regla: 'Solo si el proyecto tiene utilidades contables. El ahorro tributario de los intereses va en la tasa o en el flujo, nunca en los dos.',
		tema: DEU,
		grupo: G_DEU,
	},

	// ---------- CAPM y beta ----------
	{
		id: 'c16-capm',
		nombre: 'Rentabilidad exigida según el CAPM',
		tex: 'k_e = R_f + \\left[E(R_m) - R_f\\right]\\beta_i',
		variables: [
			Rf,
			ERm,
			{ s: 'E(R_m) - R_f', d: 'prima por riesgo de mercado' },
			{ s: '\\beta_i', d: 'riesgo sistemático de la inversión (beta del sector)' },
			{ s: 'k_e', d: 'rentabilidad exigida, E(Rᵢ)' },
		],
		regla: 'Con el beta sin deuda da la tasa exigida a los activos; con el beta con deuda, la exigida al patrimonio. Graficada contra β es la línea del mercado de valores.',
		tema: CAPM,
		grupo: G_CAPM,
	},
	{
		id: 'c16-prima',
		nombre: 'Prima por riesgo de mercado',
		tex: '\\text{Prima} = E(R_m) - R_f',
		variables: [ERm, Rf],
		regla: 'Estimada con series largas (de 60 a 120 meses) y en términos reales.',
		tema: CAPM,
		grupo: G_CAPM,
	},
	{
		id: 'c16-beta',
		nombre: 'Beta de una inversión',
		tex: '\\beta_i = \\dfrac{\\operatorname{Cov}(R_i, R_m)}{\\operatorname{Var}(R_m)}',
		variables: [
			{ s: 'R_i', d: 'rentabilidad del sector o la empresa i' },
			{ s: 'R_m', d: 'rentabilidad del mercado' },
		],
		regla: 'β = 1: riesgo de mercado; β > 1: más riesgosa que el mercado; β < 1: menos; β = 0: libre de riesgo. Excel: =PENDIENTE(Ri; Rm).',
		tema: CAPM,
		grupo: G_CAPM,
	},
	{
		id: 'c16-cov-var',
		nombre: 'Covarianza con el mercado y varianza del mercado',
		tex: '\\operatorname{Cov}(R_i, R_m) = \\dfrac{\\sum_{t=1}^{n}(R_{it} - \\bar R_i)(R_{mt} - \\bar R_m)}{n} \\qquad \\operatorname{Var}(R_m) = \\dfrac{\\sum_{t=1}^{n}(R_{mt} - \\bar R_m)^2}{n}',
		variables: [
			{ s: 'R_{it},\\ R_{mt}', d: 'rentabilidad del sector y del mercado en el período t' },
			{ s: '\\bar R_i,\\ \\bar R_m', d: 'rentabilidades promedio (esperadas) del sector y del mercado' },
			{ s: 'n', d: 'número de observaciones' },
		],
		regla: 'Se puede dividir las dos por n − 1 (versión muestral), pero nunca mezclar: el beta cambia. Excel: =COVARIANZA.P con =VAR.P, o =COVARIANZA.M con =VAR.S.',
		tema: CAPM,
		grupo: G_CAPM,
	},
	{
		id: 'c16-beta-cd',
		nombre: 'Beta con deuda (apalancar)',
		tex: '\\beta^{c/d} = \\beta^{s/d} + (1 - t_c)\\left(\\dfrac{D}{P}\\right)\\beta^{s/d}',
		variables: [bcd, bsd, tc, D, P],
		regla: 'El primer término es el riesgo operacional; el segundo, el riesgo financiero. Supone deuda libre de riesgo (beta de la deuda igual a cero).',
		tema: CAPM,
		grupo: G_CAPM,
	},
	{
		id: 'c16-beta-sd',
		nombre: 'Beta sin deuda (desapalancar)',
		tex: '\\beta^{s/d} = \\dfrac{\\beta^{c/d}}{1 + (1 - t_c)\\,\\dfrac{D}{P}}',
		variables: [bsd, bcd, tc, { s: 'D/P', d: 'relación deuda/patrimonio de la empresa cuyo beta se observa' }],
		regla: 'Para usar como referencia el beta de empresas que cotizan en bolsa, que traen incorporado su propio endeudamiento.',
		tema: CAPM,
		grupo: G_CAPM,
	},
	{
		id: 'c16-riesgo-pais',
		nombre: 'Tasa estimada con datos de EE. UU., ajustada por riesgo país',
		tex: 'k = k_{\\text{EE.UU.}} + RP_{\\text{país}} + RP_{\\text{liquidez}}',
		variables: [
			{ s: 'k_{\\text{EE.UU.}}', d: 'tasa obtenida con el CAPM y parámetros de EE. UU. (bonos del Tesoro, índice bursátil, beta de empresas de ese país)' },
			{ s: 'RP_{\\text{país}}', d: 'riesgo país: sobretasa que pagan los bonos del país sobre los del Tesoro de EE. UU.' },
			{ s: 'RP_{\\text{liquidez}}', d: 'premio por liquidez, si las acciones de la empresa no se transan en bolsa (opcional)' },
		],
		regla: '100 puntos básicos = 1%. El premio por liquidez es por definición arbitrario.',
		tema: CAPM,
		grupo: G_CAPM,
	},

	// ---------- Costo del patrimonio ----------
	{
		id: 'c16-ke-rp',
		nombre: 'Costo del patrimonio como tasa libre de riesgo más un premio',
		tex: 'k_e = R_f + R_p, \\qquad R_p = R_m - R_f',
		variables: [
			Rf,
			{ s: 'R_p', d: 'premio por riesgo: lo que se exige por dejar una inversión de rentabilidad asegurada' },
			{ s: 'R_m', d: 'rentabilidad del mercado, como media histórica' },
		],
		tema: PAT,
		grupo: G_PAT,
	},
	{
		id: 'c16-ke-dividendos',
		nombre: 'Costo del patrimonio por el modelo de dividendos',
		tex: 'k_e = \\dfrac{D}{P} + g',
		variables: [
			{ s: 'D', d: 'dividendo por acción que pagará la empresa' },
			{ s: 'P', d: 'precio de mercado de la acción' },
			{ s: 'g', d: 'tasa esperada de crecimiento constante de los dividendos' },
		],
		regla: 'Solo para empresas en funcionamiento que cotizan. En esta fórmula, D y P no son deuda y patrimonio.',
		tema: PAT,
		grupo: G_PAT,
	},

	// ---------- Costo promedio ponderado ----------
	{
		id: 'c16-balance',
		nombre: 'Ecuación contable básica',
		tex: 'A = D + P',
		variables: [{ s: 'A', d: 'valor de los activos' }, D, P],
		tema: CCPP,
		grupo: G_CCPP,
	},
	{
		id: 'c16-wacc',
		nombre: 'Costo de capital promedio ponderado (CCPP o WACC)',
		tex: 'k_0 = r_{\\text{wacc}} = K_d\\,(1 - T_c)\\,\\dfrac{D}{A} + K_e\\,\\dfrac{P}{A}',
		variables: [
			{ s: 'k_0', d: 'rentabilidad exigida a los activos (tasa ponderada)' },
			{ s: 'K_d', d: 'costo de la deuda antes de impuesto' },
			{ s: 'T_c', d: 'tasa de impuesto a las utilidades' },
			{ s: 'K_e', d: 'rentabilidad exigida al patrimonio' },
			{ s: 'D/A,\\ P/A', d: 'proporción de deuda y de patrimonio sobre los activos (suman 1)' },
		],
		regla: 'Descuenta el flujo del proyecto puro. Con ponderadores fijos solo si la deuda es óptima y permanente y el proyecto tiene el riesgo del negocio base. Si D = 0, k₀ = Kₑ.',
		tema: CCPP,
		grupo: G_CCPP,
	},
];
