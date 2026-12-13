<script lang="ts">
	import { onMount, tick } from 'svelte';

	type Option = { value: any; label: string };

	export let options: Option[] = [];
	export let value: any;
	export let onChange: (value: any) => void;
	/** Nome acessível do grupo (ex.: "Animação"). */
	export let label: string;
	/** Duração (ms) da barra de progresso do chip ativo; 0 desliga. */
	export let progressMs = 0;
	/** Muda quando o ciclo reinicia, para recomeçar a barra. */
	export let progressKey: any = 0;
	export let playing = true;

	let scroller: HTMLDivElement;
	let canLeft = false;
	let canRight = false;

	$: selectedIndex = options.findIndex((o) => o.value === value);

	function updateEdges() {
		if (!scroller) return;
		canLeft = scroller.scrollLeft > 2;
		canRight = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2;
	}

	async function revealSelected(smooth = true) {
		await tick();
		const el = scroller?.querySelector<HTMLElement>('[aria-checked="true"]');
		if (!el || !scroller) return;
		const left = el.offsetLeft - scroller.offsetLeft;
		const target = left - (scroller.clientWidth - el.offsetWidth) / 2;
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		scroller.scrollTo({ left: Math.max(0, target), behavior: smooth && !reduce ? 'smooth' : 'auto' });
	}

	$: if (scroller && value !== undefined) revealSelected();

	function choose(i: number, focus = false) {
		const option = options[i];
		if (!option) return;
		if (option.value !== value) onChange?.(option.value);
		if (focus) tick().then(() => scroller?.querySelectorAll<HTMLElement>('[role="radio"]')[i]?.focus());
	}

	function handleKeydown(e: KeyboardEvent) {
		const n = options.length;
		if (!n) return;
		const cur = selectedIndex < 0 ? 0 : selectedIndex;
		const map: Record<string, number> = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: n - 1 };
		if (!(e.key in map)) return;
		e.preventDefault();
		e.stopPropagation(); // não deixa o modal trocar de slide
		choose((map[e.key] + n) % n, true);
	}

	function nudge(dir: number) {
		scroller?.scrollBy({ left: dir * scroller.clientWidth * 0.7, behavior: 'smooth' });
	}

	// Roda do mouse vertical rola a faixa na horizontal quando ela transborda.
	function handleWheel(e: WheelEvent) {
		if (!scroller || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
		if (scroller.scrollWidth <= scroller.clientWidth) return;
		e.preventDefault();
		scroller.scrollLeft += e.deltaY;
	}

	onMount(() => {
		updateEdges();
		revealSelected(false);
		const ro = new ResizeObserver(updateEdges);
		ro.observe(scroller);
		return () => ro.disconnect();
	});
</script>

<div class="cr-root relative min-w-0 flex-1">
	<div
		bind:this={scroller}
		class="cr-scroll flex items-center gap-1 overflow-x-auto"
		class:cr-fade-l={canLeft}
		class:cr-fade-r={canRight}
		role="radiogroup"
		aria-label={label}
		tabindex="-1"
		on:scroll={updateEdges}
		on:wheel={handleWheel}
		on:keydown={handleKeydown}
	>
		{#each options as option, i (option.value)}
			{@const sel = i === selectedIndex}
			<button
				type="button"
				role="radio"
				aria-checked={sel}
				tabindex={sel || (selectedIndex < 0 && i === 0) ? 0 : -1}
				class="cr-chip relative flex-shrink-0 overflow-hidden px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-200
					focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300
					{sel ? 'bg-amber-400 text-gray-950 shadow-[0_2px_10px_-2px_rgba(251,191,36,0.6)]' : 'text-white/75 hover:text-white hover:bg-white/10 active:bg-white/15'}"
				on:click={() => choose(i)}
			>
				<span class="relative z-10">{option.label}</span>
				{#if sel && progressMs > 0}
					{#key progressKey}
						<span
							class="cr-progress absolute left-0 bottom-0 h-[2px] bg-gray-950/35"
							style="animation-duration:{progressMs}ms; animation-play-state:{playing ? 'running' : 'paused'}"
							aria-hidden="true"
						></span>
					{/key}
				{/if}
			</button>
		{/each}
	</div>

	{#if canLeft}
		<button type="button" class="cr-nudge left-0" tabindex="-1" aria-hidden="true" on:click={() => nudge(-1)}>
			<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>
		</button>
	{/if}
	{#if canRight}
		<button type="button" class="cr-nudge right-0" tabindex="-1" aria-hidden="true" on:click={() => nudge(1)}>
			<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
		</button>
	{/if}
</div>

<style>
	.cr-scroll {
		scrollbar-width: none;
		scroll-snap-type: x proximity;
		overscroll-behavior-x: contain;
		--fl: 0px;
		--fr: 0px;
		-webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fl), #000 calc(100% - var(--fr)), transparent 100%);
		mask-image: linear-gradient(to right, transparent 0, #000 var(--fl), #000 calc(100% - var(--fr)), transparent 100%);
	}
	.cr-scroll::-webkit-scrollbar {
		display: none;
	}
	.cr-fade-l {
		--fl: 28px;
	}
	.cr-fade-r {
		--fr: 28px;
	}
	.cr-chip {
		height: 2rem;
		scroll-snap-align: center;
	}
	@media (pointer: coarse) {
		.cr-chip {
			height: 2.25rem;
		}
	}
	.cr-progress {
		width: 100%;
		transform-origin: left;
		animation-name: cr-fill;
		animation-timing-function: linear;
		animation-fill-mode: both;
	}
	@keyframes cr-fill {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}
	.cr-nudge {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		width: 1.5rem;
		height: 1.5rem;
		display: none;
		align-items: center;
		justify-content: center;
		border-radius: 9999px;
		color: #fff;
		background: rgb(255 255 255 / 0.14);
	}
	.cr-nudge:hover {
		background: rgb(255 255 255 / 0.25);
	}
	@media (hover: hover) and (pointer: fine) {
		.cr-nudge {
			display: flex;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.cr-progress {
			animation: none;
			transform: scaleX(1);
			opacity: 0.4;
		}
	}
</style>
