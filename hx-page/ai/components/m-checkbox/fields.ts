import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('options', 'PageSelectOptions', 'Option source: static option objects with page content labels or a sync/async provider function.'),
		field('optionsDependsOn', 'string | string[]', 'Model path(s) whose changes reload the options source.'),
		field('onOptionsChange', '\'none\' | \'clear\' | ((options) => HxSelectOption | undefined)', 'What happens to the bound value when options change (first load excluded).', {default: 'clear', defaultConfig: 'configHxMCheckbox.onOptionsChange'}),
		field('toModel', '(value: Array<any> | null | undefined, context: HxContext) => any', 'Convert the selected option array to the model value.'),
		field('fromModel', '(value: any | null | undefined, context: HxContext) => Array<any> | null | undefined', 'Convert the model value to the selected option array.'),
		field('maxChecked', 'number', 'Maximum number of options that may be checked.'),
		field('direction', 'HxDirection', 'Layout direction of the options, dir-x horizontal or dir-y vertical.', {default: 'dir-y', defaultConfig: 'configHxMCheckbox.direction'}),
		field('lanes', 'number', 'Number of columns when direction is horizontal; ignored when vertical.'),
		field('gapX', 'HxGap', 'Horizontal gap between options.'),
		field('gapY', 'HxGap', 'Vertical gap between options.'),
		field('enterToSwitchValue', 'boolean', 'Whether Enter toggles a focused option.'),
		field('spaceToSwitchValue', 'boolean', 'Whether Space toggles a focused option.'),
		field('optionsOnLoadKey', 'PageContentOrReactNode', 'Text shown while options are loading.', {default: '~HxCommon.SelectOptionsOnLoad', defaultConfig: 'configHxMCheckbox.optionsOnLoadKey'}),
		field('noOptionsKey', 'PageContentOrReactNode', 'Text shown when options are empty.', {default: '~HxCommon.SelectNoOptions', defaultConfig: 'configHxMCheckbox.noOptionsKey'})
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
