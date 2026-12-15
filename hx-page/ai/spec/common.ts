import type {NodeFieldSpec} from '../types';

/**
 * Stable shared field descriptions of the AI vocabulary, maintained by hand.
 * They live in `spec/` because they are spec content shared by every node,
 * not per-node organization. Field types that reference a shared type name
 * resolve their allowed values through `spec/base.ts`.
 */

/**
 * Fields every component page node inherits from the shared Hx prop blocks
 * (`$visible`, `$model`, sizes, spacing, borders, cell position, ...). The
 * generator lists which of these a node accepts; the descriptions live here
 * once instead of being repeated per component.
 */
export const COMMON_FIELDS: Readonly<Record<string, NodeFieldSpec>> = {
	$model: {
		name: '$model',
		required: false,
		type: 'HxObject',
		description: 'Reactive model object the component reads and writes.'
	},
	$field: {
		name: '$field',
		required: false,
		type: 'string',
		description: 'Path of the field to bind in the model; supports "a.b", "a.b.[0]" and "./" or "../" relative paths.'
	},
	$visible: {
		name: '$visible',
		required: false,
		type: 'boolean | (model, context) => boolean | {on, handle, default?}',
		description: 'Whether the component is visible: a boolean, a function of the model, or {on, handle, default} monitoring the given paths.'
	},
	$change: {
		name: '$change',
		required: false,
		type: '{on, handle} | Array<{on, handle}>',
		description: 'Runs when the bound paths change: {on, handle} or a list; handle may return "repaint" to repaint the page.'
	},
	$disabled: {
		name: '$disabled',
		required: false,
		type: 'boolean | (model, context) => boolean | {on, handle, default?}',
		description: 'Whether the component is disabled: a boolean, a function of the model, or {on, handle, default} monitoring the given paths.'
	},
	$readonly: {
		name: '$readonly',
		required: false,
		type: 'boolean | (model, context) => boolean | {on, handle, default?}',
		description: 'Whether the component is read-only: a boolean, a function of the model, or {on, handle, default} monitoring the given paths.'
	},
	minWidth: {name: 'minWidth', required: false, type: 'HxSize', description: 'Minimum width size token.'},
	width: {name: 'width', required: false, type: 'HxSize', description: 'Width size token.'},
	maxWidth: {name: 'maxWidth', required: false, type: 'HxSize', description: 'Maximum width size token.'},
	minHeight: {name: 'minHeight', required: false, type: 'HxSize', description: 'Minimum height size token.'},
	height: {name: 'height', required: false, type: 'HxSize', description: 'Height size token.'},
	maxHeight: {name: 'maxHeight', required: false, type: 'HxSize', description: 'Maximum height size token.'},
	paddingX: {name: 'paddingX', required: false, type: 'HxPadding', description: 'Horizontal padding size token.'},
	paddingY: {name: 'paddingY', required: false, type: 'HxPadding', description: 'Vertical padding size token.'},
	paddingT: {name: 'paddingT', required: false, type: 'HxPadding', description: 'Top padding size token.'},
	paddingB: {name: 'paddingB', required: false, type: 'HxPadding', description: 'Bottom padding size token.'},
	marginX: {name: 'marginX', required: false, type: 'HxMargin', description: 'Horizontal margin size token.'},
	marginY: {name: 'marginY', required: false, type: 'HxMargin', description: 'Vertical margin size token.'},
	marginT: {name: 'marginT', required: false, type: 'HxMargin', description: 'Top margin size token.'},
	marginR: {name: 'marginR', required: false, type: 'HxMargin', description: 'Right margin size token.'},
	marginB: {name: 'marginB', required: false, type: 'HxMargin', description: 'Bottom margin size token.'},
	marginL: {name: 'marginL', required: false, type: 'HxMargin', description: 'Left margin size token.'},
	border: {name: 'border', required: false, type: 'boolean', description: 'Show the component border.'},
	borderRadius: {
		name: 'borderRadius',
		required: false,
		type: 'HxBorderRadius',
		description: 'Border radius size token.'
	},
	fGrow: {name: 'fGrow', required: false, type: 'number', description: 'Flex cell grow factor inside a flex parent.'},
	fAlignSelf: {
		name: 'fAlignSelf',
		required: false,
		type: 'HxFlexCellAlignSelf',
		description: 'Flex cell cross-axis alignment inside a flex parent.'
	},
	gCol: {name: 'gCol', required: false, type: 'number', description: 'Grid cell start column inside a grid parent.'},
	gCols: {name: 'gCols', required: false, type: 'number', description: 'Grid cell column span inside a grid parent.'},
	gRow: {name: 'gRow', required: false, type: 'number', description: 'Grid cell start row inside a grid parent.'},
	gRows: {name: 'gRows', required: false, type: 'number', description: 'Grid cell row span inside a grid parent.'},
	gJustifySelf: {
		name: 'gJustifySelf',
		required: false,
		type: 'HxGridCellJustifySelf',
		description: 'Grid cell inline-axis alignment inside a grid parent.'
	},
	gAlignSelf: {
		name: 'gAlignSelf',
		required: false,
		type: 'HxGridCellAlignSelf',
		description: 'Grid cell block-axis alignment inside a grid parent.'
	}
};

