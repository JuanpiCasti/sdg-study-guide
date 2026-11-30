/**
 * Generadores de SVG compartidos entre el build (gráficos estáticos) y el
 * navegador (gráficos interactivos). Devuelven markup como string: el mismo
 * código dibuja el estado inicial en el servidor y lo redibuja en el cliente.
 *
 * Los colores salen de clases CSS (.s-in, .s-out, .s-1, .s-2…) definidas en
 * src/styles/charts.css, así el modo claro/oscuro se resuelve en un solo lugar.
 */

export interface Scale {
	(v: number): number;
	invert(px: number): number;
}

export function linear(domain: [number, number], range: [number, number]): Scale {
	const [d0, d1] = domain;
	const [r0, r1] = range;
	const k = (r1 - r0) / (d1 - d0 || 1);
	const s = ((v: number) => r0 + (v - d0) * k) as Scale;
	s.invert = (px: number) => d0 + (px - r0) / k;
	return s;
}

/** Ticks “redondos” al estilo d3. */
export function niceTicks(min: number, max: number, count = 5): number[] {
	if (min === max) return [min];
	const span = max - min;
	const step0 = span / Math.max(1, count);
	const mag = Math.pow(10, Math.floor(Math.log10(step0)));
	const err = step0 / mag;
	const step = (err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1) * mag;
	const start = Math.ceil(min / step - 1e-9) * step;
	const ticks: number[] = [];
	for (let v = start; v <= max + step * 1e-9; v += step) ticks.push(Math.round(v / step) * step);
	return ticks;
}

/** Extiende un dominio a valores redondos. */
export function niceDomain(min: number, max: number, count = 5): [number, number] {
	const t = niceTicks(min, max, count);
	const step = t.length > 1 ? t[1] - t[0] : 1;
	const lo = Math.floor(min / step - 1e-9) * step;
	const hi = Math.ceil(max / step - 1e-9) * step;
	return [lo, hi];
}

export const esc = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const r = (v: number) => Math.round(v * 10) / 10;

export interface Margin {
	top: number;
	right: number;
	bottom: number;
	left: number;
}

export interface LineSeries {
	id: string;
	label: string;
	/** Clase de color: s-1, s-2, s-in, s-out, s-muted */
	cls: string;
	points: [number, number][];
}

export interface LineChartSpec {
	title: string;
	width?: number;
	height?: number;
	margin?: Partial<Margin>;
	xDomain: [number, number];
	yDomain: [number, number];
	xTicks?: number[];
	yTicks?: number[];
	xFormat: (v: number) => string;
	yFormat: (v: number) => string;
	xLabel?: string;
	yLabel?: string;
	series: LineSeries[];
	/** Regiones sombreadas sobre el eje x */
	bands?: { x0: number; x1: number; label?: string }[];
	/** Líneas de referencia horizontales */
	hlines?: { y: number; cls?: string; label?: string }[];
	/** Líneas verticales (p. ej. la tasa elegida) */
	vlines?: { x: number; cls?: string; label?: string }[];
	/** Puntos destacados */
	dots?: {
		x: number;
		y: number;
		cls: string;
		label?: string;
		anchor?: 'start' | 'middle' | 'end';
		dx?: number;
		dy?: number;
	}[];
	/** Rótulo al final de cada serie (por defecto, si hay ≤ 4 series) */
	endLabels?: boolean;
}

export const DEFAULT_MARGIN: Margin = { top: 16, right: 24, bottom: 44, left: 64 };

export function lineChartGeometry(spec: LineChartSpec) {
	const width = spec.width ?? 560;
	const height = spec.height ?? 300;
	const m = { ...DEFAULT_MARGIN, ...spec.margin };
	// Con rótulos al final de cada serie, el margen derecho tiene que alcanzar para el más largo.
	if ((spec.endLabels ?? spec.series.length <= 4) && spec.series.length > 1) {
		const largo = Math.max(...spec.series.map((s) => s.label.length));
		m.right = Math.max(m.right, Math.ceil(largo * 7.4 + 12));
	}
	const x = linear(spec.xDomain, [m.left, width - m.right]);
	const y = linear(spec.yDomain, [height - m.bottom, m.top]);
	return { width, height, m, x, y };
}

