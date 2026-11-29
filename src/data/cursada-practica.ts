/**
 * Datos de los complementos prácticos de la cursada. Todos los casos son
 * originales (no son ejercicios de la guía): se cargan las entradas y se
 * calcula todo en código, para que las tablas no se contradigan entre sí.
 */
import {
	ceros,
	costoLaboralAnual,
	cantidadBruta,
	flujoCursada,
	filasCursada,
	impuestoGanancias,
	ktMensual,
	ktPorRatio,
	ktPorMeses,
	paybackDescontado,
	paybackFlujo,
	precioNeto,
	serie,
	tablaKT,
	valorInterpolado,
	type CondicionesKT,
	type EntradaCursada,
	type ModoImpuesto,
	type Partida,
	type Serie,
} from '../lib/cursada-practica';
import { teaDesdeTna, tablaPrestamo } from '../lib/cursada';
import { npv, irr } from '../lib/finance';

// ---------------------------------------------------------------------------
// Caso integral: fábrica de botellas térmicas
// ---------------------------------------------------------------------------

export const datos = {
	n: 5,
	/** impuesto a las ganancias */
	t: 0.35,
	/** tasa de corte */
	k: 0.2,
	precioConIva: 1815,
	iva: 0.21,
	/** demanda estimada, unidades por año (índice = año) */
	demanda: [0, 15000, 36000, 50000, 56000, 60000],
	capacidadLinea: 48000,
	capacidadModulo: 24000,
	/** Ingresos Brutos sobre la venta neta */
	iibb: 0.03,
	acero: { netoKg: 0.45, merma: 0.1, precioKg: 900 },
	tapa: 120,
	caja: 30,
	supervisor: 120000,
	operario: 80000,
	/** operarios por año: se suman dos con el módulo */
	operarios: [0, 3, 3, 5, 5, 5],
	cargas: 0.4,
	/** alquiler que se deja de cobrar por el galpón propio (costo de oportunidad) */
	galponMes: 150000,
	serviciosMes: 60000,
	adminMes: 90000,
	/** campaña de lanzamiento, año 1 */
	lanzamiento: 3000000,
	/** estudio de mercado ya pagado (costo hundido) */
	estudio: 600000,
	linea: { conIva: 36300000, instalacion: 0.1, vida: 10, reventaFinVida: 0.2 },
	modulo: { neto: 8000000, instalacion: 0.1, vida: 10, comienzoAnio: 3 },
	prestamo: { porcentaje: 0.6, tna: 0.2, m: 4, cuotas: 3 },
	kt: {
		/** contado, 30, 60 y 90 días */
		cobro: [0.1, 0.3, 0.6, 0] as [number, number, number, number],
		plazoProveedores: 1 as const,
		stockMeses: 1,
	},
};

const d = datos;
const n = d.n;
const anios = Array.from({ length: n + 1 }, (_, t) => t);

// Paso 1: precio, ventas y capacidad
const precio = precioNeto(d.precioConIva, d.iva);
const necesitaModulo = d.demanda.findIndex((q, t) => t > 0 && q > d.capacidadLinea);
const momentoModulo = d.modulo.comienzoAnio - 1;
const capacidad = anios.map((t) => (t === 0 ? 0 : d.capacidadLinea + (t >= d.modulo.comienzoAnio ? d.capacidadModulo : 0)));
const unidades = anios.map((t) => Math.min(d.demanda[t], capacidad[t]));
const ventas = unidades.map((q) => q * precio);

// Paso 2: costos variables
const aceroBrutoKg = cantidadBruta(d.acero.netoKg, d.acero.merma);
const costoAcero = aceroBrutoKg * d.acero.precioKg;
const cvu = costoAcero + d.tapa + d.caja;
const materiales = unidades.map((q) => -q * cvu);
const iibb = ventas.map((v) => -v * d.iibb);

// Paso 3: personal y costos fijos
const sueldosMes = anios.map((t) => (t === 0 ? 0 : d.supervisor + d.operarios[t] * d.operario));
const personal = sueldosMes.map((s) => -costoLaboralAnual(s, d.cargas));
const galpon = anios.map((t) => (t === 0 ? 0 : -12 * d.galponMes));
const servicios = anios.map((t) => (t === 0 ? 0 : -12 * d.serviciosMes));
const admin = anios.map((t) => (t === 0 ? 0 : -12 * d.adminMes));
const lanzamiento = serie(n, { 1: -d.lanzamiento });

