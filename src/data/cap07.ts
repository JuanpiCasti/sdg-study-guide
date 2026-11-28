/**
 * Ejemplos del capítulo 7 (Antecedentes económicos del estudio técnico).
 * Cada ejemplo guarda sus datos de entrada, lo que muestra el libro y lo que
 * se recalcula acá. Las páginas y los gráficos leen todo de este módulo.
 */
import { irr, npv, sum } from '../lib/finance';
import {
	costoTotal,
	escalaDatos,
	flujoCostos,
	INDUSTRIAS_ESCALA,
	momentosReemplazo,
	volumenIndiferencia,
} from '../lib/cap07';

// ---------------------------------------------------------------------------
// Economías de escala
// ---------------------------------------------------------------------------

/** Duplicar la capacidad con factor de volumen 0,5. */
export const escala = {
	industrias: INDUSTRIAS_ESCALA.map((x) => ({ ...x, ...escalaDatos(x.f) })),
	duplicar: { f: 0.5, razon: Math.pow(2, 0.5), aumento: Math.pow(2, 0.5) - 1 },
	libro: { razon: 1.4142, aumento: 0.414 },
};

// ---------------------------------------------------------------------------
// Balance de maquinarias y calendarios de reinversión y de venta
// ---------------------------------------------------------------------------

export const HORIZONTE = 10;

const maquinasBase = [
	{ maquina: 'Tornos', cantidad: 10, unitario: 500, vidaContable: 6, vidaTecnica: 8, desecho: 500 },
	{ maquina: 'Soldadoras', cantidad: 5, unitario: 800, vidaContable: 5, vidaTecnica: 5, desecho: 800 },
	{ maquina: 'Prensas', cantidad: 3, unitario: 2000, vidaContable: 10, vidaTecnica: 10, desecho: 100 },
	{ maquina: 'Pulidoras', cantidad: 1, unitario: 3500, vidaContable: 11, vidaTecnica: 10, desecho: 300 },
	{ maquina: 'Sierras', cantidad: 8, unitario: 400, vidaContable: 3, vidaTecnica: 4, desecho: 250 },
];

export const maquinas = (() => {
	const filas = maquinasBase.map((m) => {
		const total = m.cantidad * m.unitario;
		const momentos = momentosReemplazo(m.vidaTecnica, HORIZONTE);
		/** reinversión y venta del equipo reemplazado, por año (índice 0 = año 1) */
		const reinversion = Array.from({ length: HORIZONTE }, (_, k) => (momentos.includes(k + 1) ? total : 0));
		const venta = Array.from({ length: HORIZONTE }, (_, k) => (momentos.includes(k + 1) ? m.desecho : 0));
		return { ...m, total, momentos, reinversion, venta };
	});
	const anios = Array.from({ length: HORIZONTE }, (_, k) => k);
	const reinversion = anios.map((k) => sum(filas.map((f) => f.reinversion[k])));
	const venta = anios.map((k) => sum(filas.map((f) => f.venta[k])));
	const neto = anios.map((k) => reinversion[k] - venta[k]);
	return {
		filas,
		total: sum(filas.map((f) => f.total)),
		reinversion,
		venta,
		neto,
		libro: {
			total: 21700,
			/** el libro ubica cada reemplazo un año antes del fin de la vida útil técnica */
			anioReemplazo: { Tornos: [7], Soldadoras: [4, 9], Prensas: [9], Pulidoras: [9], Sierras: [3, 7] },
			reinversion: { 3: 3200, 4: 4000, 7: 8200, 9: 13500 },
			venta: { 3: 250, 4: 800, 7: 750, 9: 1200 },
		},
	};
})();

// ---------------------------------------------------------------------------
// Balance de obras físicas
// ---------------------------------------------------------------------------

export const obras = (() => {
	const filas = [
		{ item: 'Planta A', unidad: 'm²', cantidad: 2000, unitario: 500, vidaContable: 30, vidaTecnica: 100, desecho: 0.1 },
		{ item: 'Planta B', unidad: 'm²', cantidad: 1200, unitario: 500, vidaContable: 30, vidaTecnica: 100, desecho: 0.1 },
		{ item: 'Cercos', unidad: 'ml', cantidad: 1500, unitario: 80, vidaContable: 5, vidaTecnica: 10, desecho: 0 },
		{ item: 'Oficinas', unidad: 'm²', cantidad: 200, unitario: 650, vidaContable: 10, vidaTecnica: 10, desecho: 0 },
		{ item: 'Caseta de vigilancia', unidad: 'unidad', cantidad: 1, unitario: 14000, vidaContable: 3, vidaTecnica: 5, desecho: 0 },
	].map((f) => ({ ...f, total: f.cantidad * f.unitario }));
	return { filas, total: sum(filas.map((f) => f.total)), libro: { total: 1864000 } };
})();

