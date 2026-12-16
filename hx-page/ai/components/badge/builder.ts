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
		notes: 'Badges support $disabled/$visible and optional HxWithLabel wrapping via $label/$labelTooltip. With $model and $field the badge text comes from the model value at $field; use format and valueUseI18N to format or translate it. Badge text renders through HxLabel; pass plain strings or ~i18n keys (or use $field for model text), not label(...) nodes. Layout: size sm is 25.6px high / 17px line-height / 14px font (default), std is 32px / 22px / 16px; default paddingX 12px, radius round, variant solid (opaque); built on HxLabel so the same i18n and label rules apply.',
		examples: [
			'badge(\'Active\')',
			'badge(\'Pending\', {color: \'warn\', variant: \'outline\', size: \'std\'})',
			'badge(\'Active\', {$model: order, $attrs: {\'data-status\': (m) => m.status}, color: \'success\', variant: \'dashed\', borderRadius: \'sm\', $label: \'Status\'})'
		]
	}
};

registerNodeSpec(badgeSpec);
