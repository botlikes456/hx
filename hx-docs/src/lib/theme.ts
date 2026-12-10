import {HxThemeContext} from '@hxbl/components';

export type DocsTheme =
	| 'light' | 'dark' | 'fresh'
	| 'terminal' | 'ink' | 'vaporwave'
	| 'hawaii' | 'bering' | 'sahara' | 'mars' | 'm78'
	| 'chu-lacquer';

export type DocsThemeMode = 'light' | 'dark';
export type DocsHxTheme = 'light' | 'dark' | 'fresh';

interface DocsThemeDefinition {
	mode: DocsThemeMode;
	/** Component theme used by the hx components embedded in the docs. */
	hxTheme: DocsHxTheme;
}

const THEME_DEFINITIONS: Record<DocsTheme, DocsThemeDefinition> = {
	light: {mode: 'light', hxTheme: 'light'},
	dark: {mode: 'dark', hxTheme: 'dark'},
	fresh: {mode: 'light', hxTheme: 'fresh'},
	terminal: {mode: 'dark', hxTheme: 'dark'},
	ink: {mode: 'light', hxTheme: 'light'},
	vaporwave: {mode: 'dark', hxTheme: 'dark'},
	hawaii: {mode: 'light', hxTheme: 'light'},
	bering: {mode: 'dark', hxTheme: 'dark'},
	sahara: {mode: 'light', hxTheme: 'light'},
	mars: {mode: 'dark', hxTheme: 'dark'},
	m78: {mode: 'dark', hxTheme: 'dark'},
	'chu-lacquer': {mode: 'dark', hxTheme: 'dark'}
};

/** The Chu lacquer theme is reserved for the Literary Chinese page tree. */
export const CHU_THEME: DocsTheme = 'chu-lacquer';
export const CHU_LANGUAGE = 'lzh';

export const DOCS_THEME_GROUPS = [
	{key: 'chu', themes: ['chu-lacquer']},
	{key: 'featured', themes: ['terminal', 'ink', 'vaporwave']},
	{key: 'standard', themes: ['light', 'dark', 'fresh']},
	{key: 'scenes', themes: ['hawaii', 'bering', 'sahara', 'mars', 'm78']}
] as const satisfies ReadonlyArray<{key: string; themes: readonly DocsTheme[]}>;

export const DOCS_THEMES: DocsTheme[] = DOCS_THEME_GROUPS.flatMap(group => [...group.themes]);

const STORAGE_KEY = 'hx-docs-theme';
const DEFAULT_THEME: DocsTheme = 'light';

export const isDocsTheme = (value: string | null): value is DocsTheme =>
	value != null && (DOCS_THEMES as string[]).includes(value);

export const isThemeAllowed = (theme: DocsTheme, lang: string): boolean =>
	theme !== CHU_THEME || lang === CHU_LANGUAGE;

export const themesForLanguage = (lang: string): DocsTheme[] =>
	DOCS_THEMES.filter(theme => isThemeAllowed(theme, lang));

export const themeForLanguage = (theme: DocsTheme, lang: string): DocsTheme =>
	isThemeAllowed(theme, lang) ? theme : DEFAULT_THEME;

export const getStoredTheme = (): DocsTheme => {
	const stored = localStorage.getItem(STORAGE_KEY);
	return isDocsTheme(stored) ? stored : DEFAULT_THEME;
};

/**
 * Applies a theme to both halves of the page:
 * - `data-docs-theme` drives the site chrome tokens in site.css
 * - `data-docs-mode` picks the light/dark shiki and native-control variants
 * - `HxThemeContext.switchTo` rethemes every hx component, portals included
 */
export const applyTheme = (theme: DocsTheme) => {
	const definition = THEME_DEFINITIONS[theme] ?? THEME_DEFINITIONS[DEFAULT_THEME];
	document.documentElement.setAttribute('data-docs-theme', theme);
	document.documentElement.setAttribute('data-docs-mode', definition.mode);
	HxThemeContext.switchTo(definition.hxTheme);
	localStorage.setItem(STORAGE_KEY, theme);
};
