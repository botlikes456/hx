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
		notes: 'Each tab header/body can be page content. Per-tab $visible/$disabled support boolean, function and monitor forms. The tabs panel propagates its model to tab content. border/borderRadius are shared common props.',
		examples: [
			'tabs({content: [{mark: \'a\', header: \'Overview\', body: label(\'Overview\')}]})',
			'tabs({border: true, borderRadius: \'md\', contentContainerType: \'flex\', contentPaddingX: \'md\', content: [{header: \'A\', body: label(\'A\')}, {header: \'B\', body: label(\'B\'), defaultActive: true}]})',
			'tabs({content: [{header: \'Form\', body: input({$field: \'name\'})}, {header: \'Notes\', body: textarea({$field: \'notes\'}), $disabled: true}], $model: form, $attrs: {\'data-testid\': \'order-tabs\'}})'
		]
	}
};

registerNodeSpec(tabsSpec);
