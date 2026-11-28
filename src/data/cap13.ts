/**
 * Ejemplos del capítulo 13 (Beneficios del proyecto): valores de desecho por
 * los métodos contable, comercial y económico. Cada ejemplo guarda sus datos,
 * lo que imprime el libro (`libro`) y lo que se recalcula aquí.
 */

/** Valor libro de un activo con depreciación lineal. */
export const valorLibro = (inversion: number, vida: number, anios: number) =>
	inversion - (inversion / vida) * Math.min(anios, vida);

/** Venta de un activo: utilidad contable, impuesto y valor de desecho después de impuestos. */
export function ventaActivo(valorComercial: number, valorContable: number, t: number) {
	const utilidad = valorComercial - valorContable;
	const impuesto = -t * utilidad; // negativo = se paga; positivo = ahorro
	const utilidadNeta = utilidad + impuesto;
	return { valorComercial, valorContable, utilidad, impuesto, utilidadNeta, vd: utilidadNeta + valorContable };
}

// ---------------------------------------------------------------------------
// Método contable
// ---------------------------------------------------------------------------

/** Activo de $12.000 que se deprecia en 15 años, evaluado a 10 años. */
export const vdContable = (() => {
	const inversion = 12000;
	const vida = 15;
	const anios = 10;
	const depAnual = inversion / vida;
	const depAcumulada = depAnual * anios;
	return {
		inversion,
		vida,
		anios,
		depAnual,
		depAcumulada,
		valorLibro: valorLibro(inversion, vida, anios),
		libro: { depAnual: 800, depAcumulada: 8000, valorLibro: 4000 },
	};
})();

// ---------------------------------------------------------------------------
// Método comercial
// ---------------------------------------------------------------------------

/** Activo de $1.000, vida contable de 10 años, horizonte de 5 años, valor comercial $650, impuesto 20%. */
export const vdComercial = (() => {
	const compra = 1000;
	const vida = 10;
	const horizonte = 5;
	const t = 0.2;
	const depAnual = compra / vida;
	const depAcumulada = depAnual * horizonte;
	const vl = valorLibro(compra, vida, horizonte);
	const v = ventaActivo(650, vl, t);
	return {
		compra,
		vida,
		horizonte,
		t,
		depAnual,
		depAcumulada,
		...v,
		/** Primer procedimiento: valor comercial menos el impuesto */
		vdDirecto: v.valorComercial + v.impuesto,
		libro: { depAnual: 100, depAcumulada: 500, utilidad: 150, impuesto: -30, utilidadNeta: 120, vd: 620 },
	};
})();

/** Se agrega un segundo activo con valor contable $500 que se vendería en $400. */
export const dosActivos = (() => {
	const t = vdComercial.t;
	const a1 = ventaActivo(vdComercial.valorComercial, vdComercial.valorContable, t);
	const a2 = ventaActivo(400, 500, t);
	const total = ventaActivo(a1.valorComercial + a2.valorComercial, a1.valorContable + a2.valorContable, t);
	return {
		t,
		a1,
		a2,
		total,
		/** Impuesto que se ahorra al vender también el segundo activo */
		ahorro: total.impuesto - a1.impuesto,
		libro: {
			a2: { utilidad: -100, impuesto: 20, utilidadNeta: -80, vd: 420 },
			total: { valorComercial: 1050, utilidad: 50, impuesto: -10, utilidadNeta: 40, vd: 1040 },
			ahorro: 20,
		},
	};
})();

// ---------------------------------------------------------------------------
// Método económico
// ---------------------------------------------------------------------------

/** Flujo normal de $12.000, depreciación de $2.000 y costo de capital del 10%. */
export const vdEconomico = (() => {
	const flujo = 12000;
	const dep = 2000;
	const i = 0.1;
	const vd = (flujo - dep) / i;
	return { flujo, dep, i, vd, retorno: vd * i, libro: { vd: 100000 } };
})();

/** Ilustrativo (no está en el libro): el mismo flujo con un crecimiento perpetuo del 2%. */
export const vdGordon = (() => {
	const g = 0.02;
	const { flujo, dep, i } = vdEconomico;
	return { g, vd: (flujo - dep) / (i - g) };
})();
