/** One hard or recommended rule of the AI vocabulary. */
export interface AiRule {
	readonly id: string;
	readonly category: string;
	readonly severity: 'must' | 'should';
	readonly rule: string;
	readonly wrong?: string;
	readonly right?: string;
}

/** Resolved node asset for AI consumers: every field already merged with shared_fields. */
export interface ResolvedNodeAsset {
	readonly version: string;
	readonly type: string;
	readonly description: string;
	readonly element?: string;
	readonly bases?: Readonly<Record<string, ElementBase>>;
	readonly fields: readonly NodeFieldSpec[];
	readonly authoring?: NodeAuthoring;
	readonly types: TypeValues;
	readonly field_types: Readonly<Record<string, string>>;
}

/** Compact node index entry pointing to the per-node resolved asset. */
export interface NodeIndexEntry {
	readonly type: string;
	readonly file: string;
	readonly description: string;
	readonly element?: string;
	readonly factories: readonly string[];
	readonly required_fields: readonly string[];
	readonly field_count: number;
}

export interface NodeIndexAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly nodes: readonly NodeIndexEntry[];
}

/** Compact pattern index entry pointing to a full per-pattern asset. */
export interface PatternIndexEntry {
	readonly name: string;
	readonly file: string;
	readonly kind: UsagePatternKind;
	readonly exampleFormat: UsagePatternExampleFormat;
	readonly tags: readonly string[];
	readonly related: readonly string[];
	readonly when: string;
}

/** Compact patterns index asset (patterns/index.json). */
export interface PatternIndexAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly patterns: readonly PatternIndexEntry[];
}

/** One export lookup entry in api/index.json. */
export interface ApiIndexEntry {
	readonly name: string;
	readonly package: string;
	readonly group: string;
	readonly kind: ApiExportKind;
	readonly file: string;
}

/** Compact API export-name index asset (api/index.json). */
export interface ApiIndexAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly exports: readonly ApiIndexEntry[];
}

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

/** Shared field definition stored once in vocabulary.json shared_fields (name and required/optional live in the node lists). */
export type SharedFieldSpec = Omit<NodeFieldSpec, 'name' | 'required' | 'optional'>;

/** Node field entry in vocabulary.json: overrides merged over shared_fields[ref ?? name] when present. */
export interface VocabularyNodeField extends Partial<Omit<NodeFieldSpec, 'name'>> {
	readonly name: string;
	/** Shared field catalog key when the field uses a secondary shared variant for this name. */
	readonly ref?: string;
}

