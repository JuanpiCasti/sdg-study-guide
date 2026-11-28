/** Formato numérico argentino: 1.234,56 */
const cache = new Map<number, Intl.NumberFormat>();
const nf = (d: number) => {
	if (!cache.has(d)) {
		cache.set(
			d,
			new Intl.NumberFormat('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d })
		);
	}
	return cache.get(d)!;
};

const MINUS = '−';

/** Número con signo menos tipográfico (−1.600). */
export function num(x: number, decimals = 0): string {
	const s = nf(decimals).format(Math.abs(x));
	return x < 0 && Number(s.replace(/\./g, '').replace(',', '.')) !== 0 ? `${MINUS}${s}` : s;
}

/** Número contable: los negativos entre paréntesis, como en los cuadros del libro: (1.600). */
export function acc(x: number, decimals = 0): string {
	const s = nf(decimals).format(Math.abs(x));
	return x < 0 && Number(s.replace(/\./g, '').replace(',', '.')) !== 0 ? `(${s})` : s;
}

/** Monto en pesos: $1.947 */
export function money(x: number, decimals = 0): string {
	const s = nf(decimals).format(Math.abs(x));
	return x < 0 ? `${MINUS}$${s}` : `$${s}`;
}

/** Porcentaje a partir de una fracción: 0.1639 → 16,39% */
export function pct(x: number, decimals = 2): string {
	return `${num(x * 100, decimals)}%`;
}

/** Exponente en superíndice Unicode: 2 → ² */
export function sup(n: number | string): string {
	const map: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
	return String(n)
		.split('')
		.map((c) => map[c] ?? c)
		.join('');
}

/** Años con decimales: 4,92 años */
export function years(x: number, decimals = 2): string {
	return `${num(x, decimals)} años`;
}
