/**
 * Fórmulas de los complementos de la cursada (no son del libro).
 * Ids con prefijo cu-. Los que ya existen en un capítulo se reutilizan por id.
 */
import type { FormulaDef } from './types';

const CR = '/cursada/creditos/';
const TA = '/cursada/tasas-equivalentes/';
const BA = '/cursada/balance/';

export const formulas: FormulaDef[] = [
	// ---------- Créditos ----------
	{
		id: 'cu-aleman',
		nombre: 'Sistema alemán: amortización constante',
		tex: 'A = \\dfrac{P}{n} \\qquad C_t = A + S_{t-1}\\, i',
		variables: [
			{ s: 'A', d: 'amortización del capital, igual en todas las cuotas' },
			{ s: 'P', d: 'monto del préstamo' },
			{ s: 'n', d: 'número de cuotas' },
			{ s: 'S_{t-1}', d: 'saldo de la deuda al inicio del período t' },
			{ s: 'C_t', d: 'cuota del período t (decreciente)' },
		],
		tema: CR,
		grupo: 'Créditos',
	},
	{
		id: 'cu-americano',
		nombre: 'Sistema americano: capital al final',
		tex: 'C_t = P\\,i \\;\\; (t < n) \\qquad C_n = P\\,i + P',
		variables: [
			{ s: 'P\\,i', d: 'interés de cada período, constante porque el saldo no baja' },
			{ s: 'C_n', d: 'última cuota: interés más todo el capital' },
		],
		tema: CR,
		grupo: 'Créditos',
	},
	{
		id: 'cu-van-deuda',
		nombre: 'Valor actual del flujo de la deuda',
		tex: 'VAN_{\\text{deuda}} = P - \\sum_{t=1}^{n} \\dfrac{A_t + I_t\\,(1 - t_c)}{(1 + k)^{t}}',
		variables: [
			{ s: 'A_t,\\ I_t', d: 'amortización e interés del período t' },
			{ s: 't_c', d: 'tasa del impuesto a las ganancias' },
			{ s: 'k', d: 'tasa con la que se compara: la del préstamo, el costo efectivo de la deuda o la del inversionista' },
		],
		regla: 'Con k = i y sin impuestos da cero en los tres sistemas. Para elegir sistema se compara a la tasa del inversionista, no por el interés total.',
		tema: CR,
		grupo: 'Créditos',
	},
	{
		id: 'cu-apalancamiento-van',
		nombre: 'Apalancamiento financiero (convención de la cátedra)',
		tex: 'VAN_{\\text{accionista}}(k) - VAN_{\\text{puro}}(k) = VAN_{\\text{deuda}}(k)',
		variables: [
			{ s: 'k', d: 'tasa de corte del proyecto, la misma para los dos flujos' },
			{ s: 'VAN_{\\text{puro}}', d: 'VAN del flujo sin préstamo' },
			{ s: 'VAN_{\\text{accionista}}', d: 'VAN del flujo con préstamo, intereses y amortización' },
			{ s: 'VAN_{\\text{deuda}}(k)', d: 'valor actual, a la tasa k, del préstamo menos las amortizaciones y los intereses netos de impuesto' },
		],
		regla: 'Apalancamiento positivo si es mayor que cero: el préstamo cuesta, neto de impuestos, menos que k.',
		tema: CR,
		grupo: 'Créditos',
	},

	// ---------- Tasas equivalentes ----------
	{
		id: 'cu-tea',
		nombre: 'Tasa efectiva anual a partir de la nominal',
		tex: 'TEA = \\left(1 + \\dfrac{TNA}{m}\\right)^{m} - 1',
		variables: [
			{ s: 'TNA', d: 'tasa nominal anual (proporcional, sin capitalizar)' },
			{ s: 'm', d: 'capitalizaciones por año (12 si es mensual, 6 si es bimestral, …)' },
			{ s: '\\tfrac{TNA}{m}', d: 'tasa efectiva de cada subperíodo' },
		],
		regla: 'La TNA coincide con la TEA solo si capitaliza una vez por año.',
		tema: TA,
		grupo: 'Tasas equivalentes',
	},
	{
		id: 'cu-tea-dias',
		nombre: 'Tasa efectiva a partir de la nominal, con plazos en días',
		tex: 'i_{(w)} = \\left(1 + TNA \\cdot \\dfrac{d}{365}\\right)^{w/d} - 1',
		variables: [
			{ s: 'd', d: 'días de cada período de capitalización (30 si es «cada 30 días»)' },
			{ s: 'w', d: 'días del plazo en que se quiere expresar la tasa efectiva (365 para la TEA)' },
		],
		tema: TA,
		grupo: 'Tasas equivalentes',
	},
	{
		id: 'cu-equivalente',
		nombre: 'Tasa efectiva equivalente para otro plazo',
		tex: 'i_{b} = (1 + i_{a})^{\\,p_b / p_a} - 1',
		variables: [
			{ s: 'i_a', d: 'tasa efectiva conocida, del plazo p_a' },
			{ s: 'i_b', d: 'tasa efectiva equivalente para el plazo p_b' },
			{ s: 'p_a,\\ p_b', d: 'plazos en la misma unidad (por ejemplo, meses)' },
		],
		regla: 'Ejemplo: mensual a partir de la TEA, (1 + TEA)^{1/12} − 1.',
		tema: TA,
		grupo: 'Tasas equivalentes',
	},
	{
		id: 'cu-tna-desde-tea',
		nombre: 'TNA equivalente a una TEA',
		tex: 'TNA_{m} = m\\left[(1 + TEA)^{1/m} - 1\\right]',
		variables: [{ s: 'm', d: 'capitalizaciones por año de la TNA buscada' }],
		tema: TA,
		grupo: 'Tasas equivalentes',
	},
	{
		id: 'cu-continua',
		nombre: 'Límite con capitalización continua',
		tex: 'TEA_{\\infty} = e^{\\,TNA} - 1',
		variables: [{ s: 'e', d: 'base de los logaritmos naturales (≈ 2,718)' }],
		tema: TA,
		grupo: 'Tasas equivalentes',
	},

	// ---------- Balance ----------
	{
		id: 'cu-pn',
		nombre: 'Patrimonio neto',
		tex: 'PN = \\text{Activo} - \\text{Pasivo} = \\text{Capital} + \\text{Resultados acumulados}',
		variables: [
			{ s: '\\text{Activo}', d: 'bienes y derechos de la empresa' },
			{ s: '\\text{Pasivo}', d: 'deudas con terceros' },
		],
		regla: 'Los dos caminos tienen que dar el mismo número.',
		tema: BA,
		grupo: 'Balance y apalancamiento',
	},
	{
		id: 'cu-roe-apalancado',
		nombre: 'Rentabilidad del patrimonio con deuda',
		tex: 'ROE = \\dfrac{(r\\,A - K_d\\,D)(1 - t)}{P} = (1 - t)\\left[r + (r - K_d)\\,\\dfrac{D}{P}\\right]',
		variables: [
			{ s: 'r', d: 'rendimiento operativo de los activos antes de impuestos (EBIT / Activo)' },
			{ s: 'K_d', d: 'tasa de la deuda' },
			{ s: 'D,\\ P,\\ A', d: 'deuda, patrimonio y activo (A = D + P)' },
			{ s: 't', d: 'tasa del impuesto a las ganancias' },
		],
		regla: 'Apalancamiento positivo si r > Kd: la deuda sube el ROE. Negativo si r < Kd.',
		tema: BA,
		grupo: 'Balance y apalancamiento',
	},
	{
		id: 'cu-autonomia',
		nombre: 'Razón de autonomía y deuda sobre activo (no son el ROE)',
		tex: '\\begin{aligned} \\text{Autonomía} &= \\dfrac{PN}{\\text{Activo}}\\\\ \\text{Deuda sobre activo} &= \\dfrac{\\text{Pasivo}}{\\text{Activo}} \\end{aligned}',
		variables: [
			{ s: '\\tfrac{PN}{\\text{Activo}}', d: 'qué parte del activo financian los dueños: un ratio de estructura, no de rentabilidad' },
			{ s: '\\tfrac{\\text{Pasivo}}{\\text{Activo}}', d: 'qué parte del activo financian los terceros; las dos razones suman 1' },
		],
		regla: 'El ROE es utilidad neta / PN. La cursada llama endeudamiento a Deuda / PN, no a Pasivo / Activo.',
		tema: BA,
		grupo: 'Balance y apalancamiento',
	},
];
