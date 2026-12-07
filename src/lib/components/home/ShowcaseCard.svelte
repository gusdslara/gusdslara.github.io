<script lang="ts">
	import { t } from '$lib/i18n';
	import { stripHtml } from '$lib/utils/string';
	export let name: string;
	export let description: string;
	export let stackImages: string[] = [];
	export let stackImageNames: string[] = [];
	export let backgroundColor: string = '#ffffff';
	export let phoneImages: string[] = [];
	export let onClick: () => void = () => {};
	export let onImageClick: (imageSrc: string) => void = () => {};
	export let titleColor: string = '#ffffff';
	export let type: 'mobile' | 'desktop' | 'desktop-left' = 'mobile';
	export let link: string = '';
	export let secondaryInFront: boolean = false;

	$: displayPhoneImages = [
		phoneImages[0] || '/assets/img/placeholder-phone.png',
		phoneImages[1] || phoneImages[0] || '/assets/img/placeholder-phone.png'
	];

	function handleImageClick(e: MouseEvent, src: string) {
		e.stopPropagation();
		onImageClick(src);
	}

	import { Motion } from 'svelte-motion';

	type Shot = { x: number; y: number; w: number; h: number; rot: number; front: boolean };

	// Per image index (0 and 1): center (x, y in % of the stage), caps (w in cqw,
	// h in cqh) and tilt. x ± w/2 and y ± h/2 stay within 0..100, with a few
	// points of slack for the rotation.
	$: layout = ((): [Shot, Shot] => {
		if (type === 'mobile') {
			return [
				{ x: 36, y: 50, w: 48, h: 92, rot: -7, front: true },
				{ x: 66, y: 50, w: 48, h: 92, rot: 7, front: false }
			];
		}
		if (type === 'desktop-left') {
			return [
				{ x: 44, y: 50, w: 78, h: 84, rot: -4, front: !secondaryInFront },
				{ x: 77, y: 62, w: 40, h: 58, rot: 6, front: secondaryInFront }
			];
		}
		return [
			{ x: 20, y: 66, w: 36, h: 50, rot: -6, front: secondaryInFront },
			{ x: 57, y: 50, w: 80, h: 82, rot: 3, front: !secondaryInFront }
		];
	})();
</script>

<Motion
	whileHover={{ scale: 1.02 }}
	whileTap={{ scale: 0.98 }}
	transition={{ type: 'spring', stiffness: 300, damping: 20 }}
	let:motion={cardMotion}
