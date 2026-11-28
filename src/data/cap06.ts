/**
 * Ejemplos del capítulo 6 (Estimación de costos).
 * Cada ejemplo guarda sus datos de entrada, lo que muestra el libro (`libro`)
 * y lo que se recalcula acá. Las páginas leen todo de este módulo.
 */
import { irr, npv, sum } from '../lib/finance';
import {
	apalancamiento,
	cantidadParaUtilidad,
	equilibrio,
	margen,
	recuperoIva,
	tablaCostos,
	utilidad,
	type Cvu,
} from '../lib/cap06';

// ---------------------------------------------------------------------------
// Costos diferenciales
// ---------------------------------------------------------------------------

/** Pedido especial de 7.000 unidades con capacidad ociosa. */
export const pedidoEspecial = (() => {
	const capacidadMaxima = 96000;
	const usoActual = 82000;
	const pedido = 7000;
	const unitarios = {
		materiaPrima: 3.5,
		manoObra: 4.0,
		cifVariables: 6.1,
		ventaVariables: 1.3,
	};
	const fijos = {
		cifFijos: 472500,
		depreciacionIncluida: 59000,
		ventaFijos: 122000,
		administracion: 108000,
	};
	// Solo cambian con el pedido los costos variables de fabricación.
	// La comisión de venta no se paga: el pedido llegó sin gestión de vendedores.
	const diferencialUnitario = unitarios.materiaPrima + unitarios.manoObra + unitarios.cifVariables;
	const diferencialTotal = diferencialUnitario * pedido;
	const capacidadOciosa = capacidadMaxima - usoActual;

	// Complemento (no está en el libro): el costo unitario "completo" de la contabilidad
	// con la producción actual, para mostrar el error de usarlo como piso de precio.
	const variablesContables = sum(Object.values(unitarios));
	const fijosTotales = fijos.cifFijos + fijos.ventaFijos + fijos.administracion;
	const fijoUnitarioActual = fijosTotales / usoActual;
	const costoCompletoActual = variablesContables + fijoUnitarioActual;

	return {
		capacidadMaxima,
		usoActual,
		pedido,
		unitarios,
		fijos,
		capacidadOciosa,
		alcanza: capacidadOciosa >= pedido,
		diferencialUnitario,
		diferencialTotal,
		variablesContables,
		fijosTotales,
		fijoUnitarioActual,
		costoCompletoActual,
		libro: { diferencialUnitario: 13.6, diferencialTotal: 95200 },
	};
})();

/** Nuevo contrato: valor de la empresa con y sin proyecto y flujo relevante (millones de dólares). */
export const nuevoContrato = (() => {
	const i = 0.12;
	const n = 4;
	const anios = Array.from({ length: n }, (_, k) => k + 1);
	const situacion = (ingresos: number, costoProduccion: number, fijos: number, inversion: number) => {
		const flujo = [-inversion, ...anios.map(() => ingresos - costoProduccion - fijos)];
		return { ingresos, costoProduccion, fijos, inversion, flujo, van: npv(i, flujo) };
	};
	const sin = situacion(500, 80, 200, 0);
	const con = situacion(800, 128, 200, 500);
	const relevante = situacion(
		con.ingresos - sin.ingresos,
		con.costoProduccion - sin.costoProduccion,
		con.fijos - sin.fijos,
		con.inversion - sin.inversion
	);
	return {
		i,
		n,
		sin,
		con,
		relevante,
		tir: irr(relevante.flujo)!,
		diferenciaVan: con.van - sin.van,
		libro: { vanSin: 668.22, vanCon: 933.63, vanRelevante: 265.41, tir: 0.35 },
	};
})();

/** Terreno comprado hace cuatro años (costo hundido frente a costo de oportunidad). */
export const terreno = { compra: 300000, aniosAtras: 4, valorHoy: 500000 };

// ---------------------------------------------------------------------------
// Funciones de costos de corto plazo
// ---------------------------------------------------------------------------

export const costosCortoPlazo = (() => {
	const cft = 800;
	const cvt = [0, 120, 240, 360, 480, 580, 680, 810, 950, 1130, 1350];
	const filas = tablaCostos(cft, cvt);
	const conQ = filas.filter((f) => f.q > 0);
	const minimo = (k: 'cvme' | 'cmet') =>
		conQ.reduce((a, b) => ((b[k] as number) < (a[k] as number) ? b : a));
	return {
		cft,
		cvt,
		filas,
		minCvme: minimo('cvme'),
		minCmet: minimo('cmet'),
		libro: {
			ct: [800, 920, 1040, 1160, 1280, 1380, 1480, 1610, 1750, 1930, 2150],
			cfme: [800, 400, 267, 200, 160, 133, 114, 100, 89, 80],
			cvme: [120, 120, 120, 120, 116, 113, 116, 119, 126, 135],
			cmet: [920, 520, 387, 320, 276, 247, 230, 219, 214, 215],
			cmg: [120, 120, 120, 120, 100, 100, 130, 140, 180, 220],
		},
	};
})();

// ---------------------------------------------------------------------------
// Análisis costo-volumen-utilidad
// ---------------------------------------------------------------------------

export const cvu = (() => {
	const datos: Cvu = { p: 100, v: 40, F: 30000 };
	const R = 15000;
	const qEquilibrio = equilibrio(datos);
	const qObjetivo = cantidadParaUtilidad(datos, R);
	const niveles = [600, 700];
	return {
		...datos,
		margen: margen(datos),
		R,
		qEquilibrio,
		ingresoEquilibrio: datos.p * qEquilibrio,
		qObjetivo,
		utilidadObjetivo: utilidad(datos, qObjetivo),
		ao: niveles.map((q) => ({
			q,
			contribucion: q * margen(datos),
			utilidad: utilidad(datos, q),
			ao: apalancamiento(datos, q),
		})),
		libro: { qEquilibrio: 500, qObjetivo: 750, utilidadObjetivo: 15000, ao: [6, 3.5] },
	};
})();

