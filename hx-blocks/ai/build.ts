import type {
	AiAssets,
	ApiAsset,
	PageExamplesAsset,
	PatternAsset,
	ReferenceAsset,
	VocabularyAsset
} from './types';
import {NODES} from './spec';

const EXAMPLE = `import {page, label, button} from '@hxbl/page';
import {appHeader, pageHeader} from '@hxbl/blocks';

const root = page.flex.vertical({gapY: 'md'}, [
	appHeader({
		brandText: 'HX Admin',
		home: () => (void 0),
		content: [
			label('Orders', {active: true, clickable: true, $events: {onClick: () => (void 0)}})
		],
		signout: () => (void 0)
	}),
	pageHeader({
		breadcrumb: [label('Orders', {clickable: true}), label('SO-1001')],
		title: 'Order SO-1001',
		description: 'Created 2026-12-20 · 12 items · Pending approval',
		actions: [
			button('Export', {variant: 'outline'}),
			button('Approve', {color: 'primary'})
		]
	})
]);`;

export const buildAiAssets = (version: string): AiAssets => {
	const vocabulary: VocabularyAsset = {
		version,
		description: 'AI vocabulary for @hxbl/blocks composite page blocks.',
		how_to_use: 'Read vocabulary.json first, then patterns.json, reference.json, page-examples.json and api.json for details.',
		guide: 'Blocks follow @hxbl/page node conventions. Import appHeader/pageHeader from @hxbl/blocks to register $hx-app-header and $hx-page-header. Content fields accept page nodes or React elements; DOM groups use $attrs, $style, $events and $tooltip. Defaults: sticky true, zIndex 100.',
		nodes: NODES,
		catalog: [
			{area: 'structure', node: '$hx-app-header', role: 'Application-level top bar.'},
			{area: 'structure', node: '$hx-page-header', role: 'Page-level header with breadcrumb and actions.'}
		],
		types: {
			HxColor: ['primary', 'success', 'warn', 'danger', 'info', 'waive'],
			HxButtonVariant: ['solid', 'outline', 'ghost', 'link'],
			HxGap: ['none', 'xs', 'sm', 'md', 'lg', 'xl']
		},
		files: {
			vocabulary: 'vocabulary.json',
			patterns: 'patterns.json',
			reference: 'reference.json',
			page_examples: 'page-examples.json',
			api: 'api.json'
		},
		example: EXAMPLE
	};
	const patterns: PatternAsset = {
		version,
		description: 'Recipes for composing HX blocks.',
		how_to_use: 'Use these recipes when building app shells and page headers.',
		patterns: [
			{
				name: 'app-shell-header-with-home-and-signout',
				tags: ['app-header', 'shell'],
				related: ['page-header-with-breadcrumb-and-actions'],
				kind: 'page-dsl',
				exampleFormat: 'dsl',
				when: 'An application needs a top bar with brand, optional Home, custom navigation content and optional Sign out.',
				how: 'Use appHeader. Provide home/signout callbacks only when those entries should appear. Put navigation labels or other content in content. sticky defaults to true and zIndex defaults to 100.',
				nodes: ['$hx-app-header'],
				example: 'appHeader({brandText: \'HX Admin\', home: () => (void 0), content: [label(\'Orders\', {active: true, clickable: true})], signout: () => (void 0)})'
			},
			{
				name: 'page-header-with-breadcrumb-and-actions',
				tags: ['page-header', 'breadcrumb'],
				related: ['app-shell-header-with-home-and-signout'],
				kind: 'page-dsl',
				exampleFormat: 'dsl',
				when: 'A detail or list page needs a breadcrumb, title, description and action buttons.',
				how: 'Use pageHeader with label() breadcrumb entries (the last one becomes the current page), a required title, optional description and button() actions.',
				nodes: ['$hx-page-header'],
				example: 'pageHeader({breadcrumb: [label(\'Orders\', {clickable: true}), label(\'SO-1001\')], title: \'Order SO-1001\', actions: [button(\'Approve\', {color: \'primary\'})]})'
			}
		]
	};
	const reference: ReferenceAsset = {
		version,
		description: 'Reference details for @hxbl/blocks.',
		how_to_use: 'Consult for defaults, i18n keys, layout structure and model propagation.',
		defaults: {
			appHeader: {sticky: true, zIndex: 100}
		},
		i18n: {
			appHeader: {keys: ['HxBlocks.Home', 'HxBlocks.Signout'], text: 'Install or merge HxBlocksI18NDefaults with StdHxLanguages.'}
		},
		layout: {
			appHeader: '[brandIcon brandText] [Home] [content flexGrow 1] [Sign out] + bottom separator',
			pageHeader: 'breadcrumb row (/ separated) -> title row (title left, actions right, wrap) -> optional description'
		},
		model: '$model and $field follow HxPanel behavior: resolveChildModel is applied to the tree, and $model propagates to content nodes.'
	};
	const pageExamples: PageExamplesAsset = {
		version,
		description: 'Complete page examples using blocks.',
		how_to_use: 'Copy and adapt these complete page DSL expressions.',
		examples: [
			{
				name: 'order-detail-page',
				description: 'AppHeader plus PageHeader for an order detail page.',
				dsl: EXAMPLE
			}
		]
	};
	const api: ApiAsset = {
		version,
		description: 'Public runtime exports of @hxbl/blocks.',
		how_to_use: 'Import components and constructors from @hxbl/blocks; import HxBlockBuilder from @hxbl/blocks/builder.',
		entries: [
			{name: 'HxAppHeader', kind: 'component', summary: 'Application-level header React component.'},
			{name: 'HxPageHeader', kind: 'component', summary: 'Page-level header React component.'},
			{name: 'appHeader', kind: 'factory', summary: 'Creates a $hx-app-header page node.'},
			{name: 'pageHeader', kind: 'factory', summary: 'Creates a $hx-page-header page node.'},
			{name: 'HxAppHeaderDefaults', kind: 'const', summary: 'Default AppHeader settings.'},
			{name: 'configHxAppHeader', kind: 'function', summary: 'Overrides AppHeader defaults.'},
			{name: 'HxBlocksI18NDefaults', kind: 'const', summary: 'Default i18n strings for blocks.'},
			{name: 'HX_BLOCKS_HOME_KEY', kind: 'const', summary: 'i18n key for the Home entry.'},
			{name: 'HX_BLOCKS_SIGNOUT_KEY', kind: 'const', summary: 'i18n key for the Sign out entry.'},
			{name: 'HxBlockBuilder', kind: 'component', summary: 'Standalone Block Builder React component exported from @hxbl/blocks/builder.'}
		]
	};
	return {vocabulary, patterns, reference, page_examples: pageExamples, api};
};
