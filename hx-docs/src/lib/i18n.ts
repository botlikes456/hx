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
	themeLabels: {
		light: 'Light', dark: 'Dark', fresh: 'Mint',
		terminal: 'Terminal', ink: 'Ink', vaporwave: 'Vaporwave',
		hawaii: 'Hawaii', bering: 'Bering Sea', sahara: 'Sahara', mars: 'Mars', m78: 'M78 Nebula'
	},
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
	themeLabels: {
		light: 'Clair', dark: 'Sombre', fresh: 'Menthe',
		terminal: 'Terminal', ink: 'Encre', vaporwave: 'Vaporwave',
		hawaii: 'Hawaï', bering: 'Mer de Béring', sahara: 'Sahara', mars: 'Mars', m78: 'Nébuleuse M78'
	},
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

const zhCN: DocsStrings = {
	searchTrigger: '搜索…',
	searchPlaceholder: '搜索文档…',
	searchEmpty: '输入关键词开始搜索。',
	searchNoResults: '没有结果。',
	loading: '加载中…',
	previous: '上一篇',
	next: '下一篇',
	onThisPage: '本页内容',
	themeLabels: {
		light: '浅色', dark: '深色', fresh: '薄荷',
		terminal: '终端', ink: '水墨', vaporwave: '蒸汽波',
		hawaii: '夏威夷', bering: '白令海', sahara: '撒哈拉', mars: '火星', m78: 'M78 星云'
	},
	themeLabel: '颜色主题',
	versionLabel: '文档版本',
	languageLabel: '文档语言',
	untranslated: '此页面尚未翻译，当前显示英文。',
	demoSource: '源码',
	demoHideSource: '隐藏源码',
	demoCopy: '复制',
	demoCopied: '已复制！',
	demoLoading: '示例加载中…',
	demoMissing: id => `未找到示例 “${id}”。`
};

const translations: Record<string, Partial<DocsStrings>> = {en, fr, 'zh-CN': zhCN};

/** UI strings for a language, falling back to English for missing keys. */
export const getDocsStrings = (lang: string): DocsStrings => ({
	...en,
	...translations[lang]
});
