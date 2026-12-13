import { writable, derived } from 'svelte/store';
import { translations, type Language } from './dictionaries';

// O idioma vem da URL ("/", "/pt/", "/es/"): cada rota é pré-renderizada no seu idioma e a
// página define o store antes de renderizar. A escolha automática pelo idioma do navegador
// acontece antes da pintura, no script inline do app.html, então não há troca EN -> PT na tela.
export const locale = writable<Language>('en');

// Function to resolve nested keys like "home.about.title"
function resolvePath(obj: any, path: string): any {
    const keys = path.split('.');
    let current = obj;
    for (const key of keys) {
        if (current === undefined || current === null) return null;
        current = current[key];
    }
    return current;
}

// Derived store to get the translation function
export const t = derived(locale, ($locale) => {
    return (key: string, vars?: Record<string, any> & { default?: any }) => {
        const dict = translations[$locale] || translations['en'];
        let value = resolvePath(dict, key);
        
        if (value === null || value === undefined) {
            // Fallback to English if translation is missing
            value = resolvePath(translations['en'], key);
        }

        if (value === null || value === undefined) {
            return vars?.default !== undefined ? vars.default : key;
        }

        // Handle simple variable interpolation (e.g., {name})
        if (typeof value === 'string' && vars) {
            let text = value;
            for (const [k, v] of Object.entries(vars)) {
                if (k !== 'default') {
                    text = text.replace(new RegExp(`{${k}}`, 'g'), String(v));
                }
            }
            return text;
        }
        
        return value;
    };
});