/**
 * The optional DOM groups shared by every component page node: pass-through
 * attributes, inline CSS and event handlers. Each group is kept apart from
 * component props. The available attribute and handler names depend on the
 * rendered element; every node references its element base, and the
 * vocabulary carries those bases alongside the nodes.
 */
export const DOM_GROUP_FIELDS: readonly NodeFieldSpec[] = [
	{
		name: '$attrs',
		optional: true,
		type: '{[htmlAttr]: value} & {[data-*]: value | (model, context) => value}',
		description: 'Pass-through DOM attributes of the rendered element, kept apart from component props. Ordinary HTML attributes (id, className, role, aria-*, ...) take plain values; only data-* attributes additionally accept a (model, context) function recomputed from the model on every change. The available attribute names depend on the rendered element: see the node\'s element entry in the vocabulary bases.'
	},
	{
		name: '$style',
		optional: true,
		type: 'CSSProperties',
		description: 'Inline CSS of the rendered element; kept apart from props and attributes.'
	},
	{
		name: '$events',
		optional: true,
		type: 'Record<onXxx, (event, model, context) => void>',
		description: 'DOM event handlers of the rendered element. `event` is the React synthetic event for the element, `model` is the object bound through $model (may be undefined) and `context` is the HxContext (theme, language, checks, tooltip, overlay, hierarchy). Handlers are functions, so they are written in code rather than JSON; the available handler names depend on the rendered element: see the node\'s element entry in the vocabulary bases.'
	}
];

/**
 * The tooltip, kept apart from both the component props and the DOM groups:
 * it is a page-level composition, not an attribute of the rendered element.
 * Content is page data (text or a nested page node), turned into an element
 * by the renderer.
 */
export const TOOLTIP_FIELD: NodeFieldSpec = {
	name: '$tooltip',
	optional: true,
	type: 'PageContentOrReactNode | {content: PageContentOrReactNode, position?, showDelay?, hideDelay?}',
	description: 'Tooltip content and placement; content may be text or a page node. Kept apart from props.'
};

/**
 * The with-check props of the pre-built HxWithCheckInput wrapper: the
 * validation rule, the message flag and the DOM groups of the wrapper div and
 * message element (mapped to `$domCheckBox` / `$domCheckMsg`).
 */
export const WITH_CHECK_FIELDS: readonly NodeFieldSpec[] = [
	{
		name: '$check',
		optional: true,
		type: '{on?: string | string[], handle: (event, model, context) => string | {level: \'warn\' | \'error\', message: ReactNode} | undefined, scopes?: string | string[]}',
		description: 'Validation rule rendered through the HxWithCheckInput wrapper: handle returns an error message, a {level, message} result, or undefined to pass; on lists the model paths that trigger it (defaults to $field), and scopes limits manual dispatches.'
	},
	{
		name: 'alwaysKeepMessageDOM',
		optional: true,
		type: 'boolean',
		default: false,
		defaultConfig: 'configHxWithCheck.alwaysKeepMessageDOM',
		description: 'Always render the validation message element even when there is no error, to prevent layout shift.'
	},
	{
		name: '$checkBox',
		optional: true,
		type: '{$attrs?, $style?, $events?}',
		description: 'DOM groups of the HxWithCheck wrapper div: pass-through attributes, inline CSS and event handlers, applied through the component $domCheckBox.'
	},
	{
		name: '$checkMsg',
		optional: true,
		type: '{$attrs?, $style?, $events?}',
		description: 'DOM groups of the validation message element: pass-through attributes, inline CSS and event handlers, applied through the component $domCheckMsg.'
	}
];

/** Children field of a container node, written after the parent options. */
export const CHILDREN_FIELD: NodeFieldSpec = {
	name: '$children',
	optional: true,
	type: 'PageContentOrReactNode[]',
	description: 'Nested nodes, written after the parent options; optional when the group has no children.'
};
