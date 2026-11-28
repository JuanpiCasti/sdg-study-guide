/** Antepone la base del sitio (GitHub Pages) a una ruta absoluta. */
export function url(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	if (!path.startsWith('/')) return path;
	return base + path;
}
