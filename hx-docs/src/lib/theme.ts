import {HxThemeContext} from '@hxbl/components';

export type DocsTheme = 'light' | 'dark' | 'fresh';

const STORAGE_KEY = 'hx-docs-theme';

const isDocsTheme = (value: string | null): value is DocsTheme => value === 'light' || value === 'dark' || value === 'fresh';

export const getStoredTheme = (): DocsTheme => {
	const stored = localStorage.getItem(STORAGE_KEY);
	return isDocsTheme(stored) ? stored : 'light';
};

/**
 * Applies a theme to both halves of the page:
 * - `data-docs-theme` on <html> drives the site chrome tokens in site.css
 * - `HxThemeContext.switchTo` rethemes every hx component, portals included
 */
export const applyTheme = (theme: DocsTheme) => {
	document.documentElement.setAttribute('data-docs-theme', theme);
	HxThemeContext.switchTo(theme);
	localStorage.setItem(STORAGE_KEY, theme);
};
