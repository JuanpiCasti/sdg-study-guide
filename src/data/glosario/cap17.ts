/** Términos del glosario del capítulo 17 (Análisis de riesgo). */
import type { Termino } from './types';

const RI = '/riesgo/analisis-de-riesgo/';
const ME = '/riesgo/analisis-de-riesgo/medicion/';
const MT = '/riesgo/analisis-de-riesgo/metodos/';

export const glosario: Termino[] = [
	{ termino: 'Riesgo', def: 'Variabilidad de los flujos de caja efectivos respecto de los estimados en el caso base. Hay riesgo cuando los resultados posibles y sus probabilidades se conocen o pueden estimarse.', href: RI },
	{ termino: 'Incertidumbre', def: 'Situación en la que no se conocen los resultados posibles de una estrategia ni, por lo tanto, sus probabilidades. Crece con el tiempo y es lo que la evaluación busca reducir.', href: RI },
	{ termino: 'Caso base', def: 'Escenario de mayor probabilidad de ocurrencia, con el que se construye el flujo de caja y sobre el que se miden el riesgo y la sensibilidad.', href: RI },
	{ termino: 'Fuentes de riesgo internas', def: 'Debilidades de la empresa y de sus socios: el perfil del grupo emprendedor y las actividades de soporte y primarias de la cadena de valor.', href: RI },
	{ termino: 'Fuentes de riesgo externas', def: 'Amenazas del negocio que vienen de los submercados, de los stakeholders externos, del contexto local y del contexto internacional.', href: RI },
	{ termino: 'Matriz de riesgo', def: 'Clasificación de los riesgos según su probabilidad de ocurrencia y su impacto en el resultado del negocio. Indica qué variables conviene sensibilizar.', href: RI },
	{ termino: 'Zona de alto riesgo', def: 'La de los riesgos con alta probabilidad de ocurrencia y alto impacto en el desempeño económico del negocio.', href: RI },
	{ termino: 'Simulación de Monte Carlo', def: 'Técnica que sortea valores de las variables inciertas según sus distribuciones de probabilidad y recalcula el resultado miles de veces, para estimar su valor esperado, su dispersión y la probabilidad de VAN mayor o igual que cero.', href: ME },
	{ termino: 'Probabilidad de éxito', def: 'Porcentaje de los escenarios simulados en los que el VAN es mayor o igual que cero.', href: ME },
	{ termino: 'Valor esperado', def: 'Promedio de los resultados posibles ponderado por sus probabilidades.', href: ME },
	{ termino: 'Desviación estándar', def: 'Raíz cuadrada de la varianza: mide la dispersión absoluta de los resultados alrededor del valor esperado. A mayor desviación, mayor riesgo.', href: ME },
	{ termino: 'Coeficiente de variación', def: 'Desviación estándar dividida por el valor esperado. Mide el riesgo relativo y permite comparar proyectos de distinto tamaño.', href: ME },
	{ termino: 'Tasa ajustada por riesgo', def: 'Tasa de descuento que suma a la tasa libre de riesgo una prima por riesgo: f = i + p. Castiga el VAN de los proyectos más riesgosos sin tocar sus flujos.', href: MT },
	{ termino: 'Prima por riesgo', def: 'Rentabilidad adicional a la tasa libre de riesgo que el inversionista exige para compensar retornos inciertos.', href: MT },
	{ termino: 'Curva de indiferencia del mercado', def: 'Relación entre el riesgo (medido con el coeficiente de variación) y la tasa de rendimiento exigida.', href: MT },
	{ termino: 'Equivalencia a certidumbre', def: 'Método en el que quien decide fija su punto de indiferencia entre un flujo seguro y otro, mayor, sujeto a riesgo.', href: MT },
	{ termino: 'Árbol de decisión', def: 'Técnica gráfica para analizar decisiones secuenciales: nodos de decisión (cuadrados) y de azar (círculos con probabilidades). Se resuelve de derecha a izquierda eligiendo el mayor valor esperado.', href: MT },
];
