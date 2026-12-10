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

/** Language explicitly encoded in a router pathname, if any. */
export const languageFromPath = (pathname: string): string | undefined => {
	const [first] = pathname.split('/').filter(Boolean);
	return isDocsLanguage(first) ? first : (void 0);
};

/** Language encoded in a router pathname, or the default language. */
export const languageOfPath = (pathname: string): string => languageFromPath(pathname) ?? DEFAULT_LANGUAGE;

export const DOCS_LANGUAGE_KEY = 'hx-docs-language';

/** Pick the first supported language from a browser preference list. */
export const matchLanguage = (preferred: string[]): string => {
	for (const candidate of preferred) {
		const normalized = candidate.trim().toLowerCase();
		if (normalized === '') {
			continue;
		}
		const exact = DOCS_LANGUAGES.find(language => language.code.toLowerCase() === normalized);
		if (exact != null) {
			return exact.code;
		}
		const base = normalized.split(/[-_]/)[0];
		const baseMatch = DOCS_LANGUAGES.find(language => language.code.toLowerCase() === base);
		if (baseMatch != null) {
			return baseMatch.code;
		}
		// Regional and script variants fall back to the available regional pack:
		// zh, zh-TW, zh-HK and zh-Hant all resolve to zh-CN while it is the only
		// Chinese translation. An exact zh-TW entry would take precedence above.
		const prefixMatch = DOCS_LANGUAGES.find(language => language.code.toLowerCase().startsWith(`${base}-`));
		if (prefixMatch != null) {
			return prefixMatch.code;
		}
	}
	return DEFAULT_LANGUAGE;
};

/** Stored language choice, then browser preferences, then English. */
export const detectLanguage = (): string => {
	try {
		const stored = localStorage.getItem(DOCS_LANGUAGE_KEY);
		if (isDocsLanguage(stored)) {
			return stored;
		}
	} catch {
		/* storage can be unavailable in restricted browser modes */
	}
	const preferred = navigator.languages?.length ? [...navigator.languages] : [navigator.language];
	return matchLanguage(preferred);
};

/** Remember an explicit language choice from the header selector. */
export const storeLanguage = (lang: string): void => {
	if (!isDocsLanguage(lang)) {
		return;
	}
	try {
		localStorage.setItem(DOCS_LANGUAGE_KEY, lang);
	} catch {
		/* storage can be unavailable in restricted browser modes */
	}
};

/** Page path without the language prefix, e.g. components/table. */
export const contentPathOfPath = (pathname: string): string => {
	const segments = pathname.split('/').filter(Boolean);
	const content = isDocsLanguage(segments[0]) ? segments.slice(1) : segments;
	return content.length === 0 ? 'components/overview' : content.join('/');
};