// ---------------------------------------------------------------------------
// Costos contables
// ---------------------------------------------------------------------------

/** Depreciación: se resta para calcular el impuesto y se vuelve a sumar. */
export const depreciacion = (() => {
	const ingresos = 1000;
	const costos = 500;
	const dep = 100;
	const t = 0.15;
	const uai = ingresos - costos - dep;
	const impuesto = uai * t;
	const utilidadNeta = uai - impuesto;
	const flujo = utilidadNeta + dep;
	const flujoDirecto = ingresos - costos - impuesto;
	return {
		ingresos,
		costos,
		dep,
		t,
		uai,
		impuesto,
		utilidadNeta,
		flujo,
		flujoDirecto,
		libro: { uai: 400, impuesto: 60, utilidadNeta: 340, flujo: 440 },
	};
})();

/** Venta de un activo con utilidad contable. */
export const ventaActivo = (() => {
	const costo = 1200;
	const depAcumulada = 800;
	const venta = 600;
	const t = 0.15;
	const valorLibro = costo - depAcumulada;
	const utilidadAI = venta - valorLibro;
	const impuesto = utilidadAI * t;
	const utilidadDI = utilidadAI - impuesto;
	const flujo = utilidadDI + valorLibro;
	return {
		costo,
		depAcumulada,
		venta,
		t,
		valorLibro,
		utilidadAI,
		impuesto,
		utilidadDI,
		flujo,
		flujoDirecto: venta - impuesto,
		libro: { valorLibro: 400, utilidadAI: 200, impuesto: 30, utilidadDI: 170, flujo: 570 },
	};
})();

/** Aumento de costos sin cambio de ingresos: efecto tributario incremental. */
export const efectoTributario = (() => {
	const t = 0.15;
	const situacion = (ingresos: number, costos: number, dep: number) => {
		const utilidad = ingresos - costos - dep;
		const impuesto = utilidad * t;
		const utilidadNeta = utilidad - impuesto;
		return { ingresos, costos, dep, utilidad, impuesto, utilidadNeta, flujo: utilidadNeta + dep };
	};
	const base = situacion(30000, 12000, 4000);
	const con = situacion(30000, 16000, 4000);
	const keys = ['ingresos', 'costos', 'dep', 'utilidad', 'impuesto', 'utilidadNeta', 'flujo'] as const;
	const incremental = Object.fromEntries(keys.map((k) => [k, con[k] - base[k]])) as Record<
		(typeof keys)[number],
		number
	>;
	const aumentoCosto = con.costos - base.costos;
	return {
		t,
		base,
		con,
		incremental,
		aumentoCosto,
		/** −ΔC(1 − t) */
		efectoFormula: -aumentoCosto * (1 - t),
		libro: {
			base: { impuesto: 2100, utilidadNeta: 11900, flujo: 15900 },
			con: { impuesto: 1500, utilidadNeta: 8500, flujo: 12500 },
			incremental: { impuesto: -600, flujo: -3400 },
		},
	};
})();

// ---------------------------------------------------------------------------
// IVA
// ---------------------------------------------------------------------------

export const iva = (() => {
	const tasaIva = 0.2;
	const t = 0.15;
	const i = 0.15;
	const inversionNeta = 40000;
	const ivaInversion = inversionNeta * tasaIva;
	const ventas = [30000, 35000, 40000, 45000];
	const costos = [15000, 17500, 20000, 22500];
	const dep = 10000;

	const debito = ventas.map((v) => v * tasaIva);
	const credito = costos.map((c) => c * tasaIva);
	const rec = recuperoIva(ivaInversion, debito, credito);

	const uai = ventas.map((v, k) => v - costos[k] - dep);
	const impuesto = uai.map((u) => u * t);
	const udi = uai.map((u, k) => u - impuesto[k]);
	const cuentaIva = [-ivaInversion, ...rec.recupero];
	const flujo = [-inversionNeta - ivaInversion, ...udi.map((u, k) => u + dep + rec.recupero[k])];
	const flujoSinIva = [-inversionNeta, ...udi.map((u) => u + dep)];

	return {
		tasaIva,
		t,
		i,
		inversionNeta,
		ivaInversion,
		inversionConIva: inversionNeta + ivaInversion,
		ventas,
		costos,
		dep,
		uai,
		impuesto,
		udi,
		debito,
		credito,
		...rec,
		cuentaIva,
		sumaCuentaIva: sum(cuentaIva),
		flujo,
		van: npv(i, flujo),
		vaIva: npv(i, cuentaIva),
		vanSinIva: npv(i, flujoSinIva),
		/** Primer año en que el IVA neto supera el saldo pendiente (se reparte con el fisco) */
		anioReparto: rec.alFisco.findIndex((x) => x > 0) + 1,
		libro: {
			flujo: [-48000, 17250, 19875, 20000, 20625],
			cuentaIva: [-8000, 3000, 3500, 1500, 0],
			saldoAcumulado: [-5000, -1500, 2500, 7000],
			van: 6971,
			vaIva: -1759,
		},
	};
})();

/** Activo de gran valor: unidad de ciclo combinado (millones de dólares). */
export const cicloCombinado = { costo: 200, tasaIva: 0.2, iva: 200 * 0.2 };
