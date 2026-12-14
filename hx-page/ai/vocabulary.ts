import {buttonSpec} from './builder/button.ts';
import {componentSpec} from './builder/component.ts';
import {flexSpec} from './builder/flex.ts';
import {gridSpec} from './builder/grid.ts';
import {GENERATED_BASES} from './spec/bases.ts';
import {GENERATED_TYPES} from './spec/types.ts';
import type {GeneratedElementBase, GeneratedTypes, NodeSpec} from './types.ts';
export type {NodeAuthoring, NodeFieldSpec, NodeSpec} from './types.ts';

export interface PageVocabulary {
	readonly version: string;
	readonly description: string;
	/** How to read this file: node tree rules, group layout, element and types lookup. */
	readonly guide: string;
	readonly example: string;
	readonly nodes: readonly NodeSpec[];
	/** Shared type names (HxGap, HxColor, ...) with the values fields may use. */
	readonly types: GeneratedTypes;
	/** Per rendered element: the pass-through attrs and event handlers its nodes accept. */
	readonly bases: Record<string, GeneratedElementBase>;
}

/** Node specs, in vocabulary order. Each spec references its element base. */
export const NODES: readonly NodeSpec[] = [flexSpec, gridSpec, buttonSpec, componentSpec];

/** Reading instructions for the vocabulary, written for AI consumers. */
const GUIDE = [
	'This file describes how to build an HX page as a tree of nodes.',
	'- A page is one root node: "$hx-flex" or "$hx-grid". Every node is an object with a "type" and the fields listed for that type under "nodes". Nodes nest through the "children" field, which is always written last.',
	'- Component props sit at the top level of a node. The four DOM groups — "attrs", "style", "events" and "tooltip" — are kept apart from them.',
	'- Each node has an "element" key pointing into "bases". "bases"[element].attrs lists the HTML attribute names the node\'s "attrs" group accepts: ordinary attributes take plain values, and "data-*" attributes additionally accept a (model, context) => value function recomputed from the model on every change. "bases"[element].events lists the "onXxx" handler names the node\'s "events" group accepts. "style" is CSSProperties and "tooltip" is described on the field itself.',
	'- When a field\'s "type" is a name listed under "types", that entry holds the field\'s allowed values. Fields without a listed type take the values their "type" string describes.',
	'- "$"-prefixed fields bind the node to the reactive model: $model is the object, $field the path inside it, $visible / $disabled / $change are described on the fields. Event handlers and the $-prop functions are code, not JSON.',
	'- Do not invent fields that are not listed. In code, write the tree with one of authoring.factories using the authoring.call syntax; as plain JSON, emit the node objects directly with their "type".'
].join('\n');

/**
 * The AI-facing page vocabulary. It ships only as the static
 * `dist/ai/vocabulary.json` asset; nothing here is part of the package
 * runtime.
 */
export const buildVocabulary = (version: string): PageVocabulary => {
	return {
		version,
		description:
			'Page DSL vocabulary. Build a tree with page.flex.vertical, page.flex.horizontal, page.grid, flex.horizontal, flex.vertical, grid, button and component, then pass it to renderPage.',
		guide: GUIDE,
		example: "page.flex.vertical({gapY: 'md'}, [flex.horizontal([button('New order'), button('Export')])])",
		nodes: NODES,
		types: GENERATED_TYPES,
		bases: GENERATED_BASES
	};
};
