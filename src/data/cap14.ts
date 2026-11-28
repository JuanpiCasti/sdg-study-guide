/**
 * Ejemplos del capítulo 14 (Construcción de flujos de caja).
 * Cada flujo se arma desde sus datos de entrada con `armarFlujo` (src/lib/cap14.ts);
 * `libro` guarda lo que imprime el libro para compararlo con <Verificacion>.
 */
import { irr, npv, sum } from '../lib/finance';
import {
	armarFlujo,
	cuotaFrances,
	filasFlujo,
	serie,
	seriesPrestamo,
	sumar,
	tablaPrestamo,
	tramo,
	type EntradaFlujo,
	type FilaTabla,
	type Partida,
	type Serie,
} from '../lib/cap14';

/** Columnas de períodos: ['0', '1', …, 'n'] o ['Año 0', …]. */
export const periodos = (n: number, prefijo = '') => Array.from({ length: n + 1 }, (_, t) => `${prefijo}${t}`);

// ---------------------------------------------------------------------------
// Ejemplo principal: proyecto nuevo a 10 años (cifras en miles de pesos)
// ---------------------------------------------------------------------------

const N = 10;

/** Datos del enunciado. Montos en miles de pesos; precios y costos unitarios en pesos. */
export const datosProyecto = {
	n: N,
	t: 0.2,
	k: 0.12,
	unidadesBase: 50000,
	aumentoVentas: 0.2,
	desdeAmpliacion: 6,
	precio1: 500,
	precio2: 600,
	desdePrecio2: 3,
	inversiones: { terrenos: 12000, obras: 60000, maquinarias: 48000 },
	maquinaReemplazo: { valor: 10000, cada: 8, venta: 2500 },
	ampliacion: { obras: 12000, maquinarias: 8000, momento: 5 },
	costoUnitario: { manoObra: 20, materiales: 35, materialesImportados: 32, indirectos: 5, umbral: 55000 },
	fijos: 2000,
	fijosAmpliacion: 200,
	gav: 800,
	gavAmpliado: 820,
	comision: 0.02,
	vidaObras: 20,
	vidaMaquinas: 10,
	vidaIntangibles: 5,
	puestaEnMarcha: 2000,
	estudio: 800,
	mesesKT: 6,
};

const d = datosProyecto;

