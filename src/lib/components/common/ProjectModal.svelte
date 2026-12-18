<script lang="ts">
	import { fade } from 'svelte/transition';
	import { t } from '$lib/i18n';
	import { toolIcons, getToolIcon } from '$lib/config/toolIcons';
	import CustomSelect from './CustomSelect.svelte';
	import WearOSCarousel from './WearOSCarousel.svelte';
	import ImageModal from './ImageModal.svelte';

	export let isOpen = false;
	export let project: {
		name: string;
		image: string;
		modalImage?: string;
		description: string;
		technologies?: string[];
		features?: string[];
		link?: string;
		githubUrl?: string;
		apkUrl?: string;
		apkSize?: string;
		companionApkUrl?: string;
		companionApkSize?: string;
		apkVersion?: string;
		companionApkVersion?: string;
		extraDownloads?: { label: string; labelKey?: string; url: string; size?: string; kind?: string }[];
		noDownload?: boolean;
		playStoreSoon?: boolean;
		categories?: string[];
		category?: string | string[];
		isWearOS?: boolean;
		icon?: string;
		wearosImages?: string[];
		role?: string;
		year?: string;
		myRole?: string;
		about?: string;
		architectureDiagrams?: string[];
		additionalImages?: string[];
		phoneImages?: string[];
		modelPath?: string;
		modelVariants?: any[];
		modelCategory?: 'zombies' | 'survivors' | 'safehouse' | 'general';
		videoUrl?: string;
	};

	export let categories: any[] = [];
	export let currentCategoryId = '';
	export let currentProjectIndex = -1;
	export let onProjectChange: (catId: string, index: number) => void = () => {};
	export let onClose: () => void = () => {};

	let closing = false;
	let visible = false;

	// Shared layout of the APK download buttons (primary watch APK + optional phone companion).
	// Botões de ação em grade de colunas iguais: 3 ou 4 cabem numa linha no desktop e 2 por linha no
	// celular. Rótulo curto + tamanho do arquivo numa 2ª linha pequena (a versão fica só no title).
	const actionBtn =
		'min-w-0 min-h-[52px] px-3 sm:px-4 py-2.5 rounded-xl font-semibold text-sm leading-tight text-center transition-all flex items-center justify-center gap-2 no-underline shadow-md active:scale-98 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600';
	const downloadBtn = actionBtn;
	const fileInfo = (version?: string, size?: string) =>
		[version && `v${version}`, size].filter(Boolean).join(' · ');

	// Recomp/port games get the "bring your own ROM" note; other Wear OS apps (AI Wear) don't.
	$: isGame =
		(project.categories ?? (Array.isArray(project.category) ? project.category : [project.category])).includes('games');

	// Apps downloaded from the hub carry its updater (gl-updater / Tauri updater).
	const APPS_HUB = 'https://apps.gustavolara.pro/';
	$: usesAppsHub = [project.apkUrl, project.companionApkUrl, ...(project.extraDownloads ?? []).map((d) => d.url)]
		.some((url) => url?.startsWith(APPS_HUB));

	// Carousel state
	let currentSlide = 0;
	let touchStartX = 0;
	let touchEndX = 0;

	$: if (isOpen && !closing) {
		visible = true;
	}
	$: if (!isOpen && !closing) visible = false;

	// Image modal state for zoom / full view
	let isImageModalOpen = false;
	let zoomImageSrc = '';
	let zoomImageAlt = '';
	let zoomImages: string[] = [];

	function openImageZoom(src: string, alt: string, imagesList: string[] = []) {
		zoomImageSrc = src;
		zoomImageAlt = alt;
		zoomImages = imagesList.length > 0 ? imagesList : [src];
		isImageModalOpen = true;
	}

	// Reset carousel slide when project changes
	$: if (project) {
		currentSlide = 0;
	}

	// Compute unique slides (images, video, 3D model)
	type Slide = {
		type: 'image' | 'video' | 'model';
		src: string;
		alt: string;
		label?: string;
	};

	$: slides = computeSlides(project);

	function computeSlides(p: typeof project): Slide[] {
		if (!p) return [];
		const list: Slide[] = [];
		const seenUrls = new Set<string>();

		// 1. 3D Model slide if available
		if (p.modelPath) {
			list.push({
				type: 'model',
				src: p.modelPath,
				alt: $t('common.ui.modelAlt', { name: p.name }),
				label: $t('common.ui.model3dSlide')
			});
		}

		// 2. Video slide if available
		if (p.videoUrl) {
			list.push({
				type: 'video',
				src: p.videoUrl,
				alt: $t('common.ui.videoAlt', { name: p.name }),
				label: $t('common.ui.videoSlide')
			});
		}

		// Helper to add image if valid and not duplicate
		const addImg = (src?: string, label?: string) => {
			if (!src || typeof src !== 'string') return;
			const clean = src.trim();
			if (!clean || seenUrls.has(clean)) return;
			seenUrls.add(clean);
			list.push({
				type: 'image',
				src: clean,
				alt: `${p.name} - ${label || 'Imagem'}`,
				label
			});
		};

		// 3. Primary modal/overview image (prefer modalImage if set, otherwise fallback to card image)
		addImg(p.modalImage || p.image, 'Visão Geral');

		// 4. Additional images gallery
		if (p.additionalImages && Array.isArray(p.additionalImages)) {
			p.additionalImages.forEach((img, idx) => addImg(img, `Tela ${idx + 1}`));
		}

		// 5. Phone / Showcase images
		if (p.phoneImages && Array.isArray(p.phoneImages)) {
			p.phoneImages.forEach((img, idx) => addImg(img, `Visualização ${idx + 1}`));
		}

		// 6. Architecture diagrams
		if (p.architectureDiagrams && Array.isArray(p.architectureDiagrams)) {
			p.architectureDiagrams.forEach((diag, idx) => addImg(diag, `Arquitetura ${idx + 1}`));
		}

		return list;
	}

	// Preload modal images as soon as modal opens or project changes
	$: if (typeof window !== 'undefined' && isOpen && project) {
		const imgsToPreload: string[] = [];
		if (project.image) imgsToPreload.push(project.image);
		if (project.modalImage) imgsToPreload.push(project.modalImage);
		if (project.wearosImages) imgsToPreload.push(...project.wearosImages);
		if (project.additionalImages) imgsToPreload.push(...project.additionalImages);
		if (project.phoneImages) imgsToPreload.push(...project.phoneImages);
		if (project.architectureDiagrams) imgsToPreload.push(...project.architectureDiagrams);

		for (const src of imgsToPreload) {
			if (src && typeof src === 'string') {
				const img = new Image();
				img.src = src;
			}
		}
	}

	function nextSlide() {
		if (slides.length <= 1) return;
		currentSlide = (currentSlide + 1) % slides.length;
	}

	function prevSlide() {
		if (slides.length <= 1) return;
		currentSlide = (currentSlide - 1 + slides.length) % slides.length;
	}

	function goToSlide(idx: number) {
		currentSlide = idx;
	}

	function handleTouchStart(e: TouchEvent) {
		if (slides[currentSlide]?.type === 'model') return;
		touchStartX = e.changedTouches[0].screenX;
	}

	function handleTouchEnd(e: TouchEvent) {
		if (slides[currentSlide]?.type === 'model') return;
		touchEndX = e.changedTouches[0].screenX;
		const diff = touchStartX - touchEndX;
		if (Math.abs(diff) > 45) {
			if (diff > 0) nextSlide();
			else prevSlide();
		}
	}

	function handleImageError(e: Event) {
		const target = e.currentTarget as HTMLImageElement | null;
		if (target) {
			target.src = '/assets/img/clients/simbium.webp';
		}
	}

	function closeModal() {
		if (closing) return;
		closing = true;
		setTimeout(() => {
			isOpen = false;
			closing = false;
			visible = false;
			onClose();
		}, 350);
	}

	function handleBackdropClick(event: MouseEvent) {
		if (event.target === event.currentTarget) {
			closeModal();
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!isOpen || event.defaultPrevented) return;
		const target = event.target as HTMLElement | null;
		const ownsArrows = target?.closest('input, textarea, select, [role="radiogroup"], [role="combobox"], [role="listbox"]');
		if (event.key === 'Escape') {
			closeModal();
		} else if (ownsArrows) {
			return;
		} else if (event.key === 'ArrowRight') {
			nextSlide();
		} else if (event.key === 'ArrowLeft') {
			prevSlide();
		}
	}
