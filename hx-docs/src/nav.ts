// Site navigation. Mirrors the repository layout: guide pages for cross-cutting
// concepts, components/ mirrors hx-components, data/ mirrors @hxbl/data.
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
		area: 'guide', label: 'Guide', groups: [
			{label: 'Introduction', slugs: ['overview']},
			{label: 'Concepts', slugs: ['common', 'design', 'data-attributes', 'options-label']},
			{label: 'Features', slugs: ['i18n', 'theming', 'icons']},
			{label: 'Development', slugs: ['hooks', 'utilities']}
		]
	},
	{
		area: 'components', label: 'Components', groups: [
			{label: 'Overview', slugs: ['overview']},
			{label: 'Form', slugs: ['button', 'input', 'format-input', 'textarea', 'checkbox', 'radio', 'm-checkbox', 'm-radio', 'select', 'm-select', 'datetime-picker', 'upload', 'actions', 'button-bar']},
			{label: 'Layout', slugs: ['box', 'flex', 'grid', 'separator', 'penetrable-basic']},
			{label: 'Display', slugs: ['badge', 'label', 'callout', 'table']},
			{label: 'Overlay', slugs: ['overlay', 'alert', 'toast', 'popup']},
			{label: 'Structure', slugs: ['tabs', 'panel', 'pagination']},
			{label: 'Validation', slugs: ['with-check']},
			{label: 'Ecosystem', slugs: ['tooltip']}
		]
	},
	{
		area: 'data', label: '@hxbl/data', groups: [
			{label: '@hxbl/data', slugs: ['overview', 'core-concepts', 'reactive-api', 'path-utilities', 'event-emitter', 'advanced']}
		]
	}
];

export const navEntries = navAreas.flatMap(area => area.groups.map(group => ({area: area.area, group: group.label, slugs: group.slugs})));
