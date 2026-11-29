/** Términos del glosario del capítulo 9. */
import type { Termino } from './types';

const IX = '/costos-y-estudio-tecnico/localizacion/';
const MP = '/costos-y-estudio-tecnico/localizacion/metodos-de-puntaje/';
const VD = '/costos-y-estudio-tecnico/localizacion/valor-actual-y-demanda/';

export const glosario: Termino[] = [
	{ termino: 'Área de influencia', def: 'Zona alrededor de una localización, dividida en anillos de igual distancia o tiempo de viaje (isócronas), de la que puede provenir la demanda de un proyecto que el cliente visita en persona.', href: VD },
	{ termino: 'Comparación pareada', def: 'Técnica para valorar factores o alternativas de a dos: se asigna 1 al preferido y 0 al otro, o 1 a ambos si son equivalentes. La suma de preferencias de cada uno, dividida por el total, da su peso relativo.', href: MP },
	{ termino: 'Decisión de localización', def: 'Elección del lugar donde se instalará el proyecto. Es de largo plazo, difícil y costosa de revertir, y busca la ubicación que dé la mayor rentabilidad.', href: IX },
	{ termino: 'Factor dominante', def: 'Condición que obliga a instalar el proyecto en un lugar determinado, como el yacimiento en la minería o el petróleo. No hay alternativas de localización que estudiar: se hace allí o no se hace.', href: IX },
	{ termino: 'Factores de localización', def: 'Fuerzas que inciden en la elección del lugar: demanda, transporte, mano de obra, abastecimiento, mercado, terrenos, suelos, impuestos y leyes, suministros, comunicaciones, desechos y factores ambientales.', href: IX },
	{ termino: 'Índice de captura', def: 'Proporción de los hogares de un anillo del área de influencia que se espera que sean clientes. Disminuye a medida que aumenta la distancia al local.', href: VD },
	{ termino: 'Macrolocalización', def: 'Primera etapa del estudio de localización: la elección de la zona general. Factores como los impuestos o el clima pesan aquí y no en la elección del sitio puntual.', href: IX },
	{ termino: 'Medida de preferencia de localización', def: 'En el método de Brown y Gibson, combinación ponderada del factor objetivo (costos) y del factor subjetivo de cada localización: MPL = K·FO + (1 − K)·FS.', href: MP },
	{ termino: 'Método cualitativo por puntos', def: 'Método de localización que asigna un peso a cada factor relevante, califica cada alternativa en cada factor y elige la de mayor puntaje ponderado.', href: MP, cursada: 'Evaluación por factores ponderados' },
	{ termino: 'Método de Brown y Gibson', def: 'Variante del método por puntos que combina factores objetivos (costos, convertidos en valores relativos) con factores subjetivos (valorados por comparaciones pareadas) en una medida de preferencia de localización.', href: MP },
	{ termino: 'Microlocalización', def: 'Segunda etapa del estudio de localización: la elección del sitio definitivo dentro de la zona elegida. No corrige los errores cometidos en la macrolocalización.', href: IX },
	// Complemento de la cursada
	{ termino: 'Antecedentes industriales', def: 'Criterio subjetivo de localización que supone que, si una zona fue adecuada para empresas similares, también lo será para el proyecto.', href: MP },
	{ termino: 'Factor preferencial', def: 'Criterio subjetivo que elige la localización según la preferencia personal de quien decide, por ejemplo la cercanía a su domicilio.', href: MP },
	{ termino: 'Método del centro de gravedad', def: 'Método que ubica la instalación en el promedio de las coordenadas de las fuentes y los destinos, ponderado por el volumen transportado y su costo unitario, para reducir el costo de transporte.', href: MP },
];
