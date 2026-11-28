/** Términos del glosario del capítulo 14. */
import type { Termino } from './types';

const BASE = '/estudio-financiero/flujos-de-caja/';
const IDX = BASE;
const EST = `${BASE}estructura/`;
const INV = `${BASE}flujo-del-inversionista/`;
const DEU = `${BASE}flujo-de-la-deuda/`;
const EM = `${BASE}empresas-en-marcha/`;
const EB = `${BASE}ebitda/`;

export const glosario: Termino[] = [
	{ termino: 'Angustia financiera', def: 'Situación de deuda elevada que genera señales adversas en clientes, proveedores, bancos, trabajadores y canales de distribución, y termina afectando el flujo de los activos. En inglés, financial distress.', href: DEU },
	{ termino: 'Base imponible', def: 'Resultado antes de impuesto sobre el que se calcula el impuesto a las utilidades. Los gastos no desembolsables y los intereses la reducen.', href: EST, cursada: 'Utilidad ADI' },
	{ termino: 'Beneficio tributario de la deuda', def: 'Ahorro de impuesto que se obtiene porque los intereses del préstamo se deducen de la base imponible.', href: INV, cursada: 'Escudo fiscal' },
	{ termino: 'Beneficios no afectos a impuesto', def: 'Ingresos del flujo que no provienen de la operación y no pagan impuesto, como el valor de desecho y la recuperación del capital de trabajo.', href: EST },
	{ termino: 'Costo efectivo de la deuda', def: 'Gasto financiero neto del ahorro tributario: CD (1 − t). Con una tasa en lugar de un monto se habla de tasa efectiva de la deuda.', href: INV, cursada: 'Kd (1 − t)' },
	{ termino: 'Costos sepultados', def: 'Obligaciones de pago contraídas en el pasado, aunque parte esté pendiente. Son inevitables, así que no son relevantes para la decisión.', href: EM },
	{ termino: 'Depreciación lineal', def: 'Método que reparte el valor del activo en partes iguales durante los años que permite la ley, sin valor residual. Es la convención habitual en los estudios de viabilidad.', href: IDX },
	{ termino: 'EBITDA', def: 'Resultado antes de intereses, impuestos, depreciaciones y amortizaciones. Mide el rendimiento operacional puro; no es un flujo de caja ni un resultado contable.', href: EB },
	{ termino: 'Egresos iniciales', def: 'Total de la inversión requerida antes de la puesta en marcha del proyecto. Se registran en el momento cero.', href: IDX },
	{ termino: 'Egresos no afectos a impuesto', def: 'Inversiones en activos y en capital de trabajo: no cambian la riqueza contable de la empresa por el solo hecho de hacerlas, así que no se descuentan del impuesto.', href: EST },
	{ termino: 'Endeudamiento óptimo', def: 'Nivel de deuda que maximiza el valor del proyecto o de la empresa: aquel donde el beneficio marginal de la deuda se iguala con su costo marginal.', href: DEU },
	{ termino: 'Flujo de caja de la deuda', def: 'Préstamo recibido menos el costo efectivo de los intereses y las amortizaciones. Descontado a la tasa del préstamo, su VAN es el valor actual del ahorro tributario.', href: DEU },
	{ termino: 'Flujo de caja del inversionista', def: 'Flujo que agrega al del proyecto el préstamo, los intereses (antes de impuesto) y la amortización de la deuda. Mide la rentabilidad de los recursos propios.', href: INV, cursada: 'Flujo de fondos del inversionista' },
	{ termino: 'Flujo de caja del proyecto', def: 'Flujo que mide la rentabilidad de toda la inversión, sin importar de dónde vienen los fondos. También se llama flujo de la rentabilidad de los activos o del proyecto puro.', href: EST, cursada: 'Flujo de fondos del proyecto' },
	{ termino: 'Flujo incremental', def: 'Diferencia entre el flujo con proyecto y el flujo de la situación actual. En empresas en marcha solo cuentan los costos y beneficios que cambian.', href: EM, cursada: '“Todo es incremental”' },
	{ termino: 'Gastos no desembolsables', def: 'Gastos deducibles de impuesto que no son salidas de caja: depreciación, amortización de intangibles y valor libro de los activos vendidos. Se restan para calcular el impuesto y se vuelven a sumar.', href: EST, cursada: 'GND' },
	{ termino: 'Horizonte de evaluación', def: 'Número de períodos que abarca el flujo de caja. Depende de la vida útil, la obsolescencia y la estabilidad del entorno; los flujos posteriores pueden recogerse en el valor de desecho.', href: IDX },
	{ termino: 'Ingresos y egresos afectos a impuesto', def: 'Los que aumentan o disminuyen la utilidad contable: ventas, venta de activos, costos de fabricación, gastos de administración y ventas.', href: EST },
	{ termino: 'Ingresos y egresos de operación', def: 'Entradas y salidas reales de caja de la operación, en el momento en que ocurren y no cuando se devengan.', href: IDX },
	{ termino: 'Momento cero', def: 'Período del flujo que reúne todos los egresos previos a la puesta en marcha del proyecto.', href: IDX, cursada: 'Año 0' },
	{ termino: 'Proyecto puro', def: 'Proyecto evaluado sin financiamiento: su flujo es el de los activos y se descuenta a la tasa exigida a los activos. También se llama proyecto económico.', href: DEU },
	{ termino: 'Proyectos de abandono', def: 'Proyectos que eliminan áreas de negocio no rentables o liberan recursos para invertir en otros más rentables.', href: EM },
	{ termino: 'Proyectos de internalización', def: 'Proyectos que traen a la empresa procesos o servicios hechos por terceros, para aumentar la productividad o el nivel de actividad aprovechando capacidades ociosas.', href: EM },
	{ termino: 'Rentabilidad del patrimonio', def: 'Rentabilidad de los recursos propios. Se calcula con el flujo del inversionista; en el VAN ajustado se la llama TIR del patrimonio.', href: INV },
	{ termino: 'Resultado operacional neto', def: 'Resultado después de impuesto más los ajustes por gastos no desembolsables: lo que genera la operación antes de inversiones y valor de desecho.', href: EST },
	{ termino: 'Tabla de desarrollo del crédito', def: 'Tabla que separa cada cuota del préstamo en interés (saldo por tasa) y amortización (cuota menos interés), con el saldo de la deuda de cada período.', href: INV, cursada: 'Tabla de amortización (sistema francés)' },
	{ termino: 'Tasa efectiva de la deuda', def: 'Tasa del préstamo neta del ahorro tributario: TD (1 − t).', href: INV, cursada: 'Kd (1 − t)' },
	{ termino: 'Valor libro', def: 'Parte del valor de compra de un activo que todavía no se depreció. Al venderlo, se resta como gasto no desembolsable y la utilidad o pérdida contable paga o ahorra impuesto.', href: IDX, cursada: 'VL' },
];
