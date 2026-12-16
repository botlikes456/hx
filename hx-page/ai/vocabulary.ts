import {nodeSpecs} from './registry';
// side effect import: every component builder registers its spec, in vocabulary order
import './components';
import {BASES, TYPE_VALUES} from './spec';
import type {ElementBase, NodeSpec, TypeValues, UsagePattern, WrapNode} from './types';

export type {NodeAuthoring, NodeFieldSpec, NodeSpec, UsagePattern} from './types';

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
	/** Recommended combinations of nodes and native HX runtime capabilities. */
	readonly patterns: readonly UsagePattern[];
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

/** Recommended native-capability patterns for AI consumers and showcase stories. */
const PATTERNS: readonly UsagePattern[] = [
	{
		name: 'reactive-model-and-inherited-binding',
		when: 'Building forms or editable pages that read and write reactive application data.',
		how: 'Create the model with ERO.reactive from @hxbl/data and bind the root container with $model. Child inputs/selects only need $field; a container may set $field to resolve a sub-model first. Use $change for repaint/side-effect rules instead of duplicating model reads in React state.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-input', '$hx-select'],
		example: 'page.flex.vertical({$model: form, gapY: \'sm\'}, [input({$field: \'customer.name\', $label: \'Name\'}), flex.horizontal({$field: \'address\'}, [input({$field: \'city\'})]), button(\'Save\', {$events: {onClick: (_e, model) => save(ERO.revoke(model))}})])'
	},
	{
		name: 'native-check-validation-and-label-wrapper',
		when: 'A form field needs a label, required marker/tooltip and inline validation messages.',
		how: 'Use $label and $labelTooltip on the field node instead of wrapping it in extra flex/label nodes, and declare $check with on/scopes and a handle that returns undefined (pass), a string (error), or {level, message}. Set alwaysKeepMessageDOM to avoid layout shift and use $checkBox/$checkMsg for DOM groups of the validation wrapper and message.',
		nodes: ['$hx-input', '$hx-format-input', '$hx-textarea', '$hx-checkbox', '$hx-select', '$hx-datetime', '$hx-date', '$hx-time', '$hx-upload', '$hx-table'],
		example: 'input({$model: form, $field: \'email\', $label: \'Email\', $labelTooltip: {content: \'We never share it\', icon: \'info\'}, emitChangeDelay: 0, alwaysKeepMessageDOM: true, $check: {on: \'email\', handle: (_e, m) => !m.email ? \'Required\' : m.email.includes(\'@\') ? undefined : \'Invalid email\'}})'
	},
	{
		name: 'reactive-visibility-disabled-readonly',
		when: 'Fields or actions depend on other model values without component remounting.',
		how: 'Use $visible, $disabled and $readonly with boolean, (model) => boolean or monitor {on, handle, default} forms. For $change handlers return \'repaint\' when the UI must re-render. Prefer these native HX monitors over wrapping nodes in custom React state.',
		nodes: ['$hx-button', '$hx-input', '$hx-textarea', '$hx-select', '$hx-actions', '$hx-flex'],
		example: 'input({$model: form, $field: \'amount\', $readonly: {on: \'locked\', handle: (_e, m) => m.locked, default: false}, $disabled: {on: \'submitted\', handle: (_e, m) => m.submitted}})'
	},
	{
		name: 'native-tooltip-and-label-tooltip',
		when: 'Explaining a control or annotation on hover.',
		how: 'Use the shared $tooltip field on any node that supports it; content can be text or a page node. Use $labelTooltip with icon required/info/question for label-row help. Do not implement tooltips with ad-hoc absolute-positioned React elements.',
		nodes: ['$hx-button', '$hx-label', '$hx-input', '$hx-callout'],
		example: 'button(\'Export\', {$tooltip: {content: \'Download the current page\', position: \'top\', showDelay: 100}})'
	},
	{
		name: 'overlay-templates-and-context',
		when: 'Showing dialogs, drawers, confirmations, alerts or toasts.',
		how: 'Render overlay template nodes with a unique id and trigger them from $events handlers, whose third argument is the HxContext, with context.overlay.show(id, model). Named handle shorthands fix the id to the method name: dialog.edit(...) registers \'edit\', drawer.filters(...) registers \'filters\', overlay.detail(...) registers \'detail\', alert.<handle>(...) and toast.<handle>(...) create base variants, while alert/toast presets use nested handle methods such as alert.question.deleteConfirm(...) or toast.info.infoToast(...) (or direct preset calls with an explicit id). Hide from outside with context.overlay.hide(instanceHandle, callback?) using the native instance handle passed to the show callback. For close actions rendered inside overlay content, findClosestHxOverlayInstance(context)?.hide(...) is available, but it walks the context hierarchy to the nearest overlay instance, so it only works inside overlay content and returns undefined outside overlays; do not use it from page-level handlers or as a general replacement for the native instance handle. For confirmations use alert.question; for success/error feedback use toast presets.',
		nodes: ['$hx-overlay', '$hx-dialog', '$hx-drawer', '$hx-alert', '$hx-toast'],
		example: 'page.flex.vertical([button(\'Edit\', {$events: {onClick: (_e, model, context) => context.overlay.show(\'edit\', model)}}), dialog.edit({width: \'md\'}, [input({$field: \'name\'}), button(\'Save\', {$events: {onClick: (_e, _m, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}})]), button(\'Delete\', {$events: {onClick: (_e, model, context) => context.overlay.show(\'deleteConfirm\', model)}}), alert.question({id: \'deleteConfirm\', message: \'Delete this row?\', yes: (_e, model) => remove(model)})])'
	},
	{
		name: 'data-table-with-criteria',
		when: 'Rendering lists with sorting, filtering, fuzzy search, pagination or footer actions.',
		how: 'Bind the table model at $field to the row array; page nodes in column content receive each row as $model. Use renderPrepare for client-side filtering/sorting/pagination, or onCriteriaChanged for server-side fetches, plus pagination config on the table. Use actions/button nodes in cells/footers for row operations.',
		nodes: ['$hx-table', '$hx-actions', '$hx-button', '$hx-pagination', '$hx-label'],
		example: 'table({$model: pageModel, $field: \'rows\', rowIndex: true, pagination: {$field: \'paging\', allowedPageSizes: [10, 20]}, headers: [{title: \'Name\'}, {title: \'Status\'}, {title: \'\'}], columns: [{content: label({$field: \'name\'})}, {content: badge({$field: \'status\'})}, {content: actions({tailing: button(\'Edit\')})}], onCriteriaChanged: fetchRows})'
	},
	{
		name: 'dynamic-option-controls',
		when: 'Select, multi-select, grouped checkbox/radio or read-only option label needs static, async or dependent options.',
		how: 'Share one options source (array, sync or async function) and set optionsDependsOn to reload on model changes; onOptionsChange controls clearing or mapping when options change. Option labels/selectedLabel accept page content. Inputs bind the selected value/array through $field and can use $check/$label.',
		nodes: ['$hx-select', '$hx-m-select', '$hx-m-checkbox', '$hx-m-radio', '$hx-options-label'],
		example: 'select({$model: form, $field: \'department\', options: loadDepartments, optionsDependsOn: \'companyId\', filter: true, clearable: true, $label: \'Department\'})'
	},
	{
		name: 'layout-containers-and-model-propagation',
		when: 'Composing cards, page sections, grids or tabbed forms.',
		how: 'Use flex/grid/box/panel for layout; pass $model and optional $field on containers so descendants inherit the resolved model. Use panel for collapsible sections, tabs for content switching, buttonBar for grouped form actions and basic semantic nodes for document structure. Prefer these constructors over the component or hxc escape hatch.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-tabs', '$hx-button-bar', '$hx-basic', '$hx-separator'],
		example: 'page.grid.c12({gapX: \'md\', $model: form, paddingX: \'md\'}, [panel({title: \'Profile\', bodyColumns: 12, gridColumnSpan: 12}, [input({$field: \'profile.name\', gridColumnSpan: 6, $label: \'Name\'}), input({$field: \'profile.email\', gridColumnSpan: 6, $label: \'Email\'})]), buttonBar({tailing: [button(\'Save\', {color: \'primary\'})], gridColumnSpan: 12})])'
	},
	{
		name: 'native-dom-groups-and-events',
		when: 'A node needs HTML attributes, inline CSS, DOM event handlers or reactive data-* attributes.',
		how: 'Use $attrs, $style and $events (handlers receive event, model, context) instead of adding wrapper nodes or the rc / hxc escape hatch. Reactive data-* attributes receive (model, context) functions. For custom styling or locating components, prefer data-* attributes passed through $attrs — any project-specific data-* name is fine, not only data-hx-*; avoid className for styling hooks or component selectors. Use hxc() for HX components that have no page constructor (it lifts $model/$field and shared HX props into node fields), and rc() only for standard React components that do not follow HX prop conventions.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-button', '$hx-box', '$hx-basic'],
		example: 'button(\'Increment\', {$attrs: {\'data-testid\': \'inc\', \'data-clicks\': (m) => m.clicks ?? 0}, $style: {letterSpacing: \'0.02em\'}, $events: {onClick: (_e, m) => { m.clicks = (m.clicks ?? 0) + 1; }}})'
	},
	{
		name: 'scenario-specific-style-hooks',
		when: 'An input needs embedded prefix/suffix labels or icons, or another scenario-specific data-hx-* visual style.',
		how: 'These styles are opt-in user-set data-* attributes, not component props and not added automatically; pass them through $attrs on the target node and wrap prefix/suffix text or icons in label(...) when they need attributes. For your own custom styles or component targeting, use data-* attributes through $attrs following your project convention (not only data-hx-* names), and avoid className. The $attrs string-array shorthand only sets empty-string flags; when any attribute needs a value, use the object form with an emptyValued array for the flags (e.g. $attrs: {emptyValued: ["data-hx-label-input-embed", "data-hx-label-input-prefix"], "data-testid": "price-prefix"}). For input embedded labels set data-hx-label-input-embed on each HxLabel, add data-hx-label-input-prefix or data-hx-label-input-suffix only to text labels of that side (never to icon labels), and data-hx-label-svg-icon on icon labels; adjacent text labels on the same side lose duplicated left padding automatically. Related hooks include data-hx-button-input-embed + data-hx-button-svg-icon for compact buttons embedded in inputs, data-hx-label-single-line-ellipsis, data-hx-label-check-msg and data-hx-first-element. Do not use $attrs to write the auto-generated component attributes (data-hx-model-path, data-hx-visible, data-hx-disabled, data-hx-with-label-box, data-hx-checked, type markers, etc.); components manage those automatically.',
		nodes: ['$hx-input', '$hx-format-input', '$hx-label', '$hx-button'],
		example: 'input.number(\'@ngd8f2x\', {$model: form, $field: \'price\', prefix: [label(icon(\'house\'), {$attrs: [\'data-hx-label-input-embed\', \'data-hx-label-svg-icon\']}), label(\'$\', {$attrs: {emptyValued: [\'data-hx-label-input-embed\', \'data-hx-label-input-prefix\'], \'data-testid\': \'price-prefix\'}})], suffix: [label(\'USD\', {$attrs: [\'data-hx-label-input-embed\', \'data-hx-label-input-suffix\']})]})'
	},
	{
		name: 'upload-format-and-datetime-fields',
		when: 'Collecting files, formatted numbers/integers/datetimes or calendar values.',
		how: 'Use input.number/integer/datetime(pattern, options) for pattern kits (@n, @i, @d; datetime patterns add valueFormat/defaultValue/charPlaceholderOnEmpty), datetime/date/time for pickers with default display and value formats plus locale settings, and upload with upload/download IO functions plus read/write model transforms. All support $field binding, labels, validation and model inheritance.',
		nodes: ['$hx-format-input', '$hx-datetime', '$hx-date', '$hx-time', '$hx-upload'],
		example: 'input.number(\'@ngd8f2x\', {$model: form, $field: \'price\', $label: \'Price\'})'
	},
	{
		name: 'realistic-showcase-story',
		when: 'Building a unified demo or Storybook scenario that exercises the entire catalog.',
		how: 'Combine a page root layout with an ERO model, native validation/labels/tooltips, reactive visibility/disabled/readonly, dynamic options, tables or tabs, native overlays triggered via context.overlay.show, and toast feedback. Use icons, basic semantic nodes and layout primitives instead of raw HTML or custom React form controls.',
		nodes: ['page.flex', 'page.grid', '$hx-panel', '$hx-tabs', '$hx-table', '$hx-actions', '$hx-alert', '$hx-toast', '$hx-upload'],
		example: 'page.flex.vertical({$model: appModel, gapY: \'md\', paddingX: \'lg\'}, [callout.info({message: \'Complete the order form\'}), panel({title: \'Order\', collapsible: true}, [grid.c12({gapX: \'md\'}, [input({$field: \'order.customer\', gridColumnSpan: 6, $label: \'Customer\', $check: {handle: (_e, m) => m.order.customer ? undefined : \'Required\'}})])]), buttonBar({tailing: [button(\'Submit\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'submitConfirm\', m)}})]}), alert.question.submitConfirm({message: \'Submit order?\', yes: () => submit()}), toast.success.saved({message: \'Saved\'})])'
	}
];

