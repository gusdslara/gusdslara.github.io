<script lang="ts">
	import { onMount, tick } from 'svelte';

	type Option = { value: any; label: string };

	/** Rótulo acima do botão (variante light). */
	export let label: string = '';
	/** Rótulo inline em caixa alta à esquerda (variante dark, ex.: "Animação:"). */
	export let inlineLabel: string = '';
	export let options: Option[] = [];
	export let value: any;
	export let onChange: (value: any) => void;
	/** light: formulários do modal. dark: barras flutuantes do visualizador 3D. */
	export let variant: 'light' | 'dark' = 'light';
	export let placeholder: string = 'Selecione...';
	/** Largura máxima do texto selecionado no botão (variante dark). */
	export let maxLabelWidth: string = '12rem';

	const uid = `cs-${Math.random().toString(36).slice(2, 9)}`;

	let isOpen = false;
	let openUp = false;
	let maxListHeight = 288;
	let activeIndex = -1;
	let container: HTMLDivElement;
	let trigger: HTMLButtonElement;
	let list: HTMLUListElement;
	let typeahead = '';
	let typeaheadTimer: ReturnType<typeof setTimeout>;

	$: selectedIndex = options.findIndex((o) => o.value === value);
	$: selectedLabel = options[selectedIndex]?.label ?? placeholder;
	$: dark = variant === 'dark';

	function computePlacement() {
		if (!trigger) return;
		const rect = trigger.getBoundingClientRect();
		const bound = (container.closest('[data-select-boundary]') as HTMLElement | null)?.getBoundingClientRect();
		const top = Math.max(bound?.top ?? 0, 0);
		const bottom = Math.min(bound?.bottom ?? window.innerHeight, window.innerHeight);
		const below = bottom - rect.bottom - 12;
		const above = rect.top - top - 12;
		const wanted = Math.min(288, options.length * 40 + 8);
		openUp = below < wanted && above > below;
		maxListHeight = Math.max(120, Math.min(288, openUp ? above : below));
	}

	async function open(focusIndex = selectedIndex) {
		if (isOpen) return;
		computePlacement();
		isOpen = true;
		activeIndex = focusIndex >= 0 ? focusIndex : 0;
		await tick();
		scrollActiveIntoView();
	}

	function close(returnFocus = true) {
		if (!isOpen) return;
		isOpen = false;
		if (returnFocus) trigger?.focus();
	}

	function selectOption(index: number) {
		const option = options[index];
		if (!option) return;
		value = option.value;
		onChange?.(option.value);
		close();
	}

	async function scrollActiveIntoView() {
		await tick();
		list?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
	}

	function move(delta: number) {
		if (!options.length) return;
		activeIndex = (activeIndex + delta + options.length) % options.length;
		scrollActiveIntoView();
	}

	function handleTypeahead(key: string) {
		clearTimeout(typeaheadTimer);
		typeahead += key.toLowerCase();
		typeaheadTimer = setTimeout(() => (typeahead = ''), 500);
		const start = isOpen ? activeIndex + 1 : selectedIndex + 1;
		for (let i = 0; i < options.length; i++) {
			const idx = (start + i) % options.length;
			if (options[idx].label.toLowerCase().startsWith(typeahead)) {
				if (isOpen) {
					activeIndex = idx;
					scrollActiveIntoView();
				} else {
					selectOption(idx);
				}
				return;
			}
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		switch (e.key) {
			case 'ArrowDown':
				e.preventDefault();
				isOpen ? move(1) : open();
				break;
			case 'ArrowUp':
				e.preventDefault();
				isOpen ? move(-1) : open();
				break;
			case 'Home':
				if (isOpen) {
					e.preventDefault();
					activeIndex = 0;
					scrollActiveIntoView();
				}
				break;
			case 'End':
				if (isOpen) {
					e.preventDefault();
					activeIndex = options.length - 1;
					scrollActiveIntoView();
				}
				break;
			case 'Enter':
			case ' ':
				e.preventDefault();
				isOpen ? selectOption(activeIndex) : open();
				break;
			case 'Escape':
				if (isOpen) {
					e.preventDefault();
					e.stopPropagation();
					close();
				}
				break;
			case 'Tab':
				close(false);
				break;
			default:
				if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) handleTypeahead(e.key);
		}
	}

	function handlePointerOutside(event: PointerEvent) {
		if (isOpen && container && !container.contains(event.target as Node)) close(false);
	}

	onMount(() => {
		const onResize = () => isOpen && computePlacement();
		window.addEventListener('pointerdown', handlePointerOutside, true);
		window.addEventListener('resize', onResize);
		return () => {
			window.removeEventListener('pointerdown', handlePointerOutside, true);
			window.removeEventListener('resize', onResize);
			clearTimeout(typeaheadTimer);
		};
	});
