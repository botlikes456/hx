import type {DocsTheme} from './theme';

export interface DocsStrings {
	searchTrigger: string;
	searchPlaceholder: string;
	searchEmpty: string;
	searchNoResults: string;
	loading: string;
	previous: string;
	next: string;
	onThisPage: string;
	themeLabels: Record<DocsTheme, string>;
	themeLabel: string;
	versionLabel: string;
	languageLabel: string;
	untranslated: string;
	demoSource: string;
	demoHideSource: string;
	demoCopy: string;
	demoCopied: string;
	demoLoading: string;
	demoMissing: (id: string) => string;
}

const en: DocsStrings = {
	searchTrigger: 'Search…',
	searchPlaceholder: 'Search the docs…',
	searchEmpty: 'Type to search the docs.',
	searchNoResults: 'No results.',
	loading: 'Loading…',
	previous: 'Previous',
	next: 'Next',
	onThisPage: 'On this page',
	themeLabels: {light: 'Light', dark: 'Dark', fresh: 'Mint'},
	themeLabel: 'Color theme',
	versionLabel: 'Documentation version',
	languageLabel: 'Documentation language',
	untranslated: 'This page is not translated yet; showing English.',
	demoSource: 'Source',
	demoHideSource: 'Hide source',
	demoCopy: 'Copy',
	demoCopied: 'Copied!',
	demoLoading: 'Loading demo…',
	demoMissing: id => `Demo "${id}" not found.`
};

const fr: DocsStrings = {
	searchTrigger: 'Rechercher…',
	searchPlaceholder: 'Rechercher dans la documentation…',
	searchEmpty: 'Saisissez votre recherche.',
	searchNoResults: 'Aucun résultat.',
	loading: 'Chargement…',
	previous: 'Précédent',
	next: 'Suivant',
	onThisPage: 'Sur cette page',
	themeLabels: {light: 'Clair', dark: 'Sombre', fresh: 'Menthe'},
	themeLabel: 'Thème de couleur',
	versionLabel: 'Version de la documentation',
	languageLabel: 'Langue de la documentation',
	untranslated: "Cette page n'est pas encore traduite ; affichage en anglais.",
	demoSource: 'Source',
	demoHideSource: 'Masquer la source',
	demoCopy: 'Copier',
	demoCopied: 'Copié !',
	demoLoading: 'Chargement de la démo…',
	demoMissing: id => `Démo « ${id} » introuvable.`
};

const translations: Record<string, Partial<DocsStrings>> = {en, fr};

/** UI strings for a language, falling back to English for missing keys. */
export const getDocsStrings = (lang: string): DocsStrings => ({
	...en,
	...translations[lang]
});