function calcularProyecto(t: number) {
	const unidades = tramo(N, 1, N, (a) => (a >= d.desdeAmpliacion ? d.unidadesBase * (1 + d.aumentoVentas) : d.unidadesBase));
	const precio = tramo(N, 1, N, (a) => (a >= d.desdePrecio2 ? d.precio2 : d.precio1));
	const ingresos = unidades.map((q, a) => (q * precio[a]) / 1000);
	const cu = d.costoUnitario;
	const material = unidades.map((q) => (q === 0 ? 0 : q > cu.umbral ? cu.materialesImportados : cu.materiales));
	const costoUnitario = unidades.map((q, a) => (q === 0 ? 0 : cu.manoObra + material[a] + cu.indirectos));
	const variables = unidades.map((q, a) => (-q * costoUnitario[a]) / 1000);
	const fijos = tramo(N, 1, N, (a) => -(a >= d.desdeAmpliacion ? d.fijos + d.fijosAmpliacion : d.fijos));
	const comisiones = ingresos.map((y) => -d.comision * y);
	const gav = tramo(N, 1, N, (a) => -(a >= d.desdeAmpliacion ? d.gavAmpliado : d.gav));
	const mr = d.maquinaReemplazo;
	const ventaActivo = serie(N, { [mr.cada]: mr.venta });

	// Depreciación lineal sin valor residual, desde el año siguiente a la compra.
	const activos = [
		{ label: 'Obra física inicial', valor: d.inversiones.obras, vida: d.vidaObras, compra: 0 },
		{ label: 'Obra física ampliación', valor: d.ampliacion.obras, vida: d.vidaObras, compra: d.ampliacion.momento },
		{ label: 'Maquinaria inicial (a)', valor: d.inversiones.maquinarias - mr.valor, vida: d.vidaMaquinas, compra: 0 },
		{ label: 'Maquinaria inicial (b)', valor: mr.valor, vida: d.vidaMaquinas, compra: 0, baja: mr.cada },
		{ label: 'Maquinaria reemplazo', valor: mr.valor, vida: d.vidaMaquinas, compra: mr.cada },
		{ label: 'Maquinaria ampliación', valor: d.ampliacion.maquinarias, vida: d.vidaMaquinas, compra: d.ampliacion.momento },
	];
	const depFilas = activos.map((a) => ({
		label: a.label,
		valores: tramo(N, a.compra + 1, Math.min(a.compra + a.vida, a.baja ?? N), a.valor / a.vida),
	}));
	const depreciacion = sumar(...depFilas.map((f) => f.valores));
	const amortizacion = tramo(N, 1, d.vidaIntangibles, d.puestaEnMarcha / d.vidaIntangibles);
	const valorLibroVendida = mr.valor - (mr.valor / d.vidaMaquinas) * mr.cada;
	const valorLibro = serie(N, { [mr.cada]: valorLibroVendida });

	// Capital de trabajo: seis meses del costo anual desembolsable; cada aumento se invierte un período antes.
	const costoDesembolsable = sumar(variables, fijos, comisiones, gav).map((c) => -c);
	const ktRequerido = costoDesembolsable.map((c) => (c * d.mesesKT) / 12);
	const inversionKT = serie(N, {});
	for (let a = 1; a <= N; a++) inversionKT[a - 1] = -(ktRequerido[a] - (a > 1 ? ktRequerido[a - 1] : 0));

	const inversionInicial =
		d.inversiones.terrenos + d.inversiones.obras + d.inversiones.maquinarias + (d.puestaEnMarcha - d.estudio);

	const base: EntradaFlujo = {
		n: N,
		t,
		ingresos: [
			{ label: 'Ingresos', valores: ingresos },
			{ label: 'Venta de activo', valores: ventaActivo },
		],
		egresos: [
			{ label: 'Costos variables', valores: variables },
			{ label: 'Costos fijos de fabricación', valores: fijos },
			{ label: 'Comisiones de venta', valores: comisiones },
			{ label: 'Gastos de administración y ventas', valores: gav },
		],
		noDesembolsables: [
			{ label: 'Depreciación', valores: depreciacion.map((v) => -v) },
			{ label: 'Amortización de intangibles', valores: amortizacion.map((v) => -v) },
			{ label: 'Valor libro', valores: valorLibro.map((v) => -v) },
		],
		inversiones: [
			{ label: 'Inversión inicial', valores: serie(N, { 0: -inversionInicial }) },
			{ label: 'Inversión de reemplazo', valores: serie(N, { [mr.cada]: -mr.valor }) },
			{
				label: 'Inversión de ampliación',
				valores: serie(N, { [d.ampliacion.momento]: -(d.ampliacion.obras + d.ampliacion.maquinarias) }),
			},
			{ label: 'Inversión en capital de trabajo', valores: inversionKT },
		],
		beneficios: [],
	};
	const sinVD = armarFlujo(base);
	// Valor de desecho económico: (flujo del año 10 sin valor de desecho − depreciación del año 10) / k
	const vd = (sinVD.flujo[N] - depreciacion[N]) / d.k;
	const entrada: EntradaFlujo = { ...base, beneficios: [{ label: 'Valor de desecho', valores: serie(N, { [N]: vd }) }] };
	const r = armarFlujo(entrada);

	return {
		unidades,
		precio,
		ingresos,
		material,
		costoUnitario,
		variables,
		fijos,
		comisiones,
		gav,
		activos,
		depFilas,
		depreciacion,
		amortizacion,
		valorLibroVendida,
		costoDesembolsable,
		ktRequerido,
		inversionKT,
		inversionInicial,
		sinVD,
		vd,
		entrada,
		r,
		flujo: r.flujo,
		van: npv(d.k, r.flujo),
		tir: irr(r.flujo)!,
	};
}