export function lineChartSVG(spec: LineChartSpec): string {
	const { width, height, m, x, y } = lineChartGeometry(spec);
	const xTicks = spec.xTicks ?? niceTicks(spec.xDomain[0], spec.xDomain[1], 6);
	const yTicks = spec.yTicks ?? niceTicks(spec.yDomain[0], spec.yDomain[1], 5);
	const parts: string[] = [];
	const plotBottom = height - m.bottom;

	parts.push(
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(spec.title)}" preserveAspectRatio="xMidYMid meet">`
	);

	// Bandas
	for (const b of spec.bands ?? []) {
		const x0 = x(Math.max(b.x0, spec.xDomain[0]));
		const x1 = x(Math.min(b.x1, spec.xDomain[1]));
		parts.push(
			`<rect class="viz-band" x="${r(x0)}" y="${m.top}" width="${r(Math.max(0, x1 - x0))}" height="${r(plotBottom - m.top)}"/>`
		);
		if (b.label)
			parts.push(
				`<text class="viz-band-label" x="${r(x0 + 6)}" y="${m.top + 30}">${esc(b.label)}</text>`
			);
	}

	// Grilla y ejes
	for (const t of yTicks) {
		const py = r(y(t));
		parts.push(
			`<line class="viz-grid${t === 0 ? ' viz-zero' : ''}" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`
		);
		parts.push(
			`<text class="viz-tick" x="${m.left - 8}" y="${py}" text-anchor="end" dominant-baseline="middle">${esc(spec.yFormat(t))}</text>`
		);
	}
	for (const t of xTicks) {
		const px = r(x(t));
		parts.push(
			`<text class="viz-tick" x="${px}" y="${plotBottom + 18}" text-anchor="middle">${esc(spec.xFormat(t))}</text>`
		);
	}
	parts.push(
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${plotBottom}" y2="${plotBottom}"/>`
	);
	if (spec.xLabel)
		parts.push(
			`<text class="viz-axis-label" x="${width - m.right}" y="${height - 6}" text-anchor="end">${esc(spec.xLabel)}</text>`
		);
	if (spec.yLabel)
		parts.push(
			`<text class="viz-axis-label" x="${m.left}" y="${m.top - 4}" text-anchor="start">${esc(spec.yLabel)}</text>`
		);

	// Líneas de referencia
	for (const h of spec.hlines ?? []) {
		const py = r(y(h.y));
		parts.push(
			`<line class="viz-ref ${h.cls ?? ''}" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`
		);
		if (h.label)
			parts.push(
				`<text class="viz-ref-label" x="${width - m.right}" y="${py - 6}" text-anchor="end">${esc(h.label)}</text>`
			);
	}
	for (const v of spec.vlines ?? []) {
		const px = r(x(v.x));
		parts.push(
			`<line class="viz-ref ${v.cls ?? ''}" x1="${px}" x2="${px}" y1="${m.top}" y2="${plotBottom}"/>`
		);
		if (v.label)
			parts.push(
				`<text class="viz-ref-label" x="${px + 6}" y="${m.top + 12}">${esc(v.label)}</text>`
			);
	}

	// Series
	const showEnd = spec.endLabels ?? spec.series.length <= 4;
	for (const s of spec.series) {
		const pts = s.points.filter(([, py]) => Number.isFinite(py));
		if (!pts.length) continue;
		const d = pts.map(([px, py], k) => `${k ? 'L' : 'M'}${r(x(px))},${r(y(py))}`).join('');
		parts.push(`<path class="viz-line ${s.cls}" d="${d}"><title>${esc(s.label)}</title></path>`);
		if (showEnd && spec.series.length > 1) {
			const [lx, ly] = pts[pts.length - 1];
			parts.push(
				`<text class="viz-end-label" x="${r(x(lx)) + 6}" y="${r(y(ly))}" dominant-baseline="middle">${esc(s.label)}</text>`
			);
		}
	}

	// Puntos
	for (const p of spec.dots ?? []) {
		const px = r(x(p.x));
		const py = r(y(p.y));
		parts.push(`<circle class="viz-dot ${p.cls}" cx="${px}" cy="${py}" r="5"/>`);
		if (p.label)
			parts.push(
				`<text class="viz-dot-label" x="${px + (p.dx ?? 8)}" y="${py + (p.dy ?? -8)}" text-anchor="${p.anchor ?? 'start'}">${esc(p.label)}</text>`
			);
	}

	parts.push('</svg>');
	return parts.join('');
}

