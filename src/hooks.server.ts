import type { Handle } from '@sveltejs/kit';
import { langFromPath, localePath, HTML_LANG } from '$lib/i18n/config';
import { buildJsonLdTag } from '$lib/seo/jsonld';

// Em cada página pré-renderizada: <html lang> certo (en, pt-BR, es) e, nas homes de cada idioma, o
// JSON-LD. Ele entra aqui, fora da árvore do Svelte, para a hidratação nunca removê-lo do <head>.
export const handle: Handle = ({ event, resolve }) => {
	const lang = langFromPath(event.url.pathname);
	const isHome = event.url.pathname === localePath(lang);
	return resolve(event, {
		transformPageChunk: ({ html }) => {
			html = html.replace('%lang%', HTML_LANG[lang]);
			return isHome ? html.replace('</head>', `${buildJsonLdTag(lang)}\n</head>`) : html;
		}
	});
};
