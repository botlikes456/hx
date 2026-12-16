/** One field of a node as the AI vocabulary describes it. */
export interface NodeFieldSpec {
	readonly name: string;
	/** `true` for constructor-mandatory fields; absent otherwise. */
	readonly required?: boolean;
	/** `true` when the field may be omitted; every non-required field carries it. */
	readonly optional?: boolean;
	readonly type: string;
	readonly values?: ReadonlyArray<string | number>;
	/** The value used when the field is omitted; most defaults are reconfigurable through `configHx*`. */
	readonly default?: string | number | boolean;
	/** The `configHx*` function and settings key that override this default, e.g. "configHxButton.uppercase". */
	readonly defaultConfig?: string;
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
	/** Name of the `wrap_nodes` entry that applies to this node, if any. */
	readonly wraps?: string;
	/** The same node from a minimal call to a fully loaded one, in order. */
	readonly examples: readonly string[];
}

/** A page-level wrapper: builds the wrapped node and marks it as the page root. */
export interface WrapNode {
	readonly name: string;
	readonly description: string;
	readonly factories: readonly string[];
}

/** A node entry of the vocabulary, as built by the `components/<name>/builder.ts` modules. */
export interface NodeSpec {
	readonly type: string;
	readonly description: string;
	readonly fields: readonly NodeFieldSpec[];
	readonly authoring?: NodeAuthoring;
	/** Key into the element bases, naming the rendered element's attrs and events. */
	readonly element?: string;
}

/** One entry of a node field table, hand-maintained in `components/<name>/fields.ts`. */
export interface FieldEntry {
	readonly name: string;
	readonly required?: boolean;
	/** `true` when the source prop is declared optional. */
	readonly optional?: boolean;
	readonly type: string;
	/** Inline values, only for a literal union without a shared type name. */
	readonly values?: ReadonlyArray<string | number>;
	/** The value used when the prop is omitted, from JSDoc `@default` or a hand override. */
	readonly default?: string | number | boolean;
	/** The `configHx*` function and settings key that override this default, e.g. "configHxButton.uppercase". */
	readonly defaultConfig?: string;
	readonly description: string;
}

/** The field table of one node, written in `components/<name>/fields.ts`. */
export interface NodeFields {
	/** Props declared by the component itself. */
	readonly custom: readonly FieldEntry[];
	/** Props inherited from the shared Hx prop blocks, described once in common.ts. */
	readonly common: readonly string[];
	/** Key into the element bases: the attrs / events list of the rendered element. */
	readonly base: string;
}

/** The pass-through attributes and event handlers of one rendered element type. */
export interface ElementBase {
	readonly attrs: readonly string[];
	readonly events: readonly string[];
}

/** Shared type names (HxGap, HxColor, ...) with their allowed values. */
export type TypeValues = Record<string, ReadonlyArray<string | number>>;

/** A recommended usage pattern showing how to combine nodes with native HX capabilities. */
export interface UsagePattern {
	readonly name: string;
	/** When the pattern applies. */
	readonly when: string;
	/** How to build it with page nodes and HX runtime features. */
	readonly how: string;
	/** Node types involved in the pattern. */
	readonly nodes: readonly string[];
	/** A compact code example. */
	readonly example: string;
}
