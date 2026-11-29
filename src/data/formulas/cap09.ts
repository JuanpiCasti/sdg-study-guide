/** Fórmulas del capítulo 9 (Decisiones de localización). Ids con prefijo c09-. */
import type { FormulaDef } from './types';

const IX = '/costos-y-estudio-tecnico/localizacion/';
const MP = '/costos-y-estudio-tecnico/localizacion/metodos-de-puntaje/';
const VD = '/costos-y-estudio-tecnico/localizacion/valor-actual-y-demanda/';

const G_AB = 'Costo de abastecimiento';
const G_MP = 'Métodos de puntaje para localizar';
const G_AI = 'Áreas de influencia';
const G_CG = 'Centro de gravedad';

export const formulas: FormulaDef[] = [
	// ---------- Abastecimiento ----------
	{
		id: 'c09-costo-marginal',
		nombre: 'Costo marginal de abastecerse de una fuente',
		tex: 'CMg_p = \\dfrac{CT_p}{q_p}',
		variables: [
			{ s: 'CT_p', d: 'costo total de abastecerse del predio p: materia prima en origen más flete' },
			{ s: 'q_p', d: 'producción disponible en el predio p' },
		],
		regla: 'Si la materia prima se compra puesta en planta, el precio debe cubrir el costo marginal de la fuente más cara que se necesite.',
		tema: IX,
		grupo: G_AB,
	},
	{
		id: 'c09-costo-medio',
		nombre: 'Costo medio de abastecimiento',
		tex: 'CMe = \\dfrac{\\displaystyle\\sum_{j=1}^{N} CT_{p_j}}{q_t}',
		variables: [
			{ s: 'CT_{p_j}', d: 'costo total de abastecerse de cada uno de los N predios necesarios' },
			{ s: 'q_t', d: 'cantidad total requerida' },
		],
		regla: 'Es el costo real por tonelada si el proyecto compra en origen y transporta por su cuenta.',
		tema: IX,
		grupo: G_AB,
	},

	// ---------- Métodos de puntaje ----------
	{
		id: 'c09-puntos',
		nombre: 'Método cualitativo por puntos',
		tex: 'P_i = \\sum_{j} w_j\\, c_{ij} \\qquad \\sum_{j} w_j = 1',
		variables: [
			{ s: 'w_j', d: 'peso relativo del factor j, según su importancia' },
			{ s: 'c_{ij}', d: 'calificación de la localización i en el factor j, en una escala predeterminada (por ejemplo, de 0 a 10)' },
			{ s: 'P_i', d: 'puntaje ponderado de la localización i' },
		],
		regla: 'Se elige la localización con mayor puntaje.',
		tema: MP,
		grupo: G_MP,
	},
	{
		id: 'c09-fo',
		nombre: 'Factor objetivo (Brown y Gibson)',
		tex: 'FO_i = \\dfrac{1/C_i}{\\displaystyle\\sum_{j=1}^{n} 1/C_j}',
		variables: [
			{ s: 'C_i', d: 'costo total anual de la localización i (mejor aún, su valor actual de costos)' },
			{ s: 'n', d: 'número de localizaciones' },
		],
		regla: 'La más barata obtiene el mayor FO. Los FO suman 1.',
		tema: MP,
		grupo: G_MP,
	},
	{
		id: 'c09-indice-pareado',
		nombre: 'Índice por comparaciones pareadas',
		tex: 'W_j = \\dfrac{p_j}{\\sum_{k} p_k} \\qquad R_{ij} = \\dfrac{p_{ij}}{\\sum_{k} p_{kj}}',
		variables: [
			{ s: 'p_j', d: 'suma de preferencias del factor j al compararlo de a pares con los demás (1 al preferido, 0 al otro, 1 a ambos si son equivalentes)' },
			{ s: 'W_j', d: 'importancia relativa del factor subjetivo j' },
			{ s: 'p_{ij},\\ R_{ij}', d: 'lo mismo para las localizaciones dentro de cada factor: ordenación jerárquica de la localización i en el factor j' },
		],
		tema: MP,
		grupo: G_MP,
	},
	{
		id: 'c09-fs',
		nombre: 'Factor subjetivo (Brown y Gibson)',
		tex: 'FS_i = \\sum_{j=1}^{n} R_{ij}\\, W_j',
		variables: [
			{ s: 'R_{ij}', d: 'ordenación jerárquica de la localización i en el factor subjetivo j' },
			{ s: 'W_j', d: 'importancia relativa del factor j' },
		],
		regla: 'Los FS de todas las localizaciones suman 1.',
		tema: MP,
		grupo: G_MP,
	},
	{
		id: 'c09-mpl',
		nombre: 'Medida de preferencia de localización',
		tex: 'MPL_i = K\\, FO_i + (1-K)\\, FS_i',
		variables: [
			{ s: 'K', d: 'peso de los factores objetivos frente a los subjetivos (entre 0 y 1)' },
			{ s: 'FO_i,\\ FS_i', d: 'factores objetivo y subjetivo de la localización i' },
		],
		regla: 'Se elige la mayor MPL. Si los objetivos valen tres veces los subjetivos, K = 3(1 − K) y K = 0,75.',
		tema: MP,
		grupo: G_MP,
	},

	// ---------- Áreas de influencia ----------
	{
		id: 'c09-hogares-potenciales',
		nombre: 'Hogares potenciales de un anillo',
		tex: 'H_k = N_k \\cdot IC_k',
		variables: [
			{ s: 'N_k', d: 'hogares ubicados en el anillo k del área de influencia' },
			{ s: 'IC_k', d: 'índice de captura del anillo: proporción de hogares que serían clientes; baja con la distancia' },
		],
		tema: VD,
		grupo: G_AI,
	},
	{
		id: 'c09-gasto-potencial',
		nombre: 'Ventas potenciales de una localización',
		tex: 'V = \\sum_{k}\\sum_{e} H_k\\, s_{ek}\\, g_e',
		variables: [
			{ s: 's_{ek}', d: 'proporción de hogares del estrato socioeconómico e en el anillo k' },
			{ s: 'g_e', d: 'gasto anual por hogar del estrato e en el bien o servicio' },
		],
		tema: VD,
		grupo: G_AI,
	},

	// ---------- Centro de gravedad (complemento de la cursada) ----------
	{
		id: 'c09-centro-gravedad',
		nombre: 'Centro de gravedad',
		tex: 'x^{*} = \\dfrac{\\sum_{i} x_i\\, c_i\\, v_i}{\\displaystyle\\sum_{i} c_i\\, v_i} \\qquad y^{*} = \\dfrac{\\sum_{i} y_i\\, c_i\\, v_i}{\\displaystyle\\sum_{i} c_i\\, v_i}',
		variables: [
			{ s: 'x_i,\\ y_i', d: 'coordenadas de cada fuente de abastecimiento o destino, en un sistema de origen y escala arbitrarios' },
			{ s: 'c_i', d: 'costo unitario de transporte desde o hacia el punto i' },
			{ s: 'v_i', d: 'volumen que entra o sale del punto i (demanda, abastecimiento)' },
			{ s: 'x^{*},\\ y^{*}', d: 'coordenadas del centro de gravedad' },
		],
		regla: 'Si el costo unitario es el mismo para todos los puntos, se cancela y queda el promedio de las coordenadas ponderado por los volúmenes.',
		tema: MP,
		grupo: G_CG,
	},
];
