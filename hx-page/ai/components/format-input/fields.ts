import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_READONLY_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('pattern', 'HxFormatInputPattern', 'Format pattern: @n... number pattern, @i... integer pattern, @d... datetime pattern, or a parsed pattern object with a type of number, integer or datetime.'),
		field('valueFormat', 'HxDateTimeRelatedFormat', 'Datetime pattern model value format; only valid when pattern is a datetime pattern.'),
		field('defaultValue', 'HxDateTimeDefaultValuesInStr | HxDateTimeValue', 'Datetime pattern default parts; only valid when pattern is a datetime pattern.'),
		field('charPlaceholderOnEmpty', 'boolean', 'Show underscore placeholders while a datetime pattern input is empty; only valid when pattern is a datetime pattern.'),
		field('selectAll', 'boolean', 'Select all text on focus.', {default: true, defaultConfig: 'configHxInput.selectAll'}),
		field('emitChangeOnBlur', 'boolean', 'When true, format input updates the model only on blur or Enter; otherwise after emitChangeDelay.', {default: false, defaultConfig: 'configHxInput.emitChangeOnBlur'}),
		field('emitChangeDelay', 'number', 'Debounce delay in milliseconds before committing the value.', {default: 150, defaultConfig: 'configHxInput.emitChangeDelay'}),
		field('toModel', '(value: string | null | undefined, context: HxContext) => any', 'Convert the display value to the model value.'),
		field('fromModel', '(value: any, context: HxContext) => string | null | undefined', 'Convert the model value to the display value.'),
		field('placeholder', 'PageContentOrReactNode', 'Format input placeholder shown while empty; strings keep "~key" i18n semantics.'),
		field('prefix', 'PageContentOrReactNode[]', 'Content shown before the input inside the box.'),
		field('suffix', 'PageContentOrReactNode[]', 'Content shown after the input inside the box.'),
		field('$box', '{$attrs?, $style?, $events?}', 'DOM groups of the HxInputBox wrapper div; maps to the component $domInputBox.')
	],
	common: EDIT_SINGLE_FIELD_READONLY_COMMON,
	base: 'InputHTMLAttributes<HTMLInputElement>'
};
