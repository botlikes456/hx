import type {FieldEntry} from './types';

/** Build one optional field entry of a node field table. */
export const field = (
	name: string,
	type: string,
	description: string,
	extra: Partial<FieldEntry> = {}
): FieldEntry => {
	return {name, type, description, ...extra};
};

/** Build one required field entry of a node field table. */
export const requiredField = (
	name: string,
	type: string,
	description: string,
	extra: Partial<FieldEntry> = {}
): FieldEntry => {
	return {name, type, description, required: true, ...extra};
};
