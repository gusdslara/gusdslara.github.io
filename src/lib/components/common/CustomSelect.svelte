<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { t } from '$lib/i18n';

	type Option = {
		value: any;
		label: string;
		/** Miniatura (url) mostrada na lista e no botão. */
		image?: string;
		/** Caminho SVG (viewBox 24, fill) usado quando não há imagem. */
		icon?: string;
		/** Texto secundário pequeno (ex.: ano). */
		meta?: string;
		/** Contador à direita (ex.: nº de projetos). */
		count?: number;
	};

	/** Rótulo curto em caixa alta, mostrado dentro do botão acima do valor. */
	export let label: string = '';
	export let options: Option[] = [];
	export let value: any;
	export let onChange: (value: any) => void;
	export let placeholder: string = 'Selecione...';
	/** Mostra campo de busca quando há mais opções que isso. */
	export let searchThreshold = 7;

	const uid = `cs-${Math.random().toString(36).slice(2, 9)}`;

	let isOpen = false;
	let openUp = false;
	let alignRight = false;
	let maxListHeight = 320;
	let activeIndex = -1;
	let container: HTMLDivElement;
	let trigger: HTMLButtonElement;
	let list: HTMLUListElement;
	let searchInput: HTMLInputElement;
	let query = '';
	let typeahead = '';
	let typeaheadTimer: ReturnType<typeof setTimeout>;

	$: selectedIndex = options.findIndex((o) => o.value === value);
	$: selected = options[selectedIndex];
	$: searchable = options.length > searchThreshold;
	$: rich = options.some((o) => o.image || o.icon);
	const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
	$: filtered = options
		.map((option, index) => ({ option, index }))
		.filter(({ option }) => !query || norm(option.label).includes(norm(query)));

	function computePlacement() {
		if (!trigger) return;
		const rect = trigger.getBoundingClientRect();
		const bound = (container.closest('[data-select-boundary]') as HTMLElement | null)?.getBoundingClientRect();
		const top = Math.max(bound?.top ?? 0, 0);
		const bottom = Math.min(bound?.bottom ?? window.innerHeight, window.innerHeight);
		const below = bottom - rect.bottom - 12;
		const above = rect.top - top - 12;
		const wanted = Math.min(360, options.length * 52 + (searchable ? 56 : 8));
		openUp = below < wanted && above > below;
		maxListHeight = Math.max(160, Math.min(360, openUp ? above : below) - (searchable ? 52 : 0));
		const listWidth = Math.min(352, window.innerWidth - 24);
		alignRight = rect.left + Math.max(listWidth, rect.width) > window.innerWidth - 12;
	}

	async function open() {
		if (isOpen) return;
		query = '';
		computePlacement();
		isOpen = true;
		const pos = filtered.findIndex((f) => f.index === selectedIndex);
		activeIndex = pos >= 0 ? pos : 0;
		await tick();
		if (searchable && matchMedia('(pointer: fine)').matches) searchInput?.focus();
		scrollActiveIntoView();
	}

	function close(returnFocus = true) {
		if (!isOpen) return;
		isOpen = false;
		if (returnFocus) trigger?.focus();
	}

	function selectFiltered(pos: number) {
		const entry = filtered[pos];
		if (!entry) return;
		value = entry.option.value;
		onChange?.(entry.option.value);
		close();
	}

	async function scrollActiveIntoView() {
		await tick();
		list?.querySelector<HTMLElement>(`[data-pos="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
	}

	function move(delta: number) {
		if (!filtered.length) return;
		activeIndex = (activeIndex + delta + filtered.length) % filtered.length;
		scrollActiveIntoView();
	}

	function handleTypeahead(key: string) {
		clearTimeout(typeaheadTimer);
		typeahead += key.toLowerCase();
		typeaheadTimer = setTimeout(() => (typeahead = ''), 500);
		const start = isOpen ? activeIndex + 1 : selectedIndex + 1;
		for (let i = 0; i < filtered.length; i++) {
			const pos = (start + i) % filtered.length;
			if (norm(filtered[pos].option.label).startsWith(norm(typeahead))) {
				if (isOpen) {
					activeIndex = pos;
					scrollActiveIntoView();
				} else {
					selectFiltered(pos);
				}
				return;
			}
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		const fromSearch = e.target === searchInput;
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
			case 'End':
				if (isOpen && !fromSearch) {
					e.preventDefault();
					activeIndex = e.key === 'Home' ? 0 : filtered.length - 1;
					scrollActiveIntoView();
				}
				break;
			case 'Enter':
				e.preventDefault();
				isOpen ? selectFiltered(activeIndex) : open();
				break;
			case ' ':
				if (fromSearch) break;
				e.preventDefault();
				isOpen ? selectFiltered(activeIndex) : open();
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
				if (!fromSearch && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) handleTypeahead(e.key);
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

<div class="cs-root relative min-w-0" bind:this={container}>
	<button
		bind:this={trigger}
		type="button"
		role="combobox"
		aria-haspopup="listbox"
		aria-expanded={isOpen}
		aria-controls="{uid}-list"
		aria-activedescendant={isOpen && filtered[activeIndex] ? `${uid}-opt-${filtered[activeIndex].index}` : undefined}
		aria-labelledby="{uid}-label {uid}-value"
		class="cs-trigger group w-full min-h-[48px] flex items-center gap-2.5 pl-1.5 pr-2 py-1.5 rounded-2xl bg-white text-left border transition-[border-color,box-shadow,background-color] duration-200
			focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dd206b]/40
			{isOpen ? 'border-[#dd206b]/50 shadow-[0_0_0_4px_rgba(221,32,107,0.08)]' : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}"
		on:click={() => (isOpen ? close() : open())}
		on:keydown={handleKeydown}
	>
		<span class="cs-thumb w-9 h-9 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200/70 text-[#dd206b]">
			{#if selected?.image}
				<img src={selected.image} alt="" class="w-full h-full object-cover" loading="lazy" decoding="async" />
			{:else if selected?.icon}
				<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={selected.icon} /></svg>
			{:else}
				<!-- lucide: layers -->
				<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" /><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" /><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" /></svg>
			{/if}
		</span>
		<span class="flex flex-col min-w-0 flex-1 leading-tight">
			{#if label}
				<span id="{uid}-label" class="text-[10px] uppercase tracking-[0.08em] font-semibold text-gray-400">{label}</span>
			{/if}
			<span id="{uid}-value" class="truncate text-sm font-semibold text-gray-900">{selected?.label ?? placeholder}</span>
		</span>
		<span class="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-colors {isOpen ? 'bg-[#dd206b]/10 text-[#dd206b]' : 'text-gray-400 group-hover:bg-gray-100 group-hover:text-gray-600'}">
			<!-- lucide: chevron-down -->
			<svg class="cs-chevron w-4 h-4 {isOpen ? 'rotate-180' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
		</span>
	</button>

	{#if isOpen}
		<div
			class="cs-panel absolute z-[100] rounded-2xl bg-white border border-gray-200/80 shadow-2xl shadow-black/15 overflow-hidden
				{openUp ? 'bottom-full mb-2 origin-bottom' : 'top-full mt-2 origin-top'} {alignRight ? 'right-0' : 'left-0'}"
			style="width:max(100%, {rich ? 'min(22rem, calc(100vw - 1.5rem))' : 'min(16rem, calc(100vw - 1.5rem))'})"
		>
			{#if searchable}
				<div class="p-2 pb-1.5 border-b border-gray-100">
					<label class="flex items-center gap-2 px-2.5 h-9 rounded-xl bg-gray-50 border border-gray-200/80 focus-within:border-[#dd206b]/40 focus-within:bg-white transition-colors">
						<!-- lucide: search -->
						<svg class="w-4 h-4 text-gray-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
						<input
							bind:this={searchInput}
							bind:value={query}
							on:input={() => (activeIndex = 0)}
							on:keydown={handleKeydown}
							type="text"
							class="flex-1 min-w-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none border-0 p-0"
							placeholder={$t('common.modal.search')}
							aria-label={$t('common.modal.search')}
							aria-controls="{uid}-list"
							autocomplete="off"
							spellcheck="false"
						/>
						<span class="text-[10px] font-semibold text-gray-400 tabular-nums">{filtered.length}</span>
					</label>
				</div>
			{/if}
			<ul
				bind:this={list}
				id="{uid}-list"
				role="listbox"
				tabindex="-1"
				aria-labelledby="{uid}-label"
				class="cs-list overflow-y-auto overscroll-contain p-1.5"
				style="max-height:{maxListHeight}px"
			>
				{#each filtered as { option, index }, pos (index)}
					{@const isSel = index === selectedIndex}
					{@const active = pos === activeIndex}
					<!-- svelte-ignore a11y-click-events-have-key-events -->
					<li
						id="{uid}-opt-{index}"
						data-pos={pos}
						role="option"
						aria-selected={isSel}
						class="relative flex items-center gap-3 cursor-pointer rounded-xl px-2 py-1.5 min-h-[44px] transition-colors duration-100
							{active ? 'bg-gray-100/90' : ''} {isSel ? 'text-[#dd206b]' : 'text-gray-700'}"
						on:pointermove={() => (activeIndex = pos)}
						on:click={() => selectFiltered(pos)}
					>
						{#if rich}
							<span class="w-9 h-9 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center border
								{isSel ? 'border-[#dd206b]/30 bg-[#dd206b]/5' : 'border-gray-200/70 bg-gray-50'}">
								{#if option.image}
									<img src={option.image} alt="" class="w-full h-full object-cover" decoding="async" />
								{:else if option.icon}
									<svg class="w-[18px] h-[18px] {isSel ? 'text-[#dd206b]' : 'text-gray-500'}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={option.icon} /></svg>
								{/if}
							</span>
						{/if}
						<span class="flex flex-col min-w-0 flex-1 leading-tight">
							<span class="truncate text-sm {isSel ? 'font-semibold' : 'font-medium'}">{option.label}</span>
							{#if option.meta}
								<span class="truncate text-[11px] text-gray-400 mt-0.5">{option.meta}</span>
							{/if}
						</span>
						{#if option.count !== undefined}
							<span class="text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full {isSel ? 'bg-[#dd206b]/10 text-[#dd206b]' : 'bg-gray-100 text-gray-500'}">{option.count}</span>
						{/if}
						{#if isSel}
							<!-- lucide: check -->
							<svg class="w-4 h-4 flex-shrink-0 text-[#dd206b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
						{/if}
					</li>
				{:else}
					<li class="px-3 py-6 text-center text-sm text-gray-400" role="presentation">{$t('common.modal.noResults')}</li>
				{/each}
			</ul>
		</div>
	{/if}
</div>

<style>
	.cs-chevron {
		transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
	}
	.cs-panel {
		animation: cs-in 160ms cubic-bezier(0.2, 0, 0, 1);
	}
	.cs-list {
		scrollbar-width: thin;
		scrollbar-color: rgb(127 127 127 / 0.35) transparent;
	}
	@keyframes cs-in {
		from {
			opacity: 0;
			transform: scale(0.97) translateY(var(--cs-shift, 4px));
		}
	}
	.cs-panel.origin-bottom {
		--cs-shift: -4px;
	}
	@media (prefers-reduced-motion: reduce) {
		.cs-chevron,
		.cs-panel {
			transition: none;
			animation: none;
		}
	}
</style>
