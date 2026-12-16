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
		notes: 'Actions content uses page button/label nodes; nested arrays form groups separated by dividers. Supports $visible/$change/$disabled, $model propagation and flex layout options. There is no $field. a leading string is wrapped in HxLabel inside the trigger button; pass plain strings for standard triggers, reserving an HxLabel leading element for intentional custom trigger styling. HxActions root is a block-level HxFlex that fills its parent width, and the popup uses sameWidthAtMinimum against the trigger/root width; when placed as a standalone child of a block container (like box), set $style width fit-content or put it in a flex row, otherwise the popup stretches to the container width. Layout: popup items are ghost full-width left-aligned buttons separated by 2px divider margins; grouped trigger buttons keep borders and overlap by -1px; a string trigger label has an 8px trailing gap before the dots icon.',
		examples: [
			'actions({tailing: button(\'Edit\')})',
			'actions({leading: \'More\', tailing: [button(\'Edit\'), button(\'Duplicate\')], color: \'primary\', variant: \'outline\'})',
			'actions({leading: \'Actions\', tailing: [[button(\'Edit\')], [button(\'Delete\', {color: \'danger\'})]], popupPosition: \'bottom\', popupAlignTo: \'right\', $disabled: false})'
		]
	}
};

registerNodeSpec(actionsSpec);
