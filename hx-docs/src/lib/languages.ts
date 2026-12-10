import languageList from '../../languages.json';

export interface DocsLanguageInfo {
	code: string;
	label: string;
	nativeLabel: string;
	dir: string;
}

/** Every language the docs site knows about. Add an entry here and a matching content/<code>/ tree. */
export const DOCS_LANGUAGES = languageList as DocsLanguageInfo[];

export const DEFAULT_LANGUAGE = 'en';

export const isDocsLanguage = (code: string | null | undefined): code is string =>
	code != null && DOCS_LANGUAGES.some(language => language.code === code);

export const getLanguageInfo = (code: string): DocsLanguageInfo | undefined =>
	DOCS_LANGUAGES.find(language => language.code === code);

/** URL prefix for a language: /en or /fr. */
export const languagePrefix = (lang: string): string => `/${lang}`;

/** Language encoded in a router pathname, or the default language. */
export const languageOfPath = (pathname: string): string => {
	const [first] = pathname.split('/').filter(Boolean);
	return isDocsLanguage(first) ? first : DEFAULT_LANGUAGE;
};

/** Page path without the language prefix, e.g. components/table. */
export const contentPathOfPath = (pathname: string): string => {
	const segments = pathname.split('/').filter(Boolean);
	const content = isDocsLanguage(segments[0]) ? segments.slice(1) : segments;
	return content.length === 0 ? 'components/overview' : content.join('/');
};
