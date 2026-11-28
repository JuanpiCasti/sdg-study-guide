/** Términos del glosario del capítulo 13 (Beneficios del proyecto). */
import type { Termino } from './types';

const BEN = '/estudio-financiero/beneficios/';
const VD = '/estudio-financiero/beneficios/valores-de-desecho/';

export const glosario: Termino[] = [
	{ termino: 'Ahorro de costos', def: 'Beneficio de los proyectos sin ingresos directos (reemplazar un procedimiento manual o un vehículo viejo): la diferencia de costos entre la situación base y la situación con proyecto.', href: BEN },
	{ termino: 'Beneficios no disponibles', def: 'La recuperación del capital de trabajo y el valor de desecho: forman parte de la riqueza del inversionista, pero no sirven para pagar compromisos financieros.', href: BEN },
	{ termino: 'Modelo de Gordon', def: 'Valoración de un flujo que crece a una tasa perpetua g: se divide por (i − g) en lugar de i. Se usa en el valor de desecho económico.', href: VD },
	{ termino: 'Recuperación del capital de trabajo', def: 'Beneficio que se suma al final del horizonte porque el capital de trabajo sigue siendo del inversionista. No se suma si el valor de desecho se calcula por el método económico.', href: BEN, cursada: 'Recupero de KT' },
	{ termino: 'Valor contable', def: 'Valor de un activo todavía no depreciado: su valor de compra menos la depreciación acumulada. También se llama valor libro.', href: VD, cursada: 'Valor libro (VL)' },
	{ termino: 'Valor de desecho', def: 'Valor que tendrá la inversión al final del horizonte de evaluación. Se estima por el método contable, el comercial o el económico.', href: VD, cursada: 'No se usa el término: la venta de activos entra como resultado por venta de activos (VV − VL)' },
	{ termino: 'Valor de desecho comercial', def: 'Suma de los valores de mercado esperados de los activos, corregidos por el impuesto (o el ahorro de impuesto) que genera su venta.', href: VD },
	{ termino: 'Valor de desecho contable', def: 'Suma de los valores libro de los activos al final del horizonte de evaluación. Es el método más conservador.', href: VD },
	{ termino: 'Valor de desecho económico', def: 'Valor actual de los beneficios netos que el proyecto puede generar después del horizonte; en la práctica, la utilidad neta de un año normal como perpetuidad.', href: VD },
];