// ---------------------------------------------------------------------------
// Balance de personal y proyección de dotación
// ---------------------------------------------------------------------------

export const personal = (() => {
	const filas = [
		{ grupo: 'Administrativos', cargo: 'Gerente general', puestos: 1, mensual: 7000, libroAnual: 84000 },
		{ grupo: 'Administrativos', cargo: 'Jefe de adquisiciones', puestos: 1, mensual: 1950, libroAnual: 23400 },
		{ grupo: 'Administrativos', cargo: 'Jefe de personal', puestos: 1, mensual: 1430, libroAnual: 17160 },
		{ grupo: 'Administrativos', cargo: 'Jefe de administración', puestos: 1, mensual: 1300, libroAnual: 15600 },
		{ grupo: 'Administrativos', cargo: 'Vendedores', puestos: 4, mensual: 1430, libroAnual: 68640 },
		{ grupo: 'Administrativos', cargo: 'Junior', puestos: 1, mensual: 390, libroAnual: 4680 },
		{ grupo: 'Administrativos', cargo: 'Aseo', puestos: 5, mensual: 390, libroAnual: 23400 },
		{ grupo: 'Administrativos', cargo: 'Secretaria', puestos: 1, mensual: 715, libroAnual: 8580 },
		{ grupo: 'Producción', cargo: 'Jefe de planta', puestos: 1, mensual: 3500, libroAnual: 42000 },
		{ grupo: 'Producción', cargo: 'Operador de planta', puestos: 1, mensual: 2000, libroAnual: 24000 },
		{ grupo: 'Producción', cargo: 'Operadores calificados', puestos: 3, mensual: 1400, libroAnual: 50400 },
		{ grupo: 'Producción', cargo: 'Operadores semicalificados', puestos: 3, mensual: 806, libroAnual: 29016 },
		{ grupo: 'Producción', cargo: 'Ingeniero químico de laboratorio', puestos: 1, mensual: 2600, libroAnual: 31200 },
		{ grupo: 'Producción', cargo: 'Asistentes de laboratorio', puestos: 2, mensual: 1560, libroAnual: 37440 },
		{ grupo: 'Producción', cargo: 'Jefe mecánico', puestos: 1, mensual: 2600, libroAnual: 31200 },
		{ grupo: 'Producción', cargo: 'Jefe eléctrico', puestos: 1, mensual: 2600, libroAnual: 31200 },
	].map((f) => ({ ...f, anual: f.puestos * f.mensual * 12 }));
	const subtotal = (g: string) => {
		const xs = filas.filter((f) => f.grupo === g);
		return { puestos: sum(xs.map((f) => f.puestos)), anual: sum(xs.map((f) => f.anual)) };
	};
	return {
		filas,
		administrativos: subtotal('Administrativos'),
		produccion: subtotal('Producción'),
		puestos: sum(filas.map((f) => f.puestos)),
		anual: sum(filas.map((f) => f.anual)),
		libro: { puestos: 29, anual: 521916 },
	};
})();

export const dotacion = (() => {
	const filas: { grupo: string; cargo: string; productividad: number | null; puestos: number[] }[] = [
		{ grupo: 'Administrativos', cargo: 'Gerente', productividad: null, puestos: [1, 1, 1, 1, 1, 1] },
		{ grupo: 'Administrativos', cargo: 'Product manager', productividad: 40, puestos: [1, 2, 3, 4, 5, 5] },
		{ grupo: 'Administrativos', cargo: 'Asistentes', productividad: null, puestos: [0, 1, 1, 1, 1, 1] },
		{ grupo: 'Administrativos', cargo: 'Secretaria', productividad: null, puestos: [1, 1, 1, 1, 1, 1] },
		{ grupo: 'Administrativos', cargo: 'Junior', productividad: null, puestos: [0, 1, 1, 1, 1, 1] },
		{ grupo: 'Administrativos', cargo: 'Contabilidad', productividad: null, puestos: [1, 1, 1, 1, 1, 1] },
		{ grupo: 'Operaciones', cargo: 'Gerente de operaciones', productividad: null, puestos: [1, 1, 1, 1, 1, 1] },
		{ grupo: 'Operaciones', cargo: 'Analista de datos', productividad: 36, puestos: [1, 2, 3, 4, 6, 6] },
		{ grupo: 'Operaciones', cargo: 'Programador web y de sistemas', productividad: null, puestos: [1, 1, 1, 1, 1, 1] },
		{ grupo: 'Operaciones', cargo: 'Ejecutivas de cuentas', productividad: 15, puestos: [2, 3, 4, 6, 9, 9] },
	];
	const anios = [0, 1, 2, 3, 4, 5];
	const fijos = anios.map((k) => sum(filas.filter((f) => f.productividad === null).map((f) => f.puestos[k])));
	const variables = anios.map((k) => sum(filas.filter((f) => f.productividad !== null).map((f) => f.puestos[k])));
	const total = anios.map((k) => fijos[k] + variables[k]);
	return { filas, fijos, variables, total, libro: { total: [9, 14, 17, 21, 27, 27] } };
})();

