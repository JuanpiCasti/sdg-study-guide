/**
 * Ejemplos del capítulo 19 (Preparación y evaluación social de proyectos).
 * Cada ejemplo guarda sus datos de entrada, lo que muestra el libro y lo que
 * se recalcula acá. Las páginas leen todo de este módulo.
 */
import { cumulative, irr, irrAll, npv, presentValues, sum } from '../lib/finance';
import { agruparAnios, beneficioMayorConsumo, costoSocialMixto, precioSocialImportado } from '../lib/cap19';
import type { PasoCascada } from '../lib/cap19';

// ---------------------------------------------------------------------------
// Precios sociales de referencia (Chile, 2013)
// ---------------------------------------------------------------------------

/** Factores de ajuste de la mano de obra según su calificación. */
export const factoresManoDeObra = [
	{ categoria: 'Calificada', factor: 0.98 },
	{ categoria: 'Semicalificada', factor: 0.68 },
	{ categoria: 'No calificada', factor: 0.62 },
];

/** Factor de ajuste de la divisa para insumos e inversiones importados. */
export const factorDivisa = 1.01;

/** Tasa social de descuento (real anual). */
export const tasaSocialChile = 0.06;

// ---------------------------------------------------------------------------
// Bicicletas públicas: beneficio por menor contaminación
// ---------------------------------------------------------------------------

/**
 * Parámetros del libro (0,17 kg de CO₂ por km y $7.200 por tonelada) aplicados
 * a un volumen ilustrativo de kilómetros (no es dato del libro).
 */
export const co2 = (() => {
	const kgPorKm = 0.17;
	const precioTonelada = 7200;
	const kmIlustrativos = 1_000_000;
	const toneladas = (kmIlustrativos * kgPorKm) / 1000;
	return { kgPorKm, precioTonelada, kmIlustrativos, toneladas, beneficio: toneladas * precioTonelada };
})();

// ---------------------------------------------------------------------------
// Aplicación: electrificación fotovoltaica de Los Hornos
// ---------------------------------------------------------------------------

