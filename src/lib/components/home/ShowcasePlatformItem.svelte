<script lang="ts">
	import { rimg } from '$lib/utils/img';
	import { Motion } from 'svelte-motion';
	import { fadeUpVariant } from '$lib/utils/animations';
	import { getToolIcon } from '$lib/config/toolIcons';

	export let href: string;
	export let title: string;
	export let description: string;
	export let buttonText: string;
	export let imgSrc: string = '';
	export let imgAlt: string = '';
	export let gradientClass: string;
	export let isOpenSource: boolean = false;
	export let technologies: string[] = [];
	/** In-page action (e.g. open the project modal); without it the card is an external link. */
	export let onClick: (() => void) | null = null;
	export let badge: string = '';
	export let icon: string = '';
	/** Two phone screenshots fanned out, used instead of the illustration. */
	export let phoneImages: string[] = [];

	$: external = !onClick;

	function handleClick(e: MouseEvent) {
		// Let ctrl/cmd/shift/middle click open the real URL in a new tab.
		if (!onClick || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
		e.preventDefault();
		onClick();
	}
</script>

<Motion
	variants={fadeUpVariant}
	whileHover={{ y: -8, scale: 1.02 }}
	whileTap={{ scale: 0.98 }}
	transition={{ type: 'spring', stiffness: 400, damping: 10 }}
	let:motion
>
	<a
		use:motion
		{href}
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener' : undefined}
		on:click={handleClick}
		class="block relative rounded-xl overflow-hidden {gradientClass} no-underline text-black border-none shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dd206b]"
	>
		{#if isOpenSource}
			<div class="absolute top-0 right-0 z-30 w-[150px] h-[150px] overflow-hidden pointer-events-none">
				<span
					class="block absolute w-[200px] py-2 bg-green-500 text-white text-center text-sm rotate-45 top-[30px] -right-[50px] shadow-lg"
				>
					Open Source
				</span>
			</div>
		{/if}

		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 p-6 md:p-12 items-center">
			<div class="text-content">
				{#if phoneImages.length > 0}
					<div class="relative h-56 my-4 md:hidden" aria-hidden="true">
						{#each phoneImages.slice(0, 2) as src, i}
							<img
								{src}
								alt=""
								loading="lazy"
								decoding="async"
								class="absolute top-0 h-full w-auto rounded-[1.1rem] shadow-xl {i === 0
									? 'left-1/2 -translate-x-[85%] -rotate-6 z-10'
									: 'left-1/2 -translate-x-[15%] rotate-6 brightness-95'}"
							/>
						{/each}
					</div>
				{:else if imgSrc}
					<div class="flex items-center justify-center my-4 md:hidden">
						<img {...rimg(imgSrc)} alt={imgAlt} loading="lazy" decoding="async" class="max-w-[70%] h-auto" />
					</div>
				{/if}

				{#if badge}
					<span
						class="inline-flex items-center px-2.5 py-1 mb-3 rounded-lg bg-white/80 border border-white/60 shadow-sm text-xs font-semibold text-black/80"
					>
						{badge}
					</span>
				{/if}

				<div class="flex items-center gap-3 mb-4">
					{#if icon}
						<img {...rimg(icon)} alt="" loading="lazy" decoding="async" width="48" height="48" class="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-xl shadow-sm" />
					{/if}
					<h3 class="text-3xl md:text-4xl font-medium m-0">{title}</h3>
				</div>
				<p class="text-base md:text-lg leading-relaxed text-black/75 mb-6">
					{description}
				</p>

				{#if technologies && technologies.length > 0}
					<div class="flex flex-wrap gap-2 mb-8">
						{#each technologies as tech}
							{#if getToolIcon(tech)}
								<div
									class="w-8 h-8 bg-white/70 backdrop-blur-sm rounded-lg flex items-center justify-center p-1.5 shadow-sm border border-white/50"
									title={tech}
								>
									<img
										{...rimg(getToolIcon(tech))}
										alt={tech}
										loading="lazy"
										decoding="async"
										class="w-full h-full object-contain opacity-90"
									/>
								</div>
							{/if}
						{/each}
					</div>
				{/if}

				<span
					class="inline-block bg-[#dd206b] text-white px-8 py-3 rounded font-medium transition-all duration-300 hover:bg-[#c01252] hover:-translate-y-0.5"
				>
					{buttonText}
				</span>
			</div>

			{#if phoneImages.length > 0}
				<div class="hidden md:block relative h-[340px]" aria-hidden="true">
					{#each phoneImages.slice(0, 2) as src, i}
						<img
							{src}
							alt=""
							loading="lazy"
							decoding="async"
							class="absolute top-1/2 h-[92%] w-auto rounded-[1.6rem] shadow-2xl {i === 0
								? 'left-1/2 -translate-x-[90%] -translate-y-1/2 -rotate-6 z-10'
								: 'left-1/2 -translate-x-[10%] -translate-y-1/2 rotate-6 brightness-95'}"
						/>
					{/each}
				</div>
			{:else if imgSrc}
				<div class="hidden md:flex items-center justify-center">
					<img {...rimg(imgSrc)} alt={imgAlt} loading="lazy" decoding="async" class="max-w-full h-auto" />
				</div>
			{/if}
		</div>
	</a>
</Motion>