// Paso 4: inversiones, depreciaciones y fin del horizonte
const lineaNeta = precioNeto(d.linea.conIva, d.iva);
const lineaOrigen = lineaNeta * (1 + d.linea.instalacion);
const depLinea = lineaOrigen / d.linea.vida;
const moduloOrigen = d.modulo.neto * (1 + d.modulo.instalacion);
const depModulo = moduloOrigen / d.modulo.vida;
const aniosModulo = n - momentoModulo;
const vlLinea = lineaOrigen - n * depLinea;
const vlModulo = moduloOrigen - aniosModulo * depModulo;
const reventaFinVida = d.linea.reventaFinVida * lineaOrigen;
const ventaLinea = valorInterpolado(lineaOrigen, reventaFinVida, d.linea.vida, n);

const depLineaS = anios.map((t) => (t >= 1 ? -depLinea : 0));
const depModuloS = anios.map((t) => (t > momentoModulo ? -depModulo : 0));

// Paso 5: capital de trabajo (tabla mensual del año 1 y relación KT / ventas)
const mes = (anual: number) => anual / 12;
export const condicionesKT: CondicionesKT = {
	meses: 12,
	ventaMes: mes(ventas[1]),
	cobro: d.kt.cobro,
	materialesMes: mes(-materiales[1]),
	plazoProveedores: d.kt.plazoProveedores,
	stockMeses: d.kt.stockMeses,
	otros: [
		{ label: 'Sueldos y cargas (mes vencido)', montoMes: sueldosMes[1] * (1 + d.cargas), plazo: 1 },
		{ label: 'Ingresos Brutos (mes siguiente)', montoMes: mes(-iibb[1]), plazo: 1 },
		{ label: 'Servicios y administración (30 días)', montoMes: d.serviciosMes + d.adminMes, plazo: 1 },
	],
	puntuales: [
		{ label: 'SAC con cargas', mes: 6, monto: (sueldosMes[1] / 2) * (1 + d.cargas) },
		{ label: 'SAC con cargas', mes: 12, monto: (sueldosMes[1] / 2) * (1 + d.cargas) },
	],
};
const kt1 = ktMensual(condicionesKT);
const ktR = ktPorRatio(Math.round(kt1.maximo), ventas);
const ktRequerido = ktR.requerido.map((v) => Math.round(v));
const ktInversion = ceros(n);
for (let t = 1; t <= n; t++) ktInversion[t - 1] = -(ktRequerido[t] - ktRequerido[t - 1]);
const ktRecupero = serie(n, { [n]: ktRequerido[n] });

// Paso 6: préstamo francés con tasa nominal
const tea = teaDesdeTna(d.prestamo.tna, d.prestamo.m);
const montoPrestamo = d.prestamo.porcentaje * lineaOrigen;
const tablaDeuda = tablaPrestamo(montoPrestamo, tea, d.prestamo.cuotas, 'frances');
const intereses = ceros(n);
const amortDeuda = ceros(n);
for (const f of tablaDeuda) {
	intereses[f.periodo] = -f.interes;
	amortDeuda[f.periodo] = -f.amortizacion;
}

// Partidas del flujo
const ingresos: Partida[] = [
	{ label: 'Ventas', valores: ventas },
	{ label: 'Venta de la línea', valores: serie(n, { [n]: ventaLinea }) },
];
const egresos: Partida[] = [
	{ label: 'Materiales', valores: materiales },
	{ label: 'Ingresos Brutos', valores: iibb },
	{ label: 'Personal (con SAC y cargas)', valores: personal },
	{ label: 'Galpón propio (costo de oportunidad)', valores: galpon },
	{ label: 'Servicios y seguros', valores: servicios },
	{ label: 'Administración y comercialización', valores: admin },
	{ label: 'Campaña de lanzamiento', valores: lanzamiento },
];
const gndCursada: Partida[] = [
	{ label: 'Depreciación de la línea', valores: depLineaS },
	{ label: 'Depreciación del módulo', valores: depModuloS },
	{ label: 'Valor contable de la línea vendida', valores: serie(n, { [n]: -vlLinea }) },
	{ label: 'Valor contable del módulo (baja)', valores: serie(n, { [n]: -vlModulo }) },
];
const inversiones: Partida[] = [
	{ label: 'Línea de producción', valores: serie(n, { 0: -lineaOrigen }) },
	{ label: 'Módulo adicional', valores: serie(n, { [momentoModulo]: -moduloOrigen }) },
	{ label: 'Capital de trabajo', valores: ktInversion },
];

