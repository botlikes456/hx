// Site navigation. Mirrors the repository layout: concepts for the cross-cutting
// reactive-data story, data/ mirrors @hxbl/data, components/ mirrors hx-components,
// changelog/ collects release notes for both packages.
// Labels fall back to each page's page.json title when not given here.
export interface NavGroup {
	label: string;
	slugs: string[];
}

export interface NavArea {
	area: string;
	label: string;
	groups: NavGroup[];
}

export const navAreas: NavArea[] = [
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
			{label: 'Form', slugs: ['button', 'input', 'format-input', 'textarea', 'checkbox', 'radio', 'mcheckbox', 'mradio', 'select', 'mselect', 'date-time-picker', 'upload', 'table', 'actions', 'button-bar', 'with-check']},
			{label: 'Layout', slugs: ['box', 'flex', 'grid', 'separator', 'penetrable-basic']},
			{label: 'Display', slugs: ['badge', 'label', 'options-label', 'callout', 'icons']},
			{label: 'Overlay', slugs: ['overlay', 'alert', 'toast', 'popup']},
			{label: 'Structure', slugs: ['tabs', 'panel', 'pagination']},
			{label: 'Ecosystem', slugs: ['tooltip']},
			{label: 'Development', slugs: ['hooks', 'utilities']}
		]
	},
	{
		area: 'changelog', label: 'Changelog', groups: [
			{label: 'Releases', slugs: ['overview']}
		]
	}
];