</script>

<div
	class="cs-root relative {dark ? 'min-w-0' : 'flex flex-col gap-1 flex-1 min-w-[140px]'}"
	bind:this={container}
>
	{#if label && !dark}
		<span id="{uid}-label" class="text-[10px] uppercase tracking-wider text-gray-400 font-bold px-1">{label}</span>
	{/if}

	<button
		bind:this={trigger}
		type="button"
		role="combobox"
		aria-haspopup="listbox"
		aria-expanded={isOpen}
		aria-controls="{uid}-list"
		aria-activedescendant={isOpen && activeIndex >= 0 ? `${uid}-opt-${activeIndex}` : undefined}
		aria-labelledby={label && !dark ? `${uid}-label ${uid}-value` : undefined}
		aria-label={dark ? inlineLabel || label : undefined}
		class={dark
			? 'group flex items-center gap-1.5 min-w-0 h-7 sm:h-8 pl-2 pr-1.5 rounded-lg text-white text-xs font-semibold transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ' +
				(isOpen ? 'bg-white/10' : '')
			: 'w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 min-h-[44px] sm:min-h-0 text-sm font-medium text-gray-900 flex items-center justify-between gap-2 transition-colors duration-150 hover:bg-gray-100 hover:border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 ' +
				(isOpen ? 'bg-white border-gray-300 ring-2 ring-black/5' : '')}
		on:click={() => (isOpen ? close() : open())}
		on:keydown={handleKeydown}
	>
		{#if dark && inlineLabel}
			<span class="text-[10px] uppercase tracking-wider text-amber-400/90 font-bold hidden sm:inline">{inlineLabel}:</span>
		{/if}
		<span id="{uid}-value" class="truncate text-left" style={dark ? `max-width:${maxLabelWidth}` : ''}>{selectedLabel}</span>
		<!-- lucide: chevron-down -->
		<svg
			class="cs-chevron flex-shrink-0 {dark ? 'w-3.5 h-3.5 text-white/60 group-hover:text-white' : 'w-4 h-4 text-gray-400'} {isOpen ? 'rotate-180' : ''}"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg
		>
	</button>

	{#if isOpen}
		<ul
			bind:this={list}
			id="{uid}-list"
			role="listbox"
			tabindex="-1"
			aria-labelledby={label && !dark ? `${uid}-label` : undefined}
			aria-label={dark ? inlineLabel || label : undefined}
			class="cs-list absolute z-[100] overflow-y-auto overscroll-contain p-1 rounded-xl
				{openUp ? 'bottom-full mb-2 origin-bottom' : 'top-full mt-2 origin-top'}
				{dark
				? 'left-0 min-w-full w-max max-w-[min(18rem,calc(100vw-2rem))] bg-gray-950/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50 text-white'
				: 'left-0 right-0 bg-white border border-gray-200 shadow-xl shadow-black/10 text-gray-700'}"
			style="max-height:{maxListHeight}px"
		>
			{#each options as option, i}
				{@const selected = i === selectedIndex}
				{@const active = i === activeIndex}
				<!-- svelte-ignore a11y-click-events-have-key-events -->
				<li
					id="{uid}-opt-{i}"
					data-index={i}
					role="option"
					aria-selected={selected}
					class="flex items-center justify-between gap-3 cursor-pointer rounded-lg px-3 py-2.5 sm:py-2 text-sm transition-colors duration-100
						{dark
						? (active ? 'bg-white/10 ' : '') + (selected ? 'text-amber-300 font-semibold' : active ? 'text-white' : 'text-white/80')
						: (active ? 'bg-gray-100 ' : '') + (selected ? 'font-semibold text-gray-900' : active ? 'text-gray-900' : '')}"
					on:pointermove={() => (activeIndex = i)}
					on:click={() => selectOption(i)}
				>
					<span class="truncate">{option.label}</span>
					{#if selected}
						<!-- lucide: check -->
						<svg
							class="w-3.5 h-3.5 flex-shrink-0 {dark ? 'text-amber-400' : 'text-gray-900'}"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg
						>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.cs-chevron {
		transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
	}
	.cs-list {
		animation: cs-in 140ms cubic-bezier(0.2, 0, 0, 1);
		scrollbar-width: thin;
		scrollbar-color: rgb(127 127 127 / 0.4) transparent;
	}
	@keyframes cs-in {
		from {
			opacity: 0;
			transform: scale(0.97) translateY(var(--cs-shift, 4px));
		}
	}
	.cs-list.origin-bottom {
		--cs-shift: -4px;
	}
	.cs-list.origin-top {
		--cs-shift: 4px;
	}
	@media (prefers-reduced-motion: reduce) {
		.cs-chevron,
		.cs-list {
			transition: none;
			animation: none;
		}
	}
</style>