export interface ColumnChartSpec {
	title: string;
	width?: number;
	height?: number;
	margin?: Partial<Margin>;
	categories: string[];
	values: number[];
	/** Clase por columna (por defecto s-1) */
	classes?: string[];
	yDomain: [number, number];
	yTicks?: number[];
	yFormat: (v: number) => string;
	valueFormat?: (v: number) => string;
	hlines?: { y: number; cls?: string; label?: string; labelSide?: 'start' | 'end'; below?: boolean }[];
	xLabel?: string;
	yLabel?: string;
	barTitles?: string[];
}

/** Columnas con extremo redondeado (4px) y base recta. */
export function columnChartSVG(spec: ColumnChartSpec): string {
	const width = spec.width ?? 560;
	const height = spec.height ?? 280;
	const m = { ...DEFAULT_MARGIN, ...spec.margin };
	const y = linear(spec.yDomain, [height - m.bottom, m.top]);
	const plotBottom = height - m.bottom;
	const band = (width - m.left - m.right) / spec.categories.length;
	const barW = Math.min(24, band * 0.5);
	const yTicks = spec.yTicks ?? niceTicks(spec.yDomain[0], spec.yDomain[1], 5);
	const parts: string[] = [
		`<svg class="viz-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(spec.title)}" preserveAspectRatio="xMidYMid meet">`,
	];
	for (const t of yTicks) {
		const py = r(y(t));
		parts.push(
			`<line class="viz-grid" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`,
			`<text class="viz-tick" x="${m.left - 8}" y="${py}" text-anchor="end" dominant-baseline="middle">${esc(spec.yFormat(t))}</text>`
		);
	}
	spec.categories.forEach((c, k) => {
		const cx = m.left + band * (k + 0.5);
		const v = spec.values[k];
		const top = y(Math.max(v, 0));
		const h = Math.max(0, plotBottom - top);
		const rad = Math.min(4, h, barW / 2);
		const x0 = cx - barW / 2;
		const x1 = cx + barW / 2;
		const d = `M${r(x0)},${r(plotBottom)}V${r(top + rad)}Q${r(x0)},${r(top)} ${r(x0 + rad)},${r(top)}H${r(x1 - rad)}Q${r(x1)},${r(top)} ${r(x1)},${r(top + rad)}V${r(plotBottom)}Z`;
		const cls = spec.classes?.[k] ?? 's-1';
		const title = spec.barTitles?.[k] ?? `${c}: ${(spec.valueFormat ?? spec.yFormat)(v)}`;
		parts.push(`<path class="viz-col ${cls}" d="${d}"><title>${esc(title)}</title></path>`);
		if (spec.valueFormat)
			parts.push(
				`<text class="viz-value" x="${r(cx)}" y="${r(top - 6)}" text-anchor="middle">${esc(spec.valueFormat(v))}</text>`
			);
		parts.push(
			`<text class="viz-tick" x="${r(cx)}" y="${plotBottom + 18}" text-anchor="middle">${esc(c)}</text>`
		);
	});
	parts.push(
		`<line class="viz-axis" x1="${m.left}" x2="${width - m.right}" y1="${plotBottom}" y2="${plotBottom}"/>`
	);
	for (const hl of spec.hlines ?? []) {
		const py = r(y(hl.y));
		parts.push(
			`<line class="viz-ref ${hl.cls ?? ''}" x1="${m.left}" x2="${width - m.right}" y1="${py}" y2="${py}"/>`
		);
		if (hl.label) {
			const side = hl.labelSide ?? 'end';
			parts.push(
				`<text class="viz-ref-label" x="${side === 'end' ? width - m.right : m.left + 4}" y="${hl.below ? py + 16 : py - 6}" text-anchor="${side}">${esc(hl.label)}</text>`
			);
		}
	}
	if (spec.xLabel)
		parts.push(
			`<text class="viz-axis-label" x="${width - m.right}" y="${height - 6}" text-anchor="end">${esc(spec.xLabel)}</text>`
		);
	if (spec.yLabel)
		parts.push(
			`<text class="viz-axis-label" x="${m.left}" y="${m.top - 4}">${esc(spec.yLabel)}</text>`
		);
	parts.push('</svg>');
	return parts.join('');
}

/** Muestrea f en n puntos del dominio. */
export function sample(f: (x: number) => number, domain: [number, number], n = 160): [number, number][] {
	const out: [number, number][] = [];
	for (let k = 0; k <= n; k++) {
		const xv = domain[0] + ((domain[1] - domain[0]) * k) / n;
		out.push([xv, f(xv)]);
	}
	return out;
}
