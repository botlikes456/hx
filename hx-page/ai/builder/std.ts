import {COMMON_FIELDS, DOM_GROUP_FIELDS, TOOLTIP_FIELD} from '../spec';
import type {NodeFields, NodeFieldSpec} from '../types';

/**
 * Assemble the field list of one node: component-declared props from the
 * node's field table, then the shared Hx props it inherits, then the DOM
 * groups, the tooltip, any node-layer extras (with-check / with-label) and
 * finally $children.
 */
export const composeFields = (table: NodeFields, extra: readonly NodeFieldSpec[] = []): readonly NodeFieldSpec[] => {
	const custom = table.custom.map((field) => {
		const required = field.required ?? false;
		// say it once: required fields carry `required`, the rest carry `optional`
		return {...field, ...(required ? {required: true} : {optional: true})};
	});
	const common = table.common.map((name) => {
		const field = COMMON_FIELDS[name];
		if (field == null) {
			throw new Error(`No description for common field "${name}".`);
		}
		// every shared prop is declared optional on the component interfaces
		return {...field, required: (void 0), optional: true};
	});
	return [...custom, ...common, ...DOM_GROUP_FIELDS, TOOLTIP_FIELD, ...extra];
};
