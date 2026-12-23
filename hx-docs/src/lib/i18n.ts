import type {DocsTheme} from './theme';
import {DOCS_LOCALES} from '../locales';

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
	menuLabel: string;
	closeLabel: string;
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
		hawaii: 'Hawaii', bering: 'Bering Sea', sahara: 'Sahara', mars: 'Mars', m78: 'M78 Nebula',
		'chu-lacquer': 'Chu Lacquer'
	},
	themeLabel: 'Color theme',
	versionLabel: 'Documentation version',
	languageLabel: 'Documentation language',
	menuLabel: 'Menu',
	closeLabel: 'Close',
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
		hawaii: 'Hawaï', bering: 'Mer de Béring', sahara: 'Sahara', mars: 'Mars', m78: 'Nébuleuse M78',
		'chu-lacquer': 'Laque de Chu'
	},
	themeLabel: 'Thème de couleur',
	versionLabel: 'Version de la documentation',
	languageLabel: 'Langue de la documentation',
	menuLabel: 'Menu',
	closeLabel: 'Fermer',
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
		hawaii: '夏威夷', bering: '白令海', sahara: '撒哈拉', mars: '火星', m78: 'M78 星云',
		'chu-lacquer': '楚漆'
	},
	themeLabel: '颜色主题',
	versionLabel: '文档版本',
	languageLabel: '文档语言',
	menuLabel: '菜单',
	closeLabel: '关闭',
	untranslated: '此页面尚未翻译，当前显示英文。',
	demoSource: '源码',
	demoHideSource: '隐藏源码',
	demoCopy: '复制',
	demoCopied: '已复制！',
	demoLoading: '示例加载中…',
	demoMissing: id => `未找到示例 “${id}”。`
};

const lzh: DocsStrings = {
	searchTrigger: '搜寻…',
	searchPlaceholder: '搜寻文书…',
	searchEmpty: '请书关键字以搜。',
	searchNoResults: '无所获。',
	loading: '载入中…',
	previous: '前篇',
	next: '后篇',
	onThisPage: '此页所载',
	themeLabels: {
		light: '素', dark: '玄', fresh: '青',
		terminal: '终端', ink: '水墨', vaporwave: '蒸汽',
		hawaii: '夏威夷', bering: '白令海', sahara: '撒哈拉', mars: '火星', m78: 'M78星云',
		'chu-lacquer': '楚漆'
	},
	themeLabel: '主题',
	versionLabel: '文书版本',
	languageLabel: '文书语言',
	menuLabel: '篇目',
	closeLabel: '闭',
	untranslated: '此页尚未译，暂示英文。',
	demoSource: '源',
	demoHideSource: '藏源',
	demoCopy: '抄录',
	demoCopied: '已抄录',
	demoLoading: '示例载入中…',
	demoMissing: id => `未得示例「${id}」。`
};

const translations: Record<string, Partial<DocsStrings>> = {en, fr, 'zh-CN': zhCN, lzh};
for (const [code, locale] of Object.entries(DOCS_LOCALES)) {
	translations[code] = locale.docsStrings;
}

/** UI strings for a language, falling back to English for missing keys. */
export const getDocsStrings = (lang: string): DocsStrings => ({
	...en,
	...translations[lang]
});
