/**
 * Lógica de los complementos de la cursada del bloque entorno: precios de
 * referencia, rentabilidad de los recursos propios y tamaño del mercado.
 * Se usa en el build (estado inicial) y en el navegador (interactivos).
 */
import { esc, linear } from './chart';
import { num, pct } from './format';

// ---------------------------------------------------------------------------
// Rentabilidad del proyecto y de los recursos propios
// ---------------------------------------------------------------------------

export interface FilaRentabilidad {
	flujo: string;
	m0: number;
	m1: number;
	variacion: number;
	tasa: number;
}

/**
 * Proyecto de un período financiado en parte con deuda: qué rinde el proyecto,
 * qué cuesta la deuda y qué les queda a los recursos propios (sin impuestos).
 */
export function rentabilidadRecursosPropios(inversion: number, r: number, deuda: number, kd: number): FilaRentabilidad[] {
	const propio = inversion - deuda;
	const p1 = inversion * (1 + r);
	const d1 = deuda * (1 + kd);
	const e1 = p1 - d1;
	return [
		{ flujo: 'Proyecto', m0: -inversion, m1: p1, variacion: p1 - inversion, tasa: r },
		{ flujo: 'Financiamiento', m0: deuda, m1: -d1, variacion: deuda - d1, tasa: kd },
		{ flujo: 'Recursos propios', m0: propio, m1: e1, variacion: e1 - propio, tasa: e1 / propio - 1 },
	];
}

/** Datos del ejemplo de la cátedra: $1.000 de inversión, $800 de deuda al 8%. */
export const EJ_APALANCAMIENTO = { inversion: 1000, deuda: 800, kd: 0.08, r: 0.12, r2: 0.13 };

// ---------------------------------------------------------------------------
// Tamaño del mercado
// ---------------------------------------------------------------------------

/** Ejemplo de la cátedra: el mercado de flores de un país de 260 millones de habitantes. */
export const EJ_FLORES = { poblacion: 260e6, gastoPerCapita: 20, excluidos: 0.4 };

export function mercadoFlores(e = EJ_FLORES) {
	const potencial = e.poblacion * e.gastoPerCapita;
	const personas = e.poblacion * (1 - e.excluidos);
	return { potencial, personas, valor: personas * e.gastoPerCapita };
}

// ---------------------------------------------------------------------------
// Precios de referencia
// ---------------------------------------------------------------------------

export interface DatosPrecio {
	/** costo variable unitario */
	cvu: number;
	/** costos fijos del período */
	cf: number;
	/** unidades vendidas en el período */
	q: number;
	/** inversión (capital invertido) */
	inversion: number;
	/** rentabilidad buscada sobre la inversión en el período */
	roi: number;
}

export interface PreciosReferencia {
	minimo: number;
	cfu: number;
	tecnico: number;
	objetivo: number;
	/** markup sobre el costo total unitario que lleva al precio objetivo */
	markup: number;
}

export function preciosReferencia({ cvu, cf, q, inversion, roi }: DatosPrecio): PreciosReferencia {
	const cfu = cf / q;
	const tecnico = cvu + cfu;
	const objetivo = tecnico + (roi * inversion) / q;
	return { minimo: cvu, cfu, tecnico, objetivo, markup: objetivo / tecnico - 1 };
}

/** Rentabilidad sobre la inversión que deja vender a un precio dado. */
export const roiConPrecio = (precio: number, d: DatosPrecio) => ((precio - preciosReferencia(d).tecnico) * d.q) / d.inversion;

/** Ejemplos de la cátedra. */
export const EJ_MARKUP = { cvu: 60, cfu: 40, markup: 0.4 };
export const EJ_ROI = { ctu: 100, q: 10000, inversion: 300000 };
/** Estado inicial del interactivo: el ejemplo del ROI con un techo de mercado supuesto. */
export const PRECIOS_INI: DatosPrecio & { techo: number } = {
	cvu: 60,
	cf: 400000,
	q: 10000,
	inversion: 300000,
	roi: 1,
	techo: 150,
};

