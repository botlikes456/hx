import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const badgeSpec: NodeSpec = {
	type: '$hx-badge',
	description: 'Badge built on HxLabel for status tags, counts and annotations.',
	fields: composeFields(FIELDS, WITH_LABEL_FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['badge'],
		call: 'badge(text?, options?) — text may be omitted when bound to the model through $model/$field.',
		notes: 'Badges support $disabled/$visible and optional HxWithLabel wrapping via $label/$labelTooltip. With $model and $field the badge text comes from the model value at $field; use format and valueUseI18N to format or translate it.',
		examples: [
			'badge(\'Active\')',
			'badge(\'Pending\', {color: \'warn\', variant: \'outline\', size: \'std\'})',
			'badge(\'Active\', {$model: order, $attrs: {\'data-status\': (m) => m.status}, color: \'success\', variant: \'dashed\', borderRadius: \'sm\', $label: \'Status\'})'
		]
	}
};

registerNodeSpec(badgeSpec);
