/**
 * Ejemplos del capítulo 4 (El estudio de mercado).
 * El libro presenta las fórmulas de mark-up sin un ejemplo numérico resuelto;
 * este es ilustrativo y no viene del libro.
 */

/** Mismo costo unitario y mismo porcentaje de margen, aplicado sobre el precio o sobre el costo. */
export const markUp = (() => {
	const cu = 80;
	const margen = 0.2;
	const pvPrecio = cu / (1 - margen);
	const pvCosto = cu * (1 + margen);
	return {
		cu,
		margen,
		pvPrecio,
		pvCosto,
		gananciaPrecio: pvPrecio - cu,
		gananciaCosto: pvCosto - cu,
		/** Margen sobre el costo equivalente a un margen del 20% sobre el precio */
		hEquivalente: margen / (1 - margen),
		/** Margen sobre el precio equivalente a un margen del 20% sobre el costo */
		jEquivalente: margen / (1 + margen),
	};
})();
