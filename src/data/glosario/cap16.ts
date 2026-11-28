/** Términos del glosario del capítulo 16. */
import type { Termino } from './types';

const IDX = '/evaluacion/costo-de-capital/';
const DEU = '/evaluacion/costo-de-capital/costo-de-la-deuda/';
const CAPM = '/evaluacion/costo-de-capital/capm/';
const PAT = '/evaluacion/costo-de-capital/costo-del-patrimonio/';
const CCPP = '/evaluacion/costo-de-capital/costo-promedio-ponderado/';
const ESC = '/evaluacion/costo-de-capital/escenarios/';

export const glosario: Termino[] = [
	{ termino: 'Angustia financiera', def: 'Situación de una empresa con deuda excesiva: suben el costo del crédito y la probabilidad de quiebra, y clientes, proveedores y trabajadores reaccionan en contra, lo que deteriora el propio flujo operativo. En inglés, financial distress.', href: ESC },
	{ termino: 'Apalancamiento financiero', def: 'Uso de deuda para financiar una inversión. Amplifica la rentabilidad del patrimonio cuando el activo rinde bien y la pérdida cuando rinde mal; por eso eleva el riesgo y el retorno exigido al patrimonio.', href: PAT, cursada: 'Apalancamiento positivo / negativo' },
	{ termino: 'Beta (β)', def: 'Medida del riesgo sistemático: sensibilidad de la rentabilidad de una inversión ante cambios en la rentabilidad del mercado. El mercado tiene beta 1 y un activo libre de riesgo, beta 0.', href: CAPM },
	{ termino: 'Beta con deuda', def: 'Beta del patrimonio de una empresa endeudada: incluye el riesgo operacional y el financiero. Se obtiene apalancando el beta sin deuda.', href: CAPM},
	{ termino: 'Beta sin deuda', def: 'Beta de los activos: refleja solo el riesgo operacional del negocio. Se obtiene desapalancando el beta observado de empresas que cotizan.', href: CAPM},
	{ termino: 'CAPM', def: 'Modelo de valoración de activos de capital: la rentabilidad exigida es la tasa libre de riesgo más el beta por la prima por riesgo de mercado.', href: CAPM, cursada: 'Ke = Rf + β × prima + riesgo país' },
	{ termino: 'Capital patrimonial', def: 'Parte de la inversión que se financia con recursos propios: utilidades retenidas o nuevos aportes de los socios.', href: PAT },
	{ termino: 'Costo de capital', def: 'Tasa con la que se actualizan los flujos de un proyecto: la rentabilidad que se le exige por renunciar a usar los recursos en otros proyectos de riesgo similar.', href: IDX, cursada: 'Tasa de corte' },
	{ termino: 'Costo de capital promedio ponderado (CCPP)', def: 'Promedio del costo de la deuda después de impuesto y del costo del patrimonio, ponderados por su peso en los activos. Sirve como tasa corporativa si la estructura de deuda es óptima y permanente.', href: CCPP, cursada: 'WACC' },
	{ termino: 'Costo de la deuda', def: 'Tasa de interés que se paga por un préstamo o un bono, antes de impuesto. Se simboliza kd.', href: DEU},
	{ termino: 'Costo del patrimonio', def: 'Rentabilidad que el inversionista exige a sus recursos propios: un costo de oportunidad que incluye un premio por el riesgo asumido. Se simboliza ke.', href: PAT},
	{ termino: 'Costo efectivo de la deuda', def: 'Costo de la deuda después de impuesto, kd(1 − t): los intereses son deducibles y reducen el impuesto, siempre que el proyecto tenga utilidades.', href: DEU, cursada: 'Kd(1 − t)' },
	{ termino: 'Estructura de endeudamiento óptima', def: 'Nivel de deuda que maximiza el valor de la empresa: aprovecha el ahorro tributario de los intereses sin que aparezcan los costos de quiebra. Se lo llama también nivel de deuda libre de riesgo.', href: ESC },
	{ termino: 'Línea del mercado de valores', def: 'Recta del CAPM que relaciona el beta con la rentabilidad exigida. Un proyecto conviene si su rentabilidad esperada queda por encima de la recta para su beta.', href: CCPP },
	{ termino: 'Premio por liquidez', def: 'Recargo sobre la tasa de descuento para empresas cuyas acciones no se transan en bolsa: mayor cuanto más difícil es venderlas.', href: CAPM },
	{ termino: 'Prima por riesgo de mercado', def: 'Diferencia entre el retorno esperado del mercado y la tasa libre de riesgo.', href: CAPM},
	{ termino: 'Riesgo país', def: 'Sobretasa que pagan los bonos de un país sobre los del Tesoro de EE. UU. Se suma a una tasa estimada con parámetros estadounidenses para llevarla al país del proyecto.', href: CAPM },
	{ termino: 'Riesgo sistemático', def: 'Parte del riesgo que depende de los movimientos del mercado y no se elimina diversificando. Es el único que remunera el CAPM, y lo mide el beta.', href: CAPM},
	{ termino: 'Riesgo no sistemático', def: 'Riesgo propio de la empresa (huelgas, nuevos competidores) que puede reducirse diversificando la inversión entre varias empresas.', href: CAPM},
	{ termino: 'Tasa corporativa', def: 'Costo de capital de la empresa, usado para evaluar todos sus proyectos. Solo es adecuada para proyectos con el mismo riesgo que el negocio base.', href: CCPP },
	{ termino: 'Tasa exigida a los activos', def: 'Rentabilidad que se exige al proyecto puro, sin considerar cómo se financia. Con el CAPM se calcula con el beta sin deuda; sin deuda, coincide con la exigida al patrimonio.', href: ESC},
	{ termino: 'Tasa libre de riesgo', def: 'Rentabilidad de un instrumento sin riesgo, como los bonos del Tesoro de EE. UU. o del banco central de cada país. Es el piso de la rentabilidad exigida.', href: CAPM},
	{ termino: 'Teoría de portfolio', def: 'Enfoque que explica el riesgo de una inversión por su relación con el conjunto de inversiones del inversionista, y establece una relación positiva entre riesgo y retorno.', href: CAPM },
];
