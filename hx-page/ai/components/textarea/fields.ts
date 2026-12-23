import {field} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_READONLY_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('selectAll', 'boolean', 'Select all text when the textarea receives focus.', {default: true, defaultConfig: 'configHxTextarea.selectAll'}),
		field('resize', 'HxTextareaResize', 'Resize behavior: none, both, dir-x (horizontal) or dir-y (vertical).', {default: 'none', defaultConfig: 'configHxTextarea.resize'}),
		field('placeholder', 'PageContentOrReactNode', 'Textarea placeholder shown while empty; strings keep "~key" i18n semantics.'),
		field('rows', 'number', 'Number of visible text rows.', {default: 5, defaultConfig: 'configHxTextarea.rows'}),
		field('autoRows', 'boolean | number', 'Auto height by content, optionally capped at a maximum row count.'),
		field('charLimit', 'number', 'Maximum character count; shows the remaining/max count label.'),
		field('emitChangeOnBlur', 'boolean', 'When true, textarea updates the model only on blur or Enter; otherwise after emitChangeDelay.', {default: false, defaultConfig: 'configHxTextarea.emitChangeOnBlur'}),
		field('emitChangeDelay', 'number', 'Debounce delay in milliseconds before committing the value when emitChangeOnBlur is false.', {default: 150, defaultConfig: 'configHxTextarea.emitChangeDelay'}),
		field('$box', '{$attrs?, $style?, $events?}', 'DOM groups of the textarea wrapper div; maps to $domBox, or is merged with $checkBox when validation is enabled.')
	],
	common: EDIT_SINGLE_FIELD_READONLY_COMMON,
	base: 'TextareaHTMLAttributes<HTMLTextAreaElement>'
};
