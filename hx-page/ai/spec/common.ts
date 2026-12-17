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
		description: 'Reactive model object the component reads and writes. Flex, grid, box, panel, tabs and basic containers propagate their model to their direct child components (resolving their own $field path first when set), and nested containers continue the propagation, so descendant nodes can omit $model and bind $field against the inherited model. An explicit $model on a child overrides the inherited model. Overlay templates receive the model passed to context.overlay.show(id, model). Event handlers, $change monitors and other $-prop functions on the child receive this resolved model.'
	},
	$field: {
		name: '$field',
		required: false,
		type: 'string',
		description: 'Path of the field to bind in the model, relative to the node\'s $model (explicit or inherited); supports "a.b", "a.b.[0]", "./" and "../" relative paths and "/abs" absolute paths. The rendered element exposes the resolved reactive path automatically as data-hx-model-path (for example "order.customer.name"); it is omitted when no reactive model is bound.'
	},
	$visible: {
		name: '$visible',
		required: false,
		type: 'boolean | ((model) => boolean) | {on: string | string[], handle: (event, model, context) => boolean, default?: boolean | ((model) => boolean)}',
		description: 'Whether the component is visible (default true). Accepts a boolean; a (model) => boolean function, evaluated at mount and when the function identity changes but not re-evaluated on model changes, whose returned boolean is the visibility (true visible, false hidden); or a monitor {on, handle, default?}. In a monitor, on is a model path or array of paths relative to $model ("a.b", "a.b.[0]", "./x", "../x", "/abs"), handle(event, model, context) runs when one of them changes and returns the new visibility: true shows the element, false hides it, and undefined is treated as true; default supplies the initial boolean or (model) => boolean without calling handle. Use the monitor form for model-driven visibility; false hides the element through data-hx-visible="no".'
	},
	$change: {
		name: '$change',
		required: false,
		type: '{on: string | string[], handle: (event, model, context) => "repaint" | null | undefined | void | Array<"repaint" | null | undefined | void>} | Array<{on: string | string[], handle: (event, model, context) => "repaint" | null | undefined | void | Array<"repaint" | null | undefined | void>}>',
		description: 'Side-effect listener on model paths: {on, handle} or an array of those rules. on is a model path or array of paths relative to $model ("a.b", "a.b.[0]", "./x", "../x", "/abs"); handle(event, model, context) runs when one of those paths changes and its return value decides whether to repaint: return "repaint" (or a returned array containing "repaint") to request a repaint after the handlers run; return null, undefined, nothing or any other value for no repaint. $change changes no component state of its own and requires $model to resolve and subscribe to the paths.'
	},
	$disabled: {
		name: '$disabled',
		required: false,
		type: 'boolean | ((model) => boolean) | {on: string | string[], handle: (event, model, context) => boolean, default?: boolean | ((model) => boolean)}',
		description: 'Whether the component is disabled (default false). Accepts the same three forms as $visible: a boolean; a (model) => boolean function, evaluated at mount and when the function identity changes but not re-evaluated on model changes, whose returned boolean is the disabled state (true disabled, false enabled); or a monitor {on, handle, default?} whose handle(event, model, context) runs when a monitored path changes and returns the new disabled state: true disables the component, false enables it, and undefined is treated as false. Use the monitor form for model-driven disabling.'
	},
	$readonly: {
		name: '$readonly',
		required: false,
		type: 'boolean | ((model) => boolean) | {on: string | string[], handle: (event, model, context) => boolean, default?: boolean | ((model) => boolean)}',
		description: 'Whether the input is read-only (default false): the value stays visible and focusable and its text remains selectable/copyable, but it cannot be changed. Accepts the same three forms as $visible: a boolean; a (model) => boolean function, evaluated at mount and when the function identity changes but not re-evaluated on model changes, whose returned boolean is the read-only state (true read-only, false editable); or a monitor {on, handle, default?} whose handle(event, model, context) runs when a monitored path changes and returns the new read-only state: true makes the input read-only, false makes it editable, and undefined is treated as false. Use the monitor form for model-driven locking.'
	},
	minWidth: {name: 'minWidth', required: false, type: 'HxSize', description: 'Minimum width size token.'},
	width: {name: 'width', required: false, type: 'HxSize', description: 'Width size token.'},
	maxWidth: {name: 'maxWidth', required: false, type: 'HxSize', description: 'Maximum width size token.'},
	minHeight: {name: 'minHeight', required: false, type: 'HxSize', description: 'Minimum height size token.'},
	height: {name: 'height', required: false, type: 'HxSize', description: 'Height size token.'},
	maxHeight: {name: 'maxHeight', required: false, type: 'HxSize', description: 'Maximum height size token.'},
	paddingX: {name: 'paddingX', required: false, type: 'HxPadding', description: 'Horizontal padding size token (none/xs/sm/md/lg/xl = 0/4/8/12/16/20px). Compiles to data-hx-padding-x -> --hx-padding-x-this. For exact custom values use $style slot variables (--hx-padding-x-this) or unlayered CSS; raw px is not accepted by the prop.'},
	paddingY: {name: 'paddingY', required: false, type: 'HxPadding', description: 'Vertical padding size token (4/8/12/16/20px for xs..xl). CSS resolves side slots before axis slots, so paddingY is shadowed on components that declare top/bottom defaults (HxFlex, HxGrid, HxBox set paddingT/B defaults to none; HxActions uses an HxFlex root) — use paddingT + paddingB there. Components declaring only x/y defaults (button, label, inputs, selects, textarea, pickers) honour paddingY.'},
	paddingT: {name: 'paddingT', required: false, type: 'HxPadding', description: 'Top padding size token (none/xs/sm/md/lg/xl = 0/4/8/12/16/20px); sets --hx-padding-t-this. Use with paddingB instead of paddingY on flex/grid/box/actions.'},
	paddingB: {name: 'paddingB', required: false, type: 'HxPadding', description: 'Bottom padding size token (none/xs/sm/md/lg/xl = 0/4/8/12/16/20px); sets --hx-padding-b-this. Use with paddingT instead of paddingY on flex/grid/box/actions.'},
	marginX: {name: 'marginX', required: false, type: 'HxMargin', description: 'Horizontal margin size token (none/xs/sm/md/lg/xl = 0/4/8/12/16/20px); sets --hx-margin-x-this. Shadowed where the component declares left/right defaults; prefer marginL/marginR for exact side spacing. For exact pixels use $style --hx-margin-l-this/--hx-margin-r-this or numeric data-hx-margin-l/-r (-10..10) through $attrs.'},
	marginY: {name: 'marginY', required: false, type: 'HxMargin', description: 'Vertical margin size token (4/8/12/16/20px for xs..xl); sets --hx-margin-y-this. Shadowed where the component declares top/bottom margin defaults (e.g. overlay roots auto-center); prefer marginT/marginB for exact spacing. Numeric -10..10px via $attrs data-hx-margin-t/-b, arbitrary via $style slots.'},
	marginT: {name: 'marginT', required: false, type: 'HxMargin', description: 'Top margin size token (none/xs/sm/md/lg/xl); sets --hx-margin-t-this. For exact integer pixel margins pass user-settable data-hx-margin-t (-10..10) through $attrs, or set --hx-margin-t-this via $style for arbitrary values.'},
	marginR: {name: 'marginR', required: false, type: 'HxMargin', description: 'Right (inline-end in LTR) margin size token; sets --hx-margin-r-this. Numeric -10..10 via $attrs data-hx-margin-r or $style slot for arbitrary values.'},
	marginB: {name: 'marginB', required: false, type: 'HxMargin', description: 'Bottom margin size token; sets --hx-margin-b-this. Numeric -10..10 via $attrs data-hx-margin-b or $style slot for arbitrary values.'},
	marginL: {name: 'marginL', required: false, type: 'HxMargin', description: 'Left (inline-start in LTR) margin size token; sets --hx-margin-l-this. Numeric -10..10 via $attrs data-hx-margin-l or $style slot for arbitrary values.'},
	border: {name: 'border', required: false, type: 'boolean', description: 'Show the component border.'},
	borderRadius: {
		name: 'borderRadius',
		required: false,
		type: 'HxBorderRadius',
		description: 'Border radius size token.'
	},
	flexGrow: {name: 'flexGrow', required: false, type: 'number', description: 'Flex cell grow factor inside a flex parent; maps to data-hx-flex-cell-grow and CSS --hx-flex-cell-grow-this. CSS defines integer values 1..10 only (other numbers have no rule); direct children of a flex parent only.'},
	flexAlignSelf: {
		name: 'flexAlignSelf',
		required: false,
		type: 'HxFlexCellAlignSelf',
		description: 'Flex cell cross-axis alignment inside a flex parent (auto/start/end/center/baseline/stretch); maps to data-hx-align-self and --hx-align-self-this. Shares the align-self attribute with gridAlignSelf — set only one.'
	},
	gridColumn: {name: 'gridColumn', required: false, type: 'number', description: 'Grid cell start column (1-based, 1..16 CSS range) for direct HxGrid children; maps to data-hx-grid-cell-col and --hx-grid-cell-column-start-this. Set with gridRow to pin an exact cell; otherwise CSS auto-placement decides the other axis.'},
	gridColumnSpan: {name: 'gridColumnSpan', required: false, type: 'number', description: 'Grid cell column span (1..16 CSS range) for direct HxGrid children; maps to data-hx-grid-cell-cols and --hx-grid-cell-column-end-this. Default when omitted is span 3 (12/15-col grid) or 4 (16-col) — set explicitly on every direct child (12 for full-width).'},
	gridRow: {name: 'gridRow', required: false, type: 'number', description: 'Grid cell start row (1-based, 1..16 CSS range) for direct HxGrid children; maps to data-hx-grid-cell-row and --hx-grid-cell-row-start-this. Use with gridColumn to pin a cell; rows are auto-height (tallest cell).'},
	gridRowSpan: {name: 'gridRowSpan', required: false, type: 'number', description: 'Grid cell row span (1..16 CSS range) for direct HxGrid children; maps to data-hx-grid-cell-rows and --hx-grid-cell-row-end-this. Spans auto rows including gapY between them.'},
	gridJustifySelf: {
		name: 'gridJustifySelf',
		required: false,
		type: 'HxGridCellJustifySelf',
		description: 'Grid cell inline-axis alignment inside its grid area (stretch/start/end/center); maps to data-hx-justify-self and --hx-justify-self-this. Direct HxGrid children only.'
	},
	gridAlignSelf: {
		name: 'gridAlignSelf',
		required: false,
		type: 'HxGridCellAlignSelf',
		description: 'Grid cell block-axis alignment inside its grid area (stretch/start/end/center); maps to data-hx-align-self and --hx-align-self-this. Shares align-self with flexAlignSelf — set only one.'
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
		type: '({[htmlAttr]: value} & {[data-*]: value | (model, context) => value} & {emptyValued?: string[]}) | string[]',
		description: 'Pass-through DOM attributes of the rendered element, kept apart from component props. An object maps ordinary HTML attributes (id, className, role, aria-*, ...) to plain values; only data-* attributes additionally accept a (model, context) function recomputed from the model on every change. For custom styling or locating components, prefer data-* attributes (any project-specific data-* name, not only data-hx-*) over className. Components also generate their own data-hx-* attributes automatically (data-hx-page, component type markers like data-hx-input, data-hx-model-path, data-hx-visible, data-hx-disabled, data-hx-readonly, data-hx-tooltip-podium, wrapper markers like data-hx-with-label-box, data-hx-checked and prop/state attributes); those are managed internally and do not belong in $attrs. For data-* attributes, boolean true renders as an empty attribute value and false/null/undefined omit the attribute; other values are stringified. The object form may also include an emptyValued array naming attributes to set to the empty string, so flags and valued attributes can be mixed in one object, e.g. $attrs: {emptyValued: [\'data-hx-label-input-embed\', \'data-hx-label-input-prefix\'], \'data-abc\': true, \'data-efg\': \'abc\'}; explicit properties take precedence over the same name in emptyValued. A string array is shorthand only when every attribute is an empty-string flag (for flag/boolean and data-hx-* attributes), e.g. $attrs: [\'data-hx-label-input-embed\', \'data-hx-label-input-prefix\']; it cannot carry values, so use the object form with emptyValued when any value is needed. The available attribute names depend on the rendered element: see the node\'s element entry in the vocabulary bases.'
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
	type: 'PageContentOrReactNode | {content: PageContentOrReactNode, position?, zIndex?, showDelay?, hideDelay?}',
	description: 'Tooltip content and placement; content may be text or a page node. The object form accepts exactly content, position (a HxTooltipPosition value), zIndex, showDelay and hideDelay (numbers). Kept apart from props.'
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
		description: 'Validation rule of the field: with $check the node renders through its with-check wrapper (for example HxWithCheckInput) and shows the message under the field. handle(event, model, context) returns the validation result: undefined to pass (clearing any existing message), a string shown as an error-level message (same as {level: "error", message: string}), or {level: "warn" | "error", message: ReactNode} where "error" displays a red blocking message and "warn" a yellow warning; the returned message stays displayed until a later run returns a different result or undefined. on lists the model path(s) whose changes trigger validation and defaults to the node $field — list every field handle reads. $check is a single rule: run multiple checks inside handle and return the first failure. scopes limits which manual checks (context.checks.check) run the rule; value changes ignore scopes. Without $check, alwaysKeepMessageDOM, $checkBox and $checkMsg are ignored. Upload supports $check and $checkMsg but not $checkBox.'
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

/**
 * The with-label props of the `HxWithLabel` wrapper: the label row rendered
 * above the component, the tooltip on its icon and the DOM groups of the
 * wrapper div (mapped to `$domLabelBox`). Exposed on the label and input nodes.
 */
export const WITH_LABEL_FIELDS: readonly NodeFieldSpec[] = [
	{
		name: '$label',
		optional: true,
		type: 'PageContentOrReactNode',
		description: 'Label rendered above the component through the HxWithLabel wrapper, using HxLabel (strings starting with "~" are i18n keys). Content may be text, a page node or a React node. With $label or $labelTooltip the node renders through HxWithLabel; without both it renders the plain component and the other with-label options are ignored.'
	},
	{
		name: '$labelTooltip',
		optional: true,
		type: '{content: PageContentOrReactNode, icon?: \'required\' | \'info\' | \'question\' | PageContentOrReactNode, position?, zIndex?, showDelay?, hideDelay?}',
		description: 'Tooltip shown on the icon next to the label row. content is page data: text, a page node or a React node. icon selects the trigger: "required" (asterisk, danger color), "info" (info icon, info color) or "question" (question icon, primary color), defaulting to "required"; any other page content or React node is rendered as a custom icon without a preset color. The remaining fields are the shared tooltip options. Requires $labelTooltip.content.'
	},
	{
		name: '$labelBox',
		optional: true,
		type: '{$attrs?, $style?, $events?}',
		description: 'DOM groups of the HxWithLabel wrapper div: pass-through attributes, inline CSS and event handlers, applied through the component $domLabelBox. Only used when $label or $labelTooltip is set.'
	}
];

/** Children field of a container node, written after the parent options. */
export const CHILDREN_FIELD: NodeFieldSpec = {
	name: '$children',
	optional: true,
	type: 'PageContentOrReactNode[]',
	description: 'Nested nodes, written after the parent options; optional when the group has no children.'
};
