import {field} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('allowUnchecked', 'boolean', 'Whether clicking or pressing keys on an already checked radio clears it back to the unchecked value.', {default: false, defaultConfig: 'configHxRadio.allowUnchecked'}),
		field('values', 'HxRadioValuePair', 'Checked/unchecked value pair for a single radio; defaults to [true, false]. A third element is a custom predicate considering a value checked.', {defaultConfig: 'configHxRadio.values'}),
		field('text', 'PageContentOrReactNode', 'Radio label text, a page node or a React node; optional first constructor argument.'),
		field('enterToSwitchValue', 'boolean', 'Whether the Enter key selects the radio.', {default: false, defaultConfig: 'configHxRadio.enterToSwitchValue'}),
		field('spaceToSwitchValue', 'boolean', 'Whether the Space key selects the radio.', {default: true, defaultConfig: 'configHxRadio.spaceToSwitchValue'})
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
