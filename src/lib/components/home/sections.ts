/** Seções abaixo da dobra: cada uma vira um chunk próprio, carregado pela <Island>. */
export const sectionLoaders = {
	about: () => import('./HomeAbout.svelte'),
	education: () => import('./HomeEducation.svelte'),
	showcases: () => import('./HomeShowcases.svelte'),
	platforms: () => import('./HomePlatforms.svelte'),
	contact: () => import('./HomeContact.svelte')
};

export type SectionKey = keyof typeof sectionLoaders;

/** Só no servidor: os componentes para o HTML pré-renderizado. */
export async function loadSectionsForSSR() {
	const keys = Object.keys(sectionLoaders) as SectionKey[];
	const mods = await Promise.all(keys.map((k) => sectionLoaders[k]()));
	return Object.fromEntries(keys.map((k, i) => [k, mods[i].default])) as Record<SectionKey, any>;
}
