import type { Language } from '$lib/i18n/dictionaries';

export const SEO: Record<Language, { title: string; description: string; ogAlt: string }> = {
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

