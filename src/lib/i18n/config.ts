import type { Language } from './dictionaries';

export const SITE = 'https://gustavolara.pro/';
export const LANGUAGES: Language[] = ['en', 'pt', 'es'];
export const DEFAULT_LANGUAGE: Language = 'en';
export const LANG_STORAGE_KEY = 'user_language';

/** Valor de <html lang> e hreflang. */
export const HTML_LANG: Record<Language, string> = { en: 'en', pt: 'pt-BR', es: 'es' };
export const OG_LOCALE: Record<Language, string> = { en: 'en_US', pt: 'pt_BR', es: 'es_ES' };

/** Caminho da home de cada idioma: "/", "/pt/", "/es/". */
export function localePath(lang: Language): string {
	return lang === DEFAULT_LANGUAGE ? '/' : `/${lang}/`;
}

export function localeUrl(lang: Language): string {
	return SITE + localePath(lang).slice(1);
}

export function langFromPath(pathname: string): Language {
	const seg = pathname.split('/')[1];
	return seg === 'pt' || seg === 'es' ? seg : DEFAULT_LANGUAGE;
}