// ---------------------------------------------------------------------------
// Balances de materiales e insumos
// ---------------------------------------------------------------------------

export const materiales = (() => {
	const filas = [
		{ material: 'Harina', unidad: 'quintal métrico', cantidad: 3000, unitario: 10000, libroTotal: 30000000 },
		{ material: 'Azúcar', unidad: 'toneladas', cantidad: 225, unitario: 110000, libroTotal: 24750000 },
		{ material: 'Grasas (hidrogenadas)', unidad: 'kilos', cantidad: 3000, unitario: 300, libroTotal: 900000 },
		{ material: 'Leche', unidad: 'litros', cantidad: 150000, unitario: 100, libroTotal: 15000000 },
		{ material: 'Agentes leudantes', unidad: 'kilos', cantidad: 300, unitario: 400, libroTotal: 120000 },
		{ material: 'Sal', unidad: 'kilos', cantidad: 2000, unitario: 50, libroTotal: 100000 },
		{ material: 'Aromas naturales', unidad: 'litros', cantidad: 150, unitario: 500, libroTotal: 75000 },
		{ material: 'Envases', unidad: 'unidades', cantidad: 2750000, unitario: 5, libroTotal: 13750000 },
	].map((f) => ({ ...f, total: f.cantidad * f.unitario }));
	return { filas, total: sum(filas.map((f) => f.total)) };
})();

/** Estructura de costos directos por tonelada galvanizada. */
export const galvanizado = (() => {
	const filas = [
		{ insumo: 'Zinc total', consumo: 80, unidad: 'kg', precio: 744, libroGasto: 59486 },
		{ insumo: 'Elemento aleante n.º 1', consumo: 0.08, unidad: 'kg', precio: 6000, libroGasto: 480 },
		{ insumo: 'Elemento aleante n.º 2', consumo: 0.06, unidad: 'kg', precio: 10000, libroGasto: 600 },
		{ insumo: 'Ácido clorhídrico', consumo: 24, unidad: 'litros', precio: 104, libroGasto: 2480 },
		{ insumo: 'Alambre de colgado', consumo: 0.75, unidad: 'kg', precio: 800, libroGasto: 600 },
		{ insumo: 'Cloruro de zinc amoniacal doble', consumo: 1.3, unidad: 'litros', precio: 620, libroGasto: 806 },
		{ insumo: 'Filmflux', consumo: 0.2, unidad: 'kg', precio: 10, libroGasto: 2 },
		{ insumo: 'Sosa cáustica', consumo: 0.2, unidad: 'kg', precio: 350, libroGasto: 70 },
		{ insumo: 'Cal apagada', consumo: 4, unidad: 'kg', precio: 100, libroGasto: 400 },
		{ insumo: 'Cloruro de amonio', consumo: 1, unidad: 'litros', precio: 250, libroGasto: 250 },
		{ insumo: 'Cloruro de zinc', consumo: 0.4, unidad: 'litros', precio: 680, libroGasto: 272 },
		{ insumo: 'Desengrase alcalino', consumo: 0.4, unidad: 'kg', precio: 800, libroGasto: 320 },
		{ insumo: 'Dicromato de sodio', consumo: 0.06, unidad: 'kg', precio: 5000, libroGasto: 300 },
		{ insumo: 'Amoníaco', consumo: 0.5, unidad: 'litros', precio: 380, libroGasto: 190 },
		{ insumo: 'Cal viva', consumo: 1, unidad: 'kg', precio: 100, libroGasto: 100 },
		{ insumo: 'Alambre de aluminio', consumo: 0.03, unidad: 'kg', precio: 2000, libroGasto: 60 },
		{ insumo: 'Agua oxigenada', consumo: 0.02, unidad: 'litros', precio: 800, libroGasto: 16 },
	].map((f) => ({ ...f, gasto: f.consumo * f.precio }));
	const total = sum(filas.map((f) => f.gasto));
	const zinc = filas[0].gasto;
	return {
		filas,
		total,
		participacionZinc: zinc / total,
		/** precios que reproducen el gasto que imprime el libro */
		precioImplicito: { zinc: filas[0].libroGasto / filas[0].consumo, acido: filas[3].libroGasto / filas[3].consumo },
	};
})();

