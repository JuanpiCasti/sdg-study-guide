/**
 * Ejemplos del capítulo 8 (La determinación del tamaño).
 * Cada ejemplo guarda sus datos de entrada, lo que muestra el libro y lo que
 * se recalcula acá. Las páginas y los gráficos leen todo de este módulo.
 */
import { npv } from '../lib/finance';
import { factorDeVolumen, inversionEscalada } from '../lib/cap07';
import { economiaTamano, flujoPlanta, incremental, modeloTamano, vanSegunHorizonte, type Planta } from '../lib/cap08';

// ---------------------------------------------------------------------------
// Tamaño con mercado creciente: tres plantas posibles
// ---------------------------------------------------------------------------

export const crecimiento = (() => {
	const demanda = [1500, 3000, 4500, 7500, 12000];
	const precio = 950;
	const i = 0.12;
	const plantas: Planta[] = [
		{ id: 'A', capacidad: 3000, costoUnitario: 650, pctFijo: 0.355, inversion: 1500000 },
		{ id: 'B', capacidad: 7000, costoUnitario: 540, pctFijo: 0.263, inversion: 2601813 },
		{ id: 'C', capacidad: 12000, costoUnitario: 490, pctFijo: 0.25, inversion: 3693433 },
	];
	const res = plantas.map((p) => {
		const f = flujoPlanta(p, demanda, precio);
		// Horizonte de seis años: el año 6 repite el 5 (demanda de al menos 12.000 t).
		const flujo6 = [...f.flujo, f.flujo[f.flujo.length - 1]];
		return { ...p, ...f, van: npv(i, f.flujo), horizonte: vanSegunHorizonte(i, flujo6) };
	});
	const [A, B, C] = res;
	// Las inversiones de B y C salen de la de A con un factor de volumen de 0,65.
	const escala = {
		fB: factorDeVolumen(A.inversion, A.capacidad, B.inversion, B.capacidad),
		fC: factorDeVolumen(A.inversion, A.capacidad, C.inversion, C.capacidad),
		invB: inversionEscalada(A.inversion, A.capacidad, B.capacidad, 0.65),
		invC: inversionEscalada(A.inversion, A.capacidad, C.capacidad, 0.65),
	};
	return {
		demanda,
		precio,
		i,
		A,
		B,
		C,
		plantas: res,
		escala,
		AB: incremental(A.flujo, B.flujo, i),
		BC: incremental(B.flujo, C.flujo, i),
		van6: { B: B.horizonte[5].van, C: C.horizonte[5].van },
		libro: {
			van: { A: 1033473, B: 2290522, C: 1789264 },
			/** celdas del libro que no cierran con el resto de su fila */
			cvB1: 569970,
			flujoC2: 227500,
		},
	};
})();

// ---------------------------------------------------------------------------
// Tamaño con demanda constante: 30.000 envases diarios
// ---------------------------------------------------------------------------

export const constante = (() => {
	const demanda = 30000;
	const plantas = [
		{ id: 'A', capacidad: 10000, costoMedio: 48, operacion: '3 turnos' },
		{ id: 'B', capacidad: 15000, costoMedio: 52, operacion: '2 turnos' },
		{ id: 'C', capacidad: 20000, costoMedio: 51, operacion: '1,5 turnos' },
		{ id: 'D', capacidad: 30000, costoMedio: 46, operacion: '1 turno' },
		{ id: 'E', capacidad: 40000, costoMedio: 47, operacion: '1 turno al 75%' },
	].map((p) => ({ ...p, costoTotal: p.costoMedio * demanda }));
	const mejor = plantas.reduce((b, p) => (p.costoMedio < b.costoMedio ? p : b), plantas[0]);
	return { demanda, plantas, mejor };
})();

// ---------------------------------------------------------------------------
// Modelos ilustrativos (no son del libro)
// ---------------------------------------------------------------------------

export const optimo = modeloTamano(0.12);
export const economia = economiaTamano();
