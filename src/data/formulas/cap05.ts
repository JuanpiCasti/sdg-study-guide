/** Fórmulas del capítulo 5 (Técnicas de proyección del mercado). Ids con prefijo c05-. */
import type { FormulaDef } from './types';

const MC = '/mercado/proyeccion-del-mercado/metodos-cualitativos/';
const CA = '/mercado/proyeccion-del-mercado/modelos-causales/';
const ST = '/mercado/proyeccion-del-mercado/series-de-tiempo/';

const G_MU = 'Tamaño de la muestra';
const G_CA = 'Modelos causales';
const G_ST = 'Series de tiempo';
const G_CU = 'Pronóstico en la cursada';
const G_ER = 'Medidas de error del pronóstico';

const errorT = { s: 'e_t = Y_t - F_t', d: 'error del período t: el valor real menos el pronosticado' };
const kPron = { s: 'k', d: 'cantidad de períodos que tienen pronóstico' };

const nObs = { s: 'n', d: 'número de observaciones' };
const x = { s: 'x', d: 'variable independiente (en una tendencia, el número de período)' };
const y = { s: 'y', d: 'variable dependiente observada (por ejemplo, la demanda)' };
const medias = { s: '\\bar{x},\\ \\bar{y}', d: 'medias de cada variable' };