export const insumos = (() => {
	const filas = [
		{ insumo: 'Agua potable', unidad: 'm³', cantidad: 480000, unitario: 15, libroTotal: 7200000 },
		{ insumo: 'Energía', unidad: 'kWh', cantidad: 5000000, unitario: 14, libroTotal: 70000000 },
		{ insumo: 'Petróleo', unidad: 'litros', cantidad: 120000, unitario: 50, libroTotal: 6000000 },
		{ insumo: 'Soldadura', unidad: 'metros', cantidad: 14000, unitario: 200, libroTotal: 2800000 },
		{ insumo: 'Pintura', unidad: 'galones', cantidad: 200, unitario: 1600, libroTotal: 320000 },
	].map((f) => ({ ...f, total: f.cantidad * f.unitario }));
	return { filas, total: sum(filas.map((f) => f.total)) };
})();

// ---------------------------------------------------------------------------
// Elección entre alternativas tecnológicas
// ---------------------------------------------------------------------------

/** Dos tecnologías con los mismos ingresos, en miles de dólares, al 12% y con impuesto de 20%. */
export const tecnologias = (() => {
	const i = 0.12;
	const t = 0.2;
	const n = 4;
	const A = { mantenimiento: 410, materiales: 200, remuneraciones: 100, inversion: 3000, n, t };
	const B = { mantenimiento: 200, materiales: 150, remuneraciones: 120, inversion: 3500, n, t };
	const fa = flujoCostos(A);
	const fb = flujoCostos(B);
	const vacA = -npv(i, fa.flujo);
	const vacB = -npv(i, fb.flujo);
	const diferencial = fb.flujo.map((v, k) => v - fa.flujo[k]);
	const tirDif = irr(diferencial)!;
	return {
		i,
		t,
		n,
		A: { ...A, ...fa, vac: vacA },
		B: { ...B, ...fb, vac: vacB },
		dif: {
			mantenimiento: A.mantenimiento - B.mantenimiento,
			materiales: A.materiales - B.materiales,
			remuneraciones: A.remuneraciones - B.remuneraciones,
			dep: fb.dep - fa.dep,
			rai: fb.rai - fa.rai,
			imp: fb.imp - fa.imp,
			rdi: fb.rdi - fa.rdi,
			anual: fb.anual - fa.anual,
			inversion: B.inversion - A.inversion,
			flujo: diferencial,
			van: npv(i, diferencial),
			tir: tirDif,
		},
		/** a tasas mayores que la TIR del flujo diferencial conviene la tecnología A */
		tasaCruce: tirDif,
		libro: {
			anualA: -418,
			anualB: -201,
			vacA: 4270,
			vacB: 4111,
			vanDif: 159,
			tirDif: 0.26,
		},
	};
})();

/** Ilustración (cifras supuestas, no del libro): tres tecnologías con costos lineales. */
export const costoVolumen = (() => {
	const techs = [
		{ id: 'A1', label: 'A1 (intensiva en mano de obra)', cf: 100, cv: 8 },
		{ id: 'A2', label: 'A2 (intermedia)', cf: 250, cv: 5 },
		{ id: 'A3', label: 'A3 (intensiva en capital)', cf: 500, cv: 2.5 },
	];
	const v1 = volumenIndiferencia(techs[0], techs[1]);
	const v2 = volumenIndiferencia(techs[1], techs[2]);
	const minimo = (v: number) => Math.min(...techs.map((x) => costoTotal(x.cf, x.cv, v)));
	return { techs, v1, v2, minimo, ct1: costoTotal(techs[0].cf, techs[0].cv, v1), ct2: costoTotal(techs[1].cf, techs[1].cv, v2) };
})();