const p20 = calcularProyecto(d.t);
const p15 = calcularProyecto(0.15);

/** Préstamo del flujo del inversionista: $80 millones al 8% real, 8 cuotas anuales iguales. */
export const prestamo = (() => {
	const p = 80000;
	const i = 0.08;
	const n = 8;
	const filas = tablaPrestamo(p, i, n, 'frances');
	return {
		p,
		i,
		n,
		cuota: cuotaFrances(p, i, n),
		filas,
		totalIntereses: sum(filas.map((f) => f.interes)),
		libro: {
			cuota: 13921,
			saldo: [80000, 72479, 64356, 55583, 46108, 35876, 24825, 12890],
			interes: [6400, 5798, 5148, 4447, 3689, 2870, 1986, 1031],
			amortizacion: [7521, 8123, 8773, 9474, 10232, 11051, 11935, 12890],
		},
	};
})();

function calcularInversionista(pr: ReturnType<typeof calcularProyecto>, t: number) {
	const s = seriesPrestamo(prestamo.filas, prestamo.p, N);
	const entrada: EntradaFlujo = { ...pr.entrada, t, intereses: s.intereses, prestamo: s.prestamo, amortizacion: s.amortizacion };
	const r = armarFlujo(entrada);
	return { entrada, r, flujo: r.flujo, tir: irr(r.flujo)! };
}

const inv20 = calcularInversionista(p20, d.t);
const inv15 = calcularInversionista(p15, 0.15);

export const proyecto = {
	...p20,
	filas: filasFlujo(p20.entrada, p20.r, { ron: true, secciones: true }),
	/** Lo que se obtiene con un impuesto del 15% (explica las cifras del libro). */
	con15: { vd: p15.vd, flujo10: p15.flujo[N], tir: p15.tir, tirInversionista: inv15.tir },
	libro: {
		inversionInicial: 121200,
		depreciacion: [7800, 9200],
		kt: [3150, 50, 380],
		flujo: [-124350, 16600, 16550, 20520, 20520, 140, 24912, 24912, 17312, 24912, 164029],
		vd: 139117,
		tir: 0.1577,
	},
};

/**
 * El mismo flujo del inversionista con el orden y los nombres de la cursada:
 * EBITDA operativo → EBIT → resultado por venta de activos → intereses → ADI → IIGG → DDI → GND …
 */
function formatoCursada() {
	const e = inv20.entrada;
	const ingresos = e.ingresos[0].valores;
	const venta = e.ingresos[1].valores;
	const egresos = sumar(...e.egresos.map((p) => p.valores));
	const ebitdaOperativo = sumar(ingresos, egresos);
	const dep = e.noDesembolsables[0].valores;
	const amort = e.noDesembolsables[1].valores;
	const vl = e.noDesembolsables[2].valores;
	const depAmort = sumar(dep, amort);
	const ebit = sumar(ebitdaOperativo, depAmort);
	const rva = sumar(venta, vl);
	const int = e.intereses!;
	const adi = sumar(ebit, rva, int);
	const iigg = adi.map((v) => (v === 0 ? 0 : -d.t * v));
	const ddi = sumar(adi, iigg);
	const gnd = sumar(dep, amort, vl).map((v) => -v);
	const inversiones = sumar(e.inversiones[0].valores, e.inversiones[1].valores, e.inversiones[2].valores);
	const kt = e.inversiones[3].valores;
	const vd = e.beneficios[0].valores;
	const flujo = sumar(ddi, gnd, e.prestamo!, inversiones, kt, e.amortizacion!, vd);
	const v = (s: Serie) => s.map((x) => (Math.abs(x) < 1e-9 ? null : x));
	const op = (s: Serie) => s.map((x, t) => (t === 0 ? null : x));
	const filas: FilaTabla[] = [
		{ label: 'Ventas', valores: v(ingresos) },
		{ label: 'Costos y gastos', valores: v(egresos) },
		{ label: 'EBITDA', valores: op(ebitdaOperativo), tipo: 'subtotal' },
		{ label: 'Depreciaciones y amortizaciones', valores: v(depAmort) },
		{ label: 'EBIT', valores: op(ebit), tipo: 'subtotal' },
		{ label: 'Resultado por venta de activos (VV − VL)', valores: v(rva) },
		{ label: 'Intereses', valores: v(int) },
		{ label: 'Utilidad ADI', valores: op(adi), tipo: 'subtotal' },
		{ label: `IIGG (${Math.round(d.t * 100)}%)`, valores: v(iigg) },
		{ label: 'Utilidad DDI', valores: op(ddi), tipo: 'subtotal' },
		{ label: 'GND', valores: v(gnd) },
		{ label: 'Préstamo', valores: v(e.prestamo!) },
		{ label: 'Inversiones', valores: v(inversiones) },
		{ label: 'Variación de capital de trabajo', valores: v(kt) },
		{ label: 'Amortización de la deuda', valores: v(e.amortizacion!) },
		{ label: 'Valor de desecho (del libro)', valores: v(vd) },
		{ label: 'Flujo de fondos', valores: flujo, tipo: 'total' },
	];
	const diferencia = Math.max(...flujo.map((x, t) => Math.abs(x - inv20.flujo[t])));
	if (diferencia > 1e-6) throw new Error('El formato de la cursada no reproduce el flujo del inversionista');
	return { filas, flujo, ebitdaOperativo, rva };
}

