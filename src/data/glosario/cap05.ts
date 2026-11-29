/** Términos del glosario del capítulo 5. */
import type { Termino } from './types';

const IX = '/mercado/proyeccion-del-mercado/';
const MC = '/mercado/proyeccion-del-mercado/metodos-cualitativos/';
const CA = '/mercado/proyeccion-del-mercado/modelos-causales/';
const ST = '/mercado/proyeccion-del-mercado/series-de-tiempo/';

export const glosario: Termino[] = [
	{ termino: 'Afinamiento exponencial', def: 'Método de pronóstico de corto plazo que proyecta el período siguiente como un promedio ponderado entre el último valor real (con peso α) y el último pronóstico (con peso 1 − α). También se llama suavizado exponencial.', href: ST, cursada: 'Suavización exponencial (con pesos fijos)' },
	{ termino: 'Analogía histórica', def: 'Método cualitativo que supone que el mercado del proyecto se comportará como otro mercado en el pasado: el mismo producto en otra región o de otra marca, o uno distinto con consumidores similares.', href: MC },
	{ termino: 'Análisis de regresión', def: 'Modelo causal que estima una variable dependiente a partir de una (regresión simple) o varias (regresión múltiple) variables independientes, ajustando una ecuación por mínimos cuadrados.', href: CA },
	{ termino: 'Coeficiente de determinación', def: 'r²: proporción de la variación total de la variable dependiente que explica la regresión. Va de 0 a 1; cuanto más alto, más confiable la estimación.', href: CA },
	{ termino: 'Componentes de una serie de tiempo', def: 'Tendencia (crecimiento o declinación de largo plazo), componente cíclico (expansiones y contracciones sin patrón fijo), estacional (fluctuaciones que se repiten periódicamente) y no sistemático o aleatorio (lo que queda sin explicar).', href: ST },
	{ termino: 'Consenso de panel', def: 'Técnica subjetiva en la que varios expertos discuten abiertamente hasta acordar un pronóstico. A diferencia del Delphi, no hay anonimato ni retroalimentación dirigida desde afuera.', href: MC },
	{ termino: 'Desviación típica del pronóstico', def: 'Raíz del promedio de los errores de pronóstico al cuadrado. Sirve para elegir entre métodos o parámetros: conviene el de menor desviación.', href: ST },
	{ termino: 'Error estándar de la estimación', def: 'Desviación estándar de los valores reales alrededor de la recta de regresión. Permite armar intervalos de confianza para el valor pronosticado.', href: CA },
	{ termino: 'Escalas de medición', def: 'Formas de registrar respuestas en una encuesta: nominal (se nombra una opción), ordinal (se ordena o califica), de intervalos (se elige un rango) y proporcional (se mide una magnitud, y sirve para confirmar respuestas).', href: MC },
	{ termino: 'Etnografía', def: 'Estudio del comportamiento de personas o grupos durante un período, basado en la observación de los participantes. Permite contrastar lo que la gente dice que hace con lo que realmente hace.', href: MC },
	{ termino: 'Índice estacional', def: 'Cociente entre la demanda real de un período y su promedio móvil centrado. Mide cuánto se aparta cada estación del nivel promedio; los índices de las cuatro estaciones deben sumar 4.', href: ST },
	{ termino: 'Investigación de mercados', def: 'Recolección sistemática de información, mediante encuestas, experimentos o mercados de prueba, para apoyar decisiones o probar hipótesis sobre un mercado.', href: MC },
	{ termino: 'Método Delphi', def: 'Técnica subjetiva que somete a un panel de expertos a rondas sucesivas de cuestionarios anónimos, con retroalimentación controlada entre rondas, hasta que las opiniones convergen.', href: MC },
	{ termino: 'Métodos cualitativos', def: 'Técnicas de proyección basadas principalmente en opiniones de expertos. Se usan cuando hay poco tiempo, faltan datos o los datos disponibles no sirven para predecir.', href: IX },
	{ termino: 'Mínimos cuadrados', def: 'Criterio que elige la recta que minimiza la suma de los desvíos al cuadrado entre los valores reales y los estimados.', href: CA },
	{ termino: 'Modelo de insumo producto', def: 'Modelo causal que describe las relaciones entre sectores de la economía con una matriz de coeficientes técnicos fijos. También se llama método de los coeficientes técnicos.', href: CA },
	{ termino: 'Modelo econométrico', def: 'Sistema de ecuaciones estadísticas que relaciona la actividad de distintos sectores para estimar su efecto sobre la demanda. Es una prolongación del análisis de regresión.', href: CA },
	{ termino: 'Modelos causales', def: 'Técnicas de proyección que estiman una variable a partir de las variables que la causan, suponiendo que esa relación se mantiene estable.', href: IX },
	{ termino: 'Modelos de series de tiempo', def: 'Técnicas de proyección que usan el comportamiento pasado de la variable para pronosticar el futuro. Pierden validez si cambia el contexto que generó los datos.', href: IX },
	{ termino: 'Muestreo no probabilístico', def: 'Muestreo en el que no todos los elementos tienen la misma probabilidad de ser elegidos. Puede ser de estratos, de conveniencia de sitio o de bola de nieve.', href: MC },
	{ termino: 'Muestreo probabilístico', def: 'Muestreo en el que cada elemento elegible tiene la misma probabilidad de ser elegido.', href: MC },
	{ termino: 'Promedio móvil', def: 'Promedio de los últimos n valores de una serie, que se usa como pronóstico del período siguiente. Con cada dato nuevo se descarta el más antiguo.', href: ST },
	{ termino: 'Promedio móvil centrado', def: 'Promedio de dos promedios móviles consecutivos. Con un número par de períodos, centra el promedio sobre un período concreto.', href: ST },
	{ termino: 'Pronósticos visionarios', def: 'Método cualitativo que toma la estimación directa del personal de la empresa que conoce a sus clientes y la corrige con información sobre la economía y la competencia.', href: MC },
	{ termino: 'Técnica estructurada', def: 'Forma de armar un cuestionario con respuestas breves, simples, específicas y de opciones limitadas.', href: MC },
	// Complemento de la cursada
	{ termino: 'Error cuadrático medio (MSE)', def: 'Promedio de los errores de pronóstico al cuadrado. Penaliza más los errores grandes; su raíz es la desviación típica del pronóstico.', href: ST },
	{ termino: 'Error medio (ME)', def: 'Promedio de los errores de pronóstico con su signo. Mide el sesgo: si es positivo, el método pronostica de menos; si es negativo, de más.', href: ST },
	{ termino: 'Error medio absoluto (MAD)', def: 'Promedio de los errores de pronóstico en valor absoluto: la distancia media entre lo pronosticado y lo real, en las unidades de la variable.', href: ST },
	{ termino: 'Error porcentual absoluto medio (MAPE)', def: 'Promedio de los errores absolutos expresados como proporción del valor real. No tiene unidades, así que sirve para comparar series de distinta escala.', href: ST },
	{ termino: 'Modelo ingenuo', def: 'Pronóstico que repite un dato reciente: el último valor, el último valor más su último cambio o el de la misma estación del año anterior. Es la referencia mínima que cualquier otro método debería superar.', href: ST, cursada: 'Modelo naive' },
	{ termino: 'Opinión de vendedores', def: 'Método cualitativo que suma las estimaciones de venta de cada vendedor para su territorio. Tiende a subestimar, porque los vendedores prefieren metas que puedan superar.', href: MC },
];
