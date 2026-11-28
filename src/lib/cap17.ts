/**
 * Lógica propia del capítulo 17 (Análisis de riesgo): estadística de una
 * distribución discreta, distribución normal y resolución y dibujo de un
 * árbol de decisión.
 */
import { esc } from './chart';
import { num } from './format';

/** Número para TeX: separador de miles con punto y coma decimal protegida ({,}). Solo positivos. */
export const texNum = (x: number, d = 0) => num(x, d).replace(',', '{,}');

// ---------------------------------------------------------------------------
// Distribuciones
// ---------------------------------------------------------------------------

export interface Posibilidad {
	/** probabilidad de ocurrencia */
	p: number;
	/** resultado (flujo de caja o VAN) */
	a: number;
}

/** Valor esperado, varianza, desviación estándar y coeficiente de variación. */
export function estadistica(dist: Posibilidad[]) {
	const ve = dist.reduce((s, x) => s + x.p * x.a, 0);
	const varianza = dist.reduce((s, x) => s + x.p * (x.a - ve) ** 2, 0);
	const sigma = Math.sqrt(varianza);
	return { ve, varianza, sigma, cv: sigma / ve, sumaP: dist.reduce((s, x) => s + x.p, 0) };
}

/** Densidad de la distribución normal. */
export const normalPdf = (x: number, mu: number, sigma: number) =>
	Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));

/** Función de error (aproximación de Abramowitz y Stegun, error < 1,5·10⁻⁷). */
function erf(x: number) {
	const s = Math.sign(x);
	const z = Math.abs(x);
	const t = 1 / (1 + 0.3275911 * z);
	const y =
		1 -
		((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
			t *
			Math.exp(-z * z);
	return s * y;
}

/** Probabilidad acumulada de la normal: P(X ≤ x). */
export const normalCdf = (x: number, mu: number, sigma: number) =>
	0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));

// ---------------------------------------------------------------------------
// Árbol de decisión
// ---------------------------------------------------------------------------

export type Nodo =
	| { tipo: 'decision'; id: string; ramas: { label: string; hijo: Nodo }[] }
	| { tipo: 'azar'; id: string; ramas: { label: string; p: number; hijo: Nodo }[] }
	| { tipo: 'final'; van: number };

export interface NodoResuelto {
	tipo: Nodo['tipo'];
	id?: string;
	/** VAN (hoja) o valor esperado del nodo */
	valor: number;
	/** En los nodos de decisión, índice de la rama elegida */
	elegida?: number;
	ramas: { label: string; p?: number; hijo: NodoResuelto }[];
}

/**
 * Resuelve el árbol de derecha a izquierda: en cada nodo de azar calcula el
 * valor esperado y en cada nodo de decisión se queda con la rama de mayor valor.
 */
export function resolverArbol(n: Nodo): NodoResuelto {
	if (n.tipo === 'final') return { tipo: 'final', valor: n.van, ramas: [] };
	if (n.tipo === 'azar') {
		const ramas = n.ramas.map((r) => ({ label: r.label, p: r.p, hijo: resolverArbol(r.hijo) }));
		return { tipo: 'azar', id: n.id, valor: ramas.reduce((s, r) => s + r.p * r.hijo.valor, 0), ramas };
	}
	const ramas = n.ramas.map((r) => ({ label: r.label, hijo: resolverArbol(r.hijo) }));
	let elegida = 0;
	ramas.forEach((r, k) => {
		if (r.hijo.valor > ramas[elegida].hijo.valor) elegida = k;
	});
	return { tipo: 'decision', id: n.id, valor: ramas[elegida].hijo.valor, elegida, ramas };
}

/** Busca un nodo por id en el árbol resuelto. */
export function nodoPorId(n: NodoResuelto, id: string): NodoResuelto | undefined {
	if (n.id === id) return n;
	for (const r of n.ramas) {
		const f = nodoPorId(r.hijo, id);
		if (f) return f;
	}
	return undefined;
}

interface Opciones {
	/** formato de los valores */
	fmt: (v: number) => string;
	/** formato de las probabilidades */
	fmtP: (p: number) => string;
	titulo: string;
	/** rótulo corto de las ramas de azar (por defecto, el rótulo completo) */
	corto?: (label: string) => string;
}

/**
 * Dibuja el árbol de izquierda a derecha. Las hojas se alinean a la derecha;
 * cada nodo interno queda a la altura media de sus ramas. El camino óptimo se
 * resalta y las ramas descartadas en los nodos de decisión van atenuadas.
 */
