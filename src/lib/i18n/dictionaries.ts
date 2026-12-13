import { en } from './locales/en';

export type Language = 'en' | 'pt' | 'es';

// O inglês fica no bundle (é o fallback de chaves faltantes); pt e es baixam só na rota deles.
export const translations: Partial<Record<Language, any>> = { en };

const loaders: Record<Exclude<Language, 'en'>, () => Promise<any>> = {
	pt: () => import('./locales/pt').then((m) => m.pt),
	es: () => import('./locales/es').then((m) => m.es)
};

export async function loadTranslations(lang: Language): Promise<void> {
	if (lang !== 'en' && !translations[lang]) translations[lang] = await loaders[lang]();
}
