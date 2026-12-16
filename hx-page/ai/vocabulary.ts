import {nodeSpecs} from './registry';
// side effect import: every component builder registers its spec, in vocabulary order
import './components';
import {BASES, TYPE_VALUES} from './spec';
import type {ElementBase, NodeSpec, TypeValues, WrapNode} from './types';

export type {NodeAuthoring, NodeFieldSpec, NodeSpec} from './types';

export interface PageVocabulary {
	readonly version: string;
	readonly description: string;
	/** How to read this file: node tree rules, group layout, element and types lookup. */
	readonly guide: string;
	readonly example: string;
	readonly nodes: readonly NodeSpec[];
	/** Page-level wrappers: build the wrapped node and mark it as the page root. */
	readonly wrap_nodes: readonly WrapNode[];
	/** Shared type names (HxGap, HxColor, ...) with the values fields may use. */
	readonly types: TypeValues;
	/** Per rendered element: the pass-through attrs and event handlers its nodes accept. */
	readonly bases: Record<string, ElementBase>;
}

/** Node specs, in registration order. Each spec references its element base. */
export const NODES: readonly NodeSpec[] = nodeSpecs();

/** Page-level wrappers, referenced from the node authoring through `wraps`. */
const WRAP_NODES: readonly WrapNode[] = [
	{
		name: 'page.flex',
		description: 'Builds a $hx-flex node and marks it as the page root.',
		factories: ['page.flex', 'page.flex.vertical', 'page.flex.horizontal']
	},
	{
		name: 'page.grid',
		description: 'Builds a $hx-grid node and marks it as the page root.',
		factories: ['page.grid', 'page.grid.c12', 'page.grid.c15', 'page.grid.c16']
	}
];

/** Reading instructions for the vocabulary, written for AI consumers. */
const GUIDE = [
	'This file describes how to build an HX page as a tree of nodes.',
	'- The DSL is the declarative form of the HX React components: every node renders exactly one Hx component, so a page tree is logically identical to writing the same components in React/JSX. The component props are documented in the hx-docs component pages — consult them whenever a prop is unclear.',
	'- A page is one root node: "$hx-flex" or "$hx-grid". Every node is an object with a "$nodeType" and the fields listed for that type under "nodes". Nodes nest through the "$children" field, which is always written last.',
	'- "wrap_nodes" lists the optional page-level wrappers ("page.*"): a wrapper call builds the same node as the plain factory and marks it as the page root. A node\'s "authoring.wraps" names the wrapper entry that applies to it.',
	'- Component props sit at the top level of a node. The three DOM groups — "$attrs", "$style" and "$events" — and "$tooltip" are kept apart from them; the tooltip is a page-level composition, not a DOM attribute.',
	'- Each node has an "element" key pointing into "bases". "bases"[element].attrs lists the HTML attribute names the node\'s "$attrs" group accepts: ordinary attributes take plain values, and "data-*" attributes additionally accept a (model, context) => value function recomputed from the model on every change. "bases"[element].events lists the "onXxx" handler names the node\'s "$events" group accepts. "$style" is CSSProperties and "$tooltip" is described on the field itself.',
	'- When a field\'s "type" is a name listed under "types", that entry holds the field\'s allowed values. Fields without a listed type take the values their "type" string describes.',
	'- A field may carry a "default": the value used when the field is omitted. Its "defaultConfig" names the configHx* function and settings key that can override that default; scan the host app for calls to that function to know whether the default has been changed. The same defaults can also be set through HxSettings: the fluent HxSettings.<component>({...}) calls or one HxSettings.setup({<component>: {...}}) call — both dispatch to the same configHx* functions, so scanning for either covers both.',
	'- "$"-prefixed fields bind the node to the reactive model: $model is the object, $field the path inside it. $visible, $disabled and $readonly (input) accept a boolean, a (model) => boolean function, or a monitor; $change accepts {on, handle} or an array of rules; $check (input) is a validation rule; $label, $labelTooltip and $labelBox (label and input) render the component through the HxWithLabel wrapper, adding a label row and an optional tooltip icon above it. Read each field\'s description for its forms, defaults and handler return values. Event handlers and the $-prop functions are code, not JSON.',
	'- $model propagates down the tree: a flex or grid container passes its model (or the sub-model resolved from its own $field) to its direct child components, and nested containers keep propagating it, so descendant nodes can omit $model and use $field relative to the inherited model. An explicit child $model overrides the inherited one. The component escape-hatch node does not propagate the model to its children.',
	'- authoring.examples shows the same node from a minimal call to a fully loaded one, in order.',
	'- Do not invent fields that are not listed. In code, write the tree with one of authoring.factories using the authoring.call syntax; as plain JSON, emit the node objects directly with their "$nodeType".'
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
			'Page DSL vocabulary: the declarative form of the HX React components. Build a tree with page.flex.vertical, page.flex.horizontal, page.grid, flex.horizontal, flex.vertical, grid, button, label, input and component, then pass it to renderPage; the component props are documented in hx-docs.',
		guide: GUIDE,
		example: 'page.flex.vertical({gapY: \'md\'}, [label(\'Order\'), input({$field: \'order.no\'}), flex.horizontal([button(\'New order\'), button(\'Export\')])])',
		nodes: NODES,
		wrap_nodes: WRAP_NODES,
		types: TYPE_VALUES,
		bases: BASES
	};
};
