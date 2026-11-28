/**
 * Ejemplos del capítulo 12 (Las inversiones del proyecto).
 * Cada ejemplo guarda sus datos de entrada, lo que imprime el libro (`libro`)
 * y lo que se recalcula aquí. Las páginas leen todo de este módulo.
 */
import { compoundFactor, irr, npv, sum } from '../lib/finance';
import { deficitDatos, type SerieDeficit } from '../lib/cap12';

// ---------------------------------------------------------------------------
// Calendario de inversiones
// ---------------------------------------------------------------------------

/**
 * Inversiones en los años 0, 1 y 2; el proyecto queda listo para operar al
 * final del año 2 (momento cero prima) y opera los años 3 a 6. Tasa 13%.
 * Los ingresos crecen 10% por año y el costo directo es el 40% de los ingresos.
 */
export const calendarioAnual = (() => {
	const i = 0.13;
	const t = 0.2;
	const ceroPrima = 2;
	const inversiones = [-35000, -65000, -85000];
	const ingresos = [220000, 242000, 266200, 292820];
	const costoDirecto = ingresos.map((v) => -0.4 * v);
	const gav = -18000;
	const dep = -18500;
	const rai = ingresos.map((v, k) => v + costoDirecto[k] + gav + dep);
	const imp = rai.map((v) => -t * v);
	const rdi = rai.map((v, k) => v + imp[k]);
	const operativo = rdi.map((v) => v - dep);
	const flujo = [...inversiones, ...operativo];
	const van0 = npv(i, flujo);
	// VAN expresado en 0′: las inversiones se capitalizan y los flujos se descuentan hasta 0′
	const vanCeroPrima = sum(flujo.map((f, k) => f * compoundFactor(i, ceroPrima - k)));
	return {
		i,
		t,
		ceroPrima,
		inversiones,
		ingresos,
		costoDirecto,
		gav,
		dep,
		rai,
		imp,
		rdi,
		operativo,
		flujo,
		van0,
		vanCeroPrima,
		vanHoyDesdeCeroPrima: vanCeroPrima / compoundFactor(i, ceroPrima),
		libro: {
			rai: [95500, 108700, 123220, 139192],
			imp: [-19100, -21740, -24644, -27838],
			rdi: [76400, 86960, 98576, 111354],
			flujo: [-35000, -65000, -85000, 94900, 105460, 117076, 129854],
			van0: 97277,
			vanCeroPrima: 124213,
		},
	};
})();

/**
 * Inversión desembolsada en diez pagos mensuales (desde hoy, nueve meses antes
 * de 0′, hasta 0′) y activada en 0′ con la tasa mensual que usa el libro (1,1%).
 * Los montos son los que usa el cálculo de la activación; el total es 1.650,
 * no los 1.350 que menciona el enunciado (ver fe de erratas en la página).
 */
export const calendarioMensual = (() => {
	const tasaAnual = 0.13;
	const tasaMensual = 0.011;
	const tasaMensualEquivalente = Math.pow(1 + tasaAnual, 1 / 12) - 1;
	const desembolsos = [200, 0, 150, 0, 220, 180, 100, 0, 500, 300];
	const meses = desembolsos.map((_, k) => desembolsos.length - 1 - k); // meses hasta 0′: 9 … 0
	const etiquetas = meses.map((m) => (m === 9 ? '−9 (hoy)' : m === 0 ? '0′ (listo para operar)' : `−${m}`));
	const factores = meses.map((m) => compoundFactor(tasaMensual, m));
	// Se limpia el error de coma flotante (500 · 1,011 = 505,4999…) para que el redondeo muestre 506
	const activados = desembolsos.map((d, k) => Math.round(d * factores[k] * 1e9) / 1e9);
	const totalNominal = sum(desembolsos);
	const totalActivado = sum(activados);
	const totalActivadoEquivalente = sum(desembolsos.map((d, k) => d * compoundFactor(tasaMensualEquivalente, meses[k])));
	const beneficios = [500, 800, 1000, 1500, 2000];
	const inversionEnunciado = 1350;
	const caso = (inversion: number) => {
		const flujo = [-inversion, ...beneficios];
		return { inversion, flujo, van: npv(tasaAnual, flujo), tir: irr(flujo)! };
	};
	return {
		tasaAnual,
		tasaMensual,
		tasaMensualEquivalente,
		desembolsos,
		meses,
		etiquetas,
		factores,
		activados,
		totalNominal,
		totalActivado,
		totalActivadoEquivalente,
		beneficios,
		inversionEnunciado,
		/** Toda la inversión del enunciado en 0′, sin calendario */
		sinCalendario: caso(inversionEnunciado),
		/** Los mismos desembolsos del calendario, sumados sin costo de espera */
		sinActivar: caso(totalNominal),
		/** Desembolsos activados en 0′ */
		conCalendario: caso(totalActivado),
		costoOportunidad: totalActivado - totalNominal,
		libro: {
			vanSin: 2418,
			tirSin: 0.573,
			activados: [221, 0, 162, 0, 232, 188, 103, 0, 506, 300],
			total: 1712,
			vanCon: 2056,
			tirCon: 0.448,
			/** VAN que imprime el cuadro resumen (errata) */
			vanCuadro: 4088,
			/** “Costos oportunidad” del cuadro resumen: 1.712 − 1.350 */
			costoOportunidad: 362,
			/** Monto que la línea de tiempo muestra en el mes −1 (el cálculo usa 500) */
			mesMenosUnoLinea: 90,
		},
	};
})();

// ---------------------------------------------------------------------------
// Capital de trabajo
// ---------------------------------------------------------------------------

/** Operación de $100 sin lucro: la mitad se vende al contado y la mitad a 30 días. */
export const capitalTrabajoSimple = (() => {
	const nivel = 100;
	const contado = 0.5;
	const cuentasPorCobrar = nivel * (1 - contado);
	const existencias = nivel;
	return { nivel, contado, cuentasPorCobrar, existencias, total: existencias + cuentasPorCobrar, libro: { total: 150 } };
})();

/** Planta de quesos: días de producción + comercialización + cobro. */
export const desfaseQueso = { produccion: 60, comercializacion: 30, cobro: 30, total: 60 + 30 + 30, libro: { total: 120 } };

/** Ingresos y egresos mensuales del ejemplo del déficit acumulado máximo (montos positivos). */
export const SERIE_DEFICIT: SerieDeficit = {
	ingresos: [0, 0, 0, 40, 50, 110, 200, 200, 200, 200, 200, 200],
	egresos: [60, 60, 60, 150, 150, 150, 60, 60, 60, 150, 150, 150],
};

export const deficitLibro = (() => {
	const d = deficitDatos(SERIE_DEFICIT, 0, 0);
	return {
		...d,
		libro: {
			saldos: [-60, -60, -60, -110, -110, -40, 140, 140, 140, 50, 50, 50],
			acumulado: [-60, -120, -180, -290, -390, -430, -290, -150, -10, 40, 90, 140],
			maximo: 430,
		},
	};
})();

/**
 * Comparación ilustrativa (no está en el libro): el método del periodo de
 * desfase aplicado a los mismos datos, con 90 días de desfase porque los
 * primeros ingresos llegan en el cuarto mes.
 */
export const desfaseIlustrativo = (() => {
	const costoAnual = sum(SERIE_DEFICIT.egresos);
	const dias = 90;
	const diario = costoAnual / 365;
	return { costoAnual, dias, diario, ict: diario * dias, deficit: deficitLibro.maximo };
})();
