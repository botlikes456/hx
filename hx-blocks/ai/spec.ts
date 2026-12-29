import type {VocabularyField, VocabularyNode} from './types';

const sharedFields: VocabularyField[] = [
	{name: '$model', type: 'HxObject<object>', optional: true, description: 'Reactive model propagated to block content.'},
	{name: '$field', type: 'HxDataPath', optional: true, description: 'Field path resolved against $model.'},
	{name: '$visible', type: 'VisiblePropValue<object>', optional: true, description: 'Reactive visibility control.'},
	{name: '$change', type: 'ChangePropValue<object>', optional: true, description: 'Reactive repaint trigger.'},
	{name: '$attrs', type: 'PageContentNodeAttrs', optional: true, description: 'Pass-through DOM attributes.'},
	{name: '$style', type: 'PageContentNodeStyle', optional: true, description: 'Inline CSS merged into the root.'},
	{name: '$events', type: 'PageContentNodeEvents', optional: true, description: 'Root DOM events.'},
	{name: '$tooltip', type: 'PageContentNodeTooltip', optional: true, description: 'Tooltip on the root.'}
];

export const NODES: VocabularyNode[] = [
	{
		type: '$hx-app-header',
		description: 'Application-level top bar with brand, optional Home, custom content area and optional Sign out.',
		element: 'flex',
		fields: [
			{name: 'brandIcon', type: 'PageContentOrReactNode', optional: true, description: 'Brand icon.'},
			{name: 'brandText', type: 'PageContentOrReactNode', optional: true, description: 'Brand text.'},
			{name: 'home', type: 'HxSyntheticEventHandler<MouseEvent<HTMLSpanElement>, object>', optional: true, description: 'When provided, renders the fixed Home HxLabel entry with i18n text.'},
			{name: 'content', type: 'PageContentOrReactNode', optional: true, description: 'Custom middle area; renders an auto-expanding flex-grow spacer when absent.'},
			{name: 'signout', type: 'HxSyntheticEventHandler<MouseEvent<HTMLButtonElement>, object>', optional: true, description: 'When provided, renders the fixed Sign out HxButton entry with i18n text.'},
			{name: 'sticky', type: 'boolean', optional: true, default: true, description: 'Stick the header to the top while scrolling.'},
			{name: 'zIndex', type: 'number', optional: true, default: 100, description: 'Stacking order when sticky.'},
			...sharedFields
		],
		authoring: {
			factories: ['appHeader'],
			call: 'appHeader(options?)',
			notes: [
				'The content field is not $children; AppHeaderNode has no $children.',
				'Renders [brand] [Home] [content flexGrow 1] [Sign out] with a bottom separator.'
			],
			examples: [
				'appHeader({brandText: \'HX Admin\'})',
				'appHeader({brandText: \'HX Admin\', home: () => (void 0), content: [label(\'Orders\', {active: true})], signout: () => (void 0)})'
			]
		}
	},
	{
		type: '$hx-page-header',
		description: 'Page-level header with slash-separated breadcrumb labels, title, description and action buttons.',
		element: 'flex',
		fields: [
			{name: 'breadcrumb', type: 'readonly LabelNode[]', optional: true, description: 'HxLabel nodes separated by "/"; the last entry is rendered as the current page.'},
			{name: 'title', type: 'PageContentOrReactNode', required: true, description: 'Required page title.'},
			{name: 'description', type: 'PageContentOrReactNode', optional: true, description: 'Muted supporting text under the title row.'},
			{name: 'actions', type: 'readonly ButtonNode[]', optional: true, description: 'HxButton nodes aligned to the right of the title; wrap below on narrow widths.'},
			...sharedFields
		],
		authoring: {
			factories: ['pageHeader'],
			call: 'pageHeader(options)',
			notes: [
				'The last breadcrumb entry is forced to primary color, non-clickable, without events.',
				'The title row wraps actions below the title on narrow widths.'
			],
			examples: [
				'pageHeader({title: \'Order SO-1001\'})',
				'pageHeader({breadcrumb: [label(\'Orders\', {clickable: true}), label(\'SO-1001\')], title: \'Order SO-1001\', description: \'Detail\', actions: [button(\'Approve\', {color: \'primary\'})]})'
			]
		}
	}
];
