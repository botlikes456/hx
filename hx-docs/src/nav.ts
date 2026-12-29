// Site navigation. The structure is shared by every language; area and group
// labels are translated, while page titles come from each language's page.json.
import {DOCS_LOCALES} from './locales';

export interface NavGroup {
	label: string;
	slugs: string[];
}

export interface NavArea {
	area: string;
	label: string;
	groups: NavGroup[];
}

const BASE_AREAS: NavArea[] = [
	{
		area: 'concepts', label: 'Concepts', groups: [
			{label: 'Concepts', slugs: ['overview', 'model-binding', 'limitations', 'comparison', 'applications']}
		]
	},
	{
		area: 'data', label: '@hxbl/data', groups: [
			{label: '@hxbl/data', slugs: ['overview', 'core-concepts', 'reactive-api', 'path-utilities', 'event-emitter', 'advanced']}
		]
	},
	{
		area: 'components', label: '@hxbl/components', groups: [
			{label: 'Overview', slugs: ['overview', 'i18n']},
			{label: 'Patterns', slugs: ['common', 'design']},
			{label: 'Styling', slugs: ['styling', 'theming', 'data-attributes']},
			{label: 'Form', slugs: ['button', 'input', 'format-input', 'textarea', 'checkbox', 'radio', 'mcheckbox', 'mradio', 'select', 'mselect', 'date-time-picker', 'upload', 'table', 'actions', 'button-bar', 'with-check', 'with-label']},
			{label: 'Layout', slugs: ['box', 'flex', 'grid', 'separator', 'penetrable-basic']},
			{label: 'Display', slugs: ['badge', 'label', 'options-label', 'callout', 'icons']},
			{label: 'Overlay', slugs: ['overlay', 'alert', 'toast', 'popup']},
			{label: 'Structure', slugs: ['tabs', 'panel', 'pagination']},
			{label: 'Ecosystem', slugs: ['tooltip']},
			{label: 'Development', slugs: ['hooks', 'utilities']}
		]
	},
	{
		area: 'page', label: '@hxbl/page', groups: [
			{label: 'Overview', slugs: ['overview', 'concepts', 'complete-sample']},
			{label: 'Layout', slugs: ['layout']},
			{label: 'Display', slugs: ['display']},
			{label: 'Form', slugs: ['form-inputs', 'form-options']},
			{label: 'Structure', slugs: ['actions-structure', 'customized']},
			{label: 'Overlay', slugs: ['overlays']},
			{label: 'Development', slugs: ['escape-hatch', 'runtime', 'ai-vocabulary']}
		]
	},
	{
		area: 'blog', label: 'Blog', groups: [
			{label: 'Blog', slugs: ['overview', 'what-if-data-were-the-state-pages-were-a-dsl-ai-oriented']}
		]
	},
	{
		area: 'changelog', label: 'Changelog', groups: [
			{label: 'Releases', slugs: ['overview']}
		]
	}
];

interface NavTranslations {
	areas: Record<string, string>;
	groups: Record<string, string>;
}

const NAV_TRANSLATIONS: Record<string, NavTranslations> = {
	en: {
		areas: {concepts: 'Concepts', data: '@hxbl/data', page: '@hxbl/page', components: '@hxbl/components', blog: 'Blog', changelog: 'Changelog'},
		groups: {
			Concepts: 'Concepts',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Overview',
			Patterns: 'Patterns',
			Styling: 'Styling',
			Form: 'Form',
			Layout: 'Layout',
			Display: 'Display',
			Overlay: 'Overlay',
			Structure: 'Structure',
			Ecosystem: 'Ecosystem',
			Development: 'Development',
			Blog: 'Blog',
			Releases: 'Releases'
		}
	},
	fr: {
		areas: {concepts: 'Concepts', data: '@hxbl/data', page: '@hxbl/page', components: '@hxbl/components', blog: 'Blog', changelog: 'Journal des modifications'},
		groups: {
			Concepts: 'Concepts',
			'@hxbl/data': '@hxbl/data',
			Overview: "Vue d'ensemble",
			Patterns: 'Patrons',
			Styling: 'Styles',
			Form: 'Formulaires',
			Layout: 'Mise en page',
			Display: 'Affichage',
			Overlay: 'Superpositions',
			Structure: 'Structure',
			Ecosystem: 'Écosystème',
			Development: 'Développement',
			Blog: 'Blog',
			Releases: 'Versions'
		}
	},
	'zh-CN': {
		areas: {concepts: '概念', data: '@hxbl/data', page: '@hxbl/page', components: '@hxbl/components', blog: '博客', changelog: '更新日志'},
		groups: {
			Concepts: '概念',
			'@hxbl/data': '@hxbl/data',
			Overview: '概览',
			Patterns: '模式',
			Styling: '样式',
			Form: '表单',
			Layout: '布局',
			Display: '展示',
			Overlay: '浮层',
			Structure: '结构',
			Ecosystem: '生态',
			Development: '开发',
			Blog: '博客',
			Releases: '版本'
		}
	},
	lzh: {
		areas: {concepts: '义理', data: '@hxbl/data', page: '@hxbl/page', components: '@hxbl/components', blog: '文集', changelog: '更定录'},
		groups: {
			Concepts: '义理',
			'@hxbl/data': '@hxbl/data',
			Overview: '总览',
			Patterns: '法式',
			Styling: '文饰',
			Form: '文牍',
			Layout: '布陈',
			Display: '陈列',
			Overlay: '浮幕',
			Structure: '结构',
			Ecosystem: '旁通',
			Development: '营造',
			Blog: '文集',
			Releases: '版本'
		}
	}
};

for (const [code, locale] of Object.entries(DOCS_LOCALES)) {
	NAV_TRANSLATIONS[code] = locale.nav;
}

/** Navigation for a language, falling back to the English labels for missing entries. */
export const getNavAreas = (lang: string): NavArea[] => {
	const translations = NAV_TRANSLATIONS[lang] ?? NAV_TRANSLATIONS.en;
	return BASE_AREAS.map(area => ({
		area: area.area,
		label: translations.areas[area.area] ?? area.label,
		groups: area.groups.map(group => ({
			label: translations.groups[group.label] ?? group.label,
			slugs: group.slugs
		}))
	}));
};
