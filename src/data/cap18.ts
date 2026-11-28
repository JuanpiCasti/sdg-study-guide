/**
 * Ejemplos del capítulo 18 (Análisis de sensibilidad). Cada ejemplo guarda sus
 * datos de entrada, lo que muestra el libro y lo que se recalcula acá.
 */
import { annuityPV, discountFactor, irr, npv, sum } from '../lib/finance';
import {
	CASO_BASE,
	VARIABLES_SENS,
	cuentas,
	histograma,
	simular,
	valorLimite,
	variacion,
	type Supuestos,
} from '../lib/cap18';

// ---------------------------------------------------------------------------
// Modelo unidimensional: el ejemplo del precio límite
// ---------------------------------------------------------------------------

export const unidimensional = (() => {
	const c = CASO_BASE;
	const cs = cuentas(c);
	const va = (xs: number[]) => npv(c.i, xs);
	const van = va(cs.flujo);

	// Valor actual de cada cuenta: son los términos de la ecuación del VAN = 0.
	const vaCuentas = {
		ingresos: va(cs.ingresos),
		ventaEq: va(cs.ventaEq),
		costoVar: va(cs.costoVar),
		costoFijo: va(cs.costoFijo),
		dep: va(cs.dep),
		vl: va(cs.vl),
		uai: va(cs.uai),
		impuesto: va(cs.impuesto),
		un: va(cs.un),
		depSuma: va(cs.depSuma),
		vlSuma: va(cs.vlSuma),
		inversion: va(cs.inversion),
		reemplazo: va(cs.reemplazo),
		capTrabajo: va(cs.capTrabajo),
		desecho: va(cs.desecho),
		flujo: van,
	};

	// Ecuación del VAN = 0 con el precio como incógnita:
	// 0 = (p·Σq/(1+i)^t + dentro)(1 − K) + fuera
	const factorQ = c.q * annuityPV(c.i, c.n); // Σ q/(1+i)^t
	const dentro = vaCuentas.ventaEq + vaCuentas.costoVar + vaCuentas.costoFijo + vaCuentas.dep + vaCuentas.vl;
	const fuera =
		vaCuentas.depSuma + vaCuentas.vlSuma + vaCuentas.inversion + vaCuentas.reemplazo + vaCuentas.capTrabajo + vaCuentas.desecho;
	const coef = factorQ * (1 - c.k);
	const constante = -dentro * (1 - c.k);
	const pLimite = (constante - fuera) / coef;

	return {
		c,
		cs,
		van,
		vaCuentas,
		factorAnualidad: annuityPV(c.i, c.n),
		factorJ: discountFactor(c.i, c.j),
		factorN: discountFactor(c.i, c.n),
		factorQ,
		dentro,
		fuera,
		coef,
		constante,
		pLimite,
		caida: variacion(pLimite, c.p),
		tir: irr(cs.flujo)!,
		libro: {
			van: 657.69, // en miles
			uai7: 450,
			impuesto7: 45,
			vaCostoFijo: 628.87, // en miles, impreso sin paréntesis
			factorQ: 41925,
			dentro: 2277952,
			fuera: 1065378,
			coef: 37733,
			constante: 2050157,
			pLimite: 82.57,
			caida: 0.1743,
			va: {
				ingresos: 4192.47,
				ventaEq: 69.77,
				costoVar: 1257.74,
				dep: 419.25,
				vl: 41.86,
				uai: 1914.52,
				impuesto: 191.45,
				un: 1723.07,
				reemplazo: 139.54,
				capTrabajo: 251.55,
				desecho: 64.6,
			},
		},
	};
})();

/** Valor límite de cada variable del ejemplo (el libro calcula solo el del precio). */
export const limites = VARIABLES_SENS.map((v) => {
	const limite = valorLimite(v)!;
	return { id: v.id, label: v.label, base: v.base, limite, variacion: variacion(limite, v.base), fmt: v.fmt };
});

// ---------------------------------------------------------------------------
// Modelo bidimensional: precio por tonelada y costo por tonelada
// ---------------------------------------------------------------------------

export const bidimensional = (() => {
	const precios = [110, 120, 130, 140, 150, 160];
	const costos = [115, 110, 105, 100, 95, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 40, 35, 30, 25];
	// VAN tal como lo imprime el libro (filas: costos; columnas: precios)
	const libro = [
		[-208623, -171654, -134685, -97716, -60747, -23778],
		[-190139, -153170, -116201, -79232, -42263, -5294],
		[-171654, -134685, -97716, -60747, -23778, 13191],
		[-153170, -116201, -79232, -42263, -5294, 31675],
		[-134685, -97716, -60747, -23778, 13191, 50160],
		[-116201, -79232, -42263, -5294, 31675, 68644],
		[-97716, -60747, -23778, 13191, 50160, 87129],
		[-79232, -42263, -5294, 31675, 68644, 105613],
		[-60747, -23778, 13191, 50160, 87129, 124097],
		[-42263, -5294, 31675, 68644, 105613, 142582],
		[-23778, 13191, 50160, 87129, 124097, 161066],
		[-5294, 31675, 68644, 105613, 142582, 179551],
		[13191, 50160, 87129, 124097, 161066, 198035],
		[31675, 68644, 105613, 142582, 179551, 216520],
		[50160, 87129, 124097, 161066, 198035, 235004],
		[68644, 105613, 142582, 179551, 216520, 253489],
		[87129, 124097, 161066, 198035, 235004, 271973],
		[105613, 142582, 179551, 216520, 253489, 290458],
		[124097, 161066, 198035, 235004, 271973, 308942],
	];
	// El VAN depende solo del margen unitario m = precio − costo: VAN = a·m + b.
	// Se ajusta la recta por mínimos cuadrados con todas las celdas.
	const pares = costos.flatMap((c, r) => precios.map((p, k) => ({ m: p - c, van: libro[r][k] })));
	const mx = sum(pares.map((x) => x.m)) / pares.length;
	const my = sum(pares.map((x) => x.van)) / pares.length;
	const a = sum(pares.map((x) => (x.m - mx) * (x.van - my))) / sum(pares.map((x) => (x.m - mx) ** 2));
	const b = my - a * mx;
	const vanDe = (p: number, c: number) => a * (p - c) + b;
	const calculado = costos.map((c) => precios.map((p) => vanDe(p, c)));
	const chequeos = costos.flatMap((c, r) =>
		precios.map((p, k) => ({ que: `VAN con precio ${p} y costo ${c}`, libro: libro[r][k], calculado: calculado[r][k] }))
	);
	return {
		precios,
		costos,
		libro,
		calculado,
		chequeos,
		a,
		b,
		margenLimite: -b / a,
		base: { precio: 150, costo: 70, van: vanDe(150, 70), libro: 105613 },
	};
})();

// ---------------------------------------------------------------------------
// Monte Carlo (ilustrativo, no está en el libro): el ejemplo unidimensional
// con precio, cantidad y costo variable inciertos
// ---------------------------------------------------------------------------

export const montecarlo = (() => {
	const supuestos: Supuestos = {
		precio: { media: 100, desvio: 10 },
		cantidad: { min: 7000, moda: 10000, max: 12000 },
		costoVariable: { min: 25, max: 35 },
	};
	const iteraciones = 5000;
	const r = simular(supuestos, iteraciones, 18);
	const { vans, ...resumen } = r;
	return {
		supuestos,
		iteraciones,
		...resumen,
		mediaCantidad: (supuestos.cantidad.min + supuestos.cantidad.moda + supuestos.cantidad.max) / 3,
		vanBase: unidimensional.van,
		clases: histograma(vans, 200000),
	};
})();