>
	<div
		use:cardMotion
		class="group relative w-full rounded-2xl sm:rounded-3xl overflow-hidden text-left border-none cursor-pointer p-0 shadow-lg aspect-[16/9] min-h-[290px] sm:min-h-[260px]"
		style="background-color: {backgroundColor};"
		on:click={onClick}
		role="button"
		tabindex="0"
		on:keydown={(e) => e.key === 'Enter' && onClick()}
	>
		<!--
			Image stage: the area left free by the title (top) and the tech icons (left).
			It is a size container, so each print is capped by BOTH width (cqw) and
			height (cqh) of the stage and keeps its aspect ratio: never cropped,
			never overflowing, whatever the card size. Centers + caps per layout
			are chosen so (center ± half the cap) stays inside the stage.
		-->
		<div class="image-stage absolute top-14 sm:top-16 md:top-[4.5rem] bottom-3 sm:bottom-4 md:bottom-5 left-12 sm:left-14 md:left-16 right-3 sm:right-4 md:right-5 pointer-events-none z-0">
			{#each [1, 0] as idx}
				{@const shot = layout[idx]}
				<button
					class="shot absolute pointer-events-auto cursor-zoom-in border-none bg-transparent p-0 transition-[transform,filter] duration-500 {shot.front ? 'z-20' : 'z-10 brightness-95'}"
					style="left: {shot.x}%; top: {shot.y}%; --rot: {shot.rot}deg;"
					on:click={(e) => handleImageClick(e, displayPhoneImages[idx])}
					aria-label="{name} Screen {idx + 1}"
				>
					<img
						src={displayPhoneImages[idx]}
						alt="{name} Screen {idx + 1}"
						loading="lazy"
						decoding="async"
						class="block w-auto h-auto object-contain drop-shadow-2xl {type === 'mobile'
							? 'rounded-[1.2rem] sm:rounded-[1.5rem] md:rounded-[2rem]'
							: 'rounded-lg sm:rounded-xl'}"
						style="max-width: {shot.w}cqw; max-height: {shot.h}cqh;"
					/>
				</button>
			{/each}
		</div>

		<div
			class="absolute inset-0 flex flex-col justify-between p-3.5 sm:p-5 md:p-6 z-30 pointer-events-none"
		>
			<div class="relative z-20 w-full flex items-start justify-between gap-3 pointer-events-auto">
				<h3
					class="text-sm sm:text-base md:text-lg font-semibold mb-0 drop-shadow-md leading-snug line-clamp-2 max-w-[85%]"
					style="color: {titleColor};"
				>
					{name}
				</h3>
			</div>

			<div class="relative z-20 w-full flex items-end justify-between gap-3 mt-auto">
				<div class="flex flex-col gap-1.5 sm:gap-2 md:gap-2.5 pointer-events-none">
					{#each stackImages.slice(0, 4) as logo, i}
						<Motion
							whileHover={{ scale: 1.25, rotate: 10 }}
							transition={{ type: 'spring', stiffness: 400, damping: 10 }}
							let:motion={logoMotion}
						>
							<div
								use:logoMotion
								class="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center p-1.5 shadow-sm pointer-events-auto border border-white/20"
							>
								<img
									src={logo}
									alt={stackImageNames[i] || 'Tech'}
									title={stackImageNames[i] || 'Tech'}
									loading="lazy"
									decoding="async"
									class="w-full h-full object-contain"
								/>
							</div>
						</Motion>
					{/each}
					{#if stackImages.length > 4}
						<div
							class="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center p-1 shadow-sm text-[10px] sm:text-xs font-bold text-gray-800 pointer-events-auto border border-white/20"
							title={stackImageNames.slice(4).join(', ')}
							aria-label={stackImageNames.slice(4).join(', ')}
						>
							+{stackImages.length - 4}
						</div>
					{/if}
				</div>
			</div>
		</div>

		<div
			class="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-4 sm:p-6 md:p-7 gap-2.5 sm:gap-3.5 transform scale-95 group-hover:scale-100 z-40 backdrop-blur-md overflow-hidden"
		>
			<h5 class="text-white font-bold text-sm sm:text-base md:text-lg text-center leading-snug line-clamp-2 m-0 max-w-full">
				{name}
			</h5>
			{#if description}
				<p class="text-white/80 text-xs sm:text-sm text-center leading-relaxed line-clamp-3 sm:line-clamp-4 m-0 max-w-full">
					{stripHtml(description)}
				</p>
			{/if}
			<div class="flex gap-2 sm:gap-3 flex-wrap justify-center mt-1 pointer-events-auto shrink-0">
				<button
					class="bg-white/15 text-white backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold hover:bg-white/25 transition-all flex items-center gap-1.5 border border-white/20 shadow-lg active:scale-95"
					on:click|stopPropagation={onClick}
				>
					<svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 512 512">
						<path
							d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"
						/>
					</svg>
					{$t('home.showcases.learnMore')}
				</button>
				{#if link}
					<a
						href={link}
						target="_blank"
						rel="noopener"
						class="bg-white text-black px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold hover:bg-gray-100 transition-all no-underline shadow-lg flex items-center active:scale-95"
						on:click|stopPropagation
					>
						{$t('home.showcases.access')}
					</a>
				{/if}
			</div>
		</div>
	</div>
</Motion>

<style>
	.image-stage {
		container-type: size;
	}
	.shot {
		transform: translate(-50%, -50%) rotate(var(--rot));
	}
	.shot:hover {
		transform: translate(-50%, -50%) rotate(var(--rot)) scale(1.04);
		filter: brightness(1);
	}
	@media (prefers-reduced-motion: reduce) {
		.shot,
		.shot:hover {
			transition: none;
			transform: translate(-50%, -50%) rotate(var(--rot));
		}
	}
</style>
