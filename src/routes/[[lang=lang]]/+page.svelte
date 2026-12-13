<script lang="ts">
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import HomeTop from '$lib/components/home/HomeTop.svelte';
	import Island from '$lib/components/utils/Island.svelte';
	import { sectionLoaders } from '$lib/components/home/sections';
	import { SEO } from '$lib/seo/meta';
	import Footer from '$lib/components/common/Footer.svelte';
	import { locale } from '$lib/i18n';
	import { SITE, LANGUAGES, HTML_LANG, OG_LOCALE, localeUrl } from '$lib/i18n/config';
	import type { Language } from '$lib/i18n/dictionaries';
	import type { PageData } from './$types';

	export let data: PageData;

	// Define o idioma antes de renderizar os filhos: o HTML pré-renderizado já sai no idioma da URL
	// e a hidratação não troca nada na tela.
	locale.set(data.lang);
	$: locale.set(data.lang);
	// Na troca de idioma pelo seletor (navegação no cliente), o <html lang> acompanha.
	$: if (typeof document !== 'undefined') document.documentElement.lang = HTML_LANG[data.lang];

	$: lang = data.lang;
	$: PAGE_URL = localeUrl(lang);
	$: ({ title: TITLE, description: DESCRIPTION, ogAlt: OG_ALT } = SEO[lang]);
	const OG_IMAGE = `${SITE}og-image.jpg`;

</script>

<svelte:head>
	<title>{TITLE}</title>
	<meta name="description" content={DESCRIPTION} />
	<link rel="canonical" href={PAGE_URL} />
	{#each LANGUAGES as l}
		<link rel="alternate" hreflang={HTML_LANG[l]} href={localeUrl(l)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={SITE} />
	<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />

	<meta property="og:type" content="profile" />
	<meta property="profile:first_name" content="Gustavo" />
	<meta property="profile:last_name" content="Lara" />
	<meta property="og:site_name" content="Gustavo Lara" />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:url" content={PAGE_URL} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={OG_ALT} />
	<meta property="og:locale" content={OG_LOCALE[lang]} />
	{#each LANGUAGES.filter((l) => l !== lang) as l}
		<meta property="og:locale:alternate" content={OG_LOCALE[l]} />
	{/each}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={OG_IMAGE} />

	<meta name="geo.region" content="BR-MT" />
	<meta name="geo.placename" content="Cuiabá, Mato Grosso, Brazil" />

	<!-- JSON-LD: injetado pelo hooks.server.ts, fora do Svelte (a hidratação não pode removê-lo). -->
</svelte:head>

<Navbar />

<main class="flex-1 w-full">
	<div class="h-20 md:h-24"></div>

	{#key $locale}
		<HomeTop />

		<!-- Abaixo da dobra: HTML completo no prerender, JS sob demanda (ver Island.svelte). -->
		<div class="h-12 md:h-16"></div>
		<Island ssr={data.sections?.about} load={sectionLoaders.about} />

		<div class="h-12 md:h-20"></div>
		<Island ssr={data.sections?.education} load={sectionLoaders.education} />

		<div class="h-12 md:h-20"></div>
		<Island ssr={data.sections?.showcases} load={sectionLoaders.showcases} />

		<Island ssr={data.sections?.platforms} load={sectionLoaders.platforms} />

		<div class="h-12 md:h-20"></div>
		<Island ssr={data.sections?.contact} load={sectionLoaders.contact} />
	{/key}

	<Footer />
</main>
