import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const actionsSpec: NodeSpec = {
	type: '$hx-actions',
	description: 'Dropdown action menu with a configurable trigger and grouped action buttons in a popup.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['actions'],
		call: 'actions({tailing, leading?, ...options}) — tailing is required.',
		notes: 'Actions content uses page button/label nodes; nested arrays form groups separated by dividers. Supports $visible/$change/$disabled, $model propagation and flex layout options. There is no $field.',
		examples: [
			'actions({tailing: button(\'Edit\')})',
			'actions({leading: \'More\', tailing: [button(\'Edit\'), button(\'Duplicate\')], color: \'primary\', variant: \'outline\'})',
			'actions({leading: label(\'Actions\'), tailing: [[button(\'Edit\')], [button(\'Delete\', {color: \'danger\'})]], popupPosition: \'bottom\', popupAlignTo: \'right\', $disabled: false})'
		]
	}
};

registerNodeSpec(actionsSpec);
