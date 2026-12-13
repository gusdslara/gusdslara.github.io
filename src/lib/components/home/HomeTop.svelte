<script lang="ts">
	import { t } from '$lib/i18n';
</script>

<div id="home" class="min-h-[70vh] flex items-center px-4 md:px-8 lg:px-12">
	<div class="max-w-7xl mx-auto w-full">
		<div class="h-16 md:h-32"></div>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			
				<div>
						<h1 class="hero-in text-xl md:text-2xl font-normal text-black mb-4 md:mb-6" style="--i: 0;">
							{$t('home.top.greeting')}<span class="sr-only">
							— {$t('home.top.title1')} {$t('home.top.title2')} {$t('home.top.title3')}</span
						>
						</h1>

						<p class="hero-in text-4xl md:text-6xl lg:text-7xl font-extralight font-display leading-tight text-black mb-1" style="--i: 1;font-family: 'Outfit Variable', 'Outfit', sans-serif;"
						>
							{$t('home.top.title1')}
						</p>
						<p class="hero-in text-4xl md:text-6xl lg:text-7xl font-extralight font-display leading-tight text-black mb-1" style="--i: 2;font-family: 'Outfit Variable', 'Outfit', sans-serif;"
						>
							{$t('home.top.title2')}
						</p>
						<p class="hero-in text-4xl md:text-6xl lg:text-7xl font-extralight font-display leading-tight text-black mb-6 md:mb-8" style="--i: 3;font-family: 'Outfit Variable', 'Outfit', sans-serif;"
						>
							{$t('home.top.title3')}
						</p>

						<p class="hero-in text-base md:text-lg leading-relaxed text-black/70 max-w-2xl" style="--i: 4;">
							{$t('home.top.desc1')}
						</p>
						<p class="hero-in text-base md:text-lg leading-relaxed text-black/70 max-w-2xl mt-2" style="--i: 5;">
							{$t('home.top.desc2')}
						</p>
				</div>

			
				<div class="flex items-center justify-center lg:justify-end">
						<div class="hero-float relative w-full max-w-md lg:max-w-lg aspect-[612/816]">
							<div
								class="absolute inset-0 bg-gradient-to-br from-[#dd206b]/20 to-[#667eea]/20 rounded-full blur-3xl transform scale-110"
							></div>
								<picture class="contents">
									<source srcset="/assets/img/avatar/perfil-transparente.webp" type="image/webp" />
									<img
										src="/assets/img/avatar/perfil-transparente.webp"
										alt="Gustavo Lara"
										width="612"
										height="816"
										fetchpriority="high"
										loading="eager"
										decoding="async"
										class="hero-avatar relative w-full h-auto rounded-full shadow-2xl cursor-pointer"
										style="aspect-ratio: 612 / 816;"
									/>
								</picture>
						</div>
				</div>
		</div>

		<div class="h-16 md:h-32"></div>
	</div>
</div>

<style>
	/* Entrada e flutuação em CSS puro (antes svelte-motion): roda já no primeiro paint, sem JS. */
	.hero-in {
		animation: hero-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
		animation-delay: calc(var(--i, 0) * 60ms);
	}
	@keyframes hero-in {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
	}
	.hero-float {
		animation: hero-float 4s ease-in-out infinite;
	}
	@keyframes hero-float {
		50% {
			transform: translateY(-8px);
		}
	}
	.hero-avatar {
		transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	.hero-avatar:hover {
		transform: scale(1.05) rotate(2deg);
	}
	.hero-avatar:active {
		transform: scale(0.95);
	}
	@media (prefers-reduced-motion: reduce) {
		.hero-in,
		.hero-float {
			animation: none;
		}
		.hero-avatar {
			transition: none;
		}
	}
</style>
