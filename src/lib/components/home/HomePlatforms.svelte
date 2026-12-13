<script lang="ts">
	import AnimatedSection from '$lib/components/utils/AnimatedSection.svelte';
	import { staggerContainer } from '$lib/utils/animations';
	import ShowcasePlatformItem from './ShowcasePlatformItem.svelte';
	import { t } from '$lib/i18n';
	// OCULTO até o lançamento do WhatsCenter (não revelar ainda). Para reativar, descomente.
	// import { platformApps } from '$lib/data/projects';
	// import { navigateToSection, projectSlug } from '$lib/utils/navigation';

	// const whatscenter = platformApps.find((app) => app.name === 'WhatsCenter')!;
	// const whatscenterSlug = projectSlug(whatscenter.name);
</script>

<AnimatedSection
	customVariant={staggerContainer}
	delay={0.1}
	className="home-platforms relative z-20 pt-6 pb-8 md:pt-8 md:pb-16 px-4 md:px-8 lg:px-12 bg-white"
>
	<div class="max-w-7xl mx-auto flex flex-col gap-6 md:gap-8">
		<ShowcasePlatformItem
			href="https://games.unrender.pro"
			title="Unrender Games"
			description={$t('home.platforms.unrenderDesc')}
			buttonText={$t('home.platforms.unrenderBtn')}
			imgSrc="/assets/img/illustrations/unrender.png"
			imgAlt="Unrender Games Illustration"
			gradientClass="bg-gradient-to-br from-purple-50 to-pink-50"
			isOpenSource={false}
			technologies={['Unity', 'ThreeJS', 'Blender', 'PixiJS']}
		/>

<!-- OCULTO até o lançamento do WhatsCenter (não revelar ainda). Para reativar, descomente.
		<ShowcasePlatformItem
			href="?project={whatscenterSlug}#platforms"
			onClick={() => navigateToSection('platforms', whatscenterSlug)}
			title={whatscenter.name}
			icon={whatscenter.icon}
			badge={$t('common.modal.playStoreSoon')}
			description={$t('home.platforms.whatscenterDesc')}
			buttonText={$t('home.platforms.whatscenterBtn')}
			phoneImages={[
				'/assets/img/apps/whatscenter-mobile-disparos.webp',
				'/assets/img/apps/whatscenter-mobile-automacao.webp'
			]}
			gradientClass="bg-gradient-to-br from-emerald-50 to-teal-50"
			technologies={whatscenter.technologies}
		/>
		-->
	</div>
</AnimatedSection>
