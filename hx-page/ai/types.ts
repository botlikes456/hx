/** One field of a node as the AI vocabulary describes it. */
export interface NodeFieldSpec {
	readonly name: string;
	readonly required: boolean;
	readonly type: string;
	readonly values?: ReadonlyArray<string | number>;
	readonly description: string;
}

/**
 * How a node is authored: which factories exist and their call syntax.
 * Derived types cannot express this, so it is written per node.
 */
export interface NodeAuthoring {
	readonly factories: readonly string[];
	readonly call: string;
	readonly notes?: string;
}

/** A node entry of the vocabulary, as built by ai/builder. */
export interface NodeSpec {
	readonly type: string;
	readonly description: string;
	readonly fields: readonly NodeFieldSpec[];
	readonly authoring?: NodeAuthoring;
	/** Key into the element bases, naming the rendered element's attrs and events. */
	readonly element?: string;
}

/** A component-declared prop, generated from the component prop types at build time. */
export interface GeneratedField {
	readonly name: string;
	readonly required?: boolean;
	readonly type: string;
	/** Inline values, only for a literal union without a shared type name. */
	readonly values?: ReadonlyArray<string | number>;
	readonly description: string;
}

/** Per-node spec content produced by ai/generate-fields.ts. */
export interface GeneratedNodeFields {
	/** Props declared by the component itself. */
	readonly custom: readonly GeneratedField[];
	/** Props inherited from the shared Hx prop blocks, described once in common.ts. */
	readonly common: readonly string[];
	/** Key into the element bases: the attrs / events list of the rendered element. */
	readonly base: string;
}

/** The pass-through attributes and event handlers of one rendered element type. */
export interface GeneratedElementBase {
	readonly attrs: readonly string[];
	readonly events: readonly string[];
}

/** Shared type names (HxGap, HxColor, ...) with their allowed values. */
export type GeneratedTypes = Record<string, ReadonlyArray<string | number>>;