export const formulas: FormulaDef[] = [
	// ---------- Métodos cualitativos ----------
	{
		id: 'c05-tamano-muestra',
		nombre: 'Tamaño de la muestra',
		tex: 'n = \\dfrac{\\sigma^{2} Z^{2}}{e^{2}}',
		variables: [
			{ s: 'n', d: 'tamaño de la muestra' },
			{ s: '\\sigma', d: 'desviación estándar de la variable (de estudios previos o de una prueba piloto); σ² es la varianza' },
			{ s: 'Z', d: 'valor crítico de la distribución normal para el nivel de confianza (1,96 para 95%)' },
			{ s: 'e', d: 'error máximo permitido: mayor diferencia aceptada entre la media de la muestra y la de la población' },
		],
		regla: 'Si el resultado no es entero, se redondea hacia arriba.',
		tema: MC,
		grupo: G_MU,
	},

	// ---------- Modelos causales ----------
	{
		id: 'c05-recta',
		nombre: 'Recta de regresión',
		tex: '\\hat{y} = a + b\\,x',
		variables: [
			{ s: '\\hat{y}', d: 'valor estimado de la variable dependiente' },
			x,
			{ s: 'a', d: 'intersección con el eje y: valor esperado de y cuando x = 0' },
			{ s: 'b', d: 'pendiente: cambio en y cuando x aumenta una unidad' },
		],
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-pendiente',
		nombre: 'Pendiente por mínimos cuadrados',
		tex: 'b = \\dfrac{n\\sum xy - \\sum x \\sum y}{n\\sum x^{2} - \\left(\\sum x\\right)^{2}}',
		variables: [
			nObs,
			{ s: '\\textstyle\\sum xy', d: 'suma de los productos de cada par de valores' },
			{ s: '\\textstyle\\sum x,\\ \\sum y', d: 'sumas de cada variable' },
			{ s: '\\textstyle\\sum x^{2}', d: 'suma de los cuadrados de x' },
		],
		regla: 'Es la recta que minimiza la suma de los desvíos al cuadrado entre los valores reales y los estimados. Excel: =PENDIENTE(y; x)',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-intercepto',
		nombre: 'Intersección con el eje y',
		tex: 'a = \\bar{y} - b\\,\\bar{x}',
		variables: [medias, { s: 'b', d: 'pendiente de la recta' }],
		regla: 'La recta pasa siempre por el punto de las medias. Excel: =INTERSECCION.EJE(y; x)',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-pendiente-desvios',
		nombre: 'Pendiente con desvíos respecto de la media',
		tex: 'b = \\dfrac{\\sum (x-\\bar{x})(y-\\bar{y})}{\\sum (x-\\bar{x})^{2}}',
		variables: [medias, x, y],
		regla: 'Da el mismo resultado que la fórmula con sumas; es más cómoda para calcular a mano.',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-r2',
		nombre: 'Coeficiente de determinación',
		tex: 'r^{2} = 1 - \\dfrac{\\sum (y-\\hat{y})^{2}}{\\sum (y-\\bar{y})^{2}}',
		variables: [
			{ s: '\\textstyle\\sum (y-\\hat{y})^{2}', d: 'variación que la recta no explica (residuos al cuadrado)' },
			{ s: '\\textstyle\\sum (y-\\bar{y})^{2}', d: 'variación total de y respecto de su media' },
		],
		regla: 'Va de 0 a 1: proporción de la variación de y que explica la regresión. Excel: =COEFICIENTE.R2(y; x)',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-r2-sumas',
		nombre: 'Coeficiente de determinación con sumas',
		tex: 'r^{2} = \\dfrac{\\left[n\\sum xy - \\sum x\\sum y\\right]^{2}}{\\left[n\\sum x^{2} - \\left(\\sum x\\right)^{2}\\right]\\left[n\\sum y^{2} - \\left(\\sum y\\right)^{2}\\right]}',
		variables: [nObs, { s: '\\textstyle\\sum y^{2}', d: 'suma de los cuadrados de y' }, { s: 'r', d: 'coeficiente de correlación: grado de asociación lineal entre x e y' }],
		regla: 'Usa las mismas sumas que la pendiente.',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-error-estandar',
		nombre: 'Error estándar de la estimación',
		tex: 'S_e = \\sqrt{\\dfrac{\\sum y^{2} - a\\sum y - b\\sum xy}{n-2}}',
		variables: [
			{ s: 'S_e', d: 'desviación estándar de los valores reales alrededor de la recta' },
			{ s: 'a,\\ b', d: 'parámetros de la recta' },
			{ s: 'n-2', d: 'grados de libertad: se estimaron dos parámetros' },
		],
		regla: 'Equivale a √(Σ(y − ŷ)² / (n − 2)). Excel: =ERROR.TIPICO.XY(y; x)',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-intervalo',
		nombre: 'Intervalo de confianza de la estimación',
		tex: '\\hat{y} \\pm k\\,S_e',
		variables: [
			{ s: '\\hat{y}', d: 'valor estimado con la recta' },
			{ s: 'k', d: '1, 2 o 3 errores estándar: cerca de 68%, 95% y 99% de probabilidad de que el valor real quede dentro' },
		],
		regla: 'Supone que los errores se distribuyen normalmente alrededor de la recta.',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-tendencia-exponencial',
		nombre: 'Tendencia exponencial (linealizada con logaritmos)',
		tex: 'y = a\\,x^{g} \\quad\\Longleftrightarrow\\quad \\ln y = \\ln a + g\\,\\ln x',
		variables: [
			{ s: 'a', d: 'constante' },
			{ s: 'g', d: 'exponente que se estima con una regresión lineal entre ln y y ln x' },
		],
		regla: 'El libro presenta g como una tasa de crecimiento porcentual constante. En esta forma, g mide el cambio porcentual de y ante un cambio de 1% en x; un crecimiento constante por período corresponde a y = a(1 + g)ˣ.',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-regresion-multiple',
		nombre: 'Regresión múltiple',
		tex: 'Y = a + b_1x_1 + b_2x_2 + \\cdots + b_nx_n',
		variables: [
			{ s: 'x_1,\\ \\dots,\\ x_n', d: 'variables independientes' },
			{ s: 'b_1,\\ \\dots,\\ b_n', d: 'coeficiente de cada variable: su efecto sobre Y manteniendo constantes las demás' },
		],
		regla: 'Los parámetros se estiman con software, por mínimos cuadrados o máxima verosimilitud.',
		tema: CA,
		grupo: G_CA,
	},
	{
		id: 'c05-econometrico',
		nombre: 'Equilibrio del modelo econométrico',
		tex: 'Q_o = Q_d + \\Delta s + X - M',
		variables: [
			{ s: 'Q_o', d: 'cantidad ofrecida: depende del precio P, la capacidad de producción y el costo de los factores' },
			{ s: 'Q_d', d: 'cantidad demandada: depende de P, el nivel de actividad y el precio de los sustitutos' },
			{ s: '\\Delta s', d: 'cambio en el inventario de productos terminados (depende del cambio en la oferta, de P y del precio esperado)' },
			{ s: 'X', d: 'exportaciones (dependen del precio de exportación y de P)' },
			{ s: 'M', d: 'importaciones (dependen del precio de importación y de P)' },
		],
		regla: 'Igualar oferta y demanda permite determinar el precio. Es un modelo de corto plazo.',
		tema: CA,
		grupo: G_CA,
	},

	// ---------- Series de tiempo ----------
	{
		id: 'c05-componentes',
		nombre: 'Composición de una serie de tiempo',
		tex: 'Y = T + C + E + A \\qquad\\text{o}\\qquad Y = T \\cdot C \\cdot E \\cdot A',
		variables: [
			{ s: 'T', d: 'tendencia' },
			{ s: 'C', d: 'componente cíclico' },
			{ s: 'E', d: 'componente estacional' },
			{ s: 'A', d: 'componente aleatorio o no sistemático' },
		],
		regla: 'Modelo aditivo (suma) o multiplicativo (producto) de los cuatro componentes.',
		tema: ST,
		grupo: G_ST,
	},
	{
		id: 'c05-promedio-movil',
		nombre: 'Promedio móvil simple',
		tex: 'Pm_t = \\dfrac{1}{n}\\displaystyle\\sum_{i=t}^{t+n-1} T_i',
		variables: [
			{ s: 'T_i', d: 'valor de la variable en el período i' },
			{ s: 'n', d: 'cantidad de períodos que se promedian (con estacionalidad trimestral, 4)' },
			{ s: 'Pm_t', d: 'promedio de los períodos t a t + n − 1; pronostica el período siguiente' },
		],
		regla: 'Con cada dato nuevo se incorpora el último período y se descarta el más antiguo.',
		tema: ST,
		grupo: G_ST,
	},
	{
		id: 'c05-promedio-centrado',
		nombre: 'Promedio móvil centrado',
		tex: 'PMC_t = \\dfrac{Pm_t + Pm_{t+1}}{2}',
		variables: [{ s: 'Pm_t,\\ Pm_{t+1}', d: 'dos promedios móviles consecutivos' }],
		regla: 'Con un número par de períodos cada promedio móvil cae entre dos trimestres; el centrado cae justo sobre uno.',
		tema: ST,
		grupo: G_ST,
	},
	{
		id: 'c05-indice-estacional',
		nombre: 'Índice estacional específico',
		tex: 'IE_q = \\dfrac{T_q}{PMC_q}',
		variables: [
			{ s: 'T_q', d: 'demanda real del trimestre q' },
			{ s: 'PMC_q', d: 'promedio móvil centrado en ese trimestre' },
		],
		regla: 'Mayor que 1: el trimestre vende más que el promedio; menor que 1: vende menos.',
		tema: ST,
		grupo: G_ST,
	},
	{
		id: 'c05-indice-ajustado',
		nombre: 'Índice estacional ajustado',
		tex: 'IE^{*}_s = \\overline{IE}_s \\cdot \\dfrac{4}{\\sum_{s=1}^{4} \\overline{IE}_s}',
		variables: [
			{ s: '\\overline{IE}_s', d: 'promedio de los índices específicos de la estación s en todos los años' },
			{ s: 'IE^{*}_s', d: 'índice ajustado por regla de tres para que los cuatro sumen 4' },
		],
		tema: ST,
		grupo: G_ST,
	},
	{
		id: 'c05-demanda-estacional',
		nombre: 'Demanda trimestral con efecto estacional',
		tex: 'D_s = \\dfrac{D_{\\text{anual}}}{4}\\; IE^{*}_s',
		variables: [
			{ s: 'D_{\\text{anual}}', d: 'demanda anual proyectada (por ejemplo, con la recta de tendencia)' },
			{ s: 'IE^{*}_s', d: 'índice estacional ajustado de la estación s' },
		],
		tema: ST,
		grupo: G_ST,
	},
	{
		id: 'c05-suavizado',
		nombre: 'Afinamiento (suavizado) exponencial',
		tex: '\\hat{Y}_{t+1} = \\alpha\\,Y_t + (1-\\alpha)\\,\\hat{Y}_t',
		variables: [
			{ s: '\\hat{Y}_{t+1}', d: 'pronóstico para el período siguiente' },
			{ s: 'Y_t', d: 'valor real del período actual' },
			{ s: '\\hat{Y}_t', d: 'pronóstico que se había hecho para el período actual' },
			{ s: '\\alpha', d: 'constante de afinamiento, entre 0 y 1' },
		],
		regla: 'Desarrollada, el dato de hace k períodos pesa α(1 − α)ᵏ: cuanto más lejano, menos influye.',
		tema: ST,
		grupo: G_ST,
	},
	{
		id: 'c05-desviacion-tipica',
		nombre: 'Desviación típica del pronóstico',
		tex: 'DT = \\sqrt{\\dfrac{\\displaystyle\\sum_{x=1}^{n} \\left(Y_x - \\hat{Y}_x\\right)^{2}}{n}}',
		variables: [
			{ s: 'Y_x', d: 'valor real del período x' },
			{ s: '\\hat{Y}_x', d: 'pronóstico para ese período' },
			{ s: 'n', d: 'cantidad de períodos que tienen pronóstico' },
		],
		regla: 'Entre varios métodos o parámetros se elige el de menor DT.',
		tema: ST,
		grupo: G_ST,
	},

	// ---------- Complemento de la cursada ----------
	{
		id: 'c05-ingenuos',
		nombre: 'Modelos ingenuos (naive)',
		tex: '\\begin{aligned} &\\text{Modelo 1:} && F_{t+1} = Y_t \\\\ &\\text{Modelo 2:} && F_{t+1} = Y_t + (Y_t - Y_{t-1}) \\\\ &\\text{Modelo 3:} && F_{t+1} = Y_{t-3} \\end{aligned}',
		variables: [
			{ s: 'F_{t+1}', d: 'pronóstico para el período siguiente' },
			{ s: 'Y_t,\\ Y_{t-1}', d: 'valor real del período actual y del anterior' },
			{ s: 'Y_{t-3}', d: 'valor real de hace tres períodos; con datos trimestrales, el del mismo trimestre del año anterior al que se pronostica' },
		],
		regla: 'El modelo 1 repite el último dato; el 2 le suma el último cambio (sigue la tendencia); el 3 repite el dato de la misma estación del año anterior (sigue la estacionalidad).',
		tema: ST,
		grupo: G_CU,
	},
	{
		id: 'c05-pesos-fijos',
		nombre: 'Suavización con pesos fijos (promedio móvil ponderado)',
		tex: 'F_{t+1} = \\sum_{k=0}^{4} w_k\\, Y_{t-k}',
		variables: [
			{ s: 'Y_{t-k}', d: 'valor real de hace k períodos (k = 0 es el último)' },
			{ s: 'w_k', d: 'peso de cada período: 0,50; 0,25; 0,125; 0,0625 y 0,0625, del más reciente al más antiguo; suman 1' },
		],
		regla: 'Son los pesos del afinamiento exponencial con α = 0,5, cortados en el quinto período: el último peso absorbe a todos los datos más antiguos.',
		tema: ST,
		grupo: G_CU,
	},
	{
		id: 'c05-error-medio',
		nombre: 'Error medio (ME)',
		tex: 'ME = \\dfrac{\\displaystyle\\sum_{t} e_t}{k}',
		variables: [errorT, kPron],
		regla: 'Mide el sesgo. Positivo: el método pronostica de menos; negativo: de más. Cerca de cero no implica precisión, porque los errores de distinto signo se compensan.',
		tema: ST,
		grupo: G_ER,
	},
	{
		id: 'c05-mad',
		nombre: 'Error medio absoluto (MAD)',
		tex: 'MAD = \\dfrac{\\displaystyle\\sum_{t} \\lvert e_t \\rvert}{k}',
		variables: [errorT, kPron],
		regla: 'Distancia promedio entre pronóstico y realidad, en las mismas unidades que la variable. Se elige el método de menor MAD.',
		tema: ST,
		grupo: G_ER,
	},
	{
		id: 'c05-mse',
		nombre: 'Error cuadrático medio (MSE)',
		tex: 'MSE = \\dfrac{\\displaystyle\\sum_{t} e_t^{2}}{k}',
		variables: [errorT, kPron],
		regla: 'Al elevar al cuadrado, penaliza más los errores grandes. Su raíz es la desviación típica del pronóstico: DT = √MSE.',
		tema: ST,
		grupo: G_ER,
	},
	{
		id: 'c05-mape',
		nombre: 'Error porcentual absoluto medio (MAPE)',
		tex: 'MAPE = \\dfrac{1}{k}\\displaystyle\\sum_{t} \\left\\lvert \\dfrac{e_t}{Y_t} \\right\\rvert',
		variables: [errorT, { s: 'Y_t', d: 'valor real del período t (no puede ser cero)' }, kPron],
		regla: 'Error relativo promedio, sin unidades: permite comparar pronósticos de series de distinta escala.',
		tema: ST,
		grupo: G_ER,
	},
];
