/** Términos de los complementos de la cursada (bloque practica). */
import type { Termino } from './types';

const CI = '/cursada/caso-integral/';
const KT = '/cursada/capital-de-trabajo/';
const BC = '/cursada/business-case/';
const M2 = '/cursada/modulo-ii/';

export const glosario: Termino[] = [
	{ termino: 'Quebranto impositivo', def: 'Pérdida fiscal de un año que no paga impuesto y se puede descontar de las utilidades de los años siguientes. Si la empresa tiene otras utilidades en ese año, la pérdida del proyecto se toma en cambio como ahorro de impuesto inmediato.', href: CI, cursada: 'Quebranto' },
	{ termino: 'SAC', def: 'Sueldo anual complementario (aguinaldo): medio sueldo en junio y otro medio en diciembre. Lleva cargas sociales, así que el costo anual de un sueldo es 13 sueldos más cargas.', href: CI },
	{ termino: 'Cargas sociales', def: 'Contribuciones a cargo del empleador que se suman al sueldo bruto (jubilación, obra social y otras). En los ejercicios se dan como un porcentaje del sueldo.', href: CI },
	{ termino: 'Merma', def: 'Material que se pierde en el proceso productivo. Obliga a comprar más de lo que queda en el producto terminado.', href: CI, cursada: 'Desperdicio' },
	{ termino: 'Baja del valor contable', def: 'Convención de la cátedra para el final del horizonte: el valor libro de un activo que no se vende se anota como gasto no desembolsable en el último año, lo que genera un ahorro de impuesto igual a t · VL.', href: CI, cursada: 'Valor contable al cierre' },
	{ termino: 'Condiciones comerciales', def: 'Plazos de cobro a clientes, de pago a proveedores y política de stock. Determinan el capital de trabajo por la tabla mensual del déficit máximo.', href: KT },
	{ termino: 'CAC', def: 'Costo de adquisición de clientes: gasto de marketing y ventas de un período dividido por los clientes nuevos que trajo.', href: BC },
	{ termino: 'LTV', def: 'Valor de vida del cliente: margen que deja un cliente durante toda su permanencia. Con churn constante, ARPU · margen / churn.', href: BC },
	{ termino: 'Churn', def: 'Tasa de bajas: fracción de los clientes activos que deja el servicio en cada período. Su inversa es la vida media del cliente.', href: BC },
	{ termino: 'ARPU', def: 'Ingreso promedio por usuario o cliente en un período.', href: BC },
	{ termino: 'TAM, SAM y SOM', def: 'Mercado total, mercado al que el producto puede llegar con su propuesta y canal, y porción que se espera captar en el horizonte. El SOM es el que alimenta la proyección de ventas.', href: BC },
	{ termino: 'NOPAT', def: 'Resultado operativo después de impuestos: EBIT · (1 − t). Es el punto de partida del flujo de fondos libre.', href: BC },
	{ termino: 'MAAN', def: 'Mejor alternativa para un acuerdo de negocio: lo que se hace si la negociación fracasa. Es la vara para juzgar si un acuerdo conviene; por debajo de ella no se acepta.', href: M2, cursada: 'MAAN (BATNA en inglés)' },
	{ termino: 'ZOPA', def: 'Zona de posible acuerdo: el rango entre los precios de reserva de las dos partes. Si no se superponen, no hay acuerdo posible.', href: M2 },
	{ termino: 'Rapport', def: 'Sintonía con el interlocutor que facilita la comunicación. En PNL se construye con empatía, calibración y acompasamiento.', href: M2 },
	{ termino: 'RAPID', def: 'Herramienta de Bain para asignar roles en una decisión: recomendar, acordar (veto), ejecutar, aportar información y decidir.', href: M2 },
];
