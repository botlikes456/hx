import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const buttonBarSpec: NodeSpec = {
	type: '$hx-button-bar',
	description: 'Flexible button bar with leading/tailing groups and automatic alignment.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['buttonBar', 'buttonBar.compact'],
		call: 'buttonBar(options?) / buttonBar.compact(options?) — leading/tailing accept page content or arrays of page content.',
		notes: 'Justify-content is managed automatically: space-between when both groups exist, start for leading only and end for tailing only. buttonBar.compact sets compact true and renders HxCompactButtonBar. Layout: horizontal flex with automatic justify space-between/start/end; defaults gapX/gapY xs (8px/4px), paddingX lg (16px), paddingT/B md (12px); compact sets all padding to none.',
		examples: [
			'buttonBar({leading: button(\'Back\')})',
			'buttonBar({leading: [button(\'Cancel\', {variant: \'ghost\'})], tailing: [button(\'Save\', {color: \'primary\'})]})',
			'buttonBar.compact({gapX: \'sm\', tailing: [button(\'Draft\'), button(\'Publish\')], paddingX: \'none\', $attrs: {\'data-testid\': \'form-actions\'}})'
		]
	}
};

registerNodeSpec(buttonBarSpec);
