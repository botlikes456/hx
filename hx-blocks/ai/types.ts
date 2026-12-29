export interface VocabularyField {
	readonly name: string;
	readonly type: string;
	readonly required?: true;
	readonly optional?: true;
	readonly default?: unknown;
	readonly description: string;
}

export interface VocabularyNode {
	readonly type: string;
	readonly description: string;
	readonly element: string;
	readonly fields: readonly VocabularyField[];
	readonly authoring: {
		readonly factories: readonly string[];
		readonly call: string;
		readonly notes?: readonly string[];
		readonly examples: readonly string[];
	};
}

export interface VocabularyAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly guide: string;
	readonly nodes: readonly VocabularyNode[];
	readonly catalog: readonly {area: string; node: string; role: string}[];
	readonly types: Record<string, readonly string[]>;
	readonly files: Record<string, string>;
	readonly example: string;
}

export interface PatternAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly patterns: readonly {
		readonly name: string;
		readonly tags: readonly string[];
		readonly related: readonly string[];
		readonly kind: 'page-dsl';
		readonly exampleFormat: 'dsl';
		readonly when: string;
		readonly how: string;
		readonly nodes: readonly string[];
		readonly example: string;
	}[];
}

export interface ReferenceAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly defaults: Record<string, Record<string, unknown>>;
	readonly i18n: Record<string, {keys: readonly string[]; text: string}>;
	readonly layout: Record<string, string>;
	readonly model: string;
}

export interface PageExamplesAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly examples: readonly {name: string; description: string; dsl: string}[];
}

export interface ApiAsset {
	readonly version: string;
	readonly description: string;
	readonly how_to_use: string;
	readonly entries: readonly {name: string; kind: string; summary: string}[];
}

export interface AiAssets {
	readonly vocabulary: VocabularyAsset;
	readonly patterns: PatternAsset;
	readonly reference: ReferenceAsset;
	readonly page_examples: PageExamplesAsset;
	readonly api: ApiAsset;
}
