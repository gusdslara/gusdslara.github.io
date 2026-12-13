<script lang="ts">
	import { locale, t } from '$lib/i18n';
	import { HTML_LANG, LANG_STORAGE_KEY, localePath } from '$lib/i18n/config';
	import type { Language } from '$lib/i18n/dictionaries';
	import { goto } from '$app/navigation';
	import { scale } from 'svelte/transition';
	import { onMount } from 'svelte';

	export let isMobile = false;

	let isOpen = false;
	const options: { value: Language; label: string }[] = [
		{ value: 'en', label: 'English' },
		{ value: 'pt', label: 'Português' },
		{ value: 'es', label: 'Español' }
	];

	$: currentOption = options.find((o) => o.value === $locale) || options[0];

	// Cada idioma tem a sua URL (/, /pt/, /es/). O link é real (crawlers seguem o hreflang);
	// no clique, guarda a escolha e navega no cliente mantendo a seção (#hash) e o ?project=.
	function selectLanguage(event: MouseEvent, lang: Language) {
		isOpen = false;
		try {
			localStorage.setItem(LANG_STORAGE_KEY, lang);
		} catch {}
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
		event.preventDefault();
		if (lang === $locale) return;
		goto(localePath(lang) + location.search + location.hash, { noScroll: true, keepFocus: true });
	}

	function toggle() {
		isOpen = !isOpen;
	}

	function handleClickOutside(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('.lang-selector-container')) {
			isOpen = false;
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside);
		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	});
</script>

<div class="relative lang-selector-container z-[80] {isMobile ? 'w-full' : ''}">
	<button
		on:click|stopPropagation={toggle}
		class="{isMobile ? 'w-full justify-between px-4 py-3 bg-gray-50 border-gray-100' : 'px-3 py-1.5 bg-white/50 backdrop-blur-md hover:bg-white/70 border-white/20'} flex items-center gap-2 border rounded-xl text-sm font-medium text-black transition-all duration-300"
		aria-label={$t('common.ui.selectLanguage')}
		aria-haspopup="true"
		aria-expanded={isOpen}
	>
		<span class="flex items-center gap-2">
			<!-- Lucide "languages" -->
			<svg class="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>
			{#if isMobile}
				<span>{currentOption.label}</span>
			{:else}
				<span>{currentOption.value.toUpperCase()}</span>
			{/if}
		</span>
		<svg 
			class="w-4 h-4 transition-transform duration-300 {isOpen ? 'rotate-180 text-[#dd206b]' : 'text-gray-400'}" 
			fill="none" viewBox="0 0 24 24" stroke="currentColor"
		>
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
		</svg>
	</button>

	{#if isOpen}
		<div 
			transition:scale={{ duration: 200, start: 0.95, opacity: 0 }}
			class="absolute {isMobile ? 'bottom-full left-0 w-full mb-2 origin-bottom' : 'top-full mt-2 right-0 w-40 origin-top'} bg-white/95 backdrop-blur-xl border border-gray-100/50 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-xl overflow-hidden"
		>
			<div class="flex flex-col py-1.5">
				{#each options as option}
					<a
						href={localePath(option.value)}
						hreflang={HTML_LANG[option.value]}
						lang={HTML_LANG[option.value]}
						aria-current={$locale === option.value ? 'true' : undefined}
						on:click|stopPropagation={(e) => selectLanguage(e, option.value)}
						class="flex items-center gap-3 px-4 py-2.5 min-h-[44px] text-sm text-left no-underline transition-colors hover:bg-gray-50/80 focus-visible:bg-gray-50 {$locale === option.value ? 'font-semibold text-[#dd206b]' : 'text-gray-600'}"
					>
						<span class="w-6 text-xs font-semibold tracking-wide text-gray-400">{option.value.toUpperCase()}</span>
						<span>{option.label}</span>
						{#if $locale === option.value}
							<svg class="w-4 h-4 ml-auto text-[#dd206b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						{/if}
					</a>
				{/each}
			</div>
		</div>
	{/if}
</div>