export const inversionista = {
	...inv20,
	filas: filasFlujo(inv20.entrada, inv20.r, { secciones: true }),
	inversionNeta: -inv20.flujo[0],
	cursada: formatoCursada(),
	libro: { inversionNeta: 44350, tir: 0.2197 },
};

// ---------------------------------------------------------------------------
// Beneficio tributario de la deuda: un período, sin y con deuda
// ---------------------------------------------------------------------------

export const escudo = (() => {
	const t = 0.2;
	const armar = (interes: number): EntradaFlujo => ({
		n: 0,
		t,
		ingresos: [{ label: 'Ingresos', valores: [10000] }],
		egresos: [
			{ label: 'Costo de venta', valores: [-6500] },
			{ label: 'Gastos de administración y ventas', valores: [-2000] },
		],
		intereses: [interes],
		noDesembolsables: [{ label: 'Depreciaciones', valores: [-200] }],
		inversiones: [],
		beneficios: [],
	});
	const eSin = armar(0);
	const eCon = armar(-1000);
	const sin = armarFlujo(eSin);
	const con = armarFlujo(eCon);
	const fs = filasFlujo(eSin, sin, { flujo: 'Flujo neto', intereses: 'Intereses del crédito', impuesto: 'Impuestos (20%)' });
	const fc = filasFlujo(eCon, con, { flujo: 'Flujo neto', intereses: 'Intereses del crédito', impuesto: 'Impuestos (20%)' });
	const filas: FilaTabla[] = fs.map((f, k) => ({ ...f, valores: [f.valores[0] ?? 0, fc[k].valores[0] ?? 0] }));
	const diferencial = sin.flujo[0] - con.flujo[0];
	const costoDeuda = 1000;
	const tasaDeuda = 0.1;
	return {
		t,
		filas,
		sin,
		con,
		diferencial,
		costoDeuda,
		ced: costoDeuda * (1 - t),
		tasaDeuda,
		ted: tasaDeuda * (1 - t),
		prestamoGracia: 10000,
		libro: { flujoSin: 1240, flujoCon: 440, diferencial: 800 },
	};
})();

// ---------------------------------------------------------------------------
// Flujo del proyecto puro, flujo de la deuda e inversionista (VAN ajustado)
// ---------------------------------------------------------------------------

