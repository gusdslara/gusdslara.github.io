import type { ParamMatcher } from '@sveltejs/kit';

/** Idiomas com prefixo de URL. O inglês é a raiz (/) e não tem prefixo. */
export const match: ParamMatcher = (param) => param === 'pt' || param === 'es';