/** Reading instructions for the vocabulary, written for AI consumers. */
const GUIDE = [
	'This file describes how to build an HX page as a tree of nodes.',
	'- The DSL is the declarative form of the HX React components: every node renders exactly one Hx component, so a page tree is logically identical to writing the same components in React/JSX. The component props are documented in the hx-docs component pages — consult them whenever a prop is unclear.',
	'- A page is one root node: "$hx-flex" or "$hx-grid". Every node is an object with a "$nodeType" and the fields listed for that type under "nodes". Nodes nest through the "$children" field, which is always written last. Container nodes are flex, grid, box, panel, basic, overlay, dialog and drawer; tabs and table carry nested page content in their fields instead.',
	'- "wrap_nodes" lists the optional page-level wrappers ("page.*"): a wrapper call builds the same node as the plain factory and marks it as the page root. A node\'s "authoring.wraps" names the wrapper entry that applies to it.',
	'- Component props sit at the top level of a node. The three DOM groups — "$attrs", "$style" and "$events" — and "$tooltip" are kept apart from them; the tooltip is a page-level composition, not a DOM attribute. Some leaf nodes (icon, basic) accept only the DOM groups their component supports.',
	'- Each node has an "element" key pointing into "bases". "bases"[element].attrs lists the HTML attribute names the node\'s "$attrs" group accepts: ordinary attributes take plain values, and "data-*" attributes additionally accept a (model, context) => value function recomputed from the model on every change. For data-* attributes, boolean true renders as an empty attribute value and false/null/undefined omit the attribute; other values are stringified. For custom styling or locating components, prefer data-* attributes passed through $attrs — any project-specific data-* name is fine, not only data-hx-*; avoid className for styling hooks or component selectors. "$attrs" is either an object mapping attribute names to values, or a string array of attribute names that is shorthand for setting each named attribute to the empty string (handy when every attribute is an empty-string flag like data-hx-* markers, e.g. $attrs: ["data-hx-label-input-embed", "data-hx-label-input-prefix"]). Inside the object form, an "emptyValued" array lists attribute names to set to the empty string, so flags and valued attributes can be mixed in one object, e.g. $attrs: {"emptyValued": ["data-hx-label-input-embed", "data-hx-label-input-prefix"], "data-abc": true, "data-efg": "abc"}; explicit properties take precedence over the same name in emptyValued. The array form cannot carry values; whenever any attribute needs a value, use the object form with "emptyValued" for the flags. "bases"[element].events lists the "onXxx" handler names the node\'s "$events" group accepts. "$style" is CSSProperties and "$tooltip" is described on the field itself.',
	'- Components also generate their own data-hx-* attributes automatically; these are managed internally and should not be passed through $attrs. Key generated attributes: data-hx-page on page roots; component type markers such as data-hx-flex, data-hx-grid, data-hx-label, data-hx-input, data-hx-select and data-hx-button; data-hx-model-path for the resolved reactive model path from $model/$field (e.g. data-hx-model-path="order.customer.name", omitted when unbound); data-hx-visible ("" when visible, "no" when hidden); data-hx-disabled and data-hx-readonly ("" when active, omitted otherwise); data-hx-tooltip-podium on elements with $tooltip; wrapper markers data-hx-with-label-box/row/text/icon and data-hx-with-check/data-hx-with-check-box; check state data-hx-checked ("warn" or "error") and data-hx-label-check-msg; and reflected state or props such as data-hx-checkbox-checked, data-hx-radio-checked, data-hx-label-text, data-hx-color, data-hx-border, data-hx-border-radius and data-hx-padding-x. App roots and portals add data-hx-root and data-hx-portal-root. Use these attributes for selectors and assertions; for custom styling or targeting add your own data-* attributes through $attrs. See the hx-docs data-hx-* Attributes page for the complete list.',
	'- When a field\'s "type" is a name listed under "types", that entry holds the field\'s allowed values. Fields without a listed type take the values their "type" string describes.',
	'- A field may carry a "default": the value used when the field is omitted. Its "defaultConfig" names the configHx* function and settings key that can override that default; scan the host app for calls to that function to know whether the default has been changed. The same defaults can also be set through HxSettings: the fluent HxSettings.<component>({...}) calls or one HxSettings.setup({<component>: {...}}) call — both dispatch to the same configHx* functions, so scanning for either covers both. If the value you would write for a field equals its effective default (the documented default, or the host-configured override), omit the field; only write fields whose value differs from the default.',
	'- "$"-prefixed fields bind the node to the reactive model: $model is the object, $field the path inside it. $visible, $disabled and $readonly (form fields) accept a boolean, a (model) => boolean function, or a monitor; $change accepts {on, handle} or an array of rules; $check (form fields that expose validation) is a validation rule; $label, $labelTooltip and $labelBox render the component through the HxWithLabel wrapper, adding a label row and an optional tooltip icon above it. Read each field\'s description for its forms, defaults and handler return values. Event handlers and the $-prop functions are code, not JSON.',
	'- $model propagates down the tree: flex, grid, box, panel, tabs and basic containers pass their model (or the sub-model resolved from their own $field) to their direct child components, and nested containers keep propagating it, so descendant nodes can omit $model and use $field relative to the inherited model. An explicit child $model overrides the inherited one. The component escape-hatch node does not propagate the model to its children. Overlay templates receive the model passed to context.overlay.show(id, model); page nodes in their content can omit $model.',
	'- Shared props are applied selectively per node: "common" lists only the shared Hx prop blocks the component accepts (for example $disabled is absent on flex/grid/panel/tabs/table/pagination, and overlay nodes have no HxCommonProps size/spacing tokens). Never assume a common prop exists on every node; check the node\'s fields.',
	'- Overlay nodes (overlay, dialog, drawer, alert, toast) are templates registered by a unique id. Named handle shorthands fix the id to the method name: dialog.edit(...), drawer.filters(...), overlay.detail(...), alert.<handle>(...) and toast.<handle>(...) register those method names as ids; preset handles such as alert.question.deleteConfirm(...) and toast.question.questionToast(...) (or an alias like const infoToast = toast.info; infoToast.someName(...)) also use the final method name as id, while direct preset calls require an explicit id. Show templates from event handlers with context.overlay.show(id, model). To hide from outside use context.overlay.hide(instanceHandle, callback?) with the native instance handle passed to the show callback; for close actions rendered inside overlay content, findClosestHxOverlayInstance(context)?.hide(...) is available, but it relies on the context hierarchy to find the nearest overlay instance, so it only works inside overlay content and returns undefined elsewhere. Toast defaults to corner top-right and auto-dismiss; alert does not dismiss on backdrop/Escape. Use alert.question for confirmations.',
	'- The "patterns" array lists recommended combinations of nodes with native HX capabilities (reactive models, validation, labels/tooltips, overlays, tables, dynamic options and layout propagation). Prefer these patterns over ad-hoc React wrappers, and consult it when designing stories or realistic page scenarios.',
	'- Some visual styles are scenario-specific, opt-in data-hx-* hooks rather than props; components do not add them automatically. Pass them through $attrs on the target node (wrap prefix/suffix text in label(...) so it can carry attributes). For input embedded labels use data-hx-label-input-embed on every HxLabel, data-hx-label-input-prefix or data-hx-label-input-suffix only on text HxLabels of that side (not on icon labels), and data-hx-label-svg-icon on icon HxLabels; see the "scenario-specific-style-hooks" pattern for the full list and examples.',
	'- authoring.examples shows the same node from a minimal call to a fully loaded one, in order.\n- For an HX component without a dedicated constructor use hxc(component, options?, children?): its node lifts $model, $field, common HX props, reactive state, DOM groups and $tooltip into fields, while remaining component-specific props stay in props. Use rc() only for standard React components or native tags that do not use HX props.',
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
			'Page DSL vocabulary: the declarative form of the HX React components. Build a tree with page.flex.vertical, page.flex.horizontal, page.grid, flex.horizontal, flex.vertical, grid, box, panel, tabs, table, form controls, overlays and the remaining constructors, then pass it to renderPage; the component props are documented in hx-docs.',
		guide: GUIDE,
		example: 'page.flex.vertical({gapY: \'md\'}, [label(\'Order\'), input({$field: \'order.no\'}), flex.horizontal([button(\'New order\'), button(\'Export\')])])',
		nodes: NODES,
		wrap_nodes: WRAP_NODES,
		types: TYPE_VALUES,
		bases: BASES,
		patterns: PATTERNS
	};
};
