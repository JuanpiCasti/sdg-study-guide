/** Términos de los complementos de la cursada (bloque valuacion). */
import type { Termino } from './types';

const TF = '/cursada/tipos-de-flujo-y-valuacion/';
const DI = '/cursada/decisiones-bajo-incertidumbre/';
const SP = '/riesgo/analisis-de-riesgo/medicion/';
const CC = '/evaluacion/costo-de-capital/';
const DEU = '/evaluacion/costo-de-capital/costo-de-la-deuda/';
const PAT = '/evaluacion/costo-de-capital/costo-del-patrimonio/';
const CR = '/cursada/creditos/';

export const glosario: Termino[] = [
	// Tipos de flujo y valuación
	{ termino: 'Free cash flow (FCF)', def: 'Flujo de fondos libre: lo que genera la operación después de inversiones y de un impuesto calculado como si la empresa no tuviera deuda. Se descuenta al WACC después de impuestos.', href: TF, cursada: 'FCF' },
	{ termino: 'Capital cash flow (CCF)', def: 'Flujo para accionistas y acreedores juntos, con el impuesto que efectivamente se paga: es el FCF más el ahorro fiscal de los intereses. Se descuenta al WACC antes de impuestos.', href: TF, cursada: 'CCF' },
	{ termino: 'Equity cash flow (ECF)', def: 'Flujo del accionista: lo que queda después de pagar intereses y amortizar deuda, sumando la deuda nueva. Se descuenta a la rentabilidad exigida por el accionista (Ke).', href: TF, cursada: 'Flujo del accionista' },
	{ termino: 'Valor de la empresa (EV)', def: 'Valor de los activos operativos, que pertenece a accionistas y acreedores. Se obtiene descontando el FCF al WACC.', href: TF, cursada: 'Enterprise value' },
	{ termino: 'Valor del patrimonio', def: 'Valor de las acciones: el valor de la empresa menos la deuda neta, o el ECF descontado a Ke.', href: TF, cursada: 'Equity value' },
	{ termino: 'Deuda neta', def: 'Deuda financiera menos la caja y las inversiones líquidas. Es lo que se resta al valor de la empresa para llegar al del patrimonio.', href: TF },
	{ termino: 'Valor terminal', def: 'Valor, al final del período proyectado en detalle, de todos los flujos posteriores. Con crecimiento perpetuo g: FCF(T+1) / (WACC − g).', href: TF, cursada: 'Valor continuo' },
	{ termino: 'Múltiplo', def: 'Relación entre el valor de mercado de empresas comparables y una medida de su desempeño (beneficio, EBITDA, ventas). Aplicada a la empresa que se valúa da una estimación rápida de su valor.', href: TF, cursada: 'Multiplicador' },
	{ termino: 'PER', def: 'Price earning ratio: precio de la acción dividido por el beneficio por acción. Indica cuántos años de beneficio paga el mercado por la acción.', href: TF, cursada: 'P/E' },
	{ termino: 'EV/EBITDA', def: 'Múltiplo que relaciona el valor de la empresa con su EBITDA. Multiplicado por el EBITDA de la empresa que se valúa da su valor, al que hay que restar la deuda neta.', href: TF },
	{ termino: 'Q de Tobin', def: 'Valor de mercado de los activos dividido por su costo de reposición. Mayor que 1 indica que la empresa crea valor y conviene invertir; menor que 1, que lo destruye.', href: TF },
	{ termino: 'Valor intrínseco', def: 'Valor de la empresa tal como está, por el valor actual de sus flujos futuros, sin considerar una adquisición ni una fusión.', href: TF },
	{ termino: 'Precio de compra', def: 'Lo que el comprador paga por la empresa. Suele superar al valor de mercado por un premio que solo se justifica si las sinergias lo cubren.', href: TF },
	{ termino: 'Valor de sinergia', def: 'Valor actual de las mejoras que genera la combinación de dos empresas, más allá de lo que cada una vale por separado: ahorro de costos, aumento de ventas, mejora de procesos, ingeniería financiera y beneficios impositivos.', href: TF },
	{ termino: 'Ganancia económica', def: 'Diferencia entre lo que gana la empresa y el mínimo que exigen sus inversores: capital invertido × (ROIC − WACC). Positiva si la empresa crea valor.', href: TF, cursada: 'EVA' },
	{ termino: 'Enfoque tradicional y enfoque residual', def: 'Dos formas de incorporar el financiamiento: el tradicional evalúa la inversión total a la tasa de la estructura de la empresa (WACC); el residual evalúa solo el aporte de los accionistas, con su financiamiento específico, a la tasa del patrimonio (Ke).', href: TF },

	// Tasa de descuento
	{ termino: 'Tasa de corte por componentes', def: 'Tasa de descuento armada como la tasa libre de riesgo más primas por riesgo país, del sector, de la empresa y por desconocimiento del negocio.', href: CC },
	{ termino: 'Puntos básicos', def: 'Centésimas de punto porcentual: 100 puntos básicos son 1%. El riesgo país se informa en puntos básicos.', href: CC, cursada: 'p.b.' },
	{ termino: 'Rendimiento al vencimiento (YTM)', def: 'Tasa que iguala la cotización de un bono con el valor actual de sus cupones y del nominal. Es el costo de la deuda a valores de mercado.', href: DEU, cursada: 'YTM' },
	{ termino: 'Modelo de crecimiento de dividendos', def: 'Estima el costo del patrimonio como el rendimiento del dividendo esperado sobre el precio de la acción más su crecimiento constante: D1/P0 + g.', href: PAT, cursada: 'DGM' },
	{ termino: 'Tasa de reparto (payout)', def: 'Proporción del beneficio que se reparte como dividendo. Su complemento es la tasa de retención, que junto con el ROE determina el crecimiento sostenible.', href: PAT, cursada: 'Payout' },

	// Sensibilización probabilística
	{ termino: 'Sensibilización probabilística', def: 'Tratamiento de los flujos como variables aleatorias, estimadas con escenarios y una distribución, para obtener el valor esperado del VAN, su desvío y la probabilidad de que sea positivo.', href: SP },
	{ termino: 'Distribución triangular', def: 'Distribución definida por un valor pesimista, uno más probable y uno optimista, con los tres con el mismo peso en la media: (a + b + c)/3.', href: SP },
	{ termino: 'Distribución beta simplificada', def: 'Distribución de tres valores que le da cuatro veces más peso al más probable: media (a + 4b + c)/6 y varianza ((c − a)/6)².', href: SP, cursada: 'Beta' },
	{ termino: 'Distribución rectangular', def: 'Distribución uniforme entre un mínimo y un máximo, con todos los valores intermedios igual de probables.', href: SP, cursada: 'Uniforme' },

	// Decisiones bajo incertidumbre
	{ termino: 'Certeza', def: 'Situación en la que cada decisión tiene un único resultado posible, conocido de antemano.', href: DI, cursada: 'Certidumbre' },
	{ termino: 'Conflicto', def: 'Situación de decisión en la que los resultados dependen de lo que haga un oponente. Se estudia con teoría de juegos.', href: DI },
	{ termino: 'Estados de la naturaleza', def: 'Escenarios futuros posibles que el decisor no controla y que determinan el resultado de cada alternativa.', href: DI, cursada: 'Eventos o escenarios' },
	{ termino: 'Matriz de decisión', def: 'Tabla con las alternativas en las filas, los estados de la naturaleza en las columnas y el resultado de cada combinación en las celdas.', href: DI, cursada: 'Tabla de resultados' },
	{ termino: 'Criterio de Laplace', def: 'Ante la falta total de información, supone todos los estados igual de probables y elige la alternativa de mayor resultado promedio.', href: DI },
	{ termino: 'Criterio de Wald', def: 'Criterio pesimista (maximin): elige la alternativa cuyo peor resultado es el mejor.', href: DI, cursada: 'Maximin' },
	{ termino: 'Criterio maximax', def: 'Criterio optimista: elige la alternativa con el mejor resultado posible, sin considerar las pérdidas.', href: DI },
	{ termino: 'Criterio de Hurwicz', def: 'Pondera el peor y el mejor resultado de cada alternativa con un índice de pesimismo θ: H = θ·mín + (1 − θ)·máx, y elige el mayor.', href: DI },
	{ termino: 'Criterio de Savage', def: 'Minimiza la máxima pérdida de oportunidad (arrepentimiento) de cada alternativa.', href: DI, cursada: 'Minimax' },
	{ termino: 'Pérdida de oportunidad', def: 'Diferencia entre el mejor resultado posible de un estado y el resultado de la alternativa elegida en ese estado.', href: DI, cursada: 'Arrepentimiento' },

	// Créditos
	{ termino: 'Costo financiero total (CFT)', def: 'Tasa efectiva anual que incluye, además del interés, los seguros, gastos de otorgamiento, comisiones, IVA y demás cargos del crédito. Es la que sirve para comparar préstamos.', href: CR, cursada: 'CFT' },
	{ termino: 'Período de gracia', def: 'Plazo inicial de un crédito en el que no se amortiza capital: se pagan solo intereses (gracia parcial) o no se paga nada y los intereses se capitalizan (gracia total).', href: CR },
	{ termino: 'Utilidad por acción (UPA)', def: 'Utilidad neta dividida por la cantidad de acciones. Con deuda, varía más que el resultado operativo: es el efecto palanca de los intereses.', href: CR, cursada: 'EPS' },
];
