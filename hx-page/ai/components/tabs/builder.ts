import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const tabsSpec: NodeSpec = {
	type: '$hx-tabs',
	description: 'Tabs component switching between content panels described by a content array.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['tabs'],
		call: 'tabs({content, ...options}) — content is a non-empty array of tab descriptors.',
		notes: 'Each tab header/body can be page content. Per-tab $visible/$disabled support boolean, function and monitor forms. The tabs panel propagates its model to tab content. border/borderRadius are shared common props. contentContainerType defaults to grid: each tab body is wrapped in a 12-column HxGrid (default gapX md), so the rendered body of each tab is a direct grid child and needs gridColumnSpan 12 for a full-width root (or spans on each body node); use contentContainerType block (HxDiv) or flex (HxFlex) to avoid the per-tab grid. gridColumnSpan on tabs places the whole tabs node in its parent grid; tab headers are flex items, not grid cells. The tabs root and tabs-body wrapper use internal CSS grid for the header/body split. Tab headers are wrapped in HxLabel when given strings; use plain string headers because active/hover/disabled CSS targets the direct span[data-hx-label], not label(...) nodes. Layout: header is nowrap flex with hidden horizontal scrolling; headers are 44px high, min-width 80px, padding 12px with 1px overlap; border false shows a 2px active indicator while border true hides it and fills the active header primary; tabs-body default padding is 12px X/Y only when neither contentPaddingX nor contentPaddingT/B is set (set all required sides explicitly); default body grid is 12 columns gapX 24px gapY 0; inactive bodies stay mounted as display none; hidden/disabled active tabs auto-advance; overflowing headers collapse into a more select pinned inline-end.',
		examples: [
			'tabs({content: [{mark: \'a\', header: \'Overview\', body: label(\'Overview\')}]})',
			'tabs({border: true, borderRadius: \'md\', contentContainerType: \'flex\', contentPaddingX: \'md\', content: [{header: \'A\', body: label(\'A\')}, {header: \'B\', body: label(\'B\'), defaultActive: true}]})',
			'tabs({content: [{header: \'Form\', body: input({$field: \'name\'})}, {header: \'Notes\', body: textarea({$field: \'notes\'}), $disabled: true}], $model: form, $attrs: {\'data-testid\': \'order-tabs\'}})'
		]
	}
};

registerNodeSpec(tabsSpec);