/** Node entry as serialized in vocabulary.json: field entries merged over shared_fields[name]. */
export interface VocabularyNode extends Omit<NodeSpec, 'fields'> {
	readonly fields: readonly VocabularyNodeField[];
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

/** What kind of guidance a pattern carries. */
export type UsagePatternKind = 'page-dsl' | 'runtime' | 'workflow';

/** How the pattern example should be parsed and consumed. */
export type UsagePatternExampleFormat = 'dsl' | 'typescript' | 'questions';

/** A recommended usage pattern showing how to combine nodes with native HX capabilities. */
export interface UsagePattern {
	readonly name: string;
	/** Short search keywords for retrieval. */
	readonly tags: readonly string[];
	/** Names of related patterns for follow-up reading. */
	readonly related: readonly string[];
	/** `page-dsl` for page expressions, `runtime` for ERO/data/code-organization snippets, `workflow` for design process guidance. */
	readonly kind: UsagePatternKind;
	/** `dsl` is a standalone page expression, `typescript` is a code snippet, `questions` is a question/answer checklist snippet. */
	readonly exampleFormat: UsagePatternExampleFormat;
	/** When the pattern applies. */
	readonly when: string;
	/** How to build it with page nodes and HX runtime features. */
	readonly how: string;
	/** Node types involved in the pattern. */
	readonly nodes: readonly string[];
	/** A compact code or workflow example matching `exampleFormat`. */
	readonly example: string;
}

/** One distinct rule/fact entry inside a reference topic (tokens, component metrics, data rules, ...). */
export interface ReferenceEntry {
	readonly name: string;
	/** Short one-line description of the entry. */
	readonly summary: string;
	/** Detailed rules or facts; each string is one rule. */
	readonly rules?: readonly string[];
	/** Machine-readable token/metric values when the entry is tabular. */
	readonly metrics?: Readonly<Record<string, string | number>>;
	/** Inline page DSL examples for this entry. */
	readonly examples?: readonly string[];
	/** Node types involved, matching `nodes[].type`. */
	readonly nodes?: readonly string[];
}

/** A named group of reference entries (design tokens, containers, components, data model, styling, ...). */
export interface ReferenceTopic {
	readonly name: string;
	readonly title: string;
	readonly summary: string;
	readonly entries: readonly ReferenceEntry[];
}

/** A row of the node catalog (area + node type + component/role description). */
export interface NodeCatalogEntry {
	readonly area: string;
	readonly node: string;
	readonly role: string;
}

/** Guidance for AI assistants that materialize these patterns into host-project skills. */
export interface SkillMaterializationGuide {
	readonly recommendation: string;
	readonly steps: readonly string[];
}

/** How a component/node maps to its page node or composition role (composition-only exports and nuances). */
export interface CompositionEntry {
	readonly name: string;
	readonly description: string;
}

/** Structured field description in a page design spec. */
export interface PageDesignField {
	readonly name: string;
	readonly label: string;
	readonly type: string;
	readonly required?: boolean;
	readonly readonly?: boolean;
	readonly options?: {
		readonly source: 'static' | 'api' | 'function';
		readonly values?: readonly string[];
		readonly note?: string;
	};
	readonly validation?: string;
	readonly note?: string;
}

/** Structured table description in a page design spec. */
export interface PageDesignTable {
	readonly enabled: boolean;
	readonly columns?: ReadonlyArray<{readonly name: string; readonly label?: string; readonly width?: number | string}>;
	readonly pagination?: {readonly mode: 'client' | 'server'; readonly pageSize: number} | false;
	readonly filter?: boolean;
	readonly sort?: boolean;
	readonly fuzzySearch?: boolean;
	readonly addRow?: 'none' | 'inline' | 'dialog';
	readonly rowActions?: readonly string[];
	readonly bulkSelection?: boolean;
	readonly note?: string;
}

/** Structured action description in a page design spec. */
export interface PageDesignAction {
	readonly label: string;
	readonly kind: 'primary' | 'secondary' | 'danger';
	readonly placement: 'header' | 'sticky-footer' | 'table-footer' | 'row' | 'dialog-footer';
	readonly note?: string;
}

/** Intermediate design artifact produced before writing page DSL from a product spec. */
export interface PageDesignSpec {
	readonly page: {
		readonly title: string;
		readonly pageType: string;
		readonly breadcrumbs: readonly string[];
		readonly summary?: string;
	};
	readonly layout: {
		readonly columns: number;
		readonly panels: ReadonlyArray<{readonly name: string; readonly span: number; readonly purpose?: string}>;
		readonly stickyFooter?: boolean;
	};
	readonly model: Readonly<Record<string, unknown>>;
	readonly fields?: readonly PageDesignField[];
	readonly table?: PageDesignTable | null;
	readonly actions?: readonly PageDesignAction[];
	readonly states?: {
		readonly loading?: string;
		readonly empty?: string;
		readonly error?: string;
	};
	readonly assumptions?: readonly string[];
}

/** A complete page example pairing the design artifact with the resulting page DSL expression. */
export interface PageExample {
	readonly name: string;
	readonly title: string;
	readonly summary: string;
	readonly design: PageDesignSpec;
	readonly dsl: string;
}

/** Kind of a public runtime export documented in the API catalog. */
export type ApiExportKind = 'function' | 'class' | 'hook' | 'component' | 'constructor' | 'constant';

/** One public runtime export documented in the API catalog. */
export interface ApiExportEntry {
	readonly name: string;
	readonly kind: ApiExportKind;
	/** First JSDoc paragraph when the source exposes one. */
	readonly summary?: string;
}

/** A scenario-oriented group of exported runtime values in one package. */
export interface ApiGroup {
	readonly name: string;
	readonly summary: string;
	/** When to reach for this group of exports. */
	readonly when: string;
	readonly rules: readonly string[];
	readonly examples: readonly string[];
	/** Every export in the group; together the groups list each package export exactly once. */
	readonly exports: readonly ApiExportEntry[];
}

/** Public runtime export catalog for one package. */
export interface ApiPackage {
	readonly name: string;
	readonly summary: string;
	readonly groups: readonly ApiGroup[];
}

/** Split JSON asset describing the public runtime exports of the three @hxbl packages. */
export interface ApiAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly packages: readonly ApiPackage[];
}

/** Pointer to one of the split AI assets that accompanies vocabulary.json. */
export interface VocabularyFileRef {
	readonly file: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly count: number;
	/** Optional compact index file (e.g. patterns/index.json) to load before the full file. */
	readonly index?: string;
}

/** Patterns asset: scenario cookbook loaded independently or through vocabulary.json's files map. */
export interface PatternsAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly patterns: readonly UsagePattern[];
}

/** Reference asset: conceptual lookup topics loaded independently. */
export interface ReferenceAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly topics: readonly ReferenceTopic[];
}

/** Page examples asset: complete design JSON -> DSL pairs loaded independently. */
export interface PageExamplesAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly examples: readonly PageExample[];
}