export function arbolSVG(raiz: NodoResuelto, o: Opciones): string {
	const fila = 32;
	const top = 34;
	const colX = [76, 204, 344, 474];
	const xHoja = 594;
	const width = 652;
	let hojas = 0;

	interface Pos {
		n: NodoResuelto;
		x: number;
		y: number;
		optimo: boolean;
		hijos: { pos: Pos; label: string; p?: number; optimo: boolean; descartada: boolean }[];
	}

	const ubicar = (n: NodoResuelto, depth: number, optimo: boolean): Pos => {
		if (n.tipo === 'final') {
			const y = top + hojas * fila;
			hojas++;
			return { n, x: xHoja, y, optimo, hijos: [] };
		}
		const hijos = n.ramas.map((r, k) => {
			const descartada = n.tipo === 'decision' && k !== n.elegida;
			const opt = optimo && !descartada;
			return { pos: ubicar(r.hijo, depth + 1, opt), label: r.label, p: r.p, optimo: opt, descartada };
		});
		const y = (hijos[0].pos.y + hijos[hijos.length - 1].pos.y) / 2;
		return { n, x: colX[depth], y, optimo, hijos };
	};

	const raizPos = ubicar(raiz, 0, true);
	const height = top + (hojas - 1) * fila + 26;
	const r1 = (v: number) => Math.round(v * 10) / 10;
	const nodoR = 11;
	const lines: string[] = [];
	const nodes: string[] = [];
	const labels: string[] = [];

	const dibujar = (p: Pos) => {
		if (p.n.tipo === 'final') return;
		const trunk = p.x + nodoR + 12;
		const ys = p.hijos.map((h) => h.pos.y);
		lines.push(
			`<path class="ar-rama${p.optimo ? ' ar-opt' : ''}" d="M${r1(p.x + nodoR)},${r1(p.y)}H${r1(trunk)}"/>`
		);
		lines.push(
			`<path class="ar-tronco" d="M${r1(trunk)},${r1(Math.min(...ys))}V${r1(Math.max(...ys))}"/>`
		);
		for (const h of p.hijos) {
			const fin = h.pos.n.tipo === 'final' ? h.pos.x : h.pos.x - nodoR;
			const cls = h.optimo ? ' ar-opt' : h.descartada ? ' ar-desc' : '';
			if (h.optimo)
				lines.push(`<path class="ar-rama ar-opt" d="M${r1(trunk)},${r1(p.y)}V${r1(h.pos.y)}"/>`);
			lines.push(`<path class="ar-rama${cls}" d="M${r1(trunk)},${r1(h.pos.y)}H${r1(fin)}"/>`);
			const ls =
				h.p !== undefined ? [`${o.corto ? o.corto(h.label) : h.label} · ${o.fmtP(h.p)}`] : h.label.split('\n');
			ls.forEach((t, k) => {
				labels.push(
					`<text class="ar-label${h.descartada ? ' ar-label-desc' : ''}" x="${r1(trunk + 6)}" y="${r1(h.pos.y - 6 - (ls.length - 1 - k) * 14)}">${esc(t)}</text>`
				);
			});
			if (h.pos.n.tipo === 'final') {
				labels.push(
					`<text class="ar-van" x="${width - 6}" y="${r1(h.pos.y)}" text-anchor="end" dominant-baseline="middle">${esc(o.fmt(h.pos.n.valor))}</text>`
				);
			}
			dibujar(h.pos);
		}
		// nodo
		if (p.n.tipo === 'decision') {
			nodes.push(
				`<rect class="ar-nodo ar-dec" x="${r1(p.x - nodoR)}" y="${r1(p.y - nodoR)}" width="${nodoR * 2}" height="${nodoR * 2}" rx="2"/>`
			);
		} else {
			nodes.push(`<circle class="ar-nodo ar-azar" cx="${r1(p.x)}" cy="${r1(p.y)}" r="${nodoR}"/>`);
		}
		if (p.n.id)
			nodes.push(
				`<text class="ar-id" x="${r1(p.x)}" y="${r1(p.y)}" text-anchor="middle" dominant-baseline="central">${esc(p.n.id)}</text>`
			);
		// Valor del nodo: el de la raíz a su izquierda; el resto, abajo a la izquierda.
		labels.push(
			p === raizPos
				? `<text class="ar-ve" x="${r1(p.x - nodoR - 6)}" y="${r1(p.y)}" text-anchor="end" dominant-baseline="middle">VE ${esc(o.fmt(p.n.valor))}</text>`
				: `<text class="ar-ve" x="${r1(p.x + 4)}" y="${r1(p.y + nodoR + 15)}" text-anchor="end">VE ${esc(o.fmt(p.n.valor))}</text>`
		);
	};
	dibujar(raizPos);

	return [
		`<svg class="viz-svg arbol-svg" viewBox="0 0 ${width} ${r1(height)}" role="img" aria-label="${esc(o.titulo)}">`,
		`<text class="ar-head" x="${width - 6}" y="14" text-anchor="end">VAN</text>`,
		...lines,
		...nodes,
		...labels,
		'</svg>',
	].join('');
}
