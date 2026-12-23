import type {DocsStrings} from '../lib/i18n';

export interface NavLocale {
	areas: Record<string, string>;
	groups: Record<string, string>;
}

export interface ComponentDefaultsLocale {
	HxCommon: Record<string, string>;
	[key: string]: Record<string, string>;
}

export interface DocsLocale {
	docsStrings: DocsStrings;
	nav: NavLocale;
	componentDefaults: ComponentDefaultsLocale;
}
