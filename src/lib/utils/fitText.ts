/**
 * Reduz a fonte até o texto caber inteiro, sem corte e sem scroll (substitui line-clamp).
 *
 * - `use:fitText` num container de tamanho fixo (ex.: overlay do card): os filhos com `data-fit`
 *   encolhem juntos, na mesma proporção, até o conteúdo caber na altura do container.
 * - `use:fitText={{ lines: n }}` num elemento de texto: encolhe até o texto ocupar no máximo n linhas.
 *
 * Mede a partir do tamanho do CSS (breakpoints incluídos) e refaz em resize, troca de texto
 * (idioma) e quando as fontes terminam de carregar.
 */
export type FitOptions = { lines?: number; min?: number; key?: unknown };

export function fitText(node: HTMLElement, opts: FitOptions = {}) {
	let options = opts;
	let frame = 0;

	const targets = () =>
		options.lines ? [node] : (Array.from(node.querySelectorAll('[data-fit]')) as HTMLElement[]);

	function fits(): boolean {
		if (options.lines) {
			const lh = parseFloat(getComputedStyle(node).lineHeight);
			return node.scrollHeight <= lh * options.lines + 1 && node.scrollWidth <= node.clientWidth + 1;
		}
		if (node.scrollHeight > node.clientHeight + 1) return false;
		return targets().every((el) => el.scrollWidth <= el.clientWidth + 1);
	}

	function run() {
		const els = targets();
		if (!els.length) return;
		els.forEach((el) => (el.style.fontSize = ''));
		node.classList.remove('fit-compact');
		if (node.clientHeight === 0 && !options.lines) return; // ainda sem layout
		if (fits()) return;
		const base = els.map((el) => parseFloat(getComputedStyle(el).fontSize));
		const apply = (k: number) => els.forEach((el, i) => (el.style.fontSize = `${(base[i] * k).toFixed(2)}px`));
		// busca binária pelo maior fator que cabe, sem passar do mínimo
		const search = (minPx: number) => {
			let lo = Math.min(1, minPx / Math.min(...base));
			let hi = 1;
			for (let i = 0; i < 8; i++) {
				const mid = (lo + hi) / 2;
				apply(mid);
				if (fits()) lo = mid;
				else hi = mid;
			}
			apply(lo);
			return fits();
		};
		if (search(options.min ?? 8) || options.lines) return;
		// Último recurso, só em caixas muito pequenas: tira folga de padding/gap e aceita até 7px.
		node.classList.add('fit-compact');
		search(7);
	}

	const schedule = () => {
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(run);
	};

	const ro = new ResizeObserver(schedule);
	ro.observe(node);
	if (node.parentElement) ro.observe(node.parentElement);
	document.fonts?.ready.then(schedule);
	schedule();

	return {
		update(next: FitOptions = {}) {
			options = next;
			schedule();
		},
		destroy() {
			cancelAnimationFrame(frame);
			ro.disconnect();
		}
	};
}
