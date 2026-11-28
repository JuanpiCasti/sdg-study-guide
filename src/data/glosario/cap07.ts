/** Términos del glosario del capítulo 7 (Antecedentes económicos del estudio técnico). */
import type { Termino } from './types';

const BASE = '/costos-y-estudio-tecnico/estudio-tecnico/';
const EQ = '/costos-y-estudio-tecnico/estudio-tecnico/equipos-y-obras-fisicas/';
const OP = '/costos-y-estudio-tecnico/estudio-tecnico/personal-materiales-e-insumos/';
const AT = '/costos-y-estudio-tecnico/estudio-tecnico/alternativas-tecnologicas/';

export const glosario: Termino[] = [
	{ termino: 'Balance de equipos', def: 'Cuadro que ordena, para cada grupo de equipos, la cantidad, el costo unitario y total, las vidas útiles contable y técnica y el valor de desecho. De él salen la inversión inicial, las reinversiones y los ingresos por venta de equipos reemplazados.', href: EQ },
	{ termino: 'Balance de insumos generales', def: 'Balance de los insumos heterogéneos que no se agrupan en torno a una variable común: agua, energía, combustible, seguros, arriendos.', href: OP },
	{ termino: 'Balance de materiales', def: 'Cuadro con la unidad de medida, la cantidad y el costo de cada material, directo o indirecto, para un volumen de producción dado.', href: OP },
	{ termino: 'Balance de obras físicas', def: 'Cuadro que ordena las inversiones en construcciones, terrenos, vías de acceso, instalaciones y cierres, con su unidad de medida, cantidad, costo, vidas útiles y valor de desecho al final del horizonte.', href: EQ },
	{ termino: 'Balance de personal', def: 'Cuadro con los puestos de cada cargo y su remuneración por período, expresada como costo para la empresa.', href: OP },
	{ termino: 'Calendario de reinversiones', def: 'Programación de las inversiones de reemplazo de los equipos cuya vida útil técnica termina antes del final del horizonte de evaluación.', href: EQ },
	{ termino: 'Economías de escala', def: 'Disminución del costo por unidad (de operación o de inversión) al aumentar la capacidad o el volumen de producción.', href: BASE },
	{ termino: 'Estudio de ingeniería', def: 'Parte del estudio técnico que determina la función de producción óptima para usar de manera eficiente y eficaz los recursos disponibles.', href: BASE },
	{ termino: 'Estudio técnico-económico', def: 'Parte de la preparación del proyecto que traduce los coeficientes técnicos de consumo en costos, combinándolos con los precios del mercado proveedor.', href: OP },
	{ termino: 'Factor de volumen', def: 'Exponente que relaciona el crecimiento de la inversión o de los costos con el de la capacidad. Para la inversión, cuanto más cerca de 1, menores las economías de escala.', href: BASE, cursada: 'Factor de escala' },
	{ termino: 'Flujo diferencial', def: 'Flujo que resulta de restar, período a período, los flujos de dos alternativas. Su VAN es la diferencia entre los VAN de ambas y su TIR, la rentabilidad de elegir una sobre la otra.', href: AT },
	{ termino: 'Masa crítica técnica', def: 'Relación entre el costo fabril, la capacidad de producción y el monto de la inversión.', href: BASE },
	{ termino: 'Momento de reemplazo', def: 'Instante en que se desembolsa la reposición de un activo: el final de un período y el comienzo del siguiente.', href: EQ },
	{ termino: 'Plan de Capex', def: 'Proyección de las inversiones durante la operación, por reemplazo o por ampliación (del inglés capital expenditures). El neto descuenta lo que se recibe por los activos reemplazados.', href: EQ },
	{ termino: 'Proceso de producción', def: 'Forma en que un conjunto de insumos se transforma en productos mediante una tecnología. Según el flujo, puede ser en serie, por pedido o por proyecto.', href: BASE },
	{ termino: 'Productividad', def: 'Capacidad máxima de atención por persona. Sirve para proyectar la dotación según la demanda.', href: OP },
	{ termino: 'Valor actual de costos (VAC)', def: 'Inversión más el valor actual de los costos de operación de una alternativa. Con ingresos iguales, se elige la de menor VAC.', href: AT },
	{ termino: 'Valor contable', def: 'Valor de compra de un activo menos su depreciación acumulada. También se llama valor libro o valor fiscal.', href: EQ, cursada: 'Valor libro (VL)' },
	{ termino: 'Valor de compra', def: 'Lo que se paga por un bien, sin IVA. También se llama valor de factura o de adquisición.', href: EQ },
	{ termino: 'Valor de desecho de un activo', def: 'Lo que efectivamente se espera recibir al vender un activo, al final de su vida útil técnica o al horizonte del proyecto: su valor de mercado ajustado por el efecto tributario de la venta.', href: EQ, cursada: 'no se usa el término; la venta va como resultado por venta de activos (VV − VL)' },
	{ termino: 'Valor de mercado', def: 'Lo que el mercado pagaría por un activo al decidir venderlo. También se llama valor de venta, de enajenación, de liquidación, comercial o de salvamento.', href: EQ, cursada: 'Valor de venta (VV)' },
	{ termino: 'Valor residual contable', def: 'Parte del valor de un activo que la autoridad tributaria no permite depreciar. En la evaluación se supone cero.', href: EQ },
	{ termino: 'Vida útil contable', def: 'Plazo que fija el organismo fiscal para depreciar un activo.', href: EQ },
	{ termino: 'Vida útil técnica', def: 'Duración efectiva de un activo en el proyecto, según su uso y la tecnología. Determina el momento de reemplazo.', href: EQ },
];
