<!--
	Ilha com hidratação tardia (Svelte 4).
	- No SSR/prerender, `ssr` é o componente (vindo do load só no servidor) e o HTML completo vai para
	  a página: buscadores e IAs leem tudo sem JS.
	- No cliente, o {@html} da hidratação reaproveita esses nós sem tocar neles, e o JS da seção só
	  baixa e hidrata quando ela chega perto da tela, quando a URL aponta para ela (#seção, ?project=),
	  quando algo recebe foco dentro dela ou quando outra parte pede (evento ISLANDS_HYDRATE).
-->
<script context="module" lang="ts">
	export const ISLANDS_HYDRATE = 'islands:hydrate';
	/** Pede a hidratação de todas as ilhas (ex.: antes de navegar para uma seção). */
	export function hydrateAllIslands() {
		window.dispatchEvent(new Event(ISLANDS_HYDRATE));
	}
</script>

<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import type { ComponentType, SvelteComponent } from 'svelte';
	import { navigationEvent } from '$lib/utils/navigation';

	export let ssr: { render: (props?: Record<string, unknown>) => { html: string } } | null = null;
	export let load: () => Promise<{ default: ComponentType }>;
	export let rootMargin = '800px 0px';

	// Os {@html} de dentro da seção também deixam <!-- HTML_TAG_START/END -->: com eles, o {@html} desta
	// ilha casaria com o END errado e descartaria o SSR. Renomeados aqui, voltam ao nome original no DOM
	// antes de a seção hidratar (restoreMarkers).
	const html = ssr
		? ssr.render({}).html.replace(/<!-- HTML_TAG_(START|END) -->/g, '<!-- ISLAND_TAG_$1 -->')
		: '';

	function restoreMarkers(root: Node) {
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_COMMENT);
		for (let n = walker.nextNode(); n; n = walker.nextNode()) {
			const text = n.textContent?.trim();
			if (text === 'ISLAND_TAG_START') n.textContent = ' HTML_TAG_START ';
			else if (text === 'ISLAND_TAG_END') n.textContent = ' HTML_TAG_END ';
		}
	}

	let el: HTMLElement;
	let instance: SvelteComponent | null = null;
	let started = false;
	let destroyed = false;
	const cleanups: Array<() => void> = [];

	async function hydrate() {
		if (started) return;
		started = true;
		cleanups.forEach((fn) => fn());
		const { default: Component } = await load();
		if (destroyed || !el) return;
		restoreMarkers(el);
		// Com o HTML do SSR presente, hidrata em cima dele; sem ele (troca de idioma), monta do zero.
		instance = new Component({ target: el, hydrate: el.childNodes.length > 0 });
	}

	onMount(() => {
		// Criada fora da hidratação (ex.: {#key} da troca de idioma): monta já.
		const params = new URLSearchParams(location.search);
		if (el.childNodes.length === 0 || location.hash.length > 1 || params.has('project')) {
			hydrate();
			return;
		}
		const io = new IntersectionObserver(
			(entries) => entries.some((e) => e.isIntersecting) && hydrate(),
			{ rootMargin }
		);
		// display: contents não gera caixa: observa os filhos.
		Array.from(el.children).forEach((child) => io.observe(child));
		const onFocus = () => hydrate();
		el.addEventListener('focusin', onFocus);
		window.addEventListener(ISLANDS_HYDRATE, hydrate);
		window.addEventListener(navigationEvent, hydrate);
		window.addEventListener('hashchange', hydrate);
		cleanups.push(
			() => io.disconnect(),
			() => el.removeEventListener('focusin', onFocus),
			() => window.removeEventListener(ISLANDS_HYDRATE, hydrate),
			() => window.removeEventListener(navigationEvent, hydrate),
			() => window.removeEventListener('hashchange', hydrate)
		);
	});

	onDestroy(() => {
		destroyed = true;
		cleanups.forEach((fn) => fn());
		instance?.$destroy();
	});
</script>

<div bind:this={el} style="display: contents">{@html html}</div>
