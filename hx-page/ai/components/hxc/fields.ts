import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_READONLY_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('component', 'ElementType', 'The HX component (or element type) to render instead of a dedicated page constructor.'),
		field('props', 'object', 'Component-specific props not handled as shared page fields. The hxc constructor lifts shared fields ($model, $field, common visual props, reactive props, DOM groups and tooltip) into node fields and keeps the rest here.')
	],
	common: EDIT_SINGLE_FIELD_READONLY_COMMON,
	base: 'HTMLAttributes<HTMLElement>'
};
