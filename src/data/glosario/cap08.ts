/** Términos del glosario del capítulo 8 (La determinación del tamaño). */
import type { Termino } from './types';

const BASE = '/costos-y-estudio-tecnico/tamano/';
const OP = '/costos-y-estudio-tecnico/tamano/optimizacion/';
const DCR = '/costos-y-estudio-tecnico/tamano/demanda-creciente/';
const DC = '/costos-y-estudio-tecnico/tamano/demanda-constante/';

export const glosario: Termino[] = [
	{ termino: 'Capacidad ociosa', def: 'Capacidad de producción instalada que no se usa. Puede ser programada, cuando se elige un tamaño mayor que la demanda inicial para atender su crecimiento.', href: BASE },
	{ termino: 'Costo anual equivalente de la inversión (CAEI)', def: 'Cuota anual constante que equivale, a la tasa de descuento, a la inversión de un tamaño de planta.', href: DC },
	{ termino: 'Costo medio', def: 'Costo total dividido por las unidades producidas. Con demanda constante, el tamaño de menor costo medio es el de mayor VAN.', href: DC },
	{ termino: 'Deseconomías de escala', def: 'Aumento del costo por unidad al crecer el tamaño, por ejemplo por el mayor costo de transportar insumos o productos a distancias crecientes.', href: BASE },
	{ termino: 'Estrategia óptima de ampliación', def: 'Secuencia de plantas y ampliaciones que maximiza el VAN frente a una demanda creciente. En ese caso no hay un tamaño óptimo único.', href: DCR },
	{ termino: 'Relación costo-volumen', def: 'Cómo cambian los costos con el nivel de producción, por las economías y deseconomías de escala.', href: OP },
	{ termino: 'Relación precio-volumen', def: 'Cómo cambia el precio al que se puede vender según la cantidad, por la elasticidad de la demanda.', href: OP },
	{ termino: 'Tamaño del proyecto', def: 'Capacidad de producción del proyecto. Determina el nivel de inversiones, de costos y de ingresos.', href: BASE },
	{ termino: 'Tamaño óptimo', def: 'El tamaño de mayor VAN. En él, el VAN incremental es cero y la TIR marginal es igual a la tasa de descuento.', href: OP, cursada: 'Óptimo marginal: ingreso marginal = costo marginal' },
	{ termino: 'TIR marginal', def: 'Tasa que anula el flujo diferencial entre dos tamaños. Conviene aumentar el tamaño mientras supere la tasa de corte del proyecto.', href: OP },
	{ termino: 'VAN incremental', def: 'Diferencia entre el VAN de un tamaño y el del tamaño inmediatamente menor. Conviene crecer mientras sea positivo.', href: OP },
];