function entrada(modo: ModoImpuesto, conDeuda: boolean, gnd = gndCursada, extra: Partida[] = []): EntradaCursada {
	return {
		n,
		t: d.t,
		modo,
		ingresos,
		egresos,
		intereses: conDeuda ? intereses : undefined,
		gnd,
		egresosNoAfectos: conDeuda ? [...inversiones, { label: 'Amortización de la deuda', valores: amortDeuda }] : inversiones,
		ingresosNoAfectos: [
			...(conDeuda ? [{ label: 'Préstamo', valores: serie(n, { 0: montoPrestamo }) }] : []),
			{ label: 'Recupero del capital de trabajo', valores: ktRecupero },
			...extra,
		],
	};
}

const ePuro = entrada('quebranto', false);
const rPuro = flujoCursada(ePuro);
const eAcc = entrada('quebranto', true);
const rAcc = flujoCursada(eAcc);

// Variantes del impuesto: empresa con otras utilidades en el año 1
const rPuroAhorro = flujoCursada(entrada('ahorro', false));
const rAccAhorro = flujoCursada(entrada('ahorro', true));

// Variante del libro para el fin del horizonte: método contable (valores libro como beneficio no afecto)
const eContable: EntradaCursada = {
	...entrada('quebranto', false, gndCursada.slice(0, 2)),
	ingresos: [ingresos[0]],
	ingresosNoAfectos: [
		{ label: 'Recupero del capital de trabajo', valores: ktRecupero },
		{ label: 'Valor de desecho contable', valores: serie(n, { [n]: vlLinea + vlModulo }) },
	],
};
const rContable = flujoCursada(eContable);

const van = (f: Serie) => npv(d.k, f);

// Valor que aporta el fin del horizonte en el año n según cada criterio
const finCursada = ventaLinea - d.t * (ventaLinea - vlLinea) + d.t * vlModulo;
const finContable = vlLinea + vlModulo;

export const caso = {
	precio,
	necesitaModulo,
	momentoModulo,
	capacidad,
	unidades,
	ventas,
	aceroBrutoKg,
	costoAcero,
	cvu,
	materiales,
	iibb,
	sueldosMes,
	personal,
	personalAnualMes: sueldosMes.map((s) => costoLaboralAnual(s, d.cargas) / 12),
	galpon,
	servicios,
	admin,
	lanzamiento,
	lineaNeta,
	ivaLinea: d.linea.conIva - lineaNeta,
	lineaOrigen,
	depLinea,
	moduloOrigen,
	depModulo,
	aniosModulo,
	vlLinea,
	vlModulo,
	reventaFinVida,
	ventaLinea,
	kt1,
	ktTabla: tablaKT(condicionesKT, kt1, ['Sueldos y cargas', 'Ingresos Brutos', 'Servicios y adm.']),
	ktRatio: ktR.ratio,
	ktRequerido,
	ktInversion,
	ktRecupero,
	tea,
	montoPrestamo,
	tablaDeuda,
	intereses,
	amortDeuda,
	puro: {
		e: ePuro,
		r: rPuro,
		filas: filasCursada(ePuro, rPuro, { quebranto: true, flujo: 'Flujo de fondos puro' }),
		van: van(rPuro.flujo),
		tir: irr(rPuro.flujo),
		payback: paybackFlujo(rPuro.flujo),
		paybackDesc: paybackDescontado(rPuro.flujo, d.k),
		acumulado: rPuro.flujo.reduce<number[]>((a, f, t) => [...a, (a[t - 1] ?? 0) + f], []),
		actualizado: rPuro.flujo.map((f, t) => f / Math.pow(1 + d.k, t)),
	},
	accionista: {
		e: eAcc,
		r: rAcc,
		filas: filasCursada(eAcc, rAcc, { quebranto: true, flujo: 'Flujo de fondos del accionista' }),
		van: van(rAcc.flujo),
		tir: irr(rAcc.flujo),
		payback: paybackFlujo(rAcc.flujo),
		paybackDesc: paybackDescontado(rAcc.flujo, d.k),
	},
	apalancamiento: van(rAcc.flujo) - van(rPuro.flujo),
	variantes: {
		ahorro: { puro: rPuroAhorro, vanPuro: van(rPuroAhorro.flujo), vanAcc: van(rAccAhorro.flujo) },
		contable: { r: rContable, van: van(rContable.flujo) },
		finCursada,
		finContable,
	},
};

/** Rótulos de los períodos: 0, 1, …, n. */
export const periodos = anios.map(String);

// ---------------------------------------------------------------------------
// Capital de trabajo: ejemplos breves de cada forma de enunciarlo
// ---------------------------------------------------------------------------

/** Costo variable anual de un proyecto de tres años (años 1 a 3). */
const cvAnual = [0, 9000000, 12000000, 12000000];