export const ajustado = (() => {
	const n = 5;
	const t = 0.2;
	const kActivos = 0.13;
	const inversion = 40000;
	const crecimiento = 0.1;
	const proporcionCosto = 0.65;
	const ingresos = tramo(n, 1, n, (a) => 62000 * Math.pow(1 + crecimiento, a - 1));
	const eActivos: EntradaFlujo = {
		n,
		t,
		ingresos: [{ label: 'Ingresos de explotación', valores: ingresos }],
		egresos: [
			{ label: 'Costo de explotación', valores: ingresos.map((y) => -proporcionCosto * y) },
			{ label: 'Gastos de administración', valores: tramo(n, 1, n, -10000) },
		],
		noDesembolsables: [{ label: 'Depreciación de activos', valores: tramo(n, 1, n, -inversion / 5) }],
		inversiones: [{ label: 'Inversión en activos', valores: serie(n, { 0: -inversion }) }],
		beneficios: [{ label: 'Valor de desecho de activos', valores: serie(n, { [n]: 10000 }) }],
	};
	const rActivos = armarFlujo(eActivos);
	const activos = rActivos.flujo;

	// Deuda: 40% de la inversión, a 5 años, al 5,5% anual, cuotas iguales.
	const proporcionDeuda = 0.4;
	const p = inversion * proporcionDeuda;
	const kd = 0.055;
	const tabla = tablaPrestamo(p, kd, n, 'frances');
	const s = seriesPrestamo(tabla, p, n);
	const eDeuda: EntradaFlujo = {
		n,
		t,
		ingresos: [],
		egresos: [],
		intereses: s.intereses,
		noDesembolsables: [],
		inversiones: [],
		beneficios: [],
		prestamo: s.prestamo,
		amortizacion: s.amortizacion,
	};
	const rDeuda = armarFlujo(eDeuda);
	const deuda = rDeuda.flujo;
	const ahorro = rDeuda.impuesto; // positivo: el interés baja el impuesto
	const costoEfectivo = rDeuda.rdi;

	const inversionistaFlujo = sumar(activos, deuda);
	// Comprobación: el mismo flujo armado de una vez con la estructura del inversionista
	const eDirecto: EntradaFlujo = { ...eActivos, intereses: s.intereses, prestamo: s.prestamo, amortizacion: s.amortizacion };
	const rDirecto = armarFlujo(eDirecto);

	const vanActivos = npv(kActivos, activos);
	const vanDeuda = npv(kd, deuda);
	const vaAhorro = npv(kd, ahorro);

	const cols = periodos(n, 'Año ');
	const vac = (v: Serie) => v.map((x) => (Math.abs(x) < 1e-9 ? null : x));
	const filasDeuda: FilaTabla[] = [
		{ label: 'Gastos financieros', valores: vac(s.intereses) },
		{ label: 'Resultado antes de impuesto', valores: vac(rDeuda.rai), tipo: 'subtotal' },
		{ label: `Ahorro tributario (${Math.round(t * 100)}%)`, valores: vac(ahorro) },
		{ label: 'Costo efectivo de la deuda', valores: vac(costoEfectivo), tipo: 'subtotal' },
		{ label: 'Amortizaciones de capital', valores: vac(s.amortizacion) },
		{ label: 'Crédito', valores: vac(s.prestamo) },
		{ label: 'Flujo neto de la deuda', valores: deuda, tipo: 'total' },
	];

	return {
		n,
		t,
		kActivos,
		inversion,
		crecimiento,
		proporcionCosto,
		cols,
		eActivos,
		rActivos,
		filasActivos: filasFlujo(eActivos, rActivos, { flujo: 'Flujo neto de los activos', ebitda: false }),
		activos,
		proporcionDeuda,
		p,
		kd,
		cuota: cuotaFrances(p, kd, n),
		tabla,
		ahorro,
		costoEfectivo,
		filasDeuda,
		filasDirecto: filasFlujo(eDirecto, rDirecto, { flujo: 'Flujo del inversionista', ebitda: false, prestamo: 'Crédito' }),
		directo: rDirecto.flujo,
		deuda,
		inversionista: inversionistaFlujo,
		vanActivos,
		tirActivos: irr(activos)!,
		vanDeuda,
		vaAhorro,
		vanAjustado: vanActivos + vanDeuda,
		tirPatrimonio: irr(inversionistaFlujo)!,
		libro: {
			activos: [-40000, 10960, 12696, 14606, 16706, 29017],
			vanActivos: 15760,
			tirActivos: 0.257,
			cuota: 3747,
			interes: [880, 722, 556, 380, 195],
			amortizacion: [2867, 3024, 3191, 3366, 3551],
			saldo: [13133, 10109, 6918, 3551, 0],
			ahorro: [176, 144, 111, 76, 39],
			deuda: [16000, -3571, -3602, -3636, -3671, -3708],
			vanDeuda: 483,
			inversionista: [-24000, 7389, 9094, 10970, 13035, 25309],
			vanAjustado: 16242,
			tirPatrimonio: 0.359,
		},
	};
})();