/** Lectura del precio máximo que acepta el mercado frente a los precios de referencia. */
export function veredictoPrecio(d: DatosPrecio, techo: number): string {
	const p = preciosReferencia(d);
	if (techo < p.minimo) {
		return `El mercado no paga ni el costo variable (${num(p.minimo, 2)}): cada unidad vendida aumenta la pérdida. Con esa estructura de costos el producto no se puede vender.`;
	}
	if (techo < p.tecnico) {
		return `El techo del mercado está entre el precio mínimo y el técnico: se cubren los costos variables y solo parte de los fijos. Puede aceptarse por un tiempo (por ejemplo, en una temporada baja), pero no sostiene el proyecto.`;
	}
	if (techo < p.objetivo) {
		return `El mercado paga más que el costo total, pero no lo suficiente para la rentabilidad buscada: al precio techo la rentabilidad sobre la inversión es ${pct(roiConPrecio(techo, d), 1)}, contra ${pct(d.roi, 1)} buscado.`;
	}
	return `Hay espacio entre el precio objetivo (${num(p.objetivo, 2)}) y el techo (${num(techo, 2)}). Dónde ubicarse depende de la estrategia: más cerca del objetivo para ganar participación, más cerca del techo si la propuesta es premium.`;
}

/** Escala horizontal de precios: piso, precio técnico, objetivo y techo del mercado. */
export function escalaPreciosSVG(d: DatosPrecio, techo: number, width = 640): string {
	const p = preciosReferencia(d);
	const H = 132;
	const m = { left: 14, right: 14 };
	const xMax = Math.max(techo, p.objetivo, p.tecnico) * 1.15 || 1;
	const x = linear([0, xMax], [m.left, width - m.right]);
	const yBar = 64;
	const hBar = 22;
	const cl = (v: number) => Math.max(0, Math.min(xMax, v));
	const r = (v: number) => Math.round(v * 10) / 10;

	const tramos = [
		{ a: 0, b: p.minimo, cls: 'ep-t0', t: 'pérdida por unidad' },
		{ a: p.minimo, b: p.tecnico, cls: 'ep-t1', t: 'cubre parte de los fijos' },
		{ a: p.tecnico, b: p.objetivo, cls: 'ep-t2', t: 'ganancia menor a la buscada' },
		{ a: p.objetivo, b: xMax, cls: 'ep-t3', t: 'rentabilidad buscada o más' },
	];
	const bandas = tramos
		.map((t) => {
			const xa = x(cl(t.a));
			const xb = x(cl(t.b));
			return xb - xa > 0.5 ? `<rect class="${t.cls}" x="${r(xa)}" y="${yBar}" width="${r(xb - xa)}" height="${hBar}"><title>${esc(t.t)}</title></rect>` : '';
		})
		.join('');

	// Marcas: alternan arriba y abajo para que los rótulos no se pisen.
	const marcas = [
		{ v: p.minimo, t: 'Mínimo', arriba: true },
		{ v: p.tecnico, t: 'Técnico', arriba: false },
		{ v: p.objetivo, t: 'Objetivo', arriba: true },
	]
		.map((k) => {
			const xv = r(x(cl(k.v)));
			const anchor = xv < 60 ? 'start' : xv > width - 60 ? 'end' : 'middle';
			const [y1, y2] = k.arriba ? [yBar - 7, yBar + hBar] : [yBar, yBar + hBar + 7];
			const yt = k.arriba ? yBar - 26 : yBar + hBar + 22;
			const yv = k.arriba ? yBar - 11 : yBar + hBar + 37;
			return `<line class="ep-tick" x1="${xv}" x2="${xv}" y1="${y1}" y2="${y2}" />
<text class="viz-ref-label" x="${xv}" y="${yt}" text-anchor="${anchor}">${esc(k.t)}</text>
<text class="viz-value" x="${xv}" y="${yv}" text-anchor="${anchor}">${esc(num(k.v, 2))}</text>`;
		})
		.join('');

	const xt = r(x(cl(techo)));
	const aT = xt > width - 170 ? 'end' : 'start';
	const dxT = aT === 'end' ? -6 : 6;
	const techoSVG = `<line class="ep-techo" x1="${xt}" x2="${xt}" y1="8" y2="${H - 6}" />
<text class="viz-ref-label" x="${xt + dxT}" y="18" text-anchor="${aT}">Techo del mercado: ${esc(num(techo, 2))}</text>`;

	return `<svg class="viz-svg" viewBox="0 0 ${width} ${H}" role="img" aria-label="${esc(
		`Escala de precios: mínimo ${num(p.minimo, 2)}, técnico ${num(p.tecnico, 2)}, objetivo ${num(p.objetivo, 2)} y techo del mercado ${num(techo, 2)}`
	)}">${bandas}${marcas}${techoSVG}</svg>`;
}
