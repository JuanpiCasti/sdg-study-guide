/**
 * Contenido del machete de una hoja A4: lo justo para el parcial de Sistemas de
 * Gestión. Cada bloque tiene renglones con nombre corto, expresión en TeX y una
 * aclaración breve. Las expresiones coinciden con las de las páginas de cada tema.
 */
export interface Renglon {
	/** nombre corto (texto) */
	n?: string;
	/** expresión en TeX (opcional: hay renglones solo de texto) */
	tex?: string;
	/** aclaración corta: variables o regla de uso */
	nota?: string;
}

export interface Bloque {
	id: string;
	titulo: string;
	/** de dónde sale: capítulo del libro o cursada */
	fuente: string;
	renglones: Renglon[];
	/** lista ordenada en vez de fórmulas (estructura del flujo) */
	lista?: string[];
}

export const bloques: Bloque[] = [
	{
		id: 'precios',
		titulo: 'Precios y demanda',
		fuente: 'Cap. 4',
		renglones: [
			{ n: 'Margen', tex: 'P = \\dfrac{C_u}{1 - j} \\qquad P = C_u\\,(1 + h)', nota: 'j: sobre el precio; h: sobre el costo' },
			{ n: 'Elasticidad precio', tex: 'E_p = \\dfrac{\\Delta Q / Q}{\\Delta P / P}', nota: 'La cátedra usa |E|. Si |E| > 1, subir el precio baja el ingreso total; si |E| < 1, lo sube.' },
			{ n: 'Precios (cátedra)', tex: 'P_{\\min} = CV_u \\quad P_{\\text{téc}} = CT_u \\quad P_{\\text{obj}} = CT_u + \\tfrac{r\\,I}{Q}', nota: 'El costo pone el piso; el mercado, el techo.' },
		],
	},
	{
		id: 'costos',
		titulo: 'Costos y equilibrio',
		fuente: 'Cap. 6',
		renglones: [
			{ n: 'Utilidad', tex: 'R = p\\,q - v\\,q - F' },
			{ n: 'Equilibrio', tex: 'q^{*} = \\dfrac{F}{p - v}' },
			{ n: 'Apalancamiento operativo', tex: 'AO = \\dfrac{q\\,(p - v)}{q\\,(p - v) - F}' },
			{ n: 'Merma', tex: 'Q_{\\text{compra}} = \\dfrac{Q_{\\text{efectiva}}}{1 - \\%\\,\\text{merma}}', nota: 'Dividir, no multiplicar por (1 + %)' },
			{ n: 'Sueldo anual', tex: '\\text{mensual} \\times 13 \\;(+\\,\\text{cargas sociales})', nota: 'El 13.º es el SAC' },
		],
	},
	{
		id: 'ratios',
		titulo: 'Ratios y apalancamiento',
		fuente: 'Cursada',
		renglones: [
			{ n: 'Estructura', tex: '\\text{End.} = \\dfrac{D}{PN} \\quad \\text{Mult.} = \\dfrac{A}{PN} = 1 + \\dfrac{D}{PN}' },
			{ n: 'DuPont', tex: 'ROE = \\dfrac{RN}{V} \\cdot \\dfrac{V}{A} \\cdot \\dfrac{A}{PN}' },
			{ n: 'Grados', tex: 'GAO = \\dfrac{MC}{UAII} \\quad GAF = \\dfrac{UAII}{UAI}', nota: 'GAT = GAO · GAF = MC / UAI' },
			{ n: 'Ciclo de efectivo', nota: 'días de inventario + días de cobro − días de pago' },
		],
	},
	{
		id: 'kt',
		titulo: 'Capital de trabajo',
		fuente: 'Cap. 12',
		renglones: [
			{ n: 'Contable (perfil)', tex: 'KT = AC - PC' },
			{ n: 'Período de desfase', tex: 'ICT = \\dfrac{C_a}{365}\\, n_d', nota: 'Ca: costo anual; nd: días de desfase' },
			{ n: 'Déficit máximo acumulado', tex: 'ICT = \\max_m \\left(-\\textstyle\\sum_{\\tau \\le m} (Y_\\tau - E_\\tau)\\right)' },
			{ nota: 'La guía también lo da en meses de costo, como monto o por condiciones comerciales. Cada aumento se invierte un período antes; todo se recupera al final.' },
		],
	},
	{
		id: 'desecho',
		titulo: 'Valor de desecho',
		fuente: 'Cap. 13',
		renglones: [
			{ n: 'Contable', tex: 'VD = \\sum_j \\left(I_j - \\dfrac{I_j}{n_j}\\,d_j\\right)', nota: 'n: vida útil; d: años depreciados' },
			{ n: 'Comercial', tex: 'VD = VV - t\\,(VV - VL)' },
			{ n: 'Económico', tex: 'VD = \\dfrac{(B - C)_k - Dep_k}{i} \\quad \\text{o} \\quad \\dfrac{\\cdots}{i - g}' },
		],
	},
	{
		id: 'flujo',
		titulo: 'Flujo de fondos del inversionista',
		fuente: 'Cap. 14',
		renglones: [],
		lista: [
			'Ventas netas de descuentos',
			'− IIBB − costos variables y fijos',
			'= EBITDA',
			'− depreciaciones y amortizaciones',
			'± resultado por venta de activos (VV − VL)',
			'= EBIT',
			'− intereses del préstamo',
			'= Utilidad antes de impuestos',
			'− impuesto a las ganancias',
			'= Utilidad después de impuestos',
			'+ depreciaciones, amortizaciones y VL (no son caja)',
			'− inversiones ± variación de KT',
			'+ valor de desecho y recupero de KT',
			'+ préstamo − amortización de la deuda',
			'= Flujo de fondos del inversionista',
		],
	},
	{
		id: 'horizonte',
		titulo: 'Impuestos y fin del horizonte',
		fuente: 'Cursada',
		renglones: [
			{ n: 'Pérdida', nota: 'Si «proyecta utilidades», el impuesto negativo es un ahorro. Si no, impuesto 0 y la pérdida se descuenta el año siguiente.' },
			{ n: 'Fin del horizonte', nota: 'Activo vendido: VV gravado y VL como gasto. No vendido: se da de baja el VL (ahorra t · VL).' },
			{ n: 'Momentos', nota: '«A comienzo del año N» va en N − 1. IVA incluido: dividir por 1,21.' },
		],
	},
	{
		id: 'creditos',
		titulo: 'Créditos',
		fuente: 'Cursada',
		renglones: [
			{ n: 'Francés: cuota', tex: 'C = P\\,\\dfrac{i\\,(1+i)^n}{(1+i)^n - 1}' },
			{ n: 'Tabla', tex: 'I_t = S_{t-1}\\,i \\quad A_t = C_t - I_t \\quad S_t = S_{t-1} - A_t' },
			{ n: 'Alemán', tex: 'A = P/n \\quad C_t = A + S_{t-1}\\,i' },
			{ n: 'Americano', nota: 'Solo intereses $$P\\,i$$; todo el capital en la última cuota.' },
			{ nota: 'A la tasa del préstamo los tres valen P hoy: el interés total no sirve para elegir.' },
		],
	},
	{
		id: 'tasas',
		titulo: 'Tasas',
		fuente: 'Cursada · cap. 15',
		renglones: [
			{ n: 'TNA a TEA', tex: 'TEA = \\left(1 + \\dfrac{TNA}{m}\\right)^{m} - 1', nota: 'm: capitalizaciones por año' },
			{ n: 'Equivalente', tex: 'i_b = (1 + i_a)^{p_b / p_a} - 1', nota: 'Mensual: $$(1+TEA)^{1/12}-1$$, nunca TEA/12' },
			{ n: 'Real', tex: 'R = \\dfrac{r - \\phi}{1 + \\phi}' },
		],
	},
	{
		id: 'criterios',
		titulo: 'Criterios de evaluación',
		fuente: 'Cap. 15',
		renglones: [
			{ n: 'Valor futuro / actual', tex: 'VF = VA\\,(1+i)^n \\qquad VA = \\dfrac{VF}{(1+i)^n}' },
			{ n: 'Anualidad', tex: 'VA = C\\,\\dfrac{1 - (1+i)^{-n}}{i}' },
			{ n: 'VAN', tex: 'VAN = \\sum_{t=1}^{n} \\dfrac{BN_t}{(1+i)^t} - I_0', nota: 'Excel: =VNA(tasa; F1:Fn) + F0. Aceptar si VAN ≥ 0' },
			{ n: 'TIR', tex: '\\sum_{t=1}^{n} \\dfrac{BN_t}{(1+r)^t} - I_0 = 0', nota: 'Aceptar si r ≥ tasa. Con flujos no convencionales, usar el VAN' },
			{ n: 'Payback descontado', nota: 'Acumular $$BN_t/(1+i)^t$$ hasta igualar $$I_0$$.' },
			{ n: 'VAE', tex: 'VAE = \\dfrac{VAN}{\\sum_{t=1}^{n} (1+i)^{-t}}' },
			{ n: 'ROA / ROE', tex: 'ROA = \\dfrac{BN_{\\text{sin deuda}}}{\\text{Activos}} \\quad ROE = \\dfrac{BN_{\\text{con deuda}}}{PN}' },
		],
	},
	{
		id: 'capital',
		titulo: 'Costo de capital',
		fuente: 'Cap. 16',
		renglones: [
			{ n: 'Deuda', tex: 'K_d\\,(1 - t) \\qquad K_d = \\dfrac{\\sum D_j\\, i_j}{\\sum D_j}' },
			{ n: 'WACC', tex: 'k_0 = K_d\\,(1 - t)\\,\\dfrac{D}{A} + K_e\\,\\dfrac{P}{A}' },
			{ n: 'CAPM', tex: 'K_e = R_f + \\beta\\,(R_m - R_f) \\;[+\\,\\text{riesgo país}]', nota: 'El riesgo país va solo si Rf, Rm y β son de EE. UU. Si no cotiza, la cátedra usa $$K_e = UN/PN$$.' },
			{ n: 'Beta', tex: '\\beta_{cd} = \\beta_{sd}\\left[1 + (1 - t)\\,\\dfrac{D}{P}\\right]', nota: '$$\\beta = Cov(R_i, R_m)/Var(R_m)$$' },
		],
	},
	{
		id: 'reglas',
		titulo: 'Qué tasa va con qué flujo',
		fuente: 'Cap. 14 y 16',
		renglones: [
			{ nota: 'Cátedra: VAN puro y VAN del accionista con la misma tasa de corte k.' },
			{ n: 'Apalancamiento', tex: 'VAN_{acc} - VAN_{puro} = VAN_{deuda}(k)', nota: 'Positivo si la deuda cuesta, neta de impuestos, menos que k. Con la misma tasa, igual suma el ahorro tributario.' },
			{ nota: 'Libro: el flujo del inversionista va a Ke (sube con la deuda); el del proyecto, a la tasa de los activos o WACC.' },
			{ n: 'VAN ajustado', tex: 'VAN_{\\text{proyecto}} + VAN_{\\text{deuda}}' },
			{ n: 'Tipos de flujo', tex: 'FCF \\to WACC \\qquad ECF \\to K_e', nota: 'CCF = FCF + I · t, a la WACC antes de impuestos. V = E + D por los tres caminos.' },
			{ n: 'Valor terminal', tex: 'VT_T = \\dfrac{FCF_T\\,(1 + g)}{WACC - g}' },
			{ nota: 'Todo es incremental: entra solo lo que cambia con el proyecto.' },
		],
	},
	{
		id: 'incertidumbre',
		titulo: 'Riesgo e incertidumbre',
		fuente: 'Cursada · cap. 17',
		renglones: [
			{ n: 'Laplace · Wald · maximax', nota: 'Mayor promedio · mayor de los mínimos · mayor de los máximos.' },
			{ n: 'Hurwicz', tex: 'H = \\theta\\,\\min + (1 - \\theta)\\,\\max', nota: 'θ: índice de pesimismo (cátedra).' },
			{ n: 'Savage', nota: 'Arrepentimiento = mejor de la columna − resultado; elegir el menor de los máximos.' },
			{ n: 'E(VAN)', tex: 'E(VAN) = \\sum_t \\dfrac{E(X_t)}{(1+k)^t}', nota: 'Beta: $$E = (a + 4b + c)/6$$, $$\\sigma = (c - a)/6$$. Triangular: $$E = (a + b + c)/3$$.' },
			{ n: 'Varianza', tex: '\\text{indep.: } \\sum_t \\dfrac{\\sigma_t^2}{(1+k)^{2t}} \\quad \\text{correl.: } \\Big[\\sum_t \\dfrac{\\sigma_t}{(1+k)^{t}}\\Big]^2' },
			{ n: 'Probabilidad', tex: 'P(VAN > 0) = \\Phi\\big(E(VAN)/\\sigma\\big)' },
		],
	},
];