// ---------------------------------------------------------------------------
// Empresa en marcha: reemplazo de un equipo (cifras en miles de pesos)
// ---------------------------------------------------------------------------

export const reemplazo = (() => {
	const n = 5;
	const t = 0.1;
	const tasaDep = 0.2;
	const viejo = { costo: 1000, antiguedad: 2, ventaHoy: 700, ventaFinal: 100, costos: 800 };
	const nuevo = { costo: 1600, ventaFinal: 240, ahorro: 300 };
	const depViejo = viejo.costo * tasaDep;
	const aniosRestantes = Math.round(1 / tasaDep) - viejo.antiguedad; // 3
	const vlViejoHoy = viejo.costo - depViejo * viejo.antiguedad; // 600
	const depNuevo = nuevo.costo * tasaDep;
	const vlNuevoFinal = Math.max(0, nuevo.costo - depNuevo * n); // 0
	const vlViejoFinal = Math.max(0, viejo.costo - depViejo * (viejo.antiguedad + n)); // 0

	const eSin: EntradaFlujo = {
		n,
		t,
		ingresos: [{ label: 'Venta de activo', valores: serie(n, { [n]: viejo.ventaFinal }) }],
		egresos: [{ label: 'Costos de operación', valores: tramo(n, 1, n, -viejo.costos) }],
		noDesembolsables: [
			{ label: 'Depreciación', valores: tramo(n, 1, aniosRestantes, -depViejo) },
			{ label: 'Valor libro', valores: serie(n, { [n]: -vlViejoFinal }) },
		],
		inversiones: [],
		beneficios: [],
	};
	const eCon: EntradaFlujo = {
		n,
		t,
		ingresos: [{ label: 'Venta de activo', valores: serie(n, { 0: viejo.ventaHoy, [n]: nuevo.ventaFinal }) }],
		egresos: [{ label: 'Costos de operación', valores: tramo(n, 1, n, -(viejo.costos - nuevo.ahorro)) }],
		noDesembolsables: [
			{ label: 'Depreciación', valores: tramo(n, 1, n, -depNuevo) },
			{ label: 'Valor libro', valores: serie(n, { 0: -vlViejoHoy, [n]: -vlNuevoFinal }) },
		],
		inversiones: [{ label: 'Inversión', valores: serie(n, { 0: -nuevo.costo }) }],
		beneficios: [],
	};
	const sinR = armarFlujo(eSin);
	const conR = armarFlujo(eCon);
	const diferencia = sumar(conR.flujo, sinR.flujo.map((v) => -v));

	// Flujo incremental: solo las diferencias entre las dos situaciones
	const dif = (a: Partida[], b: Partida[], k: number) => sumar(a[k].valores, b[k].valores.map((v) => -v));
	const eInc: EntradaFlujo = {
		n,
		t,
		ingresos: [
			{ label: 'Venta de activo', valores: dif(eCon.ingresos, eSin.ingresos, 0) },
			{ label: 'Ahorro de costos', valores: dif(eCon.egresos, eSin.egresos, 0) },
		],
		egresos: [],
		noDesembolsables: [
			{ label: 'Depreciación', valores: dif(eCon.noDesembolsables, eSin.noDesembolsables, 0) },
			{ label: 'Valor libro', valores: dif(eCon.noDesembolsables, eSin.noDesembolsables, 1) },
		],
		inversiones: [{ label: 'Inversión', valores: serie(n, { 0: -nuevo.costo }) }],
		beneficios: [],
	};
	const incR = armarFlujo(eInc);
	const op = { ebitda: false, impuesto: 'Impuesto (10%)' } as const;
	const utilidadVenta = viejo.ventaHoy - vlViejoHoy;

	return {
		n,
		t,
		tasaDep,
		viejo,
		nuevo,
		depViejo,
		aniosRestantes,
		vlViejoHoy,
		depNuevo,
		utilidadVenta,
		impuestoVenta: utilidadVenta * t,
		cols: periodos(n, 'Año '),
		sin: sinR.flujo,
		con: conR.flujo,
		diferencia,
		incremental: incR.flujo,
		filasSin: filasFlujo(eSin, sinR, op),
		filasCon: filasFlujo(eCon, conR, op),
		filasInc: filasFlujo(eInc, incR, op),
		tirIncremental: irr(incR.flujo)!,
		libro: {
			sin: [0, -700, -700, -700, -720, -630],
			con: [-910, -418, -418, -418, -418, -202],
			diferencia: [-910, 282, 282, 282, 302, 428],
		},
	};
})();