export const ktFormas = {
	cvAnual,
	meses: ktPorMeses(cvAnual, 2),
	recargo: ktPorMeses(cvAnual, 2, 1.2),
	monto: { monto: 2500000, n: 3 },
	incremental: { actual: 3000000, aumento: 0.5, recupera: 0.8 },
};

// ---------------------------------------------------------------------------
// Business case: unit economics de una suscripción (ejemplo propio)
// ---------------------------------------------------------------------------

export const unitEconomics = (() => {
	const arpu = 20; // ingreso mensual promedio por cuenta (USD)
	const margen = 0.8; // margen bruto
	const churn = 0.05; // bajas mensuales
	const gastoAdquisicion = 30000; // marketing y ventas del mes (USD)
	const altas = 250; // cuentas nuevas del mes
	const cac = gastoAdquisicion / altas;
	const vida = 1 / churn;
	const ltv = (arpu * margen) / churn;
	return { arpu, margen, churn, gastoAdquisicion, altas, cac, vida, ltv, ratio: ltv / cac, recuperoMeses: cac / (arpu * margen) };
})();

/**
 * Flujo de fondos libre del ejemplo de trabajo final de la cátedra (USD,
 * años 0 a 3), tal como figura en su planilla. Se recalcula para mostrar sus
 * errores: el valor residual que no entra en el VAN, el quebranto que no se
 * traslada y el payback mal interpolado.
 */
export const ejemploTP = (() => {
	const t = 0.3;
	const k = 0.2;
	const ingresos = [0, 243600 + 75168, 606900 + 187272, 959700 + 296136];
	const cogs = [0, -16670.72, -37646.88, -56113.44];
	const marketing = [0, -140760, -140760, -140760];
	const sueldos = [0, -123600, -123600, -123600];
	const amort = [0, -75001, -75001, -75001];
	const inversiones = [-238000, 0, 0, 0];
	const kt = [-50000, -74569, -72414, 196983];
	const ebit = ingresos.map((v, i) => v + cogs[i] + marketing[i] + sueldos[i] + amort[i]);
	const armar = (modo: ModoImpuesto) => {
		const imp = impuestoGanancias(ebit, t, modo).impuesto;
		const nopat = ebit.map((e, i) => e + imp[i]);
		const fcf = nopat.map((x, i) => x - amort[i] + inversiones[i] + kt[i]);
		return { imp, nopat, fcf, van: npv(k, fcf) };
	};
	const informado = armar('sinCredito');
	const conQuebranto = armar('quebranto');
	const vr = informado.fcf[3] / k;
	const fcfConVr = informado.fcf.map((f, i) => (i === 3 ? f + vr : f));
	const acum = informado.fcf.reduce<number[]>((a, f, i) => [...a, (a[i - 1] ?? 0) + f], []);
	// Payback como lo calcula el documento: lo que falta al final del año 2 dividido por el flujo del año 2
	const paybackDocumento = 2 + -acum[2] / informado.fcf[2];
	// Captación de cuentas pagas por pauta y CAC implícito
	const cuentasMes = (10000 / 0.36) * 0.07 * 0.04;
	const cac = 10000 / cuentasMes;
	// Con un churn mensual real, la base se estabiliza en altas / churn (pauta + orgánico)
	const organicoMes = 24;
	const baseEstable = (cuentasMes + organicoMes) / 0.3;
	const ingresoEstable = baseEstable * 45 * 12;
	const fijosAnuales = -(marketing[1] + sueldos[1]);
	return {
		t,
		k,
		ingresos,
		cogs,
		marketing,
		sueldos,
		amort,
		inversiones,
		kt,
		ebit,
		informado,
		conQuebranto,
		vr,
		vanConVr: npv(k, fcfConVr),
		tir: irr(informado.fcf),
		acum,
		paybackDocumento,
		payback: paybackFlujo(informado.fcf),
		paybackDesc: paybackDescontado(informado.fcf, k),
		cuentasMes,
		cac,
		baseEstable,
		ingresoEstable,
		fijosAnuales,
		precio: 45,
		churn: 0.3,
		ltvChurnMensual: 45 / 0.3,
	};
})();

/** Embudo de tamaño de mercado (ejemplo propio). */
export const mercado = (() => {
	const tam = 2000000; // personas que compran cursos en línea en la región
	const fraccionSam = 0.06; // las que crean y venden sus propios cursos
	const sam = tam * fraccionSam;
	const participacion = 0.02; // lo que se espera captar al año 3
	const som = sam * participacion;
	const precioAnual = 12 * unitEconomics.arpu;
	return { tam, fraccionSam, sam, participacion, som, precioAnual, ingresoSom: som * precioAnual };
})();
