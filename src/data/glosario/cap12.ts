/** Términos del glosario del capítulo 12 (Las inversiones del proyecto). */
import type { Termino } from './types';

const INV = '/estudio-financiero/inversiones/';
const CAL = '/estudio-financiero/inversiones/calendario-de-inversiones/';
const KT = '/estudio-financiero/inversiones/capital-de-trabajo/';

export const glosario: Termino[] = [
	{ termino: 'Activos fijos', def: 'Bienes tangibles que se usan en el proceso productivo o lo apoyan: terrenos, obras físicas, equipamiento e infraestructura de servicios. Salvo los terrenos, se deprecian.', href: INV },
	{ termino: 'Activos intangibles', def: 'Servicios o derechos adquiridos necesarios para poner en marcha el proyecto: gastos de organización, patentes y licencias, gastos de puesta en marcha, capacitación, software. Se amortizan.', href: INV },
	{ termino: 'Amortización', def: 'Pérdida de valor contable de un activo intangible. Como la depreciación, no es salida de caja, pero reduce el impuesto.', href: INV, cursada: 'En la cursada, «amortización» es sobre todo la devolución del capital del préstamo (amortización de la deuda)' },
	{ termino: 'Calendario de inversiones', def: 'Detalle de los montos que se invierten en cada período anterior a la puesta en marcha, para incluir el costo de capital de los recursos inmovilizados durante la construcción.', href: CAL },
	{ termino: 'Capital de trabajo', def: 'Recursos, en forma de activos corrientes, necesarios para operar durante un ciclo productivo con una capacidad y un tamaño dados. Es una inversión de largo plazo que se recupera al final.', href: KT, cursada: 'KT' },
	{ termino: 'Capitalización de las inversiones', def: 'Llevar a valor futuro, hasta el momento en que el proyecto queda listo para operar, los desembolsos del calendario de inversiones.', href: CAL },
	{ termino: 'Ciclo productivo', def: 'Proceso que va desde el primer pago de los insumos hasta que se cobra la venta de los productos y el dinero queda disponible para comprar insumos otra vez.', href: KT },
	{ termino: 'Depreciación', def: 'Pérdida de valor contable de un activo fijo. No es salida de caja, pero reduce la utilidad imponible y, con ella, el impuesto. Los terrenos no se deprecian.', href: INV, cursada: 'Gasto no desembolsable (GND)' },
	{ termino: 'Gastos de puesta en marcha', def: 'Gastos de funcionamiento (sueldos, arriendos, publicidad, seguros) que se pagan antes de iniciar la operación. Se registran como inversión en activos intangibles.', href: INV },
	{ termino: 'Método contable del capital de trabajo', def: 'Calcula la inversión como activos circulantes menos pasivos circulantes permanentes. Se recomienda solo en el estudio de perfil.', href: KT },
	{ termino: 'Método del déficit acumulado máximo', def: 'Proyecta los ingresos y egresos de cada mes y toma como inversión en capital de trabajo el mayor déficit del saldo acumulado.', href: KT, cursada: 'Déficit máximo acumulado' },
	{ termino: 'Método del periodo de desfase', def: 'Calcula la inversión en capital de trabajo como el costo de operación diario por los días que pasan entre el primer pago de insumos y el cobro de la venta.', href: KT },
	{ termino: 'Momento cero prima', def: 'Instante en que el proyecto queda listo para operar (0′), distinto del momento cero, que es hoy.', href: CAL },
	{ termino: 'Plan de capex', def: 'Proyección de las inversiones durante la operación: reemplazos de activos y ampliaciones (capital expenditures).', href: INV },
];
