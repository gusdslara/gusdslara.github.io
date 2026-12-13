import type { Handle } from '@sveltejs/kit';
import { langFromPath, HTML_LANG } from '$lib/i18n/config';

// Escreve o <html lang> certo em cada página pré-renderizada (en, pt-BR, es).
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', HTML_LANG[langFromPath(event.url.pathname)])
	});
