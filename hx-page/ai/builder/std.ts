import {COMMON_FIELDS, DOM_GROUP_FIELDS} from '../spec/common.ts';
import type {GeneratedNodeFields, NodeFieldSpec} from '../types.ts';

/**
 * Assemble the field list of one node: component-declared props from the
 * node's generated table, then the shared Hx props it inherits, then the DOM
 * groups and finally children.
 */
export const composeFields = (generated: GeneratedNodeFields, extra: readonly NodeFieldSpec[] = []): readonly NodeFieldSpec[] => {
	const custom = generated.custom.map((field) => ({required: false, ...field}));
	const common = generated.common.map((name) => {
		const field = COMMON_FIELDS[name];
		if (field == null) {
			throw new Error(`No description for common field "${name}".`);
		}
		return field;
	});
	return [...custom, ...common, ...DOM_GROUP_FIELDS, ...extra];
};
