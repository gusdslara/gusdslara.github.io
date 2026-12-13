import variants from '$lib/data/imageVariants.json';

const map = variants as Record<string, { src: string; srcset: string }>;

/**
 * Atributos de <img> com a variante no tamanho em que a imagem aparece (1x/2x).
 * Uso: <img {...rimg(url)} alt=... />. Sem variante (ou URL externa), devolve só o src original.
 * Variantes e mapa: scripts/responsive-images.py.
 */
export function rimg(src: string | null | undefined): { src: string; srcset?: string } {
	if (!src) return { src: src ?? '' };
	const key = src.startsWith('/') ? src : src.startsWith('http') ? '' : '/' + src;
	return map[key] ?? { src };
}
