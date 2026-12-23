import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';
import {SELECT_OPTION_COMMON_FIELDS} from '../select';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('options', 'PageSelectOptions', 'Option source: static option objects with page content labels or a sync/async provider function.'),
		field('toModel', '(value: Array<any> | null | undefined, context: HxContext) => any', 'Convert the selected option array to the model value.'),
		field('fromModel', '(value: any | null | undefined, context: HxContext) => Array<any> | null | undefined', 'Convert the model value to the selected option array.'),
		field('compact', 'boolean', 'Whether to render the selected labels in compact mode.'),
		...SELECT_OPTION_COMMON_FIELDS.map((entry) => {
			const defaultConfig = entry.defaultConfig == null
				? (void 0)
				: entry.defaultConfig.replace('configHxSelect.', 'configHxMSelect.');
			const next = {
				...entry,
				description: `Multiple select: ${entry.description}`,
				...(defaultConfig == null ? {} : {defaultConfig})
			};
			if (entry.name === 'clearable') {
				return {...next, default: true, defaultConfig: 'configHxMSelect.clearable'};
			}
			return next;
		})
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