export const losHornos = (() => {
	const N = 20;
	const anios = Array.from({ length: N + 1 }, (_, t) => t);
	const habitantes = 152;
	const viviendas = 34;
	const familias = viviendas + 1; // las 34 viviendas y la escuela

	// ----- Inversión -----
	const equipos = [
		{ id: 'paneles', desc: 'Paneles fotovoltaicos', cantidad: 70, unitario: 253300 },
		{ id: 'baterias', desc: 'Baterías', cantidad: 70, unitario: 39780 },
		{ id: 'regulador', desc: 'Reguladores de carga', cantidad: 35, unitario: 52800 },
		{ id: 'inversor', desc: 'Inversores de voltaje', cantidad: 35, unitario: 55300 },
		{ id: 'estructura', desc: 'Estructuras de soporte', cantidad: 35, unitario: 15000 },
	].map((e) => ({ ...e, total: e.cantidad * e.unitario }));
	const eq = (id: string) => equipos.find((e) => e.id === id)!;
	const inversionEquipos = sum(equipos.map((e) => e.total));
	const capitalTrabajo = 355334;
	const inversionTotal = inversionEquipos + capitalTrabajo;
	const reemplazos = [6, 12, 18]; // las baterías duran seis años
	const bateriasTotal = eq('baterias').total;

	// ----- Costos de operación (mensuales) -----
	const costosMes = { contador: 15000, operador: 150000, mantenimiento: 200000 };
	const costosAnio = {
		contador: costosMes.contador * 12,
		operador: costosMes.operador * 12,
		mantenimiento: costosMes.mantenimiento * 12,
	};
	const costoMes = costosMes.contador + costosMes.operador + costosMes.mantenimiento;
	const costoAnio = costoMes * 12;

	// ----- Situación sin proyecto: energéticos sustitutos por vivienda -----
	const semanasPorMes = 4.28;
	const tv = (() => {
		const horasSemana = 3 * 5 + 5 * 2;
		const horasMes = horasSemana * semanasPorMes;
		const capacidadWh = 12 * 60;
		const disponibleWh = capacidadWh * 0.8;
		const horasPorCarga = 22;
		const cargas = Math.ceil(horasMes / horasPorCarga);
		return { horasSemana, horasMes, capacidadWh, disponibleWh, horasPorCarga, cargas, precioCarga: 800 };
	})();
	const radio = (() => {
		const horasSemana = 2 * 5 + 3 * 2;
		return { horasSemana, horasMes: horasSemana * semanasPorMes, pilas: 6 };
	})();
	const linterna = { minutosDia: 10, pilas: 2.5 };

	const sustitutos = [
		{ fuente: 'Velas', unidad: 'unidades', rendimiento: '2,5 h', cantidad: 20, factor: 0.16, precio: 150 },
		{ fuente: 'Baterías', unidad: 'cargas', rendimiento: '22 h', cantidad: tv.cargas, factor: 0.576, precio: tv.precioCarga },
		{ fuente: 'Pilas', unidad: 'unidades', rendimiento: '2 h', cantidad: 9, factor: 0.003, precio: 400 },
		{ fuente: 'Parafina', unidad: 'litros', rendimiento: '32 h', cantidad: 6, factor: 0.48, precio: 250 },
	].map((s) => ({ ...s, kw: s.cantidad * s.factor, gasto: s.cantidad * s.precio }));
	const Q0 = sum(sustitutos.map((s) => s.kw)); // kW/mes por vivienda
	const G0 = sum(sustitutos.map((s) => s.gasto)); // $/mes por vivienda
	const P0 = G0 / Q0; // $ por kW/mes

	// ----- Situación con proyecto -----
	const tarifa = 646; // $ por kW al mes, fijada por la autoridad
	const Q1 = 20; // kW/mes por vivienda (capacidad de cada equipo)
	const G1 = tarifa * Q1;

	// =========================================================================
	// Flujo privado
	// =========================================================================
	const kPrivada = 0.11;
	const tImpuesto = 0.15;
	const vidaContable = 3;
	const ingresoMes = G1 * familias;
	const ingresoAnio = ingresoMes * 12;
	const depInicial = inversionEquipos / vidaContable;
	const depBaterias = bateriasTotal / vidaContable;
	const depreciacionPorEquipo = equipos.map((e) => ({ desc: e.desc, anual: e.total / vidaContable }));

	const enDepreciacion = (t: number) => reemplazos.some((r) => t > r && t <= r + vidaContable);
	const dep = anios.map((t) => (t === 0 ? 0 : t <= vidaContable ? depInicial : enDepreciacion(t) ? depBaterias : 0));

	// Valores de mercado al vender (por unidad y totales)
	const dolar = 416; // pesos chilenos por dólar
	const vmUnitBateria = 2 * 23 * dolar; // 23 kg de plomo a US$2 por kilo
	const recuperable = 0.3; // del regulador y del inversor se recupera 30% del precio de compra
	const vmUnit: Record<string, number> = {
		paneles: 0,
		baterias: vmUnitBateria,
		regulador: recuperable * eq('regulador').unitario,
		inversor: recuperable * eq('inversor').unitario,
		estructura: 0,
	};
	// Valor libro al año 20: solo quedan las baterías compradas en el año 18, con una cuota por depreciar
	const vlFinal: Record<string, number> = {
		paneles: 0,
		baterias: depBaterias * (reemplazos[2] + vidaContable - N),
		regulador: 0,
		inversor: 0,
		estructura: 0,
	};
	const desecho = equipos.map((e) => {
		const vm = e.cantidad * vmUnit[e.id];
		const vl = vlFinal[e.id];
		return { id: e.id, desc: e.desc, cantidad: e.cantidad, vmUnit: vmUnit[e.id], vm, vl, vd: vm - tImpuesto * (vm - vl) };
	});
	const vmFinal = sum(desecho.map((d) => d.vm));
	const vdFinal = sum(desecho.map((d) => d.vd));
	const vmBaterias = eq('baterias').cantidad * vmUnitBateria;
	const vdBateriasIntermedio = vmBaterias * (1 - tImpuesto); // totalmente depreciadas al venderse

	const ingresoP = anios.map((t) => (t === 0 ? 0 : ingresoAnio));
	const operadorP = anios.map((t) => (t === 0 ? 0 : -costosAnio.operador));
	const contadorP = anios.map((t) => (t === 0 ? 0 : -costosAnio.contador));
	const mantP = anios.map((t) => (t === 0 ? 0 : -costosAnio.mantenimiento));
	const costosP = anios.map((t) => operadorP[t] + contadorP[t] + mantP[t]);
	const depP = dep.map((d) => -d);
	const uai = anios.map((t) => ingresoP[t] + costosP[t] + depP[t]);
	// Impuesto con arrastre de pérdidas: las de los tres primeros años nunca se terminan de compensar
	const impuestoP = (() => {
		let perdida = 0;
		return uai.map((u) => {
			const base = u + perdida;
			if (base > 0) {
				perdida = 0;
				return -tImpuesto * base;
			}
			perdida = base;
			return 0;
		});
	})();
	const perdidaFinal = sum(uai);
	const netaP = uai.map((u, t) => u + impuestoP[t]);
	const inversionP = anios.map((t) => (t === 0 ? -inversionEquipos : reemplazos.includes(t) ? -bateriasTotal : 0));
	const ctP = anios.map((t) => (t === 0 ? -capitalTrabajo : t === N ? capitalTrabajo : 0));
	const desechoP = anios.map((t) => (reemplazos.includes(t) ? vdBateriasIntermedio : t === N ? vdFinal : 0));
	const flujoP = anios.map((t) => netaP[t] + dep[t] + inversionP[t] + ctP[t] + desechoP[t]);
	const gruposP = agruparAnios([ingresoP, operadorP, contadorP, mantP, depP, impuestoP, inversionP, ctP, desechoP, flujoP]);
	const vanPrivado = npv(kPrivada, flujoP);
	const tirPrivada = irrAll(flujoP, -0.5, 1)[0];

	// =========================================================================
	// Flujo social
	// =========================================================================
	const kSocial = 0.12;
	const arancel = 0.2;
	const divisa = 0.1; // el ejemplo supone un factor de ajuste de 1,10
	const factorCT = 0.9;
	const nacionalMant = 0.6;

	const inversionSocialPorEquipo = equipos.map((e) => ({
		...e,
		social: precioSocialImportado(e.total, arancel, divisa),
	}));
	const inversionEquiposS = precioSocialImportado(inversionEquipos, arancel, divisa);
	const capitalTrabajoS = capitalTrabajo * factorCT;
	const inversionTotalS = inversionEquiposS + capitalTrabajoS;
	const bateriasS = precioSocialImportado(bateriasTotal, arancel, divisa);

	// Beneficios. Se siguen los redondeos del libro: precio sin proyecto de $1.346,39,
	// consumo actual de 314,5 kW (315 al calcular el aumento) y montos mensuales redondeados.
	const p0 = Math.round(P0 * 100) / 100;
	const x0 = Math.round(Q0 * familias * 10) / 10; // consumo actual de la comunidad
	const x1 = Q1 * familias; // consumo con proyecto
	const dx = x1 - Math.round(x0);
	const ahorroMes = Math.round(p0 * x0);
	const mc = beneficioMayorConsumo(p0, tarifa, dx);
	const rectMes = Math.round(mc.rect);
	const triMes = Math.round(mc.tri);
	const mayorMes = rectMes + triMes;
	const bbsMes = ahorroMes + mayorMes;
	const ahorroAnio = ahorroMes * 12;
	const rectAnio = rectMes * 12;
	const triAnio = triMes * 12;
	const mayorAnio = mayorMes * 12;
	const bbsAnio = bbsMes * 12;

	// Costos: la mano de obra calificada tiene prácticamente el mismo precio social que privado.
	const mantSMes = costoSocialMixto(costosMes.mantenimiento, nacionalMant, arancel, divisa);
	const mantSAnio = mantSMes * 12;
	const costoSAnio = costosAnio.operador + costosAnio.contador + mantSAnio;

	const ahorroS = anios.map((t) => (t === 0 ? 0 : ahorroAnio));
	const mayorS = anios.map((t) => (t === 0 ? 0 : mayorAnio));
	const operadorS = anios.map((t) => (t === 0 ? 0 : -costosAnio.operador));
	const contadorS = anios.map((t) => (t === 0 ? 0 : -costosAnio.contador));
	const mantS = anios.map((t) => (t === 0 ? 0 : -mantSAnio));
	const inversionS = anios.map((t) => (t === 0 ? -inversionEquiposS : reemplazos.includes(t) ? -bateriasS : 0));
	const ctS = anios.map((t) => (t === 0 ? -capitalTrabajoS : t === N ? capitalTrabajoS : 0));
	// Sin impuestos no hay valores libro: los activos se venden a su valor de mercado
	const ventaS = anios.map((t) => (reemplazos.includes(t) ? vmBaterias : t === N ? vmFinal : 0));
	const flujoS = anios.map(
		(t) => ahorroS[t] + mayorS[t] + operadorS[t] + contadorS[t] + mantS[t] + inversionS[t] + ctS[t] + ventaS[t]
	);
	const gruposS = agruparAnios([ahorroS, mayorS, operadorS, contadorS, mantS, inversionS, ctS, ventaS, flujoS]);
	const vanSocial = npv(kSocial, flujoS);
	const tirSocial = irr(flujoS)!;
	const vanSocialTasaChile = npv(tasaSocialChile, flujoS);

	// ----- Subsidio -----
	const subsidio = -vanPrivado;
	const convieneSubsidiar = vanSocial > subsidio;

	// ----- VAN acumulado (para el gráfico) -----
	const acumP = cumulative(presentValues(kPrivada, flujoP));
	const acumS = cumulative(presentValues(kSocial, flujoS));
	const recuperoSocial = acumS.findIndex((v) => v >= 0);

	// ----- Del VAN privado al VAN social -----
	const pv = (f: number[]) => npv(kSocial, f);
	const resta = (a: number[], b: number[]) => a.map((v, t) => v - b[t]);
	const cascada: PasoCascada[] = [
		{ label: 'VAN privado (11%)', valor: vanPrivado, tipo: 'total' },
		{ label: 'Tasa social (12%)', valor: npv(kSocial, flujoP) - vanPrivado, tipo: 'delta' },
		{ label: 'Sin ingresos por tarifa', valor: pv(ingresoP.map((v) => -v)), tipo: 'delta' },
		{ label: 'Ahorro de recursos', valor: pv(ahorroS), tipo: 'delta' },
		{ label: 'Mayor consumo', valor: pv(mayorS), tipo: 'delta' },
		{ label: 'Costos a precio social', valor: pv(resta(operadorS.map((v, t) => v + contadorS[t] + mantS[t]), costosP)), tipo: 'delta' },
		{ label: 'Inversiones a precio social', valor: pv(resta(inversionS.map((v, t) => v + ctS[t]), inversionP.map((v, t) => v + ctP[t]))), tipo: 'delta' },
		{ label: 'Activos a valor de mercado', valor: pv(resta(ventaS, desechoP)), tipo: 'delta' },
		{ label: 'VAN social (12%)', valor: vanSocial, tipo: 'total' },
	];
	const impuestosVan = pv(impuestoP);
	const sumaCascada = sum(cascada.slice(0, -1).map((p) => p.valor)) - impuestosVan;
	if (Math.abs(sumaCascada - vanSocial) > 1e-3) {
		throw new Error(`La cascada no cierra: ${sumaCascada} frente a ${vanSocial}`);
	}

	return {
		N,
		anios,
		habitantes,
		viviendas,
		familias,
		equipos,
		inversionEquipos,
		capitalTrabajo,
		inversionTotal,
		reemplazos,
		bateriasTotal,
		costosMes,
		costosAnio,
		costoMes,
		costoAnio,
		semanasPorMes,
		tv,
		radio,
		linterna,
		sustitutos,
		Q0,
		G0,
		P0,
		tarifa,
		Q1,
		G1,
		privado: {
			k: kPrivada,
			t: tImpuesto,
			vidaContable,
			ingresoMes,
			ingresoAnio,
			depInicial,
			depBaterias,
			depreciacionPorEquipo,
			dolar,
			vmUnitBateria,
			recuperable,
			desecho,
			vmFinal,
			vdFinal,
			vmBaterias,
			vdBateriasIntermedio,
			perdidaFinal,
			filas: { ingresoP, operadorP, contadorP, mantP, costosP, depP, uai, impuestoP, netaP, dep, inversionP, ctP, desechoP },
			flujo: flujoP,
			grupos: gruposP,
			van: vanPrivado,
			tir: tirPrivada,
		},
		social: {
			k: kSocial,
			arancel,
			divisa,
			factorCT,
			nacionalMant,
			inversionSocialPorEquipo,
			inversionEquiposS,
			capitalTrabajoS,
			inversionTotalS,
			bateriasS,
			p0,
			x0,
			x1,
			dx,
			ahorroMes,
			rectMes,
			triMes,
			mayorMes,
			bbsMes,
			ahorroAnio,
			rectAnio,
			triAnio,
			mayorAnio,
			bbsAnio,
			mantSMes,
			mantSAnio,
			costoSAnio,
			filas: { ahorroS, mayorS, operadorS, contadorS, mantS, inversionS, ctS, ventaS },
			flujo: flujoS,
			grupos: gruposS,
			van: vanSocial,
			tir: tirSocial,
			vanTasaChile: vanSocialTasaChile,
		},
		subsidio,
		convieneSubsidiar,
		acumP,
		acumS,
		recuperoSocial,
		cascada,
		libro: {
			Q0: 8.987,
			G0: 12100,
			P0: 1346.39,
			inversionEquipos: 24824100,
			inversionTotal: 25179434,
			depInicial: 8274700,
			ingresoMes: 452200,
			ingresoAnio: 5426400,
			vmUnitBateria: 19136,
			vdBateriasIntermedio: 1138592,
			vdFinal: 2242614,
			flujoP: { 0: -25179434, 1: 1046400, 6: -599608, 7: 1046400, 20: 3644348 },
			vanPrivado: -18126440,
			inversionEquiposS: 21845208,
			capitalTrabajoS: 319800,
			inversionTotalS: 22165009,
			ahorroMesTexto: 42440,
			ahorroMes: 423440,
			ahorroAnio: 5081280,
			rectMes: 248710,
			triMes: 132900,
			mayorMes: 381610,
			mayorAnio: 4579320,
			bbsMes: 805050,
			bbsAnio: 9660600,
			mantSMes: 190400,
			mantSAnio: 2284800,
			contadorS: 132000,
			flujoS: { 0: -22165009, 1: 5443800, 6: 4332872, 20: 8238171 },
			vanSocial: 17794389,
		},
	};
})();
