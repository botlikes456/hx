import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('options', 'PageSelectOptions', 'Option source: static option objects with page content labels or a sync/async provider function.'),
		field('optionsDependsOn', 'string | string[]', 'Model path(s) whose changes reload the options source.'),
		field('onOptionsChange', '\'none\' | \'clear\' | ((options) => HxSelectOption | undefined)', 'What happens to the bound value when options change (first load excluded).'),
		field('optionsOnLoadKey', 'PageContentOrReactNode', 'Text shown while options are loading.', {default: '~HxCommon.SelectOptionsOnLoad', defaultConfig: 'configHxOptionsLabel.optionsOnLoadKey'}),
		field('noOptionsKey', 'PageContentOrReactNode', 'Text shown when options are empty.', {default: '~HxCommon.SelectNoOptions', defaultConfig: 'configHxOptionsLabel.noOptionsKey'}),
		field('optionNotFoundKey', 'PageContentOrReactNode', 'Text shown when the bound value matches no option.', {default: '~HxCommon.SelectOptionNotFound', defaultConfig: 'configHxOptionsLabel.optionNotFoundKey'})
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLSpanElement>'
};
