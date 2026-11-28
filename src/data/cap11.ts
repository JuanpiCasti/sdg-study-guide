/**
 * Ejemplo del capítulo 11 (Antecedentes económicos del estudio legal):
 * la negociación del contrato entre un gasoducto y una generadora eléctrica.
 */
export const gasoducto = (() => {
	const rentabilidadGasoducto = 0.14;
	const tirGeneradora = 0.172;
	const tasaBancos = 0.0475;
	const tasaCorporativa = 0.135;
	return {
		rentabilidadGasoducto,
		tirGeneradora,
		tasaBancos,
		tasaCorporativa,
		/** Aumento relativo de la segunda oferta respecto de la primera */
		aumento: (tasaCorporativa - tasaBancos) / tasaBancos,
		/** El texto lo describe como un aumento de “cerca de 200%” */
		libro: { aumentoAproximado: 2 },
	};
})();
