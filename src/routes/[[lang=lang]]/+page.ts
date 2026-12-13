import type { EntryGenerator, PageLoad } from './$types';
import { loadTranslations, type Language } from '$lib/i18n/dictionaries';

export const prerender = true;

// "/" (en, achado pelo crawler), "/pt/" e "/es/" são gerados como HTML estático, cada um já no seu idioma.
export const entries: EntryGenerator = () => [{ lang: 'pt' }, { lang: 'es' }];

export const load: PageLoad = async ({ params }) => {
	const lang = ((params.lang as Language | undefined) ?? 'en') as Language;
	await loadTranslations(lang);
	if (import.meta.env.SSR) {
		// Só no prerender: os componentes das seções vão para o HTML sem entrar no bundle inicial do
		// cliente (dados de load universal não são serializados para o cliente).
		const { loadSectionsForSSR } = await import('$lib/components/home/sections');
		return { lang, sections: await loadSectionsForSSR() };
	}
	return { lang, sections: null };
};
