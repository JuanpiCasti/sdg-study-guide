/**
 * Estructura completa de la guía: los ocho grupos siguen el orden del estudio
 * de un proyecto. `href` vacío = tema todavía no publicado.
 */
export interface Tema {
	cap: number;
	titulo: string;
	href?: string;
}
export interface Grupo {
	titulo: string;
	descripcion: string;
	temas: Tema[];
}

export const estructura: Grupo[] = [
	{
		titulo: 'Fundamentos',
		descripcion: 'Qué es un proyecto, de dónde salen las ideas y cómo es el proceso de estudio.',
		temas: [
			{ cap: 1, titulo: 'El estudio de proyectos', href: '/fundamentos/estudio-de-proyectos/' },
			{ cap: 2, titulo: 'Identificación de oportunidades de negocio' },
			{ cap: 3, titulo: 'El proceso de preparación y evaluación' },
		],
	},
	{
		titulo: 'Mercado',
		descripcion: 'El estudio de mercado y las técnicas para proyectar la demanda.',
		temas: [
			{ cap: 4, titulo: 'El estudio de mercado' },
			{ cap: 5, titulo: 'Técnicas de proyección del mercado' },
		],
	},
	{
		titulo: 'Costos y estudio técnico',
		descripcion: 'Costos relevantes, ingeniería, tamaño y localización.',
		temas: [
			{ cap: 6, titulo: 'Estimación de costos' },
			{ cap: 7, titulo: 'Antecedentes económicos del estudio técnico' },
			{ cap: 8, titulo: 'La determinación del tamaño' },
			{ cap: 9, titulo: 'Decisiones de localización' },
		],
	},
	{
		titulo: 'Organización y legal',
		descripcion: 'Los efectos económicos de la estructura organizacional y del marco legal.',
		temas: [
			{ cap: 10, titulo: 'Efectos económicos de los aspectos organizacionales' },
			{ cap: 11, titulo: 'Antecedentes económicos del estudio legal' },
		],
	},
	{
		titulo: 'Estudio financiero',
		descripcion: 'Inversiones, capital de trabajo, valores de desecho y la construcción del flujo de caja.',
		temas: [
			{ cap: 12, titulo: 'Las inversiones del proyecto' },
			{ cap: 13, titulo: 'Beneficios del proyecto' },
			{ cap: 14, titulo: 'Construcción de flujos de caja' },
		],
	},
	{
		titulo: 'Evaluación',
		descripcion: 'Los criterios para medir la rentabilidad y la tasa con la que se descuenta.',
		temas: [
			{ cap: 15, titulo: 'Criterios de evaluación de proyectos', href: '/evaluacion/criterios/matematica-financiera/' },
			{ cap: 16, titulo: 'Costo de capital' },
		],
	},
	{
		titulo: 'Riesgo',
		descripcion: 'Cómo medir y tratar el riesgo, y cuán sensible es el resultado a cada variable.',
		temas: [
			{ cap: 17, titulo: 'Análisis de riesgo' },
			{ cap: 18, titulo: 'Análisis de sensibilidad' },
		],
	},
	{
		titulo: 'Evaluación social',
		descripcion: 'Del flujo privado al flujo social.',
		temas: [{ cap: 19, titulo: 'Preparación y evaluación social de proyectos' }],
	},
];
