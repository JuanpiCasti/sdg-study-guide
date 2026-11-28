/** Términos del glosario del capítulo 18 (Análisis de sensibilidad). */
import type { Termino } from './types';

const UN = '/riesgo/analisis-de-sensibilidad/';
const MU = '/riesgo/analisis-de-sensibilidad/bidimensional-y-multidimensional/';

export const glosario: Termino[] = [
	{ termino: 'Análisis de sensibilidad', def: 'Mide cuánto cambia el resultado de la evaluación (VAN, TIR u otro) ante variaciones en uno o más parámetros. Reduce la incertidumbre, no el riesgo.', href: UN },
	{ termino: 'Análisis unidimensional', def: 'Sensibilización de una sola variable por vez: determina hasta dónde puede cambiar para que el proyecto siga siendo rentable.', href: UN },
	{ termino: 'Valor límite', def: 'Valor de una variable que hace VAN = 0, con el resto de los datos en el caso base. También se llama punto de quiebre.', href: UN },
	{ termino: 'Buscar objetivo', def: 'Herramienta de Excel que encuentra el valor de una celda (por ejemplo, el precio) que lleva otra celda (el VAN) a un valor dado (cero).', href: UN },
	{ termino: 'Análisis bidimensional', def: 'Sensibilización simultánea de las dos variables de mayor incidencia, con una tabla de escenarios. En Excel se arma con una tabla de datos de dos variables.', href: MU },
	{ termino: 'Análisis multidimensional', def: 'Sensibilización que combina dos o más variables y estudia cómo varía el VAN ante cambios en ellas; en la práctica, con simulación de Monte Carlo.', href: MU },
	{ termino: 'Proyecto marginal', def: 'El que pasa a tener VAN negativo con un cambio porcentual muy chico en alguna variable, como el precio o la cantidad.', href: MU },
];
