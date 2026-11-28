/** Términos del glosario del capítulo 6 (Estimación de costos). */
import type { Termino } from './types';

const BASE = '/costos-y-estudio-tecnico/estimacion-de-costos/';
const DIF = BASE;
const SUS = `${BASE}sustitucion-y-produccion/`;
const FC = `${BASE}funciones-de-costos/`;
const CVU = `${BASE}punto-de-equilibrio/`;
const CI = `${BASE}costos-contables-e-iva/`;

export const glosario: Termino[] = [
	{ termino: 'Amortización de intangibles', def: 'Pérdida de valor anual que se reconoce sobre un activo intangible, como el desarrollo de un software. Es el equivalente de la depreciación para los activos no físicos.', href: CI },
	{ termino: 'Análisis costo-volumen-utilidad', def: 'Relaciona costos, ingresos y utilidad para distintos niveles de producción y ventas, con precios y costos unitarios constantes. Permite calcular el punto de equilibrio. Es un análisis de corto plazo.', href: CVU },
	{ termino: 'Apalancamiento operacional', def: 'Cambio porcentual de la utilidad ante un cambio porcentual en las ventas: q(p − v) / [q(p − v) − F]. Es mayor cuanto más cerca del punto de equilibrio se opera. También se llama elasticidad de las ganancias.', href: CVU, cursada: 'Apalancamiento o palanca operativa' },
	{ termino: 'Costo de oportunidad', def: 'Lo que se deja de ganar por destinar un recurso a un uso en lugar de a su mejor alternativa. Para un activo que ya se tiene, es su valor de mercado hoy, no lo que se pagó por él.', href: DIF },
	{ termino: 'Costo hundido', def: 'Costo en el que ya se incurrió y que no puede recuperarse con ninguna decisión, como la compra pasada de un activo. Es irrelevante para decidir.', href: DIF },
	{ termino: 'Costo marginal', def: 'Aumento del costo total al producir una unidad más. En el corto plazo depende solo de los costos variables.', href: FC },
	{ termino: 'Costos diferenciales', def: 'Aumento o disminución de los costos totales que provoca una alternativa frente a la situación base. No coinciden necesariamente con los costos variables: un costo fijo que cambia también es diferencial.', href: DIF },
	{ termino: 'Costos fijos y variables', def: 'Los fijos se pagan en el período sin importar el nivel de producción (dentro de la capacidad dada); los variables dependen de él. Su suma es el costo total.', href: FC },
	{ termino: 'Costos medios', def: 'Costos por unidad: costo fijo medio (CFT/Q), costo variable medio (CVT/Q) y costo medio total (CT/Q), que es la suma de los dos anteriores.', href: FC },
	{ termino: 'Costos no contables', def: 'Costos que buscan medir el efecto neto de una decisión en el resultado, aunque no aparezcan en los estados contables, como el costo de oportunidad o los costos fijos de largo plazo.', href: DIF },
	{ termino: 'Costos sepultados', def: 'Obligaciones de pago contraídas en el pasado, aunque una parte esté pendiente. Son irrelevantes salvo que pueda cambiarse la forma de pago solo en algunas alternativas.', href: DIF },
	{ termino: 'Depreciación', def: 'Pérdida contable de valor de los activos fijos que fija el fisco. No es salida de caja, pero reduce la utilidad y el impuesto; por eso se resta antes del impuesto y se vuelve a sumar después.', href: CI },
	{ termino: 'Economías de escala', def: 'Abaratamiento del costo por unidad al aumentar el volumen, por ejemplo por descuentos en compras grandes. Lo contrario son las deseconomías de escala.', href: FC },
	{ termino: 'Efecto tributario', def: 'Cambio en el impuesto que provoca una decisión. Un mayor costo deducible (depreciación, intereses, un aumento de costos) ahorra impuesto en la proporción de la tasa; un ahorro de costos lo aumenta.', href: CI, cursada: 'Escudo fiscal' },
	{ termino: 'IVA crédito e IVA débito', def: 'El IVA crédito es el pagado en las compras, que la empresa descuenta; el IVA débito es el cobrado en las ventas, que debe pagar al fisco. El IVA de la inversión se recupera con el débito neto de la operación, y financiarlo tiene un costo de oportunidad.', href: CI },
	{ termino: 'Margen de contribución', def: 'Diferencia entre el precio unitario y el costo variable unitario. Es lo que aporta cada unidad a cubrir los costos fijos y, después, a la utilidad.', href: CVU },
	{ termino: 'Punto de equilibrio', def: 'Cantidad que deja utilidad cero: q* = F / (p − v). Por encima hay ganancia; por debajo, pérdida.', href: CVU },
	{ termino: 'Sustitución de instalaciones', def: 'Reemplazo de equipos en uso, con o sin aumento de capacidad. Se evalúa con el flujo diferencial (ahorros e ingresos adicionales) frente a la inversión adicional, neta de lo que se obtiene por el equipo antiguo.', href: SUS },
	{ termino: 'Valor libro', def: 'Valor de compra de un activo menos su depreciación acumulada. Es el costo que el fisco acepta restar del precio de venta para calcular la utilidad de la venta.', href: CI },
	{ termino: 'Vida útil contable y técnica', def: 'La contable es el número de períodos en que el fisco permite depreciar el activo; la técnica (o real), su duración efectiva.', href: CI },
];