// ---------------------------------------------------------------------------
// EBITDA, estado de resultados y flujo neto
// ---------------------------------------------------------------------------

export const ebitda = (() => {
	// El libro no indica la tasa: el resultado después de impuesto (1.750 sobre 2.500) implica un 30%.
	const t = 0.3;
	const e: EntradaFlujo = {
		n: 0,
		t,
		ingresos: [{ label: 'Ingresos afectos a impuestos', valores: [10000] }],
		egresos: [{ label: 'Costos directos e indirectos', valores: [-4000] }],
		intereses: [-1000],
		noDesembolsables: [
			{ label: 'Depreciación', valores: [-2000] },
			{ label: 'Amortización de intangibles', valores: [-500] },
		],
		inversiones: [{ label: 'Inversiones', valores: [0] }],
		beneficios: [{ label: 'Valor de desecho', valores: [0] }],
		prestamo: [0],
		amortizacion: [-400],
	};
	const r = armarFlujo(e);
	const filas: FilaTabla[] = [
		{ label: '+ Ingresos afectos a impuestos', valores: [10000, ''] },
		{ label: '− Costos directos e indirectos', valores: [-4000, ''] },
		{ label: '= EBITDA', valores: [r.ebitda[0], 'EBITDA'], tipo: 'resultado' },
		{ label: '− Gastos financieros', valores: [e.intereses![0], ''] },
		{ label: '− Depreciación', valores: [-2000, ''] },
		{ label: '− Amortización de intangibles', valores: [-500, ''] },
		{ label: '= Resultado antes de impuesto', valores: [r.rai[0], 'Estado de resultados'], tipo: 'resultado' },
		{ label: `− Impuesto (${Math.round(t * 100)}%)`, valores: [r.impuesto[0], ''] },
		{ label: '= Resultado después de impuesto', valores: [r.rdi[0], ''], tipo: 'subtotal' },
		{ label: '+ Depreciación', valores: [2000, ''] },
		{ label: '+ Amortización de intangibles', valores: [500, ''] },
		{ label: '− Inversiones', valores: [0, ''] },
		{ label: '+ Valor de desecho', valores: [0, ''] },
		{ label: '+ Préstamo', valores: [0, ''] },
		{ label: '− Amortización de capital', valores: [-400, ''] },
		{ label: '= Flujo neto de caja', valores: [r.flujo[0], 'Flujo neto'], tipo: 'resultado' },
	];
	return { t, r, filas, libro: { impuesto: -759, rdi: 1750, flujo: 3850 } };
})();
