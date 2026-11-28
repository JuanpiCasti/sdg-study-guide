/** Tipo de una entrada del glosario. */

export interface Termino {
	termino: string;
	def: string;
	href: string;
	/** Cómo se lo nombra en la cursada, si cambia */
	cursada?: string;
}