</script>

<svelte:window on:keydown={handleKeydown} />

{#if visible}
	<div
		class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 md:p-6"
		class:modal-backdrop-enter={!closing}
		class:modal-backdrop-exit={closing}
		on:click={handleBackdropClick}
		role="presentation"
	>
		<div
			class="bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto flex flex-col relative"
			class:modal-spring-enter={!closing}
			class:modal-spring-exit={closing}
			role="dialog"
			aria-modal="true"
			tabindex="-1"
		>
			<!-- TOP STICKY BAR: Selectors + Close Button on the exact same row -->
			<div
				class="sticky top-0 bg-white/95 backdrop-blur-md z-30 border-b border-gray-100 px-3 sm:px-6 md:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3 shadow-sm"
			>
				<div class="flex flex-1 items-center gap-2 sm:gap-3 min-w-0">
					{#if categories.length > 0}
						<div class="flex-[0.85] sm:flex-none sm:w-[220px] min-w-0">
							<CustomSelect
								label={$t('common.modal.category')}
								value={currentCategoryId}
								options={categories.map((c) => ({ value: c.id, label: c.label, icon: c.icon, count: c.projects?.length }))}
								onChange={(val) => onProjectChange(val, 0)}
							/>
						</div>

						<div class="flex-[1.15] sm:flex-1 sm:max-w-[340px] min-w-0">
							<CustomSelect
								label={$t('common.modal.project')}
								value={currentProjectIndex}
								options={(categories.find((c) => c.id === currentCategoryId)?.projects || []).map(
									(p, i) => ({ value: i, label: p.name, image: p.image, meta: p.year })
								)}
								onChange={(val) => onProjectChange(currentCategoryId, val)}
							/>
						</div>
					{/if}
				</div>

				<!-- Close Button (X) aligned in the exact same top row -->
				<div class="flex flex-col justify-end">
					<button
						on:click={closeModal}
						class="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-black transition-all active:scale-95 shadow-xs"
						aria-label={$t('common.ui.close')}
						title={$t('common.ui.closeModalEsc')}
					>
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2.2"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</button>
				</div>
			</div>

			<!-- MODAL BODY -->
			<div class="px-4 sm:px-6 md:px-8 py-5 sm:py-6">
				<!-- Title, right-aligned technology badges, then compact date -->
                <div class="mb-3 sm:mb-4">
                    <div class="flex items-start justify-between gap-2 sm:gap-3">
                        <div class="min-w-0 flex-1 flex items-center gap-3 sm:gap-4">
                            {#if project.icon}
                                <img
                                    src={project.icon}
                                    alt=""
                                    width="72"
                                    height="72"
                                    class="w-14 h-14 sm:w-[72px] sm:h-[72px] flex-shrink-0 object-contain drop-shadow-md"
                                />
                            {/if}
                            <div class="min-w-0">
                                <h3 class="break-words text-xl sm:text-2xl md:text-3xl font-bold text-gray-950 tracking-tight leading-snug">{project.name}</h3>
                                {#if project.year}
                                    <p class="mt-1 mb-0 text-xs sm:text-sm text-gray-500">{project.year}</p>
                                {/if}
                            </div>
                        </div>
				<!-- Technologies Section -->
				{#if project.technologies && project.technologies.length > 0}
					<div class="ml-auto max-w-[55%]" aria-label={$t('common.modal.tech')}>
						<div class="flex flex-wrap justify-end gap-1.5 items-center">
							{#each project.technologies as tech}
								{#if getToolIcon(tech)}
									<div
										class="inline-flex items-center gap-2 px-2 py-1 bg-gray-50 border border-gray-200/80 rounded-xl shadow-xs text-xs font-medium text-gray-800 transition-colors hover:bg-gray-100"
										title={tech}
									>
										<img src={getToolIcon(tech)} alt={tech} class="w-3.5 h-3.5 object-contain" />
										<span>{tech}</span>
									</div>
								{:else}
									<span class="px-2 py-1 bg-blue-50 text-blue-700 rounded-xl text-xs font-medium border border-blue-100">
										{tech}
									</span>
								{/if}
							{/each}
						</div>
					</div>
				{/if}

                    </div>
                </div>

				<!-- CAROUSEL / MEDIA SECTION -->
				{#if project.isWearOS || (project.wearosImages && project.wearosImages.length > 0)}
					{@const watchImgs = project.wearosImages && project.wearosImages.length > 0 ? project.wearosImages : [project.image]}
					<div class="mb-4 sm:mb-5 flex flex-col gap-3">
						<WearOSCarousel
							images={watchImgs}
							name={project.name}
							maxVisible={5}
							onImageClick={(src) => openImageZoom(src, project.name, watchImgs)}
						/>
					</div>
				{:else if slides.length > 0}
					<div class="mb-4 sm:mb-5 flex flex-col gap-3">
						<!-- Main Viewport -->
						<div
							class="relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100/80 border border-gray-200/70 shadow-sm flex items-center justify-center {slides[currentSlide]?.type === 'model' ? 'min-h-[260px] sm:min-h-[340px] md:min-h-[400px]' : ''} max-h-[500px] select-none group"
							on:touchstart={handleTouchStart}
							on:touchend={handleTouchEnd}
						>
							{#each slides as slide, i}
								{#if i === currentSlide}
									<div class="w-full h-full flex items-center justify-center {slide.type === 'model' ? 'p-0.5 sm:p-2' : 'p-2 sm:p-4'}">
										{#if slide.type === 'model'}
											{#await import('./Model3DViewer.svelte') then { default: ModelViewer }}
												{#key slide.src}
												<svelte:component
													this={ModelViewer}
													modelPath={slide.src}
													fallbackImage={project.image}
													modelVariants={project.modelVariants}
													modelCategory={project.modelCategory}
												/>
												{/key}
											{:catch}
												<img
													src={project.image}
													alt={project.name}
													class="w-auto h-auto max-w-full max-h-[440px] object-contain drop-shadow-md rounded-lg"
												/>
											{/await}
										{:else if slide.type === 'video'}
											<video
												src={slide.src}
												controls
												class="w-full max-h-[440px] object-contain rounded-xl shadow-md"
											>
												<track kind="captions" />
											</video>
										{:else}
											<img
												src={slide.src}
												alt={slide.alt}
												loading="eager"
												decoding="async"
												class="w-auto h-auto max-w-full max-h-[440px] object-contain drop-shadow-md rounded-xl transition-all duration-300"
												on:error={handleImageError}
											/>
										{/if}
									</div>
								{/if}
							{/each}

							<!-- Top Right Badge (Counter) - Hidden on 3D Model slide to avoid collision with Pixel Art toggle -->
							{#if slides.length > 1 && slides[currentSlide]?.type !== 'model'}
								<div
									class="absolute top-3 right-3 px-3 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-semibold rounded-full shadow-sm z-10"
								>
									{currentSlide + 1} / {slides.length}
								</div>
							{/if}

							<!-- Navigation Arrows (Left/Right) - On 3D slides, hidden on mobile so user can orbit model smoothly -->
							{#if slides.length > 1}
								<button
									class="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-lg backdrop-blur-md flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 border border-white/60 z-10 {slides[currentSlide]?.type === 'model' ? 'hidden md:flex' : ''}"
									aria-label={$t('common.ui.prevSlide')}
									on:click|stopPropagation={prevSlide}
								>
									<svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7" />
									</svg>
								</button>

								<button
									class="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-lg backdrop-blur-md flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 border border-white/60 z-10 {slides[currentSlide]?.type === 'model' ? 'hidden md:flex' : ''}"
									aria-label={$t('common.ui.nextSlide')}
									on:click|stopPropagation={nextSlide}
								>
									<svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
									</svg>
								</button>

								<!-- Bottom Dots Indicator - Hidden on 3D slides to avoid overlapping the bottom animation bar -->
								{#if slides[currentSlide]?.type !== 'model'}
									<div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
										{#each slides as _, idx}
											<button
												class="w-2 h-2 rounded-full transition-all {idx === currentSlide ? 'w-5 bg-white' : 'bg-white/50 hover:bg-white/80'}"
												aria-label={$t('common.ui.goToSlide', { n: idx + 1 })}
												on:click|stopPropagation={() => goToSlide(idx)}
											/>
										{/each}
									</div>
								{/if}
							{/if}
						</div>

						<!-- Thumbnails Row (if > 1 slide) -->
						{#if slides.length > 1}
							<div class="flex items-center gap-2 overflow-x-auto py-1 px-1 no-scrollbar">
								{#each slides as slide, idx}
									<button
										class="relative flex-shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden border-2 transition-all bg-gray-100 p-0.5 {idx === currentSlide ? 'border-[#dd206b] ring-2 ring-[#dd206b]/30 scale-105' : 'border-gray-200 opacity-60 hover:opacity-100'}"
										on:click={() => goToSlide(idx)}
										aria-label={$t('common.ui.viewThumb', { n: idx + 1 })}
									>
										{#if slide.type === 'model'}
											<div class="w-full h-full bg-purple-50 flex items-center justify-center text-[10px] font-bold text-purple-700">
												3D
											</div>
										{:else if slide.type === 'video'}
											<div class="w-full h-full bg-blue-50 flex items-center justify-center text-[10px] font-bold text-blue-700">
												VÍDEO
											</div>
										{:else}
											<img
												src={slide.src}
												alt={$t('common.ui.thumb', { n: idx + 1 })}
												class="w-full h-full object-cover rounded-lg"
												loading="lazy"
											/>
										{/if}
									</button>
								{/each}
							</div>
						{/if}
					</div>
				{/if}

				<!-- Section 1: Meu Papel -->
				{#if project.myRole || project.description}
					<div class="mb-6 sm:mb-8">
						<div class="text-sm sm:text-base text-gray-700 leading-relaxed font-normal space-y-2.5">
							{@html project.myRole || project.description}
						</div>
					</div>
				{/if}

				<!-- Section 2: Sobre o Projeto (Tópicos do Projeto) -->
				{#if project.features && Array.isArray(project.features) && project.features.length > 0}
					<div class="mb-6 sm:mb-8">
						<h4 class="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3">
							{$t('common.modal.about')}
						</h4>
						<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
							{#each project.features as feature}
								<div class="flex items-start gap-3 p-3 sm:p-3.5 rounded-xl bg-gray-50/80 border border-gray-200/70 text-xs sm:text-sm text-gray-800 leading-relaxed">
									<svg
										class="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2.2"
											d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
										/>
									</svg>
									<span class="font-normal">{feature}</span>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				{#if usesAppsHub}
					<div class="mb-0 flex items-start gap-3 p-3 sm:p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-xs sm:text-sm text-emerald-950 leading-relaxed">
						<!-- lucide: refresh-cw -->
						<svg class="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></svg>
						<span>
							<strong class="font-semibold">{$t('common.modal.appsHub')}
								<a href={APPS_HUB} target="_blank" rel="noopener noreferrer" class="text-emerald-700 underline underline-offset-2 hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-emerald-600 rounded">apps.gustavolara.pro</a>.</strong>
							{$t('common.modal.appsHubHint')}
						</span>
					</div>
				{/if}

				{#if project.noDownload}
					<p class="mt-6 mb-0 flex items-start gap-2 text-xs sm:text-sm text-gray-700 bg-gray-50 border border-gray-200/80 rounded-xl px-3 py-2.5">
						<!-- lucide: hammer -->
						<svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" /><path d="m18 15 4-4" /><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-1.13a6 6 0 0 0-2.686-.62H11.5l.9.9a2 2 0 0 1 .586 1.414v1.172l1.914 1.914" /></svg>
						<span>{$t('common.modal.noDownload')}</span>
					</p>
				{/if}

				{#if isGame && project.isWearOS && (project.apkUrl || project.noDownload)}
					<p class="mt-2 mb-0 flex items-start gap-2 text-xs sm:text-sm text-gray-600 bg-gray-50 border border-gray-200/80 rounded-xl px-3 py-2.5">
						<!-- lucide: qr-code -->
						<svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1" /><rect width="5" height="5" x="16" y="3" rx="1" /><rect width="5" height="5" x="3" y="16" rx="1" /><path d="M21 16h-3a2 2 0 0 0-2 2v3" /><path d="M21 21v.01" /><path d="M12 7v3a2 2 0 0 1-2 2H7" /><path d="M3 12h.01" /><path d="M12 3h.01" /><path d="M12 16v.01" /><path d="M16 12h1" /><path d="M21 12v.01" /><path d="M12 21v-1" /></svg>
						<span>{$t('common.modal.romNote')}</span>
					</p>
				{/if}
				{#if isGame && project.isWearOS && project.apkUrl}
					<p class="mt-2 mb-0 flex items-start gap-2 text-xs sm:text-sm text-amber-900 bg-amber-50 border border-amber-200/80 rounded-xl px-3 py-2.5">
						<!-- lucide: triangle-alert -->
						<svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
						<span>{$t('common.modal.reinstallNote')}</span>
					</p>
				{/if}

				<!-- Action Buttons (Bottom) -->
				<div class="action-grid grid gap-2.5 sm:gap-3 pt-5 border-t border-gray-100 mt-6">
					{#if project.playStoreSoon}
						<p class="m-0 col-span-full flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200/80 text-sm font-semibold text-emerald-900">
							<!-- lucide: clock -->
							<svg class="w-4 h-4 flex-shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
							{$t('common.modal.playStoreSoon')}
						</p>
					{/if}
					{#if project.apkUrl}
						<a
							href={project.apkUrl}
							download
							class="{downloadBtn} bg-emerald-600 hover:bg-emerald-700 text-white"
							title={fileInfo(project.apkVersion, project.apkSize)}
						>
							<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
								/>
							</svg>
							<span class="flex flex-col items-start text-left min-w-0">
								<span>{$t(project.isWearOS ? 'common.modal.downloadApk' : 'common.modal.downloadApkAndroid')}</span>
								{#if project.apkSize}
									<span class="text-[11px] font-medium opacity-80 tabular-nums">{project.apkSize}</span>
								{/if}
							</span>
						</a>
					{/if}
					{#if project.companionApkUrl}
						<a
							href={project.companionApkUrl}
							download
							class="{downloadBtn} bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-600"
							title={fileInfo(project.companionApkVersion, project.companionApkSize)}
						>
							<!-- lucide: smartphone -->
							<svg class="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
							<span class="flex flex-col items-start text-left min-w-0">
								<span>{$t('common.modal.downloadCompanion')}</span>
								{#if project.companionApkSize}
									<span class="text-[11px] font-medium opacity-80 tabular-nums">{project.companionApkSize}</span>
								{/if}
							</span>
						</a>
					{/if}
					{#each project.extraDownloads ?? [] as dl}
						<a
							href={dl.url}
							target="_blank"
							rel="noopener noreferrer"
							class="{downloadBtn} bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-600"
						>
							{#if dl.kind === 'watch'}
							<!-- lucide: watch -->
							<svg class="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="6" /><path d="M12 10v2l1 1" /><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" /><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" /></svg>
							{:else if dl.kind === 'smartphone'}
							<!-- lucide: smartphone -->
							<svg class="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
							{:else}
							<!-- lucide: monitor -->
							<svg class="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" /></svg>
							{/if}
							<span class="flex flex-col items-start text-left min-w-0">
								<span>{dl.labelKey ? $t(dl.labelKey) : dl.label}</span>
								{#if dl.size}
									<span class="text-[11px] font-medium opacity-80 tabular-nums">{dl.size}</span>
								{/if}
							</span>
						</a>
					{/each}
					{#if project.link}
						<a
							href={project.link}
							target="_blank"
							rel="noopener noreferrer"
							class="{actionBtn} bg-black text-white hover:bg-gray-800"
						>
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
								/>
							</svg>
							{$t('common.modal.viewProject')}
						</a>
					{/if}
					{#if project.githubUrl}
						<a
							href={project.githubUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="{actionBtn} bg-gray-900 text-white hover:bg-gray-800"
						>
							<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
								<path
									d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
								/>
							</svg>
							{$t('common.modal.viewCode')}
						</a>
					{/if}
				</div>
			</div>
		</div>

		<!-- Desktop Previous / Next Project Floating Arrows -->
		{#if categories.length > 0}
			<button
				class="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 hover:bg-white/40 transition-all z-[60] group hidden md:flex shadow-lg"
				aria-label={$t('common.ui.prevProject')}
				on:click={() => {
					const cat = categories.find((c) => c.id === currentCategoryId);
					if (currentProjectIndex > 0) {
						onProjectChange(currentCategoryId, currentProjectIndex - 1);
					} else {
						const catIndex = categories.findIndex((c) => c.id === currentCategoryId);
						const prevCatIndex = (catIndex - 1 + categories.length) % categories.length;
						const prevCat = categories[prevCatIndex];
						onProjectChange(prevCat.id, prevCat.projects.length - 1);
					}
				}}
			>
				<svg
					class="w-6 h-6 transform transition-transform group-hover:-translate-x-0.5"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7" />
				</svg>
			</button>

			<button
				class="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 hover:bg-white/40 transition-all z-[60] group hidden md:flex shadow-lg"
				aria-label={$t('common.ui.nextProject')}
				on:click={() => {
					const cat = categories.find((c) => c.id === currentCategoryId);
					if (cat && currentProjectIndex < cat.projects.length - 1) {
						onProjectChange(currentCategoryId, currentProjectIndex + 1);
					} else {
						const catIndex = categories.findIndex((c) => c.id === currentCategoryId);
						const nextCatIndex = (catIndex + 1) % categories.length;
						onProjectChange(categories[nextCatIndex].id, 0);
					}
				}}
			>
				<svg
					class="w-6 h-6 transform transition-transform group-hover:translate-x-0.5"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
				</svg>
			</button>
		{/if}
	</div>
{/if}

<ImageModal
	bind:isOpen={isImageModalOpen}
	imageSrc={zoomImageSrc}
	altText={zoomImageAlt}
	images={zoomImages}
/>

<style>
	.no-scrollbar::-webkit-scrollbar {
		display: none;
	}
	.no-scrollbar {
		-ms-overflow-style: none;
		scrollbar-width: none;
	}

	@keyframes modalSpringIn {
		0% {
			opacity: 0;
			transform: scale(0.9) translateY(16px);
		}
		50% {
			opacity: 1;
			transform: scale(1.01) translateY(-2px);
		}
		100% {
			opacity: 1;
			transform: scale(1) translateY(0);
		}
	}

	@keyframes modalSpringOut {
		0% {
			opacity: 1;
			transform: scale(1) translateY(0);
		}
		100% {
			opacity: 0;
			transform: scale(0.92) translateY(14px);
		}
	}

	@keyframes backdropFadeIn {
		0% {
			opacity: 0;
		}
		100% {
			opacity: 1;
		}
	}

	@keyframes backdropFadeOut {
		0% {
			opacity: 1;
		}
		100% {
			opacity: 0;
		}
	}

	.modal-spring-enter {
		animation: modalSpringIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}

	.modal-spring-exit {
		animation: modalSpringOut 0.25s cubic-bezier(0.4, 0, 1, 1) forwards;
	}

	.modal-backdrop-enter {
		animation: backdropFadeIn 0.25s ease forwards;
	}

	.modal-backdrop-exit {
		animation: backdropFadeOut 0.25s ease forwards;
	}
	/* Colunas iguais que se ajustam à quantidade de botões: até 4 numa linha no desktop, 2 no celular. */
	.action-grid {
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
	}
	/* No celular (2 colunas), o último botão de uma quantidade ímpar ocupa a linha inteira. */
	@media (max-width: 639px) {
		.action-grid > :global(a:last-child:nth-child(odd)) {
			grid-column: 1 / -1;
		}
	}
</style>
