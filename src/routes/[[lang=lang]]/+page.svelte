<script lang="ts">
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import HomeTop from '$lib/components/home/HomeTop.svelte';
	import HomeAbout from '$lib/components/home/HomeAbout.svelte';
	import HomeEducation from '$lib/components/home/HomeEducation.svelte';
	import HomeShowcases from '$lib/components/home/HomeShowcases.svelte';
	import HomePlatforms from '$lib/components/home/HomePlatforms.svelte';
	import HomeContact from '$lib/components/home/HomeContact.svelte';
	import Footer from '$lib/components/common/Footer.svelte';
	import { locale } from '$lib/i18n';
	import { SITE, LANGUAGES, HTML_LANG, OG_LOCALE, localeUrl } from '$lib/i18n/config';
	import type { Language } from '$lib/i18n/dictionaries';
	import { clientApps, myApps, platformApps } from '$lib/data/projects';
	import type { PageData } from './$types';

	export let data: PageData;

	// Define o idioma antes de renderizar os filhos: o HTML pré-renderizado já sai no idioma da URL
	// e a hidratação não troca nada na tela.
	locale.set(data.lang);
	$: locale.set(data.lang);
	// Na troca de idioma pelo seletor (navegação no cliente), o <html lang> acompanha.
	$: if (typeof document !== 'undefined') document.documentElement.lang = HTML_LANG[data.lang];

	const SEO: Record<Language, { title: string; description: string; ogAlt: string }> = {
		en: {
			title: 'Gustavo Lara | Software Architect & Tech Lead (Brazil)',
			description:
				'Gustavo Lara is a Brazilian Software Architect & Tech Lead with 8+ years of experience in legacy modernization, distributed systems, microservices (Go, Java) and applied AI. Portfolio, projects and contact.',
			ogAlt: 'Gustavo Lara — Software Architect & Tech Lead'
		},
		pt: {
			title: 'Gustavo Lara | Arquiteto de Software & Tech Lead (Brasil)',
			description:
				'Gustavo Lara é Arquiteto de Software e Tech Lead em Cuiabá (MT), com mais de 8 anos em modernização de legado, sistemas distribuídos, microsserviços (Go, Java) e IA aplicada. Portfólio, projetos e contato.',
			ogAlt: 'Gustavo Lara — Arquiteto de Software & Tech Lead'
		},
		es: {
			title: 'Gustavo Lara | Arquitecto de Software & Tech Lead (Brasil)',
			description:
				'Gustavo Lara es Arquitecto de Software y Tech Lead brasileño con más de 8 años en modernización de sistemas legados, sistemas distribuidos, microservicios (Go, Java) e IA aplicada. Portafolio, proyectos y contacto.',
			ogAlt: 'Gustavo Lara — Arquitecto de Software & Tech Lead'
		}
	};

	$: lang = data.lang;
	$: PAGE_URL = localeUrl(lang);
	$: ({ title: TITLE, description: DESCRIPTION, ogAlt: OG_ALT } = SEO[lang]);
	const OG_IMAGE = `${SITE}og-image.jpg`;

	$: person = {
		'@type': 'Person',
		'@id': `${SITE}#person`,
		name: 'Gustavo Lara',
		alternateName: ['Gustavo D. S. Lara', 'gusdslara'],
		givenName: 'Gustavo',
		familyName: 'Lara',
		jobTitle: 'Software Architect & Tech Lead',
		description: DESCRIPTION,
		url: SITE,
		image: `${SITE}assets/img/avatar/gustavodslara.webp`,
		email: 'mailto:gustavodslara@gmail.com',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Cuiabá',
			addressRegion: 'MT',
			addressCountry: 'BR'
		},
		nationality: { '@type': 'Country', name: 'Brazil' },
		knowsLanguage: ['pt-BR', 'en', 'es'],
		sameAs: ['https://github.com/gusdslara', 'https://www.linkedin.com/in/gustavodslara/'],
		alumniOf: {
			'@type': 'CollegeOrUniversity',
			name: 'Instituto Federal de Mato Grosso (IFMT)',
			sameAs: 'https://ifmt.edu.br/'
		},
		hasOccupation: {
			'@type': 'Occupation',
			name: 'Software Architect',
			occupationLocation: { '@type': 'Country', name: 'Brazil' },
			skills:
				'Software architecture, technical leadership, legacy modernization, distributed systems, microservices, applied AI, native interoperability'
		},
		knowsAbout: [
			'Software Architecture', 'Technical Leadership', 'Legacy Modernization', 'Distributed Systems',
			'Microservices', 'Applied AI', 'LLM orchestration', 'System Design', 'IoT', 'Game Development',
			'Go', 'Java', 'Kotlin', 'Python', 'Rust', 'TypeScript', 'Angular', 'SvelteKit', 'Tauri', 'Android', 'Wear OS'
		],
		subjectOf: { '@type': 'DigitalDocument', name: 'Curriculum Vitae (PT-BR)', url: `${SITE}cv-gusdsl-ptbr.pdf` }
	};

	const abs = (u: string) => (u.startsWith('http') ? u : SITE + u.replace(/^\//, ''));
	const works = [
		...clientApps.map((p) => ({
			'@type': 'CreativeWork',
			name: p.name,
			...(p.link ? { url: p.link } : {}),
			...(p.image ? { image: abs(p.image) } : {}),
			...(p.year && /^\d{4}/.test(String(p.year)) ? { dateCreated: String(p.year).slice(0, 4) } : {}),
			contributor: { '@id': `${SITE}#person` }
		})),
		...[...platformApps, ...myApps].map((p: any) => ({
			'@type': 'SoftwareApplication',
			name: p.name,
			...(p.link ? { url: p.link } : {}),
			...(p.description ? { description: p.description } : {}),
			author: { '@id': `${SITE}#person` }
		}))
	];

	$: jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'ProfilePage',
				'@id': `${PAGE_URL}#page`,
				url: PAGE_URL,
				name: TITLE,
				description: DESCRIPTION,
				inLanguage: HTML_LANG[lang],
				dateModified: '2026-12-13',
				primaryImageOfPage: OG_IMAGE,
				mainEntity: { '@id': `${SITE}#person` },
				isPartOf: { '@id': `${SITE}#website` }
			},
			{
				'@type': 'WebSite',
				'@id': `${SITE}#website`,
				url: SITE,
				name: 'Gustavo Lara',
				inLanguage: ['en', 'pt-BR', 'es'],
				publisher: { '@id': `${SITE}#person` }
			},
			person,
			{
				'@type': 'ItemList',
				'@id': `${SITE}#portfolio`,
				name: 'Gustavo Lara — Portfolio projects',
				itemListElement: works.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item }))
			}
		]
	};
	// escapa "<" para não fechar o <script> se algum texto contiver "</"
	$: jsonLdTag = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}<\/script>`;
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

	{@html jsonLdTag}
</svelte:head>

<Navbar />

<main class="flex-1 w-full">
	<div class="h-20 md:h-24"></div>

	{#key $locale}
		<HomeTop />

		<div class="h-12 md:h-16"></div>
		<HomeAbout />

		<div class="h-12 md:h-20"></div>
		<HomeEducation />

		<div class="h-12 md:h-20"></div>
		<HomeShowcases />

		<HomePlatforms />

		<div class="h-12 md:h-20"></div>
		<HomeContact />
	{/key}

	<Footer />
</main>
