import type { EntryGenerator, PageLoad } from './$types';
import { loadTranslations, type Language } from '$lib/i18n/dictionaries';

export const prerender = true;

// "/" (en, achado pelo crawler), "/pt/" e "/es/" são gerados como HTML estático, cada um já no seu idioma.
export const entries: EntryGenerator = () => [{ lang: 'pt' }, { lang: 'es' }];

export const load: PageLoad = async ({ params }) => {
	const lang = ((params.lang as Language | undefined) ?? 'en') as Language;
	await loadTranslations(lang);
	return { lang };
};
