import {COMMON_FIELDS, DOM_GROUP_FIELDS, TOOLTIP_FIELD} from '../spec';
import type {NodeFields, NodeFieldSpec} from '../types';

/**
 * Assemble the field list of one node: component-declared props from the
 * node's field table, then the shared Hx props it inherits, then the DOM
 * groups, the tooltip, any node-layer extras (with-check / with-label) and
 * finally $children.
 */
export const composeFields = (
	table: NodeFields,
	extra: readonly NodeFieldSpec[] = [],
	options: {readonly domGroups?: boolean; readonly tooltip?: boolean} = {}
): readonly NodeFieldSpec[] => {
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
	const domGroups = options.domGroups === false ? [] : DOM_GROUP_FIELDS;
	const tooltip = options.tooltip === false ? [] : [TOOLTIP_FIELD];
	return [...custom, ...common, ...domGroups, ...tooltip, ...extra];
};

/** Promote the named composed fields to required (removing `optional`). */
export const markRequired = (
	fields: readonly NodeFieldSpec[],
	names: readonly string[]
): readonly NodeFieldSpec[] => {
	return fields.map((field) => {
		if (!names.includes(field.name)) {
			return field;
		}
		const {optional: _optional, ...rest} = field;
		void _optional;
		return {...rest, required: true};
	});
};
