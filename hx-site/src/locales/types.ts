import type {SiteStrings} from '../i18n';

export interface SiteLocale {
	siteStrings: SiteStrings;
	documentTitle: string;
	componentDefaults: {
		HxCommon: Record<string, string>;
	};
}
