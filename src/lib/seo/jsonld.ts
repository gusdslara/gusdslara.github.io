import { SITE, HTML_LANG, localeUrl } from '$lib/i18n/config';
import type { Language } from '$lib/i18n/dictionaries';
import { clientApps, myApps, platformApps } from '$lib/data/projects';
import { SEO } from './meta';

const OG_IMAGE = `${SITE}og-image.jpg`;

/** <script type="application/ld+json"> da home em cada idioma. Só roda no prerender. */
export function buildJsonLdTag(lang: Language): string {
	const PAGE_URL = localeUrl(lang);
	const { title: TITLE, description: DESCRIPTION } = SEO[lang];

	const person = {
		'@type': 'Person',
		'@id': `${SITE}#person`,
		name: 'Gustavo Lara',
		alternateName: ['Gustavo D. S. Lara', 'gusdslara'],
		givenName: 'Gustavo',
		familyName: 'Lara',
		jobTitle: 'Software Architect & Tech Lead',
		description: SEO.en.description,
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
			'@type': 'CreativeWork',
			name: p.name,
			...(p.link ? { url: p.link } : {}),
			...(p.description ? { description: p.description } : {}),
			creator: { '@id': `${SITE}#person` }
		}))
	];

	const jsonLd = {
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
	return `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}<\/script>`;
}
