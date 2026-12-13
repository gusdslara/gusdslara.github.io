import type { ScrollTrigger as ScrollTriggerType } from 'gsap/dist/ScrollTrigger';

type Gsap = typeof import('gsap').default;
let loading: Promise<{ gsap: Gsap; ScrollTrigger: typeof ScrollTriggerType }> | null = null;

/** GSAP + ScrollTrigger fora do bundle inicial: baixa só depois do primeiro paint, uma vez. */
export function loadGsap() {
	return (loading ??= Promise.all([import('gsap'), import('gsap/dist/ScrollTrigger')]).then(
		([g, st]) => {
			g.default.registerPlugin(st.ScrollTrigger);
			return { gsap: g.default, ScrollTrigger: st.ScrollTrigger };
		}
	));
}

export function prefersReducedMotion(): boolean {
	return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
