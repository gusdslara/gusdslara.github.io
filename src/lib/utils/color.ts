/** Cor de texto (quase preto ou branco) com mais contraste sobre um fundo #rrggbb (WCAG). */
export function readableOn(hex: string): string {
	const m = /^#?([0-9a-f]{6})$/i.exec(hex?.trim() ?? '');
	if (!m) return '#ffffff';
	const n = parseInt(m[1], 16);
	const lin = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
	const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
	// contraste com branco = 1.05/(L+.05); com #111 ≈ (L+.05)/0.0556
	return 1.05 / (L + 0.05) >= (L + 0.05) / 0.0556 ? '#ffffff' : '#111111';
}
