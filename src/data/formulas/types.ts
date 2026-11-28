/** Tipos compartidos de las fórmulas. */

export interface Variable {
	/** símbolo en TeX */
	s: string;
	/** definición */
	d: string;
}

export interface FormulaDef {
	id: string;
	nombre: string;
	tex: string;
	variables: Variable[];
	/** Regla de uso o lectura rápida (se muestra debajo) */
	regla?: string;
	/** Página del tema (sin base) */
	tema: string;
	/** Agrupación en la hoja de fórmulas */
	grupo: string;
}
