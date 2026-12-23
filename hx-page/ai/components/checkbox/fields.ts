import {field} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('values', 'HxCheckboxValuePair', 'Checked/unchecked value pair for a single checkbox; defaults to [true, false]. A third element is a custom predicate considering a value checked.', {defaultConfig: 'configHxCheckbox.values'}),
		field('text', 'PageContentOrReactNode', 'Checkbox label text, a page node or a React node; optional first constructor argument.'),
		field('enterToSwitchValue', 'boolean', 'Whether the Enter key toggles the value.', {default: false, defaultConfig: 'configHxCheckbox.enterToSwitchValue'}),
		field('spaceToSwitchValue', 'boolean', 'Whether the Space key toggles the value.', {default: true, defaultConfig: 'configHxCheckbox.spaceToSwitchValue'})
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
