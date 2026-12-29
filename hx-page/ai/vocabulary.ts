import {nodeSpecs} from './registry';
// side effect import: every component builder registers its spec, in vocabulary order
import './components';
import {BASES, TYPE_VALUES} from './spec';
import type {
	AiRule,
	ApiAsset,
	ApiIndexAsset,
	ApiIndexEntry,
	CompositionEntry,
	ElementBase,
	NodeCatalogEntry,
	NodeFieldSpec,
	NodeIndexAsset,
	NodeIndexEntry,
	NodeSpec,
	PageExamplesAsset,
	PatternIndexAsset,
	PatternIndexEntry,
	PatternsAsset,
	ReferenceAsset,
	ResolvedNodeAsset,
	SharedFieldSpec,
	SkillMaterializationGuide,
	TypeValues,
	UsagePattern,
	VocabularyFileRef,
	VocabularyNode,
	VocabularyNodeField,
	WrapNode
} from './types';
import {COMPOSITION, NODE_CATALOG, REFERENCE, SKILL_MATERIALIZATION} from './reference';
import {PAGE_EXAMPLES} from './page-examples';
import {API_DESCRIPTION, API_HOW_TO_USE, API_PACKAGES} from './api';
import {AI_RULES} from './rules';
import {buildBootstrap} from './bootstrap';

export type {
	AiRule,
	ApiAsset,
	ApiExportEntry,
	ApiExportKind,
	ApiGroup,
	ApiIndexAsset,
	ApiIndexEntry,
	ApiPackage,
	CompositionEntry,
	NodeAuthoring,
	NodeCatalogEntry,
	NodeFieldSpec,
	NodeIndexAsset,
	NodeIndexEntry,
	NodeSpec,
	PageDesignAction,
	PageDesignField,
	PageDesignSpec,
	PageDesignTable,
	PageExample,
	PageExamplesAsset,
	PatternIndexAsset,
	PatternIndexEntry,
	PatternsAsset,
	ReferenceAsset,
	ReferenceEntry,
	ReferenceTopic,
	ResolvedNodeAsset,
	SharedFieldSpec,
	SkillMaterializationGuide,
	UsagePattern,
	UsagePatternExampleFormat,
	UsagePatternKind,
	VocabularyFileRef,
	VocabularyNode,
	VocabularyNodeField
} from './types';

export interface PageVocabulary {
	readonly version: string;
	readonly description: string;
	/** Where to start: this file holds nodes; companion files hold patterns, reference, examples and APIs. */
	readonly how_to_use: string;
	/** How to read this file: node tree rules, group layout, element and types lookup. */
	readonly guide: string;
	readonly example: string;
	/** Page-level wrappers: build the wrapped node and mark it as the page root. */
	readonly wrap_nodes: readonly WrapNode[];
	/** Reusable field type expressions referenced by name from field.type. */
	readonly field_types: Readonly<Record<string, string>>;
	/** Shared field definitions merged under nodes[].fields[] by field name. */
	readonly shared_fields: Readonly<Record<string, SharedFieldSpec>>;
	/** Node entries: field entries override shared_fields[name] when present. */
	readonly nodes: readonly VocabularyNode[];
	/** Shared type names (HxGap, HxColor, ...) with the values fields may use. */
	readonly types: TypeValues;
	/** Per rendered element: the pass-through attrs and event handlers its nodes accept. */
	readonly bases: Record<string, ElementBase>;
	/** Node catalog grouping nodes by area and component/role. */
	readonly catalog: readonly NodeCatalogEntry[];
	/** Composition-only exports and the page nodes that represent them. */
	readonly composition: readonly CompositionEntry[];
	/** Companion split assets shipped next to vocabulary.json (content lives only in those files). */
	readonly files: {
		readonly patterns: VocabularyFileRef;
		readonly reference: VocabularyFileRef;
		readonly page_examples: VocabularyFileRef;
		readonly api: VocabularyFileRef;
	};
	/** How AI assistants should materialize patterns/reference into host-project skills. */
	readonly skill_materialization: SkillMaterializationGuide;
	/** Hard and recommended rules for AI agents; single source also rendered into bootstrap.md. */
	readonly rules: readonly AiRule[];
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
		tags: ['reactive', 'model', 'inherited', 'binding'],
		related: ['reactive-visibility-disabled-readonly', 'ero-model-path-and-array-gotchas', 'layout-containers-and-model-propagation'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Building forms or editable pages that read and write reactive application data.',
		how: 'Create the model with ERO.reactive from @hxbl/data and bind the root container with $model. Child inputs/selects only need $field; a container may set $field to resolve a sub-model first. Use $change for repaint/side-effect rules instead of duplicating model reads in React state.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-input', '$hx-select'],
		example: 'page.flex.vertical({$model: form, gapY: \'sm\'}, [input({$field: \'customer.name\', $label: \'Name\'}), flex.horizontal({$field: \'address\'}, [input({$field: \'city\'})]), button(\'Save\', {$events: {onClick: (_e, model) => save(ERO.revoke(model))}})])'
	},
	{
		name: 'native-check-validation-and-label-wrapper',
		tags: ['native', 'check', 'validation', 'label', 'wrapper'],
		related: ['form-submit-and-check-dispatch', 'plain-text-props-not-label-nodes'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'A form field needs a label, required marker/tooltip and inline validation messages.',
		how: 'Use $label and $labelTooltip on the field node instead of wrapping it in extra flex/label nodes, and declare $check with on/scopes and a handle that returns undefined (pass), a string (error), or {level, message}. Set alwaysKeepMessageDOM to avoid layout shift and use $checkBox/$checkMsg for DOM groups of the validation wrapper and message. Pass plain strings or ~i18n keys for $label, $labelTooltip.content (a string is translated by the tooltip) and message strings — they are rendered through HxLabel, so do not pass label(...) nodes there. Upload supports $check/$checkMsg but not $checkBox.',
		nodes: ['$hx-input', '$hx-format-input', '$hx-textarea', '$hx-checkbox', '$hx-radio', '$hx-m-checkbox', '$hx-m-radio', '$hx-select', '$hx-m-select', '$hx-datetime', '$hx-date', '$hx-time', '$hx-upload', '$hx-table'],
		example: 'input({$model: form, $field: \'email\', $label: \'Email\', $labelTooltip: {content: \'We never share it\', icon: \'info\'}, emitChangeDelay: 0, alwaysKeepMessageDOM: true, $check: {on: \'email\', handle: (_e, m) => !m.email ? \'Required\' : m.email.includes(\'@\') ? undefined : \'Invalid email\'}})'
	},
	{
		name: 'form-value-conversion-and-commit',
		tags: ['form', 'value', 'conversion', 'commit'],
		related: ['upload-format-and-datetime-fields', 'form-control-sizing-and-commit', 'dynamic-option-controls'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Stored model values have a different shape than displayed control values, or controls need custom commit timing.',
		how: 'Use toModel(value, context) to convert a control value into the stored model value and fromModel(value, context) to convert a stored model value into the control value. Only input (including format-input), m-select and m-checkbox expose both transforms; select, m-radio, textarea, checkbox and radio do not. For boolean/custom single values use checkbox/radio values: [checkedValue, uncheckedValue, predicate?] (a third element decides whether a model value counts as checked); m-radio is a single-choice group with strict equality and a single bound value (not an array), while m-checkbox binds a selected array, compares loosely, supports maxChecked and writes undefined when empty. m-select transforms the selected array; upload read/write transform the stored file array; pagination read/write transform pagination data. Empty input/format-input commits undefined (never \'\'), model \'\' normalizes to undefined. Commit timing: emitChangeDelay defaults 150ms (model writes silently immediately, change event delayed), emitChangeOnBlur writes silently and emits on blur/Enter, selectAll defaults true. fromModel must accept null/undefined and return the same type the control expects; keep the ERO model shape aligned with the API payload so validation and display do not fight each other.',
		nodes: ['$hx-input', '$hx-format-input', '$hx-select', '$hx-m-select', '$hx-m-checkbox', '$hx-m-radio', '$hx-checkbox', '$hx-radio', '$hx-upload', '$hx-pagination'],
		example: '(() => { const model = ERO.reactive({price: 12.5, tags: \'a,b\', agreed: \'Y\', files: []}); return flex.vertical({$model: model, gapY: \'md\'}, [input.number(\'@ngf2\', {$field: \'price\', toModel: (value) => value == null ? (void 0) : Number(value), fromModel: (value) => value == null ? \'\' : String(value)}), mSelect({$field: \'tags\', options: tagOptions, toModel: (selected) => selected == null ? \'\' : selected.join(\',\'), fromModel: (value) => value == null || value === \'\' ? [] : String(value).split(\',\')}), checkbox(\'Agree\', {$field: \'agreed\', values: [\'Y\', \'N\']}), upload({$field: \'files\', upload: uploadFiles, download: downloadFile, read: (value) => value ?? [], write: (files) => files})]); })()'
	},
	{
		name: 'form-submit-and-check-dispatch',
		tags: ['form', 'submit', 'check', 'dispatch'],
		related: ['native-check-validation-and-label-wrapper', 'destructive-confirmation-and-feedback'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Submitting a form, saving an overlay or running a scoped validation pass after binding fields with $check.',
		how: 'Declare validation on each field with $check = {on?, handle, scopes?}; handle returns undefined (pass), a string (error) or {level: \'warn\' | \'error\', message}. When on is omitted the rule follows $field; cross-field rules should list every relevant path in on. For save/submit buttons call context.checks.check(callback, {scopes?, autofocus?, ignoreWarn?}) instead of validating manually. Every validated component registers its rule with the provider, so one check() call runs all matching rules and updates their messages; the callback is asynchronous and receives {hasError: boolean, errors?: Array<{error, context, el?}>} after all rules ran and messages rendered. Normal results: {hasError: false} when all pass; {hasError: true, errors} when any rule returned a message (warn counts as an error). Fail-closed: a rule that throws synchronously or exceeds invokeTimeout (default 100ms, min 100) yields {hasError: true, errors: []} — treat hasError true with no errors as an evaluation failure and do not submit. scopes: a rule with scopes runs only for a dispatch that names one of them (a dispatch without scopes or with HxAnyCheckScope runs every rule); value changes ignore scopes. autofocus/ignoreWarn defaults come from configHxWithCheckContext (autoFocusFirst true, ignoreWarn false). Set alwaysKeepMessageDOM: true on form fields to avoid layout shift. The manual event has pathToParent HxManualCheckField. Do not use React hooks in handlers or skip check() by inspecting only one field when multiple rules exist.',
		nodes: ['$hx-flex', '$hx-input', '$hx-format-input', '$hx-textarea', '$hx-checkbox', '$hx-radio', '$hx-m-checkbox', '$hx-m-radio', '$hx-select', '$hx-m-select', '$hx-datetime', '$hx-date', '$hx-time', '$hx-upload', '$hx-table', '$hx-button'],
		example: '(() => { const form = ERO.reactive({values: {name: \'\', agreed: false}}); return page.flex.vertical({gapY: \'md\', $model: form}, [input({$field: \'values.name\', $label: \'Name\', alwaysKeepMessageDOM: true, $check: {handle: (_e, m) => m.values.name ? undefined : \'Name is required\'}}), checkbox(\'Agree\', {$field: \'values.agreed\', alwaysKeepMessageDOM: true, $check: {scopes: \'save\', handle: (_e, m) => m.values.agreed ? undefined : \'Confirm the terms\'}}), button(\'Save\', {color: \'primary\', $events: {onClick: (_e, m, ctx) => ctx.checks.check(({hasError}) => { if (!hasError) { save(m); } }, {scopes: \'save\'})}})]) })()'
	},
	{
		name: 'reactive-visibility-disabled-readonly',
		tags: ['reactive', 'visibility', 'disabled', 'readonly'],
		related: ['reactive-model-and-inherited-binding', 'reactive-model-reads-and-repaint', 'dynamic-option-controls'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Fields, sections or actions depend on other model values without remounting components.',
		how: 'Use monitor objects {on: path | [paths], handle: (event, model, context) => boolean, default?: boolean | (model) => boolean} for $visible, $disabled and $readonly when the state is model-driven: monitors register ERO subscriptions and update the component. Boolean values are static; plain (model) => boolean functions are evaluated at mount and when the function identity changes, but are NOT registered as monitors and are not re-evaluated on model changes (see the field descriptions) — use an object monitor for anything that must react to another field. For $change use {on, handle} (or an array of rules) and return \'repaint\' when the component subtree must re-render after a model write. Do not replace these native HX monitors with custom React state.',
		nodes: ['$hx-button', '$hx-input', '$hx-textarea', '$hx-select', '$hx-actions', '$hx-flex'],
		example: 'input({$model: form, $field: \'amount\', $readonly: {on: \'locked\', handle: (_e, m) => m.locked, default: false}, $disabled: {on: \'submitted\', handle: (_e, m) => m.submitted}})'
	},
	{
		name: 'native-tooltip-and-label-tooltip',
		tags: ['native', 'tooltip', 'label'],
		related: ['plain-text-props-not-label-nodes', 'overlay-and-popup-sizing'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Explaining a control or annotation on hover.',
		how: 'Use the shared $tooltip field on any node that supports it; content can be text or a page node. Use $labelTooltip with icon required/info/question for label-row help. Do not implement tooltips with ad-hoc absolute-positioned React elements.',
		nodes: ['$hx-button', '$hx-label', '$hx-input', '$hx-callout'],
		example: 'button(\'Export\', {$tooltip: {content: \'Download the current page\', position: \'top\', showDelay: 100}})'
	},
	{
		name: 'overlay-templates-and-context',
		tags: ['overlay', 'templates', 'context'],
		related: ['overlay-and-popup-sizing', 'destructive-confirmation-and-feedback'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Showing dialogs, drawers, confirmations, alerts or toasts.',
		how: 'Render overlay template nodes with a unique id and trigger them from $events handlers, whose third argument is the HxContext, with context.overlay.show(id, model). Named handle shorthands fix the id to the method name: dialog.edit(...) registers \'edit\', drawer.filters(...) registers \'filters\', overlay.detail(...) registers \'detail\', alert.<handle>(...) and toast.<handle>(...) create base variants, while alert/toast presets use nested handle methods such as alert.question.deleteConfirm(...) or toast.info.infoToast(...) (or direct preset calls with an explicit id). Hide from outside with context.overlay.hide(instanceHandle, callback?) using the native instance handle passed to the show callback. For close actions rendered inside overlay content, findClosestHxOverlayInstance(context)?.hide(...) is available, but it walks the context hierarchy to the nearest overlay instance, so it only works inside overlay content and returns undefined outside overlays; do not use it from page-level handlers or as a general replacement for the native instance handle. For confirmations use alert.question; for success/error feedback use toast presets.',
		nodes: ['$hx-overlay', '$hx-dialog', '$hx-drawer', '$hx-alert', '$hx-toast'],
		example: '(() => { let handle: string | undefined; return page.flex.vertical([button(\'Edit\', {$events: {onClick: (_e, model, context) => context.overlay.show(\'edit\', model, (instance) => { handle = instance; })}}), button(\'Close externally\', {$events: {onClick: (_e, _m, context) => { if (handle != null) { context.overlay.hide(handle, () => (void 0)); } }}}), dialog.edit({width: \'md\'}, [input({$field: \'name\'}), button(\'Save\', {$events: {onClick: (_e, _m, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}})]), button(\'Delete\', {$events: {onClick: (_e, model, context) => context.overlay.show(\'deleteConfirm\', model)}}), alert.question({id: \'deleteConfirm\', message: \'Delete this row?\', yes: (_e, model) => remove(model)})]); })()'
	},
	{
		name: 'data-table-with-criteria',
		tags: ['data', 'table', 'criteria'],
		related: ['list-page-toolbar-filters-and-bulk-actions', 'table-layout-metrics-and-columns', 'table-nested-and-group-rows', 'table-inline-add-and-bulk-removal'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Rendering lists with sorting, filtering, fuzzy search, pagination or footer actions.',
		how: 'Bind $field to the row array; page nodes in column content receive each row as their $model. Client-side tables need a pagination model with pageNumber, pageSize, totalPages and totalItems before rendering; provide renderPrepare($model, data, context) to return the full filtered/sorted row list (do not slice it yourself — the table slices the returned rows by pagination), mutating data.pagination (totalItems, totalPages, pageNumber, pageSize) in place so the footer syncs. The first argument is the table\'s bound model object — the parent object that contains the $field row array (read rows via $model.<field>, e.g. $field "orders" -> $model.orders), NOT the row array itself. Omit onCriteriaChanged for pure client-side tables; for server-side data use it to fetch rows and write them plus pagination back to the model (reject to roll back). Do not attach ERO.on listeners to pagination data fields (the component writes intermediate values); use pagination callbacks instead. Headers, sort/filter texts, fuzzy/filter placeholders, noData/popup/button keys and pagination *Key props are plain strings or ~i18n keys (rendered through HxLabel); columns[].content and buttons.custom are direct content slots — use label(...) or page nodes there (raw string buttons.custom is not vertically aligned with footer buttons). Table cell merging uses col/row/cols/rows on header/column entries, not gridColumnSpan; put gridColumnSpan on the table node when the table is a grid child. Use actions/button nodes in cells/footers for row operations.',
		nodes: ['$hx-table', '$hx-actions', '$hx-button', '$hx-pagination', '$hx-label', '$hx-badge'],
		example: 'table({$model: pageModel, $field: \'rows\', rowIndex: true, pagination: {$field: \'paging\', allowedPageSizes: [10, 20], totalItemsKey1: \'Total\', totalItemsKey2: \'rows\'}, headers: [{title: \'Name\'}, {title: \'Status\'}, {title: \'Actions\'}], columns: [{content: label({$field: \'name\'})}, {content: badge({$field: \'status\'})}, {content: actions({leading: \'Manage\', paddingT: \'xs\', paddingB: \'xs\', tailing: [button(\'Edit\')]})}], renderPrepare: prepareRows, buttons: {addInlineRow: () => ({}), custom: label(\'Paged locally\')}})'
	},
	{
		name: 'table-nested-and-group-rows',
		tags: ['table', 'nested', 'group', 'rows'],
		related: ['data-table-with-criteria', 'table-inline-add-and-bulk-removal'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'A table needs expandable detail rows under data rows, summary/group rows, or pinned columns.',
		how: 'When columns is a function (tableModel, rows, row, rowIndex) => cell entries, the returned array may append extra content after the standard cells for that data row. Append one {nested: true, content} cell at the end to add an expandable nested row (spans every column except the operator/first column); it shares the rowIndex column when rowIndex is true, otherwise an operator column of nestedRowOperatorWidth (32px) is inserted, and set nestedRow: true when nested cells are returned from a function without rowIndex (static arrays, or rowIndex on, are auto-detected). Append one more array after the standard cells to add a group row: its items are standard column cells (support cols/rows) and/or {fullLine: true, content} cells that grab all columns, ignore col/cols and stay pinned inline-start. In a multi-line group, cells starting on later lines set row starting at 1 within the group cells; group cells are appended after the nested cell and apply only to the data row that produced them. Group cells hover independently; nestedRowHover/nestedRowIndependentHover control nested-cell hover (defaults nestedRowHover false and nestedRowIndependentHover true: standard row highlights standard cells and the nested cell highlights like the standard row). fixedStartColumns/fixedEndColumns pin the first/last N grid columns (including rowIndex) and scrollHeight makes headers sticky. Use columns functions for row-specific groups, not static arrays.',
		nodes: ['$hx-table', '$hx-label', '$hx-badge', '$hx-actions'],
		example: 'table({$model: pageModel, $field: \'rows\', rowIndex: true, headers: [{title: \'ID\'}, {title: \'Name\'}, {title: \'Score\'}], columns: (tableModel, rows, row, rowIndex) => { const std = [{content: label({$field: \'id\'})}, {content: label({$field: \'name\'})}, {content: label({$field: \'score\'})}]; const extra = row.score < 80 ? [[{fullLine: true, content: label(\'Low score\')}]] : []; return [...std, ...extra]; }})'
	},
	{
		name: 'table-inline-add-and-bulk-removal',
		tags: ['table', 'inline', 'add', 'bulk', 'removal'],
		related: ['data-table-with-criteria', 'table-row-actions-and-row-height', 'table-nested-and-group-rows', 'list-page-toolbar-filters-and-bulk-actions'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'A table needs inline row creation or built-in bulk removal with row selection checkboxes.',
		how: 'Table footer buttons act on the model array bound to $field. buttons.addInlineRow: true appends an empty object {} to the array; a function () => row appends the returned row object and renders it in place. The bound value must be an array (null/undefined is treated as empty on add); with renderAsForm an object model is rejected for add/remove and logs a console error. removeSelectedRows: true removes the rows in the table remove queue; removeRenderedRows: true removes the rows currently rendered (the current page); removeAllRows: true clears the model (writes undefined when the array becomes empty); acrossPagesRemoveQueue defaults true (selected rows from other pages stay in the queue; false prunes it to the current page). Rows enter the remove queue through the table selection components, which are plain React context components and must be placed with rc(...), not hxc: rc(HxTableHeaderSelectToRemoveQueue) in a header cell (optional select-all for the rendered page) and rc(HxTableRowSelectToRemoveQueue) in a column cell; import them from @hxbl/components. buttons.custom is direct content (use label(...) or a page node), and buttons.*Key labels accept content. renderAsForm: true treats an object model as a single form-like row (normally with ignoreHeaders: true) and disables row hover. For custom bulk operations keep selection in the model (for example a checkbox column bound to a row flag) and confirm destructive bulk deletion with alert.question naming the affected count.',
		nodes: ['$hx-table', 'rc', '$hx-label', '$hx-button', '$hx-alert'],
		example: '(() => { const model = ERO.reactive({rows: [{name: \'Ada\'}], paging: {pageNumber: 1, pageSize: 10, totalPages: 1, totalItems: 1}}); return table({$model: model, $field: \'rows\', headers: [{title: rc(HxTableHeaderSelectToRemoveQueue), width: 40}, {title: \'Name\'}], columns: [{content: rc(HxTableRowSelectToRemoveQueue)}, {content: label({$field: \'name\'})}], pagination: {$field: \'paging\'}, buttons: {addInlineRow: () => ({name: \'\'}), removeSelectedRows: true, removeAllRows: true}, acrossPagesRemoveQueue: false}); })()'
	},
	{
		name: 'dynamic-option-controls',
		tags: ['dynamic', 'option', 'controls'],
		related: ['form-value-conversion-and-commit', 'reactive-visibility-disabled-readonly'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Select, multi-select, grouped checkbox/radio or read-only option label needs static, async or dependent options.',
		how: 'Share one options source (array, sync or async function) and set optionsDependsOn to reload on model changes; onOptionsChange controls clearing or mapping when options change: \'none\' keeps the current value, \'clear\' (default for select/mSelect/mCheckbox/mRadio) sets it to null on every dependent reload even if the value still exists in the new options, and a mapper receives the reloaded options and returns the new HxSelectOption or undefined to clear; the first load is excluded and optionsLabel has no clear default. Option labels/selectedLabel accept page content, but static option text should be plain strings or ~i18n keys because the components render option labels through HxLabel with adapted option styles — do not pass label(...) nodes. Inputs bind the selected value/array through $field and can use $check/$label (plain strings for labels). The bound value is a single value for select, m-radio and options-label; m-radio is a single-choice group (strict equality) with no toModel/fromModel. The bound value is an array for m-select and m-checkbox, which are the only option controls with toModel/fromModel transforms (input/format-input also expose toModel/fromModel for display/model conversion; see form-value-conversion-and-commit).',
		nodes: ['$hx-select', '$hx-m-select', '$hx-m-checkbox', '$hx-m-radio', '$hx-options-label'],
		example: 'select({$model: form, $field: \'department\', options: loadDepartments, optionsDependsOn: \'companyId\', filter: true, clearable: true, $label: \'Department\'})'
	},
	{
		name: 'layout-containers-and-model-propagation',
		tags: ['layout', 'containers', 'model', 'propagation'],
		related: ['reactive-model-and-inherited-binding', 'grid-layout-containers'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Composing cards, page sections, grids or tabbed forms.',
		how: 'Use flex/grid/box/panel for layout; pass $model and optional $field on containers so descendants inherit the resolved model. Use panel for collapsible sections, tabs for content switching, buttonBar for grouped form actions and basic semantic nodes for document structure. Prefer these constructors over the component or hxc escape hatch.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-tabs', '$hx-button-bar', '$hx-basic', '$hx-separator'],
		example: 'page.grid.c12({gapX: \'md\', $model: form, paddingX: \'md\'}, [panel({title: \'Profile\', bodyColumns: 12, gridColumnSpan: 12}, [input({$field: \'profile.name\', gridColumnSpan: 6, $label: \'Name\'}), input({$field: \'profile.email\', gridColumnSpan: 6, $label: \'Email\'})]), buttonBar({tailing: [button(\'Save\', {color: \'primary\'})], gridColumnSpan: 12})])'
	},
	{
		name: 'native-dom-groups-and-events',
		tags: ['native', 'dom', 'groups', 'events'],
		related: ['scenario-specific-style-hooks', 'styling-tokens-slots-and-rtl'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'A node needs HTML attributes, inline CSS, DOM event handlers or reactive data-* attributes.',
		how: 'Use $attrs, $style and $events (handlers receive event, model, context) instead of adding wrapper nodes or the rc / hxc escape hatch. The model argument is the node resolved model: the inherited container model for normal nodes, the row object for content inside table cells, and the model passed to context.overlay.show for overlay content. Mutating that model in an onClick handler is allowed, but model writes do not automatically re-render every component (use reactive monitors or an ancestor $change repaint — see reactive-model-reads-and-repaint). Reactive data-* attributes receive (model, context) functions. Button and label click handlers are guarded by the repeated-event (AEMT) guard: a transient data-hx-aemt-click attribute marks the element while the handler runs, a second click is ignored, a promise-returning handler holds the guard until it settles, and a promise still pending after 10s logs an error unless the element has data-hx-aemt-suppress-error-report; only the handler own promise is tracked. For custom styling or locating components, prefer data-* attributes passed through $attrs — any project-specific data-* name is fine, not only data-hx-*; avoid className for styling hooks or component selectors. Use hxc() for HX components that have no page constructor (it lifts $model/$field and shared HX props into node fields), and rc() only for standard React components that do not follow HX prop conventions.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-button', '$hx-box', '$hx-basic', '$hx-table', '$hx-overlay'],
		example: 'button(\'Increment\', {$attrs: {\'data-testid\': \'inc\', \'data-clicks\': (m) => m.clicks ?? 0}, $style: {letterSpacing: \'0.02em\'}, $events: {onClick: (_e, m) => { m.clicks = (m.clicks ?? 0) + 1; }}})'
	},
	{
		name: 'content-slots-and-react-nodes',
		tags: ['content', 'slots', 'react', 'nodes'],
		related: ['plain-text-props-not-label-nodes', 'escape-hatch-hxc-and-rc'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Filling children, labels, table cells, tabs, options, tooltips or footer content with plain text, numbers, React elements or nested page nodes.',
		how: 'Every $children entry and every content slot typed PageContentOrReactNode (button/label/badge/checkbox/radio text, basic children, actions/buttonBar leading and tailing, tabs content headers and bodies, table headers[].title, columns[].content, buttons.custom, option label/selectedLabel, tooltip content, $label and message fields) accepts a non-empty string, a number, a React element, a nested page node, or an array of those. Validation rejects empty/whitespace-only strings, null, booleans and plain objects in content slots — omit the prop instead; $children itself must be an array when present. Page nodes validate recursively and render through registered renderers, arrays render recursively, and React elements/numbers pass through unchanged: React nodes are not validated beyond being renderable, cannot be serialized into plain JSON, and are not translated. Table cell content page nodes receive the row as $model; table header/sort/filter title page nodes do NOT inherit the table model, so bind an explicit $model or use plain text/React content. Use plain strings or ~keys for text props the component wraps in HxLabel, label(...) or page nodes in direct content slots (table cells, buttons.custom, tabs body, overlay children, input prefix/suffix, rich tooltips), and React elements only for React-only content or components that have no page constructor.',
		nodes: ['page.flex', '$hx-flex', '$hx-basic', '$hx-button', '$hx-label', '$hx-table', '$hx-tabs', 'rc'],
		example: 'page.flex.vertical({gapY: \'sm\'}, [label(\'Title\'), basic(\'p\', [\'Plain string child\', 42]), button(\'Save\', {color: \'primary\'}), rc(\'span\', {className: \'meta\'}, [\'Rendered by React\'])])'
	},
	{
		name: 'scenario-specific-style-hooks',
		tags: ['scenario', 'specific', 'style', 'hooks'],
		related: ['styling-tokens-slots-and-rtl', 'native-dom-groups-and-events'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'An input needs embedded prefix/suffix labels or icons, or another scenario-specific data-hx-* visual style.',
		how: 'These styles are opt-in user-set data-* attributes, not component props and not added automatically; pass them through $attrs on the target node and wrap prefix/suffix text or icons in label(...) when they need attributes. For your own custom styles or component targeting, use data-* attributes through $attrs following your project convention (not only data-hx-* names), and avoid className. The $attrs string-array shorthand only sets empty-string flags; when any attribute needs a value, use the object form with an emptyValued array for the flags (e.g. $attrs: {emptyValued: ["data-hx-label-input-embed", "data-hx-label-input-prefix"], "data-testid": "price-prefix"}). For input embedded labels set data-hx-label-input-embed on each HxLabel, add data-hx-label-input-prefix or data-hx-label-input-suffix only to text labels of that side (never to icon labels), and data-hx-label-svg-icon on icon labels; adjacent text labels on the same side lose duplicated left padding automatically. Related hooks include data-hx-button-input-embed + data-hx-button-svg-icon for compact buttons embedded in inputs, data-hx-label-single-line-ellipsis, data-hx-label-check-msg and data-hx-first-element. Do not use $attrs to write the auto-generated component attributes (data-hx-model-path, data-hx-visible, data-hx-disabled, data-hx-with-label-box, data-hx-checked, type markers, etc.); components manage those automatically.',
		nodes: ['$hx-input', '$hx-format-input', '$hx-label', '$hx-button'],
		example: 'input.number(\'@ngd8f2x\', {$model: form, $field: \'price\', prefix: [label(icon(\'house\'), {$attrs: [\'data-hx-label-input-embed\', \'data-hx-label-svg-icon\']}), label(\'$\', {$attrs: {emptyValued: [\'data-hx-label-input-embed\', \'data-hx-label-input-prefix\'], \'data-testid\': \'price-prefix\'}})], suffix: [label(\'USD\', {$attrs: [\'data-hx-label-input-embed\', \'data-hx-label-input-suffix\']})]})'
	},
	{
		name: 'upload-format-and-datetime-fields',
		tags: ['upload', 'format', 'datetime', 'fields'],
		related: ['upload-io-and-validation', 'date-time-formats-and-calendars', 'form-value-conversion-and-commit', 'form-control-sizing-and-commit'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Collecting files, formatted numbers/integers/datetimes or calendar values.',
		how: 'Use input.number/integer/datetime(pattern, options) for pattern kits (@n, @i, @d; datetime patterns add valueFormat/defaultValue/charPlaceholderOnEmpty), datetime/date/time for pickers with default display formats plus explicit valueFormat matching the model (date/time-only values need explicit valueFormat; @d:hns degrades to HxFormatInput; see date-time-formats-and-calendars), and upload with upload/download IO functions plus read/write model transforms. All support $field binding, labels, validation and model inheritance.',
		nodes: ['$hx-format-input', '$hx-datetime', '$hx-date', '$hx-time', '$hx-upload'],
		example: 'input.number(\'@ngd8f2x\', {$model: form, $field: \'price\', $label: \'Price\'})'
	},
	{
		name: 'grid-layout-containers',
		tags: ['grid', 'layout', 'containers'],
		related: ['grid-column-span-defaults', 'grid-rows-columns-and-cell-placement', 'layout-containers-and-model-propagation'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Choosing how children are placed inside grid-based containers (HxGrid, panel body, tab body, table and the non-grid containers).',
		how: 'Grid placement props (gridColumn, gridColumnSpan, gridRow, gridRowSpan, gridJustifySelf, gridAlignSelf) are HxCommonProps fields and only affect a node that is rendered as a direct child of an HxGrid (div[data-hx-grid] > *); column/row numbers are 1-based and omitted spans use the grid default (span 3 in 12/15-column grids, span 4 in grid.c16). Which containers create HxGrid cells for their direct children: grid / grid.c12 / grid.c15 / grid.c16 and page.grid.* (the grid itself); panel (children go to the panel body HxGrid, bodyColumns defaults to 12; configure bodyGapX/bodyGapY/bodyAlign*/bodyJustify*/bodyPadding*, while gridColumnSpan on the panel node only places the whole panel in its parent grid; the panel header is a flex row of title and collapse button and is not a grid); tabs (contentContainerType defaults to grid, which wraps each tab body in a 12-column HxGrid with default gapX md and renders the tab body content as its direct child, so a full-width body root needs gridColumnSpan 12 and multiple body nodes each need spans; use contentContainerType block (HxDiv) or flex (HxFlex) to avoid the per-tab grid; the tabs node itself needs gridColumnSpan only in a parent grid; tab headers are flex items). Containers that do NOT create grid cells for their children: box (HxBox is display block; use it to wrap basic() content that needs a grid span), flex (HxFlex children use flexGrow/flexAlignSelf; a flex node itself can take gridColumnSpan in a parent grid), table (HxTable content is an internal CSS grid driven by headers widths and its footer is an internal auto 1fr auto grid; gridColumnSpan on cell content does nothing; merge table cells with col/row/cols/rows on header/column entries, and give the table node gridColumnSpan in an outer grid), basic (no HxCommonProps, so it cannot take gridColumnSpan; wrap in box/flex/grid), overlays (portal-rendered templates with no HxCommonProps). Other internal CSS grids are component-managed and not configured by gridColumnSpan: HxTabs root/tabs-body wrappers, HxPanel root, HxTable content/footer, HxTextarea wrapper, HxMCheckbox/HxMRadio lanes grid when direction dir-x with lanes, HxDateTimePicker popup grids, HxUpload file rows. A nested grid placed in a grid cell without its own gridColumnSpan defaults to span 3; with default 24px gaps its 12 tracks collapse to 0px when the gap total exceeds the cell width, so give nested grids gridColumnSpan: 12 as well as spans on their children.',
		nodes: ['$hx-grid', '$hx-panel', '$hx-tabs', '$hx-table', '$hx-box', '$hx-flex', '$hx-basic', '$hx-overlay', '$hx-dialog', '$hx-drawer'],
		example: 'page.grid.c12({gapX: \'md\'}, [panel({title: \'Profile\', bodyColumns: 12, bodyGapX: \'md\', gridColumnSpan: 12}, [input({$field: \'profile.name\', gridColumnSpan: 6, $label: \'Name\'}), input({$field: \'profile.email\', gridColumnSpan: 6, $label: \'Email\'}), box({gridColumnSpan: 12}, [basic(\'p\', [\'Full-width note\'])])]), tabs({gridColumnSpan: 12, content: [{mark: \'a\', header: \'Overview\', body: grid.c12({gridColumnSpan: 12, gapX: \'md\'}, [input({$field: \'note\', gridColumnSpan: 12})])}]}), table({$field: \'rows\', gridColumnSpan: 12, headers: [{title: \'Customer\'}], columns: [{content: label({$field: \'customer\'})}]})])'
	},
	{
		name: 'grid-column-span-defaults',
		tags: ['grid', 'column', 'span', 'defaults'],
		related: ['grid-layout-containers', 'grid-rows-columns-and-cell-placement'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Placing children inside a grid, a panel body, a tabs body or the page grid root.',
		how: 'HxGrid children without gridColumnSpan default to span 3 (span 4 in 16-column grids), so full-width blocks collapse to one quarter of a 12-column grid. Give every direct grid child an explicit gridColumnSpan (12 for full-width blocks, 6/4/3 for form fields). Each panel body is an HxGrid (bodyColumns, default 12) and each tab body is a 12-column HxGrid, so the root content node of a tab body needs gridColumnSpan: 12, and a nested grid needs gridColumnSpan: 12 for itself in addition to spans on its own children. basic() does not accept gridColumnSpan; wrap basic content in box({gridColumnSpan: 12}) when it sits directly in a grid.',
		nodes: ['$hx-grid', '$hx-tabs', '$hx-panel', '$hx-box', '$hx-basic'],
		example: 'page.grid.c12({gapX: \'md\'}, [box({gridColumnSpan: 12}, [basic(\'header\', [basic(\'h1\', [\'Orders\'])])]), panel({title: \'Orders\', bodyColumns: 12, gridColumnSpan: 12}, [tabs({gridColumnSpan: 12, content: [{mark: \'details\', header: \'Details\', body: grid.c12({gridColumnSpan: 12, gapX: \'md\'}, [input({$field: \'name\', gridColumnSpan: 6})])}]})])])'
	},
	{
		name: 'layout-spacing-and-extension',
		tags: ['layout', 'spacing', 'extension'],
		related: ['layout-tokens-and-component-metrics', 'grid-rows-columns-and-cell-placement', 'explicit-vertical-padding'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Choosing margin/padding/gap values, overriding exact spacing, or extending the preset token/slot system without breaking layout.',
		how: 'Spacing resolution: token props -> data-hx-* attrs -> slot variables. Padding/margin tokens are none/xs/sm/md/lg/xl = 0/4/8/12/16/20px on both axes (raw pixels are not valid prop values); gap tokens differ by axis (gapX xs..xl = 8/16/24/32/40px, gapY = 4/8/12/16/20px). Side beats axis: paddingY/marginY are shadowed where a component sets per-side defaults (HxFlex/HxGrid/HxBox set top/bottom padding defaults to none, so use paddingT+paddingB; overlay roots are auto-centered, so avoid marginY there). Use gap for sibling spacing (flex/grid/mCheckbox/mRadio), padding for inner box spacing, margins for micro-adjustment; box/basic are block flow and have no gap props. Exact override without breaking tokens: set the element slot via $style (e.g. $style: {\'--hx-padding-x-this\': \'18px\', \'--hx-padding-t-this\': \'10px\', \'--hx-margin-t-this\': \'6px\', \'--hx-cell-gap-x-this\': \'20px\'}) or unlayered CSS — -this wins over props/component defaults; -this-default changes component defaults for a selector (slots are @property inherits:false, so set on the matching element, not an ancestor). Retune leaf tokens globally/subtree on div[data-hx-root]/div[data-hx-portal-root] or an ancestor (--hx-padding-x-md, --hx-gap-x-24, --hx-margin-x-8, --hx-size-100). Numeric margin micro-adjust/negative overlap: pass user-settable data-hx-margin-t/r/b/l with integer px -10..10 through $attrs or use the slot for arbitrary values; there are no numeric padding/gap data attrs. Avoid hard-coded --hx-*-this-default unless restyling the component globally; prefer tokens first, then slots, then CSS.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-label', '$hx-button', '$hx-separator'],
		example: 'flex.vertical({gapY: \'md\', paddingT: \'md\', paddingB: \'md\', $style: {\'--hx-padding-x-this\': \'18px\', \'--hx-cell-gap-y-this\': \'14px\'}}, [label(\'Title\', {$attrs: {\'data-hx-margin-t\': \'-2\'}}), flex.horizontal({gapX: \'sm\'}, [button(\'Cancel\', {variant: \'outline\', uppercase: false}), button(\'Save\', {uppercase: false, $style: {\'--hx-padding-x-this\': \'22px\'}})])])'
	},
	{
		name: 'grid-rows-columns-and-cell-placement',
		tags: ['grid', 'rows', 'columns', 'cell', 'placement'],
		related: ['grid-layout-containers', 'grid-column-span-defaults', 'layout-spacing-and-extension'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Placing cells on specific grid rows/columns, spanning rows, or fixing layout rows/columns that collapse or overflow.',
		how: 'Grid/panel/tabs bodies are 12/15/16 column CSS grids with grid-template-columns: repeat(columns, 1fr), grid-auto-columns: 0, grid-auto-rows: auto and overflow hidden. Placement props are 1-based and map to data attrs: gridColumn -> data-hx-grid-cell-col (1..16), gridColumnSpan -> data-hx-grid-cell-cols (1..16), gridRow -> data-hx-grid-cell-row (1..16), gridRowSpan -> data-hx-grid-cell-rows (1..16); gridJustifySelf (stretch/start/end/center) and gridAlignSelf (stretch/start/end/center) align a cell inside its area. Only direct children of the grid container are cells: grid/page.grid, panel body (bodyColumns default 12) and tab body when contentContainerType grid (default); flex/box/basic/table cells/overlays ignore these props (table cells use col/row/cols/rows). Every direct child needs gridColumnSpan (default is span 3 in 12/15-col and span 4 in 16-col, which makes full-width blocks look broken). To pin a cell set both gridColumn and gridRow, plus spans; setting only one axis leaves the other to CSS auto-placement and can create holes or wrap unexpectedly. Grid rows are auto-height sized to the tallest cell; alignItems normal stretches cells to the row height; gridRowSpan spans that many auto rows including gapY. Use gapX/gapY for separation (gapX default 24px, gapY default 0 — set gapY explicitly); paddingY is shadowed on grid, use paddingT/paddingB. Wide unbreakable content can expand 1fr tracks and get clipped by overflow hidden: constrain children (minWidth token or $style:{minWidth:0}) and ellipsis labels. Nested grids need their own gridColumnSpan:12 plus spans on their children. Exact pixel spacing via $style {\'--hx-cell-gap-x-this\':\'20px\'} / padding slots if token values are insufficient. basic() cannot take gridColumnSpan — wrap it in box/flex/grid.',
		nodes: ['$hx-grid', '$hx-panel', '$hx-tabs', '$hx-box', '$hx-flex', '$hx-label'],
		example: 'grid.c12({gapX: \'md\', gapY: \'md\'}, [panel({title: \'Layout\', gridColumnSpan: 8, gridRow: 1, gridColumn: 1, bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\'}, [input({$field: \'name\', gridColumnSpan: 6, $label: \'Name\'}), input({$field: \'email\', gridColumnSpan: 6, $label: \'Email\'})]), box({gridColumnSpan: 4, gridRow: 1, gridColumn: 9, border: true, borderRadius: \'md\', paddingX: \'md\', paddingT: \'md\', paddingB: \'md\'}, [label(\'Side note\')])])'
	},
	{
		name: 'plain-text-props-not-label-nodes',
		tags: ['plain', 'text', 'props', 'label', 'nodes'],
		related: ['content-slots-and-react-nodes', 'tabs-header-plain-text', 'native-check-validation-and-label-wrapper', 'native-tooltip-and-label-tooltip'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Passing static text to component props that accept page content, or setting panel/tabs headers, placeholders, messages and table/pagination keys.',
		how: 'Most HX text props are ReactNode but are rendered through the component\'s own internal HxLabel, which provides i18n (~i18n.key translation), base label layout and component-specific CSS (for example button > span[data-hx-label], tab header direct > span[data-hx-label] active/disabled colors, input-box placeholder label rules, select input label and popup option label rules, textarea placeholder, checkbox/radio + span[data-hx-label] states, table header/sort/filter label rules, upload *Key label markers, pagination key label rules, options-label key/options rules). Do NOT pre-wrap these values in page label(...): an HxLabel inside HxLabel resets color/min-height/padding and breaks the adapted selectors (placeholder loses placeholder color/position, panel title grows taller, pagination stretches/misaligns, callout/upload/alert/toast text gains spacing, active tab contrast fails). Pass plain strings or ~i18n keys to: button text; badge text (or use $field); panel title; tabs content[].header; callout message; alert/toast message; pagination ofTotalPagesKey/perPageKey/totalItemsKey1/totalItemsKey2/totalCommaKey; optionsLabel optionsOnLoadKey/noOptionsKey/optionNotFoundKey and option label/selectedLabel; input/format-input/textarea placeholder; select/mSelect placeholderKey/filterPlaceholderKey/optionsOnLoadKey/noOptionsKey and option label/selectedLabel; datetime/date/time placeholderKey/startOfDayKey/noonOfDayKey/endOfDayKey/todayKey/clearKey/confirmKey; checkbox/radio text; mCheckbox/mRadio optionsOnLoadKey/noOptionsKey and option label; upload buttonUploadKey/galleryUploadKey/dndUploadKey/dndDescKey; table headers[].title, sortColumns[].text, filterColumns[].text, filterColumns[].options[].label, fuzzyPlaceholderKey, noDataKey, all sort/filter popup *Key props, buttons *Key props and pagination.*Key props; actions leading string; shared $label on with-label nodes/fields; $check returned messages. Exceptions rendered directly without auto HxLabel: table columns[].content and buttons.custom, tabs body, overlay children, actions tailing/leading custom label, input prefix/suffix, rich tooltips. Use label(...) nodes only for direct children of layout containers, dynamic model bindings label({$field, format}), label options/$attrs (e.g. embedded input prefix/suffix labels), and those direct content slots (e.g. table buttons.custom needs label(...) for aligned/i18n text).',
		nodes: ['$hx-label', '$hx-panel', '$hx-input', '$hx-select', '$hx-datetime', '$hx-table', '$hx-pagination', '$hx-callout', '$hx-upload', '$hx-actions', '$hx-alert', '$hx-toast'],
		example: 'panel({title: \'Orders\', bodyColumns: 12}, [tabs({content: [{mark: \'list\', header: \'List\', body: grid.c12({gridColumnSpan: 12}, [select({$field: \'status\', placeholderKey: \'Choose a status\', options: [{value: \'open\', label: \'Open\'}]}), table({$field: \'rows\', fuzzyPlaceholderKey: \'Search orders\', pagination: {$field: \'paging\', totalItemsKey1: \'Total\', totalItemsKey2: \'rows\', totalCommaKey: \',\'}, headers: [{title: \'Customer\'}], columns: [{content: label({$field: \'customer\'})}]})])}]})])'
	},
	{
		name: 'table-row-actions-and-row-height',
		tags: ['table', 'row', 'actions', 'height'],
		related: ['table-layout-metrics-and-columns', 'table-inline-add-and-bulk-removal'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Putting actions or buttons inside table body cells, using custom footer content, or wanting taller table rows.',
		how: 'Table body cells are 32px min-height flex rows with no vertical padding, and HxButton/actions are 32px tall, so a cell control fills the row and looks cramped. The table has no rowHeight prop; add vertical padding to the cell content instead: paddingT: \'xs\' and paddingB: \'xs\' on the actions/button node (or wrap it in a box with the same padding). Grid rows size to the tallest cell, so this raises the whole row (about 41px with xs) with breathing room around the 32px control. Use paddingT/paddingB explicitly (paddingY is shadowed on flex/grid/box/panel). In the footer, buttons.custom is rendered directly as content, not wrapped in HxLabel: pass label(\'...\') or a page node so its text has label styling and aligns with footer buttons; do not pass a raw string for custom text.',
		nodes: ['$hx-table', '$hx-actions', '$hx-button', '$hx-box', '$hx-label'],
		example: 'table({$field: \'rows\', headers: [{title: \'Customer\'}, {title: \'Actions\'}], columns: [{content: label({$field: \'customer\'})}, {content: actions({leading: \'Manage\', paddingT: \'xs\', paddingB: \'xs\', tailing: [button(\'Edit\'), button(\'Delete\', {color: \'danger\'})]})}], buttons: {custom: label(\'Filtered locally\')}})'
	},
	{
		name: 'tabs-header-plain-text',
		tags: ['tabs', 'header', 'plain', 'text'],
		related: ['tabs-layout-and-body-container', 'plain-text-props-not-label-nodes'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Defining tab headers, especially with icons or custom labels.',
		how: 'HxTabs styles the active/inactive tab header color through its direct child span[data-hx-label]. A header built as flex.horizontal([icon(...), label(...)]) puts the label one level deeper, so the active tab background turns primary while the label and icon keep their normal colors and lose contrast. Use plain string headers (header: \'Company\') and move icons or extra text into the tab body when needed; a custom header must style its content explicitly.',
		nodes: ['$hx-tabs', '$hx-label', '$hx-flex', '$hx-icon'],
		example: 'tabs({content: [{mark: \'company\', header: \'Company\', body: flex.vertical({gridColumnSpan: 12}, [label(\'Company details\')])}, {mark: \'review\', header: \'Review\', body: flex.vertical({gridColumnSpan: 12}, [label(\'Review\')])}]})'
	},
	{
		name: 'reactive-model-reads-and-repaint',
		tags: ['reactive', 'model', 'reads', 'repaint'],
		related: ['reactive-visibility-disabled-readonly', 'ero-model-path-and-array-gotchas'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Mutating a reactive model from event handlers, toggling flags that affect other fields, or displaying a derived value from a model field.',
		how: 'ERO is not React state: writing model.x = value or ERO.setValue updates the model, but components only re-render when they subscribe or an ancestor forces a repaint. Native subscriptions exist in HxLabel $model/$field bindings, monitor-object $visible/$disabled/$readonly, $change monitors, and optionsDependsOn; components that merely read the model during render (for example optionsLabel, checkbox/radio state changed externally, custom derived labels) do not subscribe by themselves. Put $change: {on: [paths], handle: () => \'repaint\'} on the nearest common ancestor (grid/box/panel/root) whose subtree must refresh after the write; context.forceUpdate re-renders only that component subtree, not parents or siblings. Use monitor objects for cross-field $disabled/$readonly/$visible (e.g. $disabled: {on: \'locked\', handle: (_e, m) => m.locked, default: false}); plain functions are not registered as monitors and do not re-evaluate on model changes. Keep $change paths relative to the node model and include every field the subtree derives from.',
		nodes: ['$hx-grid', '$hx-box', '$hx-flex', '$hx-select', '$hx-options-label', '$hx-checkbox', '$hx-radio', '$hx-input', '$hx-button'],
		example: 'grid.c12({$model: model, $change: {on: [\'filterStatus\', \'locked\'], handle: () => \'repaint\'}, gapX: \'md\'}, [select({$field: \'filterStatus\', options: statusOptions, $disabled: {on: \'locked\', handle: (_e, m) => m.locked, default: false}}), optionsLabel({$field: \'filterStatus\', options: statusOptions}), button(\'Lock\', {$events: {onClick: (_e, m) => { m.locked = !m.locked; }}})])'
	},
	{
		name: 'explicit-vertical-padding',
		tags: ['explicit', 'vertical', 'padding'],
		related: ['layout-spacing-and-extension', 'layout-tokens-and-component-metrics'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Adding vertical padding or spacing to a flex/grid/box/panel/actions container or other HX node.',
		how: 'Prefer paddingT + paddingB (and marginT/marginB where side-specific spacing is needed) over paddingY/marginY on HX nodes. In the shared HX CSS, padding-block-start/end resolve --hx-padding-t-this-default / --hx-padding-b-this-default before falling back to --hx-padding-y-this; containers such as HxFlex, HxGrid, HxBox and HxPanel header/body define per-side defaults (commonly none), which shadow paddingY. The paddingY field is accepted and validated but can have no visible effect on those components. paddingX works normally; when a token must be exact, set both sides explicitly, e.g. paddingX: \'md\', paddingT: \'md\', paddingB: \'md\'. The same explicit-side rule applies to action/button cell padding in tables (paddingT: \'xs\', paddingB: \'xs\').',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-actions', '$hx-button'],
		example: 'box({border: true, borderRadius: \'md\', paddingX: \'md\', paddingT: \'md\', paddingB: \'md\'}, [label(\'Card content\')])'
	},
	{
		name: 'actions-popup-width',
		tags: ['actions', 'popup', 'width'],
		related: ['overlay-and-popup-sizing', 'layout-tokens-and-component-metrics'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Using an actions dropdown as a standalone child of a block container (box, panel body block, page block flow) rather than inside a flex row.',
		how: 'HxActions renders a block-level HxFlex root and configures its popup with sameWidthAtMinimum: true: popup width is at least the trigger/root width. Inside a flex item the actions root shrinks to its trigger button, but as a block-level child it stretches to the full container width, so a short trigger such as Actions can open a popup as wide as the whole card. Put the actions node inside a flex row or constrain it with $style: {width: \'fit-content\'} (or an explicit width). This affects the trigger/root width, not the popup item labels.',
		nodes: ['$hx-actions', '$hx-flex', '$hx-box', '$hx-button'],
		example: 'box({border: true, paddingX: \'md\', paddingT: \'md\', paddingB: \'md\'}, [actions({leading: \'Workbench actions\', $style: {width: \'fit-content\'}, tailing: [button(\'Refresh\'), button(\'Export\')]})])'
	},
	{
		name: 'page-visual-composition',
		tags: ['page', 'visual', 'composition'],
		related: ['layout-tokens-and-component-metrics', 'visual-verification-loop', 'responsive-narrow-layout-without-breakpoints', 'realistic-showcase-story'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Composing a realistic page or showcase so it looks like a product screen rather than a component test harness.',
		how: 'Use real domain copy and states, not implementation notes (avoid text mentioning $check, renderPrepare, wrappers or rendered-by details). Use plain label text with color (no opaque) or basic headings for section titles; opaque colored labels in a flex column stretch full width and become loud solid bars — use badge for compact state/status chips and reserve opaque labels for small inline chips inside a horizontal flex. Group related controls in bordered box/panel sections with clear paddingT/paddingB, use gridColumnSpan on every grid child, put callouts for info/warn guidance, and use realistic table/actions/overlays. Review the rendered result in a browser and check alignment, contrast and empty/loading states.',
		nodes: ['$hx-box', '$hx-panel', '$hx-grid', '$hx-flex', '$hx-label', '$hx-badge', '$hx-callout', '$hx-table'],
		example: 'panel({title: \'Orders\', bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\'}, [grid.c12({gridColumnSpan: 12, gapX: \'md\', gapY: \'md\'}, [label(\'Quick status filter\', {gridColumnSpan: 12}), badge(\'Live\', {color: \'success\', gridColumnSpan: 12}), callout.info({message: \'Filter, sort and manage customer orders.\', gridColumnSpan: 12}), table({$field: \'rows\', gridColumnSpan: 12, headers: [{title: \'Customer\'}], columns: [{content: label({$field: \'customer\'})}]})])])'
	},
	{
		name: 'layout-tokens-and-component-metrics',
		tags: ['layout', 'tokens', 'component', 'metrics'],
		related: ['explicit-vertical-padding', 'layout-spacing-and-extension', 'actions-popup-width', 'page-visual-composition'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Choosing default sizes, gaps, paddings, row/header heights, popup widths and alignment for real pages.',
		how: 'Design tokens: component height 32px (height-100), header height 44px (header-100), badge sm 25.6px (height-080) / std 32px, small heights 24/19.2/16px, embed chip 26px/20px, table body cell min-height 32px, table header/footer 44px; widths/heights props use size tokens xs..xl = 100/120/150/200/300px (raw px via $style). Gaps are asymmetric by axis: gapX xs/sm/md/lg/xl = 8/16/24/32/40px while gapY = 4/8/12/16/20px; HxFlex and HxGrid default gapX 24px, gapY 0. Padding/margin xs..xl = 4/8/12/16/20px; paddingY is shadowed on flex/grid/box/panel/actions by per-side defaults (use paddingT+paddingB). Radius: atomic 4px (controls), container 6px (panels/tabs/cards/dialogs), badge round; border 1px. Typography: font sizes 16/14/12px, line heights 22/17/16px, weights 400/500/600 (table headers, tabs, calendar weekdays 500). Key component metrics: Button 32px high, paddingX 16px, inner label 30px, uppercase true by default, icon button 32px wide, min-width hook 100px; ButtonBar gapX/Y xs (8/4px), paddingX 16px, paddingT/B 12px, compact bar padding none, auto justify space-between/start/end; Actions popup buttons full width ghost separated by 2px dividers, popup min width trigger; Label min-height 32px line-height 22px paddingY 5px, inline-flex ellipsis, opaque label stretches full width in a flex column; Badge sm 25.6px / std 32px, paddingX 12px, radius round; Callout padding 20px, radius 8px, icon 22px, content gap 16px; Separator thickness 1px, size xs..xl length/height 1em..5em, margins none. Flex defaults: direction dir-x, wrap true, alignItems normal (stretch), default gapX 24px; Grid defaults columns 12, gapX 24px, gapY 0, overflow hidden, grid-auto-columns 0. Panel header min-height 44px, padding 6px T/B and 12px X when bordered, bodyColumns 12, body paddingX 12px when bordered, body paddingT none/paddingB 0; border true and radius md defaults. Tabs header height 44px min-width 80px padding 12px, 2px active indicator only when border=false, tabs-body padding defaults 12px X/Y ONLY when neither padding-x nor padding-y is set; default body grid 12 cols gapX 24px, inactive bodies display none but mounted. WithLabel wrapper flex column row-gap 4px, label row column-gap 4px, wrapped control width 100%, adds ~36px height when label row present; WithCheck message 14px/17px min-height 25.6px padding-y 4px, alwaysKeepMessageDOM false causes layout shift. Inputs/selects/date-time controls height 32px padding 8px X / 4px Y border 1px; Textarea rows default 5 (min-height = border×2 + padding×2 + 22px×rows), resize none; Checkbox/Radio row height 32px, icon 22px, label padding-left 10px, padding right 8px; MCheckbox/MRadio default dir-y, gaps 8px X / 0 Y, dir-x + lanes 1..10 internal grid; Select/MSelect popup max-height 258px (8 rows×32+2), sameWidthAtMinimum true, filterWhenOptionExceed 8, MSelect chips 26px high paddingX 8px container paddingY 2px gaps 8/4, compact collapses overflow to +N. DateTime input 32px; popup width NOT tied to trigger; panel padding 8px Y/12px X; days 7 cols day 48×32px, months 3 cols, years 5 cols. Upload gallery tiles 100×100px gap 12px, file rows auto 1fr auto gap 8px, action buttons 22×22px, dnd bordered zone, maxFileSize oversized kept, over-count rejects all. Overlay/dialog/drawer content padding none by default; overlay zIndex 1000, popup 2000, tooltip 1500; width/maxHeight tokens map to viewport percentages: dialog/drawer 30/40/60/80/90vw width and 30/40/60/80/90vh maxHeight, alert widths 30/40/50/60/70vw (default sm=40vw), toast widths 20/25/30/35/40vw (default md=30vw) and 24px corner gaps; drawer side height 100vh, top/bottom width 100vw; alerts/toasts inner padding 20px and content icon gap 8px/margin-bottom 16px; autoGrabFocus/tabTrap true except toast; hideOnBackdrop/Escape false; toast dismiss default 5000ms min 2000ms. Popup gapToEdge 5px, zIndex 2000, sameWidthAtMinimum required and minWidth ignored when false; Tooltip zIndex 1500, showDelay 300ms min100, hideDelay 5000ms min1000, padding 8px X/4px Y, arrow 8px, minTriggerSize 40px, 12 positions flip once, hover only. Use these metrics when judging alignment/height/width/spacing: default text labels are 32px min-height, headers 44px, control rows 32px; add explicit padding/gaps instead of relying on shortcuts.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-tabs', '$hx-table', '$hx-button', '$hx-label', '$hx-badge', '$hx-callout', '$hx-input', '$hx-select', '$hx-upload', '$hx-overlay', '$hx-actions'],
		example: 'panel({title: \'Profile\', bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\', bodyPaddingX: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\'}, [grid.c12({gridColumnSpan: 12, gapX: \'md\', gapY: \'md\'}, [input({$field: \'name\', gridColumnSpan: 6, $label: \'Name\', placeholder: \'Your name\'}), input({$field: \'email\', gridColumnSpan: 6, $label: \'Email\'}), button(\'Save\', {color: \'primary\', gridColumnSpan: 12, uppercase: false})])])'
	},
	{
		name: 'ero-model-path-and-array-gotchas',
		tags: ['ero', 'model', 'path', 'array', 'gotchas'],
		related: ['reactive-model-and-inherited-binding', 'reactive-model-reads-and-repaint'],

		kind: 'runtime',
		exampleFormat: 'typescript',		when: 'Binding and mutating ERO reactive models, subscribing to changes, and working with arrays or nested paths.',
		how: 'ERO.reactive accepts a plain object root, not an array: wrap arrays as {rows: [...]}. The proxy shares the target object; wrapping an existing reactive object creates an independent root with separate listeners; assigning a reactive object/proxy into another tree unwraps it. Paths are dot-separated and array indices are bracket segments: items.[0].name (not items.0.name); "." and "*" are reserved and cannot be literal keys; absolute paths start with / and relative paths with ./ or ../. Event matching: exact path; "*" matches everything; "path.*" matches descendants at any depth but NOT replacement of path itself; "a.*.b" matches any single segment including array indices; there is no "**". Same handler on same path registers once; ERO.off requires the same path+handler; listener errors are caught/logged. Writes: direct assignment emits only when old !== new; delete emits newValue undefined; ERO.setValue with null/undefined DELETES the property and auto-creates intermediate objects/arrays; ERO.setValueSilent modes: mute-all default (no events), mute-leaf (suppresses leaf, emits intermediate creation), loud (= setValue). Array mutation methods (push/pop/shift/unshift/splice/sort/reverse/fill/copyWithin) emit one event on the ARRAY path with shallow copied old/new values; index assignment emits items.[i]; replacing array emits items; items.* receives index/descendant changes. ERO.revoke(obj) returns the plain underlying object; writes there do not emit events while the proxy keeps working. React rendering is separate from ERO events: labels/bindings, monitor-object $visible/$disabled/$readonly, $change and optionsDependsOn subscribe; render-only readers (optionsLabel, externally changed checkbox/radio) need ancestor $change repaint. Render-time container $field resolution silently materializes an object {} (no event) only for objects, never arrays; clearing via setValue null deletes and re-materializes next render. Do not attach ERO.on listeners to pagination data fields (multiple intermediate writes); use pagination callbacks. HxInput/HxFormatInput empty values commit undefined; delayed emit can carry stale event payloads if the model is externally changed within the delay — the model is the source of truth.',
		nodes: ['$hx-grid', '$hx-box', '$hx-flex', '$hx-input', '$hx-select', '$hx-table', '$hx-pagination'],
		example: 'const model = ERO.reactive({rows: [{id: 1, name: \'Ada\'}], filter: \'\', paging: {pageNumber: 1, pageSize: 10, totalPages: 1, totalItems: 1}}); ERO.on(model, \'rows.*.name\', (ev) => { model.filter = ev.newValue; }); ERO.setValue(model, \'rows.[0].name\', \'Grace\'); ERO.setValue(model, \'filter\', null);'
	},
	{
		name: 'page-initializer-and-states',
		tags: ['page', 'initializer', 'states'],
		related: ['runtime-validation-and-render-config', 'loading-empty-error-no-permission-states'],

		kind: 'runtime',
		exampleFormat: 'typescript',		when: 'Bootstrapping a page that needs authorization, page parameters or an async model before rendering, and handling loading/error states at the page boundary.',
		how: 'renderPage(node, options) and renderRoot(node, options) accept PageInitOptions: authorize() resolves authorization, params() synchronously returns page parameters, and model(params, auth) returns the model attached as the root $model before rendering. Provide ReadyPage to render {page} during initialization and ErrorPage to render {page, error, reload} on failure; reload() resets to ready and retries; omitting them renders nothing in the pending/error phase. A custom Page wrapper replaces PageWithHxRoot/PageWithoutHxRoot and receives {page, options} (options without Page). authorize, params and model run in that order; failures switch to an error status, and changing the page prop or initializer callbacks re-runs initialization. Validation runs before initialization: when descendants bind $field, give the root a placeholder $model (e.g. ERO.reactive({})) or disable validation. Invalid trees return a <pre> error element with numbered Path=..., Message=... lines instead of throwing.',
		nodes: ['$hx-flex', '$hx-grid'],
		example: 'const element = renderRoot(myPage, {authorize: async () => ({accountId: \'A-1\'}), params: () => ({orderId: \'SO-1001\'}), model: async (params, auth) => ({order: loadOrder(params.orderId, auth)}), ReadyPage: () => null, ErrorPage: ({error, reload}) => null, Page: CustomPage});'
	},
	{
		name: 'runtime-validation-and-render-config',
		tags: ['runtime', 'validation', 'render', 'config'],
		related: ['page-initializer-and-states', 'page-testing-and-verification', 'debugging-invalid-page-trees'],

		kind: 'runtime',
		exampleFormat: 'typescript',		when: 'Validating a generated tree, mounting a page in an app, or toggling page validation and AI guidance in development or production.',
		how: 'Import the HX stylesheet once in the app entry (@hxbl/components/hx-components.css). Call validatePage(tree).result() to collect every problem (valid and errors[] with path/message) instead of throwing — the collector itself is not {valid, errors}. renderRoot(node, initializer?) validates and wraps the page in HxRoot; renderPage(node, initializer?) validates and renders without HxRoot for apps that already mount it. Invalid trees render a <pre> element listing numbered Path=..., Message=... lines. Validation and the [hx-page] AI guidance console message are enabled by default outside production and disabled when NODE_ENV=production or import.meta.env.PROD/MODE=production; override with configHxPageValidation({enabled, strict}) and configHxPageAiGuidance({enabled}), where undefined restores the environment default; strict unknown-field validation is enabled outside production and reports valid fields with a Did you mean suggestion. The same switches and render/validate helpers live on the exported HxPageRuntime class, which also exposes register/renderNode/renderContent for custom nodes.',
		nodes: ['page.flex', 'page.grid', '$hx-button'],
		example: 'import \'@hxbl/components/hx-components.css\';\nimport {ERO} from \'@hxbl/data\';\nimport {button, configHxPageAiGuidance, configHxPageValidation, page, renderRoot, validatePage} from \'@hxbl/page\';\nconst form = ERO.reactive({});\nconst tree = page.flex.vertical({gapY: \'md\', $model: form}, [button(\'Save\')]);\nconst {valid, errors} = validatePage(tree).result();\nif (!valid) { console.error(errors); }\nconfigHxPageValidation({enabled: true});\nconfigHxPageAiGuidance({enabled: false});\nconst element = renderRoot(tree);\nvoid element;'
	},
	{
		name: 'host-settings-and-extension-apis',
		tags: ['host', 'settings', 'extension', 'apis'],
		related: ['i18n-setup-and-language-switching', 'theme-switching-and-built-in-skins'],

		kind: 'runtime',
		exampleFormat: 'typescript',		when: 'Configuring HX defaults globally, wrapping the host app with HxRoot, or building host React components/custom nodes with exported hooks and utilities.',
		how: 'Before mounting the app call configHxRoot({languageCode, themeCode, resetHtmlStyles, resetBodyStyles, datetimeValueFormat, dateValueFormat, timeValueFormat}) because root defaults are captured at HxRoot/HxLanguageProvider/HxThemeProvider initialization (localStorage HX-LANGUAGE/HX-THEME takes precedence for language/theme). Install language packs first (StdHxLanguages.install("en", HxI18NDefaults)/merge) and enable non-Gregorian calendar providers (DateJapaneseUtils.enable() etc.). Component-configurable defaults use HxSettings.setup({button:{...}, table:{...}, withCheckContext:{...}}) or fluent HxSettings.button({...}) — both dispatch to configHx* functions and are read at render time; explicit node props win. Wrap React trees in HxRoot (adds theme, reset, language, hierarchy, with-check, tooltip, overlay providers and data-hx-root); renderRoot does this automatically. In host components use exported hooks (useHxContext, useHxTheme, useHxLanguage, useHxOverlay, useHxTooltip, useHxHierarchy, useHxPanel, useHxTabs, table hooks, usePopupVisibleRef/useHxPopup, useSelectOptions, input hooks) and utilities (DOMUtils repeated-event guard, readPaginationData, buildContent, computeAccept, HxFmt/format codes, DateLocaleFormatUtils/UTCDate, HxDataUtils.resolveChildModel) instead of reimplementing behavior. For page DSL custom nodes use HxPageRuntime.register + buildContentNode/renderContent helpers; for React-only content use rc(...) and page event handlers receive context rather than hooks. Full lists and semantics are in reference host-apis, styling, runtime and i18n topics.',
		nodes: ['page.flex', '$hx-flex', '$hx-button', '$hx-toast'],
		example: 'import {HxSettings, StdHxLanguages, HxI18NDefaults, configHxRoot, DOMUtils} from \'@hxbl/components\';\nimport {page, button, renderRoot} from \'@hxbl/page\';\nconfigHxRoot({languageCode: \'en\', themeCode: \'light\', resetHtmlStyles: true});\nStdHxLanguages.install(\'en\', HxI18NDefaults);\nHxSettings.setup({button: {uppercase: false}, table: {stripeRow: true}, withCheckContext: {invokeTimeout: 150}});\nDOMUtils.setAvoidEventsMultipleTrigger({button: [\'click\']});\nconst element = renderRoot(page.flex.vertical([button(\'Save\')]));\nvoid element;'
	},
	{
		name: 'panel-layout-and-collapse',
		tags: ['panel', 'layout', 'collapse'],
		related: ['enterprise-layout-columns-and-panels', 'tabs-layout-and-body-container'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Building collapsible sections or card-like containers with HxPanel.',
		how: 'HxPanel defaults border true and borderRadius md; root is an internal CSS grid 1fr with auto 1fr rows and overflow hidden. Header is a flex row with min-height 44px, justify-content space-between and align-items start, 6px top/bottom padding and 12px horizontal padding when bordered; title is a 32px HxLabel (pass a plain string or ~key; label(...) nests labels and grows header to ~55px); collapse button is a 32x32 ghost and is the only toggle (title is not clickable). Body is an HxGrid with bodyColumns 12, default bodyPaddingX 12px when bordered, bodyPaddingT none, bodyPaddingB 0, default gapX 24px and gapY 0; set bodyPaddingT/B explicitly for inner spacing. Every child is a body grid cell and needs gridColumnSpan (usually 12 for full-width blocks); gridColumnSpan on panel places only the panel in its parent grid. Collapse sets rows auto 0fr while body stays mounted; restoreScroll defaults true.',
		nodes: ['$hx-panel', '$hx-grid', '$hx-flex', '$hx-box'],
		example: 'panel({title: \'Profile\', collapsible: true, border: true, borderRadius: \'md\', bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\', bodyPaddingX: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\', gridColumnSpan: 12}, [input({$field: \'profile.name\', gridColumnSpan: 6, $label: \'Name\'}), input({$field: \'profile.email\', gridColumnSpan: 6, $label: \'Email\'})])'
	},
	{
		name: 'tabs-layout-and-body-container',
		tags: ['tabs', 'layout', 'body', 'container'],
		related: ['tabs-header-plain-text', 'panel-layout-and-collapse'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Composing tabbed pages and controlling tab header/body sizing and layout.',
		how: 'Header is a nowrap scrolling flex; tabs are 44px high, min-width 80px, padding 12px, -1px overlap between adjacent headers, no visible scrollbar. border false (default) draws a 2px sliding active indicator; border true hides it, draws borders, and fills the active header with primary + contrast text. Use plain string headers so direct child span[data-hx-label] active/hover/disabled colors apply. tabs-body is an internal 1fr grid; its default padding is 12px X/Y ONLY when neither contentPaddingX nor contentPaddingT/B is set — set all required sides explicitly (setting only X leaves T/B 0). contentContainerType defaults to grid, wrapping every tab body in a 12-column HxGrid with default gapX 24px/gapY 0: the rendered tab body is a direct grid child, so a single full-width root needs gridColumnSpan 12 (or use contentContainerType block/flex to avoid the per-tab grid). Inactive bodies stay mounted as display none; hidden/disabled active tabs auto-advance; overflow tabs collapse into a more select pinned to inline-end; restoreScroll defaults true.',
		nodes: ['$hx-tabs', '$hx-grid', '$hx-flex', '$hx-basic', '$hx-label'],
		example: 'tabs({gridColumnSpan: 12, border: true, borderRadius: \'md\', contentPaddingX: \'md\', contentPaddingT: \'md\', contentPaddingB: \'md\', content: [{mark: \'a\', header: \'Overview\', body: grid.c12({gridColumnSpan: 12, gapX: \'md\'}, [input({$field: \'name\', gridColumnSpan: 12})])}, {mark: \'b\', header: \'Details\', body: flex.vertical({gridColumnSpan: 12, gapY: \'sm\'}, [label(\'Details\')])}]})'
	},
	{
		name: 'table-layout-metrics-and-columns',
		tags: ['table', 'layout', 'metrics', 'columns'],
		related: ['data-table-with-criteria', 'table-row-actions-and-row-height'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Tuning table dimensions, column widths, scrolling, headers, row index or footer layout.',
		how: 'Table root is column flex overflow hidden; border true/radius md/stripe true defaults. Content CSS grid tracks come from headers: width number => minmax(npx,auto), CSS function/fr/auto string as-is, other string => minmax(width,auto); minWidth/maxWidth are declared but NOT applied — use width. Default table width equals the sum of column widths and does not stretch; setting a table width lets data columns grow into the remainder (rowIndex column stays capped). Single-row header cells min-height 44px; multi-row headers base 32px; cells flex align center, semibold title HxLabel. Body cells min-height 32px with horizontal indent 8px and no vertical padding; rowGridLines adds 1px (~33px row); cell content receives row as $model and is direct content (use label(...)/page nodes for text); row action controls 32px high need paddingT/B xs (~41px row); no rowHeight prop; cell merges use col/row/cols/rows not gridColumnSpan. Toolbar criteria row padding 8px 12px with fuzzy input 50% width min 150px; applied criteria row wraps with 8/4 gaps. scrollHeight caps header+body and makes header sticky; fixedStartColumns/fixedEndColumns count grid columns including rowIndex; rowIndex column minmax(40px,48px); nested operator column 32px. Footer grid auto 1fr auto min-height 44px paddingX 8px; default page-end puts pagination at col3/buttons col1, page-start swaps; footer hidden when no pagination/buttons; predefined buttons use compact button bar; buttons.custom is direct content needing label(...) for alignment.',
		nodes: ['$hx-table', '$hx-actions', '$hx-button', '$hx-pagination', '$hx-label'],
		example: 'table({$field: \'rows\', gridColumnSpan: 12, border: true, borderRadius: \'md\', stripeRow: true, rowGridLines: true, rowIndex: true, rowIndexMinWidth: 40, rowIndexMaxWidth: 48, scrollHeight: 360, footerLayout: \'page-end\', headers: [{title: \'Order\', width: 120}, {title: \'Customer\', width: 200}, {title: \'Actions\', width: 130}], columns: [{content: label({$field: \'id\'})}, {content: label({$field: \'customer\'})}, {content: actions({leading: \'Manage\', paddingT: \'xs\', paddingB: \'xs\', tailing: [button(\'Edit\')]})}], pagination: {$field: \'paging\', totalItemsKey1: \'Total\', totalItemsKey2: \'orders\', totalCommaKey: \',\'}, buttons: {addInlineRow: () => ({}), custom: label(\'Local rows\')}})'
	},
	{
		name: 'form-control-sizing-and-commit',
		tags: ['form', 'control', 'sizing', 'commit'],
		related: ['form-value-conversion-and-commit', 'upload-format-and-datetime-fields', 'date-time-formats-and-calendars'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Laying out forms and tuning input/select/date-time/checkbox/radio sizing, placeholders and commit timing.',
		how: 'Single-line controls are 32px high with 8px horizontal and 4px vertical padding, 1px border, radius 4px: input/format-input/select/m-select/date-time. Input placeholder is an absolute HxLabel overlay hidden while disabled/readonly; empty input commits undefined (never empty string); emitChangeDelay defaults 150ms (model written silently immediately, change event delayed; emitChangeOnBlur writes silently and emits on blur/Enter); selectAll defaults true. Prefix/suffix adornments are direct arrays; embedded label hooks need data-hx-label-input-embed plus prefix/suffix (text) or svg-icon (icon, no prefix/suffix marker). Textarea wrapper grid 1fr auto; default rows 5 (~120px min-height = border*2+padding*2+22*rows), autoRows only if numeric cap > rows, resize none, placeholder overlay shown even disabled/readonly while empty, charLimit display-only. Select/MSelect popup max-height 258px (8 rows*32+2), width >= trigger, filter threshold 8, client-side label filtering; MSelect chips 26px high paddingX 8/radius 4, container paddingY 2/gaps 8/4, compact single-line +N overflow. DateTime picker 32px input, independent-width popup, panel padding 8/12, days 7 cols (48x32 cells), months 3 cols, years 5 cols, draft sync default vs immediate, fixed 0001-9999 range. Checkbox/radio rows 32px with 22px icon area, label padding-left 10; m-checkbox/m-radio default dir-y gaps 8/0; dir-x + lanes 1..10 internal grid. WithLabel adds ~36px (32px row + 4px gap); WithCheck message 14/17px min-height 25.6px padding-y 4px and alwaysKeepMessageDOM false causes layout shift.',
		nodes: ['$hx-input', '$hx-format-input', '$hx-textarea', '$hx-select', '$hx-m-select', '$hx-datetime', '$hx-date', '$hx-time', '$hx-checkbox', '$hx-radio', '$hx-m-checkbox', '$hx-m-radio', '$hx-upload', '$hx-label'],
		example: 'flex.vertical({gapY: \'md\'}, [input({$field: \'name\', $label: \'Name\', placeholder: \'Your name\', emitChangeOnBlur: false, emitChangeDelay: 150}), select({$field: \'status\', $label: \'Status\', placeholderKey: \'Choose one\', options: [{value: \'open\', label: \'Open\'}], clearable: true}), textarea({$field: \'notes\', rows: 5, $label: \'Notes\', placeholder: \'Details\'}), checkbox(\'Accept\', {$field: \'accepted\', $label: \'Agreement\'})])'
	},
	{
		name: 'overlay-and-popup-sizing',
		tags: ['overlay', 'popup', 'sizing'],
		related: ['overlay-templates-and-context', 'actions-popup-width', 'native-tooltip-and-label-tooltip', 'keyboard-and-focus-behavior'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Sizing dialogs, drawers, alerts, toasts, action/select popups and tooltips and handling overlay focus.',
		how: 'Overlay/dialog/drawer root content padding is NONE by default — add padding/flex layout inside content; box shadow + 6px container radius. Overlay zIndex defaults 1000 (min 10); popup 2000 (min 20); tooltip 1500 (min 15). Dialog/overlay/drawer width tokens xs..xl = 30/40/60/80/90vw and maxHeight = 30/40/60/80/90vh; alert width tokens = 30/40/50/60/70vw (default sm = 40vw); toast width tokens = 20/25/30/35/40vw (default md = 30vw) with 24px corner gaps. Dialog/alert centered margin auto; drawer side roles height 100vh width by vw tokens (maxHeight ignored), top/bottom width 100vw height by vh tokens. autoGrabFocus and tabTrap default true except toast opts out; hideOnClickBackdrop/Escape default false; alert ignores both; toast hide flags disabled. Toast auto-dismiss default 5000ms (number min 2000ms, false/undefined manual; true uses global default); show callback once after mount, hide during mounting frame rejected. Popup provider requires sameWidthAtMinimum; popup min width follows trigger when true and minWidth option ignored when false; gapToEdge default 5 (min2); show/close fallback 200/50ms; portal exists only while shown; nested popups count as inside. Tooltip paddingX sm=8/paddingY xs=4, arrow 8, minTriggerSize 40, showDelay 300 (min100), hideDelay 5000 (min1000), 12 positions flip once, hover only.',
		nodes: ['$hx-overlay', '$hx-dialog', '$hx-drawer', '$hx-alert', '$hx-toast', '$hx-actions', '$hx-select', '$hx-m-select', '$hx-datetime'],
		example: 'dialog.edit({width: \'md\', maxHeight: \'lg\', hideOnClickBackdrop: true, hideOnEscape: true, autoGrabFocus: true, tabTrap: true}, [flex.vertical({paddingX: \'xl\', paddingT: \'xl\', paddingB: \'xl\', gapY: \'md\'}, [label(\'Edit order\', {color: \'primary\'}), input({$field: \'name\', $label: \'Name\'})])])'
	},
	{
		name: 'keyboard-and-focus-behavior',
		tags: ['keyboard', 'focus', 'behavior'],
		related: ['accessibility-labels-focus-keyboard', 'overlay-and-popup-sizing'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Designing forms, menus, tabs, pagination or overlays with predictable keyboard and focus behavior.',
		how: 'Checkbox/Radio are ARIA spans: Space toggles by default, Enter toggles only when enterToSwitchValue true; disabled removes from tab order. Select/MSelect: ArrowUp/Down open/navigate, Enter selects highlighted (closed Enter only opens if enterToOpenPopup true), Space opens/selects, Escape closes, Delete/Backspace clears when clearable; no focus trap, Tab enters filter; options filter is client-side. Tabs: Enter/Space on header activates; each header is its own tab stop, no arrow-group navigation; hidden/disabled tabs skipped and auto-advance active on disable/hide. Actions: Escape closes, Enter/Space selects hovered when open, ArrowUp/Down open/navigate, wraps around and skips disabled. Overlay: Escape closes when hideOnEscape enabled even from child controls; portal root traps Tab/Shift+Tab, focus starts at [data-hx-first-element] or first focusable then content container (autoGrabFocus true), restores prior focus on close except toast; backdrop/content focusable tabindex -1. Pagination blocks interactions while callbacks in flight; previous disabled page1, next omitted last page. Tooltip is hover-only (no focus trigger).',
		nodes: ['$hx-select', '$hx-m-select', '$hx-tabs', '$hx-checkbox', '$hx-radio', '$hx-actions', '$hx-overlay', '$hx-dialog', '$hx-drawer', '$hx-pagination'],
		example: 'select({$field: \'status\', options: statusOptions, filter: true, clearable: true, enterToOpenPopup: false, spaceToOpenPopup: true, placeholderKey: \'Choose a status\'})'
	},
	{
		name: 'upload-io-and-validation',
		tags: ['upload', 'io', 'validation'],
		related: ['upload-format-and-datetime-fields', 'date-time-formats-and-calendars'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Building file upload controls with validation, progress, retry and preview.',
		how: 'upload and download are required; upload(files, model, context) resolves HxUploadingFile[] (details required, upload callback resolves HxUploadFile or error string, percentageSupport true enables progress, abort cancels); model stores HxUploadFile array with read/write transforms. Variants: solid/outline/ghost/link button (trigger aligns start), dnd bordered zone with 40px icon, gallery flex-wrap tiles/trigger 100x100px with 12px gaps and 8px padding; gallery warns unless image-like accept; preview zIndex defaults overlay zIndex. maxFileSize is per file: oversized files stay in list with error and never upload, retry rechecks; single-file replacement aborts in-flight and selecting oversized replacement leaves empty model; exceeding maxFileCount rejects whole selection; upload promise rejection clears selection and raises read error; uploaded file details can be rewritten during upload. Key props buttonUploadKey/galleryUploadKey/dndUploadKey/dndDescKey are strings/HxLabel; upload supports $check/$checkMsg but no $checkBox.',
		nodes: ['$hx-upload', '$hx-label'],
		example: 'upload({$field: \'documents\', variant: \'dnd\', accept: [\'.pdf\', \'.png\'], maxFileCount: 5, maxFileSize: 5 * 1024 * 1024, dndUploadKey: \'Drop documents\', dndDescKey: \'PDF or images up to 5 MB\', upload: uploadFiles, download: downloadFile, $check: {handle: (_e, m) => m.documents?.length ? undefined : \'Upload a document\'}})'
	},
	{
		name: 'date-time-formats-and-calendars',
		tags: ['date', 'time', 'formats', 'calendars'],
		related: ['upload-format-and-datetime-fields', 'form-control-sizing-and-commit', 'upload-io-and-validation'],
		kind: 'page-dsl',
		exampleFormat: 'dsl',
		when: 'Building date, time or datetime fields with formats, locale calendars or validation.',
		how: 'Separate display format from model value format: displayFormat controls what the user sees and whether the calendar/time popup can render, while valueFormat controls how the model string is parsed and written; the model value MUST match valueFormat. Page display defaults: datetime "@d/ymd :hns", date "@d/ymd", time "@d:hns". displayFormat accepts @d patterns (@d/ymd, @d:hns, @d/ymd :hns), dayjs tokens, or a function; @d patterns auto-detect available parts (declared availableParts is ignored), dayjs auto-detects only when availableParts is omitted, and function formats require availableParts. Current HxDateTimePicker value-format resolution: picker path uses valueFormat || HxDateTimePickerDefaults.valueFormat || HxRootDefaults.datetimeValueFormat (default y/m/dTh:n:s); the degraded HxFormatInput path uses explicit valueFormat only when passed, otherwise HxFormatInputDefaults.datetimeValueFormat || HxRootDefaults.datetimeValueFormat. HxDateTimePicker does NOT automatically choose dateValueFormat/timeValueFormat by node kind, so do not rely on configHxRoot({dateValueFormat, timeValueFormat}) to format picker values: pass an explicit valueFormat matching the model/API for date-only and time-only values (e.g. valueFormat: "y-m-d" or "y/m/d" for date, valueFormat: "h:n:s" for time; use "y-m-dTh:n:s" or "y/m/dTh:n:s" for ISO-like datetimes if that is the model shape). If the format mismatches the model (e.g. date-only "2024-02-03" with the default datetime format that requires time), the picker shows placeholderKey ("HxCommon.DtpPlaceholder") or the format input stays empty/incorrect — treat this as a format mismatch first, not as missing data. Degradation: if displayFormat/availableParts lacks a full ymd date or has an inconsistent time sequence (minutes without hour, seconds without minute), the picker renders HxFormatInput instead of the calendar popup; in particular time({$field}) with the default "@d:hns" has only time parts and therefore ALWAYS degrades to HxFormatInput (no picker popup). On that degraded path only $model/$field/pattern/options (valueFormat when explicitly passed, defaultValue when provided) are forwarded; shared picker/rest props such as $attrs, $style, $visible, $disabled, $change, visual/layout props and calendarIcon are intentionally NOT forwarded, so do not rely on them for a time-only/degraded node (for example, data-testid or data-hx-visible may be absent on $hx-time); use a full ymd displayFormat for the actual calendar/time popup or wrap the field in a box/flex for layout/attrs. defaultValue supplies missing parts when availableParts does not cover valueFormat; format-input datetime patterns emit the full valueFormat filling missing parts from defaultValue or 0. Other picker behavior: popup width is independent from trigger; panel padding 8px Y/12px X; days 7 columns with 48x32 cells, months 3 columns, years 5 columns (25/year); valueSyncMode default keeps drafts until day/OK, immediate writes each edit; clearable false default; placeholder true; fixed range 0001-01-01..9999-12-31 with no min/max/step props; forceGregorian true default; non-Gregorian locale providers must be enabled (Date*Utils.enable()) or fallback to Gregorian. Format input has no range validation (2024/13/40 accepted); number patterns truncate rather than round; unknown patterns downgrade to HxInput.',
		nodes: ['$hx-flex', '$hx-datetime', '$hx-date', '$hx-time', '$hx-format-input'],
		example: 'flex.vertical({gapY: \'md\'}, [date({$field: \'dueDate\', displayFormat: \'@d/ymd\', valueFormat: \'y-m-d\'}), time({$field: \'dueTime\', displayFormat: \'@d:hns\', valueFormat: \'h:n:s\'}), datetime({$field: \'startAt\', displayFormat: \'@d/ymd :hns\', valueFormat: \'y/m/dTh:n:s\', clearable: true, $label: \'Start at\'})])'
	},
	{
		name: 'styling-tokens-slots-and-rtl',
		tags: ['styling', 'tokens', 'slots', 'rtl'],
		related: ['custom-skin-token-overrides', 'theme-switching-and-built-in-skins', 'native-dom-groups-and-events', 'scenario-specific-style-hooks'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Overriding component visuals, using tokens, or building RTL/theme-aware pages.',
		how: 'All HX CSS is inside @layer hx, so unlayered application CSS wins without !important; target data-* attributes rather than internal class names. Slots resolve var(--hx-*-this, var(--hx-*-this-default, fallback)): set --hx-*-this on an element for one-off overrides, or set theme tokens on an ancestor wrapper to retint a subtree. All spacing/positioning rules are logical properties, so RTL mirrors automatically (tabs indicator/more, drawers, toasts, tooltips, upload preview). User data-* attributes go through $attrs (any project-specific data-* name; avoid className as styling hook); data-* boolean true -> empty attr, false/null/undefined omitted, functions receive (model, context); $attrs arrays are flags-only shorthand; object form with emptyValued mixes flags and values; explicit props override emptyValued. Never pass auto-generated data-hx-* attributes through $attrs. configHx*/HxSettings defaults are read at render time; explicit props win; scan host config and omit props equal to effective defaults.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-box', '$hx-panel', '$hx-label', '$hx-button'],
		example: 'box({border: true, borderRadius: \'md\', paddingX: \'md\', paddingT: \'md\', paddingB: \'md\', $style: {\'--hx-color-primary\': \'#7c3aed\'}, $attrs: {\'data-testid\': \'card\', \'data-theme\': (m) => m.theme}}, [button(\'Save\', {color: \'primary\', uppercase: false})])'
	},
	{
		name: 'enterprise-page-shell-and-breadcrumbs',
		tags: ['enterprise', 'page', 'shell', 'breadcrumbs'],
		related: ['enterprise-layout-columns-and-panels', 'sticky-bottom-action-bar'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Designing an internal enterprise page that needs a page title, breadcrumb navigation, content panels and consistent page chrome.',
		how: 'There is no dedicated page/chrome node: compose the shell with flex.vertical as the page root using $style: {minHeight: \'100vh\'} and gapY none. Top header: a box/flex row with paddingX xl, paddingT lg, paddingB md; put the breadcrumb row above the title (flex.horizontal, gapX sm, alignItems center; static crumbs as labels, final/current crumb color primary) and the title row below it (title label color primary on the left, compact secondary actions such as Refresh on the right via justifyContent space-between). Keep header actions as outline/ghost buttons or buttonBar.compact so the title remains the visual anchor. Content region: box/flex with flexGrow 1 and paddingX xl, paddingB xl; inside it use a 12-column grid.c12 or panels. Put page-level save/cancel actions in a sticky bottom bar (see sticky-bottom-action-bar) rather than inside the header. Breadcrumbs are data-driven from the route/spec (e.g. [{label: \'Sales\'}, {label: \'Orders\'}]); make previous crumbs clickable with $events or link/ghost buttons, and keep the current crumb non-interactive. On list pages, place filters in a panel or toolbar above the table, not in the page header.',
		nodes: ['$hx-flex', '$hx-box', '$hx-grid', '$hx-panel', '$hx-label', '$hx-button', '$hx-button-bar'],
		example: 'flex.vertical({gapY: \'none\', $style: {minHeight: \'100vh\'}}, [box({paddingX: \'xl\', paddingT: \'lg\', paddingB: \'md\'}, [flex.vertical({gapY: \'xs\'}, [flex.horizontal({gapX: \'sm\', alignItems: \'center\'}, [label(\'Home\'), label(\'/\'), label(\'Sales\'), label(\'/\'), label(\'Orders\', {color: \'primary\'})]), flex.horizontal({gapX: \'md\', alignItems: \'center\', justifyContent: \'space-between\'}, [label(\'Orders\', {color: \'primary\'}), buttonBar.compact({tailing: [button(\'Refresh\', {variant: \'outline\', uppercase: false})]})])])]), flex.vertical({flexGrow: 1, paddingX: \'xl\', paddingB: \'xl\', gapY: \'md\'}, [grid.c12({gapX: \'md\', gapY: \'md\'}, [panel({title: \'Orders\', gridColumnSpan: 12}, [table({gridColumnSpan: 12, headers: [{title: \'Order\'}], columns: [{content: label({$field: \'id\'})}], $field: \'orders\'})])])])])'
	},
	{
		name: 'enterprise-layout-columns-and-panels',
		tags: ['enterprise', 'layout', 'columns', 'panels'],
		related: ['enterprise-page-shell-and-breadcrumbs', 'panel-layout-and-collapse', 'sticky-bottom-action-bar', 'responsive-narrow-layout-without-breakpoints'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Laying out an enterprise form, detail page or dashboard with 3- or 4-column fields and multiple grouped panels.',
		how: 'Use a 12-column grid.c12 as the canvas (or a panel body grid), and map visual columns to spans: 4-column field row => span 3 each; 3-column => span 4 each; 2-column => span 6 each; 2/3 + 1/3 split => span 8 + span 4; 3/4 + 1/4 => span 9 + span 3; 4-up metric/stat cards => span 3 each; full-width section => span 12. Panels are the main grouping unit: full-width panel gets gridColumnSpan 12; a main + side panel row uses 8+4 or 9+3. Every direct child inside a panel is a cell of the panel body HxGrid (bodyColumns default 12), so fields inside a panel also need gridColumnSpan (span 3 for 4 columns, span 4 for 3, span 6 for 2). Set gapX and gapY explicitly on grids/panels (gapY defaults to 0) and use paddingT/paddingB rather than paddingY; give panels bodyGapY/bodyPaddingT/bodyPaddingB when their body contains stacked fields. Group by user task (e.g. Basic info, Assignment, Schedule, Attachments, Notes), not by database table; prefer 1-3 panels above the fold and keep long tables full-width. For multi-step flows use tabs with contentContainerType grid/flex/block and give each tab body root gridColumnSpan 12 when it stays a grid. The DSL has no responsive breakpoint props: choose desktop 3/4-column layouts and collapse to 2/1 columns for narrow hosts explicitly.',
		nodes: ['$hx-grid', '$hx-panel', '$hx-flex', '$hx-box', '$hx-tabs', '$hx-input', '$hx-select', '$hx-table'],
		example: 'grid.c12({gapX: \'lg\', gapY: \'lg\'}, [panel({title: \'Details\', gridColumnSpan: 8, bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\'}, [input({$field: \'name\', gridColumnSpan: 4, $label: \'Name\'}), select({$field: \'status\', gridColumnSpan: 4, $label: \'Status\', options: statusOptions}), input({$field: \'owner\', gridColumnSpan: 4, $label: \'Owner\'}), input({$field: \'email\', gridColumnSpan: 3, $label: \'Email\'}), input({$field: \'phone\', gridColumnSpan: 3, $label: \'Phone\'}), input({$field: \'region\', gridColumnSpan: 3, $label: \'Region\'}), input({$field: \'tier\', gridColumnSpan: 3, $label: \'Tier\'})]), panel({title: \'Summary\', gridColumnSpan: 4, bodyColumns: 12, bodyGapY: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\'}, [label({$field: \'name\', gridColumnSpan: 12})])])'
	},
	{
		name: 'sticky-bottom-action-bar',
		tags: ['sticky', 'bottom', 'action', 'bar'],
		related: ['enterprise-page-shell-and-breadcrumbs', 'enterprise-layout-columns-and-panels'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'A form, detail or edit page needs primary and secondary actions pinned at the bottom of the viewport or scroll container.',
		how: 'Make the page root flex.vertical with $style: {minHeight: \'100vh\'} (or the host scroll height), gapY none. Give the main content region flexGrow 1 so it absorbs remaining height, and make the action bar the last child. The bar itself is a box/flex with $style: {position: \'sticky\', bottom: 0, zIndex: 1, background: \'var(--hx-bg-color)\'} so scrolling content does not show through; HxButtonBar already provides 16px horizontal and 12px vertical padding (about a 56px bar with 32px buttons), so place a buttonBar inside and do not duplicate padding. Use buttonBar({leading: [...], tailing: [...]}) for cancel on the left and primary on the right (space-between), or tailing only for right-aligned actions; mark the primary button explicitly (default solid) and secondary actions variant outline/ghost. In dialogs/drawers, content padding is none by default — use a flex.vertical content root with maxHeight and a footer pinned after a scrollable flexGrow 1 middle region. Prefer sticky within the page scroll over position: fixed; fixed bars require offsetting for fixed sidebars and adding bottom padding to content so the footer never covers fields. On table list pages, the table footer already hosts pagination and table buttons; keep page-level Create/Save actions in the page header or sticky action bar instead.',
		nodes: ['$hx-flex', '$hx-box', '$hx-button-bar', '$hx-button', '$hx-grid', '$hx-panel'],
		example: 'flex.vertical({gapY: \'none\', $style: {minHeight: \'100vh\'}}, [flex.vertical({flexGrow: 1, paddingX: \'xl\', paddingT: \'lg\', paddingB: \'xl\', gapY: \'md\'}, [label(\'Edit order\', {color: \'primary\'}), panel({title: \'Details\', bodyPaddingT: \'md\', bodyPaddingB: \'md\', bodyGapY: \'md\'}, [input({$field: \'name\', gridColumnSpan: 12, $label: \'Name\'})])]), box({$style: {position: \'sticky\', bottom: 0, zIndex: 1, background: \'var(--hx-bg-color)\'}}, [buttonBar({leading: [button(\'Cancel\', {variant: \'outline\', uppercase: false})], tailing: [button(\'Save\', {uppercase: false})]})])])'
	},
	{
		name: 'spec-or-chat-to-page-delivery-workflow',
		tags: ['spec', 'or', 'chat', 'page', 'delivery', 'workflow'],
		related: ['audience-and-background-calibration', 'spec-to-design-json-first', 'visual-verification-loop', 'static-page-files-and-separated-functions'],

		kind: 'workflow',
		exampleFormat: 'typescript',		when: 'Turning a written spec, user story or an informal chat request into a finished HX page — the top-level playbook that composes the other workflow and DSL patterns.',
		how: 'Run this ordered playbook and state your current step when replying: (0) Calibrate audience + background (audience-and-background-calibration) and pick plain vs technical wording. (1) Classify the request: product spec/user story/API contract vs chat request; list known facts, unknowns that change UI, and assumptions with defaults. (2) Clarify in small batches (3-5 questions, design-discovery-qa) with concrete defaults so the user can say "use defaults"; if the user asks to proceed or gives no answer, proceed with stated defaults instead of stalling. (3) Write the structured design JSON first (spec-to-design-json-first: page, layout, model, fields, table, actions, states, assumptions); check every field/action/permission/state is represented once and derive the ERO model + $model/$field paths from it. (4) Choose architecture: page root page.flex/page.grid, shell (enterprise-page-shell-and-breadcrumbs), 3/4-column grid/panels; pick patterns for table (data-table-with-criteria/table-nested/table-inline-add-and-bulk-removal), dynamic options, form validation/submit dispatch, overlays/toasts, i18n, themes; apply layout-spacing-and-extension and grid-rows-columns-and-cell-placement to avoid spacing/span mistakes; use native HX features and escape hatches only when needed. (5) Implement: constructors return plain data, bind a single ERO model at root and $field on leaves, add $check + alwaysKeepMessageDOM, wire context.checks.check for submit, handle loading/empty/error/no-permission, accessibility and responsive/narrow layout. (6) Validate with validatePage(tree).result() (or renderPage/renderRoot); fix errors root-down (debugging-invalid-page-trees). (7) Run visual-verification-loop: render in Storybook/browser with representative data, exercise interactions, measure/adjust spacing and spans. (8) Deliver: summarize the page structure, assumptions, what was verified, and any remaining unverified checks; update the design JSON/DSL together when changes are requested and re-verify. Never skip steps 3, 6 or 7 when delivering page code; if a step cannot be run in the environment, say so explicitly and list what remains unverified.',
		nodes: ['page.flex', 'page.grid', '$hx-flex', '$hx-grid', '$hx-panel', '$hx-table', '$hx-input', '$hx-select', '$hx-button', '$hx-button-bar', '$hx-dialog', '$hx-toast'],
		example: 'const delivery = {steps: ["audience-and-background-calibration", "classify request + defaults", "design-discovery-qa", "spec-to-design-json-first", "choose layout/patterns (spacing/grid/forms/table/overlays/states/a11y/i18n)", "implement with ERO model + $field + $check + checks.check", "validatePage(...).result()", "visual-verification-loop", "deliver with assumptions + verified checks"], done: {designJson: true, validates: true, renders: true, interactionsChecked: true, assumptionsStated: true}};'
	},
	{
		name: 'audience-and-background-calibration',
		tags: ['audience', 'background', 'calibration'],
		related: ['design-discovery-qa', 'spec-or-chat-to-page-delivery-workflow'],

		kind: 'workflow',
		exampleFormat: 'questions',		when: 'At the start of any page-design or coding-assistance conversation, before asking requirements questions or proposing a layout.',
		how: 'Learn the other person\'s role and technical background first, briefly and without making them feel tested: e.g. "为了把问题问到点上：你平时更多负责业务规则/流程，还是会参与前端开发？对这套页面写法熟悉吗？" Offer easy options (business/product/operations, designer, QA, developer/engineer, mixed team) and let them skip; when the background is obvious from the request or conversation, infer it and confirm lightly. Then calibrate: (1) vocabulary — for non-technical people use plain product language and visible outcomes; avoid jargon such as ERO, reactive model, $field, monitor, renderPrepare, optionsDependsOn, HX node names or API/schema words. Technical people can get node/prop/API wording. (2) Question depth — ask non-technical people about what users see and do (who can edit, where options come from, what happens on save/error, what the screen should look like), and ask developers about data shape, validation timing, events and state. (3) Explanations — for non-technical people describe the proposed screen section by section with concrete examples and simple analogies, explain why a question matters, and give options plus a recommended default; do not ask them to choose implementation details unless they want to. (4) Recommendations — default to standard, conservative enterprise patterns for non-technical users and mention extension points to developers. (5) Artifacts — show a plain-language outline/sketch and confirm before technical details; keep the internal design JSON/DSL technical but summarize decisions in their language. For a mixed audience, aim questions at the least technical person and add technical notes separately. State your communication approach once, e.g. "我会用比较好理解的话说明页面会是什么样，技术细节我先给默认方案；需要你确认时我会列出选项和建议。" Never use a technical term to answer a non-technical person without explaining it in everyday words.',
		nodes: ['$hx-flex', '$hx-box', '$hx-label', '$hx-panel', '$hx-grid'],
		example: 'const audienceCheck = [{topic: \'role\', plain: \'为了把问题问到点上：你平时更多负责业务规则/流程，还是会参与前端开发？\', options: [\'Business/product/operations\', \'Designer\', \'QA\', \'Developer/engineer\', \'Mixed team\']}, {ifNonTechnical: \'Explain in product language: ask "订单有哪些状态？这些状态是固定的，还是会在别的系统里新增或修改？" Explain why: "这决定页面里的状态选项是写死的，还是需要根据别处的数据更新。" Offer default: "固定列表：待处理、已支付、已发货". Avoid enum/API/optionsDependsOn jargon.\'}, {ifTechnical: \'You may ask directly about data shape, options source (static/API/function), optionsDependsOn, validation timing and permissions.\'}]; // confirm audience before design-discovery-qa'
	},
	{
		name: 'spec-to-design-json-first',
		tags: ['spec', 'design', 'json', 'first'],
		related: ['design-discovery-qa', 'spec-or-chat-to-page-delivery-workflow'],

		kind: 'workflow',
		exampleFormat: 'typescript',		when: 'Starting a new page from a product spec, user story, screenshot description or API contract.',
		how: 'Do not start with component nodes. First translate the spec into a small structured JSON/TypeScript design object, validate it against the requirements, then derive the page and ERO model from it. Suggested keys: page (title, breadcrumbs, route, pageType: list/detail/form/dashboard); layout (columns: 3 or 4, panels with names/spans, stickyFooter boolean); model (entities, default values, field paths, types, required/optional, readonly fields); fields (input type, label, placeholder, options {source: static/api/function, values}, validation rules, visibility/disabled conditions); table (data source, columns, sort/filter/fuzzy, pagination client/server and pageSize, addRow inline/dialog, rowActions, bulkSelection, footer buttons); actions (buttons with labels, kind primary/secondary/danger, placement header/footer/row, confirmation/overlay); permissions/states (who can edit/delete, loading/empty/error, i18n); assumptions/open questions. Check that every field mentioned in the spec appears once, option sources and defaults are explicit, and table actions/permissions match the actions list. Then map it: model -> ERO.reactive(defaults) and $model/$field paths; options -> options/optionsDependsOn; validation -> $check; permissions/derived state -> monitor objects or $change repaint; layout -> grid/panel spans; table -> headers/columns/pagination/renderPrepare/onCriteriaChanged; actions -> header/buttonBar/sticky bar/row actions; labels and i18n keys -> plain strings/~keys. Keep the design JSON as an intermediate artifact (do not emit raw JSON as page DSL); update it when the user answers design questions.',
		nodes: ['$hx-grid', '$hx-panel', '$hx-table', '$hx-input', '$hx-select', '$hx-button', '$hx-button-bar', '$hx-flex', '$hx-box'],
		example: 'const design = {page: {title: \'Orders\', breadcrumbs: [\'Sales\', \'Orders\'], pageType: \'list\'}, layout: {columns: 3, panels: [{name: \'filters\', span: 4}, {name: \'orders\', span: 8}], stickyFooter: false}, model: {orders: [], filter: {status: \'\', keyword: \'\'}}, fields: [{name: \'status\', type: \'enum\', options: {source: \'static\', values: [\'pending\', \'paid\', \'shipped\']}}, {name: \'customer\', type: \'string\', required: true}], table: {pagination: {pageNumber: 1, pageSize: 20, totalPages: 1, totalItems: 0}, filter: true, sort: true, addRow: false, rowActions: [\'view\', \'edit\']}, assumptions: [\'Server-side pagination\', \'Status options are static\']}; // derive reactive(design.model), grid/panel spans from design.layout, table props from design.table'
	},
	{
		name: 'design-discovery-qa',
		tags: ['design', 'discovery', 'qa'],
		related: ['audience-and-background-calibration', 'spec-to-design-json-first'],

		kind: 'workflow',
		exampleFormat: 'questions',		when: 'Requirements are short or ambiguous; ask before locking the page design, JSON structure and UI.',
		how: 'Step 0: run audience-and-background-calibration first — confirm the user\'s role and technical familiarity, then adapt wording, depth and recommendations to that background. Then ask a small, focused batch of Q&A questions (roughly 3-5 at a time, grouped by topic) and attach a concrete default to each so the user can reply "use defaults". For non-technical users, explain every question in plain product language with visible behavior and a concrete example, avoid technical terms (say "fixed list / managed elsewhere" instead of enum/API/optionsDependsOn, "add a row directly in the list" instead of addInlineRow, "how many rows per page" instead of pagination pageSize), and say briefly why you are asking; for technical users, concise API/node wording is fine. Must-ask topics that change the UI: (1) purpose/page type and primary user task (list, detail, edit form, approval, dashboard); (2) navigation: page title, breadcrumbs/back destination, layout 3/4 columns and panel grouping; (3) data: entity fields, API payload sample, required vs optional, defaults, read-only/computed fields; (4) status/enum options: where do status/priority/category options come from (static enum, API/config, async load, dependent on another field) and what label to show for empty; (5) table/list behavior: client-side or server-side pagination and page size, default sort, filter fields, fuzzy search, add row inline vs dialog vs none, row actions, bulk selection/checkbox, export/custom footer; (6) validation and submission: required rules, cross-field checks, save draft vs submit, where buttons live (header, sticky bottom, table footer), success feedback (toast or close overlay); (7) permissions and states: who can edit/delete, disabled/readonly conditions, loading/empty/error/no-permission states, i18n keys; (8) files/overlays and other special flows. Non-technical phrasing examples: status options -> "订单有哪些状态？这些状态是固定的，还是会在别的系统里新增或修改？"; table -> "用户在这个列表里主要做什么？需要在列表里直接加一行，还是点上方‘新建’打开表单？每页大概看几条？"; filters -> "用户最常按什么找记录？需要关键字搜索吗？"; validation/footer -> "保存时哪些内容必须填？按钮希望固定在底部还是跟着内容走？保存成功后提示什么、留在本页还是返回列表？". Ask only what changes the design; infer obvious defaults and state assumptions explicitly. If the user does not answer, proceed with sensible defaults (e.g. static options, 3-4 columns, 20 rows/page, no add-row unless asked, sticky bottom Save/Cancel on edit forms, toast on success) and note the assumptions in the final design summary using wording suited to their background.',
		nodes: ['$hx-flex', '$hx-box', '$hx-label', '$hx-grid', '$hx-panel', '$hx-table', '$hx-select', '$hx-input', '$hx-button-bar', '$hx-toast'],
		example: 'const discovery = [{topic: \'options\', plain: \'订单有哪些状态？这些状态是固定的，还是会在别的系统里新增或修改？\', technical: \'Where do Order status options come from: static enum, API/config, or optionsDependsOn?\', default: \'Static enum: Pending, Paid, Shipped\'}, {topic: \'table\', plain: \'用户需要在这个列表里直接新增一行吗？还是点上方的“新建”按钮打开表单？\', technical: \'Should addRow be inline, dialog, or none?\', default: \'No add-row; Create button opens a dialog\'}, {topic: \'paging\', plain: \'每页大概想看到多少条记录？翻页时是从当前列表里分，还是每次重新加载？\', technical: \'Client-side or server-side pagination, and pageSize?\', default: \'Server-side, 20 per page\'}, {topic: \'filters\', plain: \'用户最常按什么条件找记录？需要关键字搜索吗？\', technical: \'Which filterColumns and fuzzyFilter mode are required?\', default: \'Status filter + customer fuzzy search\'}, {topic: \'footer\', plain: \'编辑页面的保存/取消按钮希望固定在底部，还是跟着内容走？保存成功后要提示什么？\', technical: \'Sticky footer vs inline actions, success feedback?\', default: \'Sticky bottom bar with Cancel left, Save right; toast on success\'}]; // choose plain or technical wording based on audience-and-background-calibration'
	},
	{
		name: 'loading-empty-error-no-permission-states',
		tags: ['loading', 'empty', 'error', 'permission', 'states'],
		related: ['page-initializer-and-states', 'responsive-narrow-layout-without-breakpoints'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Ensuring a page handles loading, empty, error and no-permission states instead of only the happy path.',
		how: 'Design every state before calling the page done. Loading: keep layout stable, show a label/callout such as "Loading orders...", disable triggering actions with monitor-based $disabled, and use table pagination loading mode while fetching; never show the empty state while still loading. Empty: use the table noDataKey for an empty table and/or a callout.info or box with a short explanation and a primary next-step action (e.g. "Create the first order"); say why it is empty and what to do next. Error: show callout.error or toast.error with a retry action (button in the error box or an explicit Retry button); keep previous data or entered form values when possible; table criteria rejections roll back automatically, while server/network failures need a visible message. No permission: hide whole pages/actions with monitor-based $visible when the action should not be discoverable, or keep the action visible but disable it with $disabled and a $tooltip explaining why (e.g. "Only order managers can edit"); for a wholly restricted area show a callout.warn with who to contact instead of a blank page. Drive flags from reactive model fields with monitor objects {on, handle, default} or an ancestor $change repaint; clear stale errors on retry and always reset loading on both success and failure.',
		nodes: ['$hx-flex', '$hx-box', '$hx-callout', '$hx-button', '$hx-table', '$hx-toast'],
		example: 'flex.vertical({$model: pageModel, gapY: \'md\'}, [callout.info({$visible: {on: \'loading\', handle: (_e, m) => !!m.loading, default: false}, message: \'Loading orders...\'}), callout.error({$visible: {on: \'error\', handle: (_e, m) => !!m.error && !m.loading, default: false}, message: \'Could not load orders. Please try again.\'}), callout.warn({$visible: {on: \'canManage\', handle: (_e, m) => !m.canManage, default: false}, message: \'You can view orders but only order managers can edit them.\'}), flex.horizontal({gapX: \'sm\'}, [button(\'Retry\', {$visible: {on: \'error\', handle: (_e, m) => !!m.error, default: false}, $events: {onClick: (_e, m) => { m.error = \'\'; m.loading = true; }}}), button(\'Create order\', {$visible: {on: [\'canManage\', \'ordersEmpty\'], handle: (_e, m) => !!m.canManage && !!m.ordersEmpty, default: false}}), button(\'Edit\', {$disabled: {on: \'canManage\', handle: (_e, m) => !m.canManage, default: false}, $tooltip: \'Only order managers can edit\'})])])'
	},
	{
		name: 'responsive-narrow-layout-without-breakpoints',
		tags: ['responsive', 'narrow', 'layout', 'without', 'breakpoints'],
		related: ['enterprise-layout-columns-and-panels', 'page-visual-composition', 'loading-empty-error-no-permission-states'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Making an enterprise page usable on narrow or embedded hosts when the DSL has no breakpoint props.',
		how: 'The DSL has no responsive/breakpoint props: gridColumnSpan, widths and layout are chosen in code, not CSS media queries. Base layout on a 12-column grid and choose spans for the actual host width: wide 4-column fields (span 3) / 3-column (span 4) -> medium 2-column (span 6) -> narrow 1-column (span 12); side panels 8+4 or 9+3 stack to 12+12; 4-up summary cards become 6+6 then 12. Allow toolbars and button rows to wrap: HxFlex wrap defaults to true and buttonBar wraps by default, so put filters and action buttons in flex.horizontal/buttonBar instead of fixed single-line rows; use flexBasis/width tokens (xs..xl) or $style for min widths rather than long fixed px rows. Tables: set scrollHeight and fixedStartColumns for horizontal scrolling; on narrow layouts drop low-priority columns from headers/columns or move details into an actions drawer; keep primary actions and identifiers visible. Overlays: use dialog widths xs/sm for modest forms (width maps to viewport percentages), or drawer with position bottom/left/right for forms on narrow hosts; avoid fixed pixel popup widths. For truly adaptive behavior (different spans per breakpoint), select/construct the page definition from a ResizeObserver/matchMedia in the host React shell and re-render; do not rely on CSS overrides of grid spans. Verify at representative widths (e.g. 360, 768, 1280px) that nothing overflows horizontally and text/buttons stay readable.',
		nodes: ['$hx-grid', '$hx-panel', '$hx-flex', '$hx-button-bar', '$hx-table', '$hx-drawer', '$hx-dialog', '$hx-input', '$hx-select'],
		example: 'grid.c12({gapX: \'md\', gapY: \'md\'}, [panel({title: \'Details\', gridColumnSpan: 12, bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\'}, [input({$field: \'name\', gridColumnSpan: 6, $label: \'Name\'}), input({$field: \'email\', gridColumnSpan: 6, $label: \'Email\'}), flex.horizontal({gridColumnSpan: 12, gapX: \'sm\', wrap: true}, [button(\'Cancel\', {variant: \'outline\', uppercase: false}), button(\'Save\', {uppercase: false})])])])'
	},
	{
		name: 'accessibility-labels-focus-keyboard',
		tags: ['accessibility', 'labels', 'focus', 'keyboard'],
		related: ['keyboard-and-focus-behavior', 'destructive-confirmation-and-feedback'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Designing forms, toolbars, overlays and tables that need to be usable by keyboard and assistive technology.',
		how: 'Use visible labels for every control via $label (pass a plain string, not a placeholder); placeholders are hints, not labels. Use $labelTooltip (required/info/question) for extra help instead of unlabeled icon-only hints. Icon-only buttons need an accessible name through $attrs, e.g. $attrs: {"aria-label": "Refresh orders"}; add project data-* hooks for targeting. Use native HX interactive components (button, select, checkbox, radio, tabs, actions, pagination, overlay/dialog/drawer) instead of clickable labels/boxes, so built-in Enter/Space/Escape/tab behavior applies; do not remove or override focus outlines. Overlays: keep autoGrabFocus and tabTrap enabled (default true), mark the initial focus target with $attrs: {"data-hx-first-element": true} when needed, and ensure close/cancel is keyboard reachable; alerts/toasts are not for collecting form input. Keep DOM/focus order logical: header -> content -> sticky footer; don\'t use CSS order to visually reorder interactive controls. Use palette colors (primary/success/warn/danger/info/waive) and sufficient contrast instead of custom low-contrast colors; avoid opaque labels in flex columns (they stretch full width and can overpower headings); use basic headings (wrapped in box inside grids) when document structure matters. Ensure validation messages are visible and set alwaysKeepMessageDOM true on forms so error text does not appear/disappear causing layout jumps; table rows keep actions reachable and avoid hover-only critical actions. Test Tab, Shift+Tab, Enter, Space, Escape and arrow keys for popups/selects/tabs/overlays.',
		nodes: ['$hx-flex', '$hx-box', '$hx-label', '$hx-button', '$hx-input', '$hx-select', '$hx-checkbox', '$hx-radio', '$hx-tabs', '$hx-actions', '$hx-overlay', '$hx-dialog', '$hx-drawer'],
		example: 'flex.vertical({gapY: \'md\'}, [flex.horizontal({gapX: \'sm\', alignItems: \'center\'}, [button(icon(\'update\'), {$attrs: {\'aria-label\': \'Refresh orders\'}, variant: \'ghost\', uppercase: false}), button(\'Export\', {variant: \'outline\', uppercase: false})]), input({$field: \'customer.name\', $label: \'Customer name\', $labelTooltip: {content: \'Shown on invoices\', icon: \'info\'}, alwaysKeepMessageDOM: true, placeholder: \'e.g. Acme Corp\', $check: {on: \'customer.name\', handle: (_e, m) => m.customer && m.customer.name ? (void 0) : \'Customer name is required\'}})])'
	},
	{
		name: 'destructive-confirmation-and-feedback',
		tags: ['destructive', 'confirmation', 'feedback'],
		related: ['overlay-templates-and-context', 'accessibility-labels-focus-keyboard', 'form-submit-and-check-dispatch'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'A page has delete, disable, reset, submit or other risky actions that need confirmation and clear success/error feedback.',
		how: 'Mark destructive triggers with color danger and ask for confirmation through an alert.question template with explicit yes/no callbacks and a message naming the affected item; alerts do not close on backdrop/Escape by default and ignore them, which is appropriate for consequential confirmation. Trigger the template from an event handler with context.overlay.show(\'deleteOrder\', row); in yes perform the change and show toast.success (or navigate); in no just keep state. Use alert.info for simple acknowledgements, dialog/drawer for forms, and toast.success/toast.error for lightweight non-blocking feedback after an action; error toasts for failures should explain what failed and optionally offer retry, while destructive confirmation stays blocking. Do not put a destructive primary action in the sticky footer or header without confirmation, and never auto-delete without user intent; avoid confirmation for harmless reversible actions (use Undo in a toast instead if needed). After deleting a row, clear selection/related errors and keep the user on the list page. For irreversible bulk removal, include the affected count in the confirmation message.',
		nodes: ['$hx-flex', '$hx-button', '$hx-alert', '$hx-dialog', '$hx-drawer', '$hx-toast', '$hx-actions', '$hx-table'],
		example: 'flex.vertical({gapY: \'md\'}, [button(\'Delete order\', {color: \'danger\', $events: {onClick: (_e, row, context) => context.overlay.show(\'deleteOrder\', row)}}), alert.question.deleteOrder({width: \'sm\', message: \'Delete this order? This cannot be undone.\', yes: (_event, row, context) => { context.overlay.show(\'orderDeletedToast\', row); }, no: () => (void 0)}), toast.success.orderDeletedToast({position: \'bottom-right\', message: \'Order deleted\'}), toast.error.orderDeleteFailedToast({position: \'bottom-right\', message: \'Could not delete the order. Please try again.\', dismissDelay: false})])'
	},
	{
		name: 'list-page-toolbar-filters-and-bulk-actions',
		tags: ['list', 'page', 'toolbar', 'filters', 'bulk', 'actions'],
		related: ['data-table-with-criteria', 'table-inline-add-and-bulk-removal'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Building an enterprise list/table page with filters, sorting, search, pagination, row actions and safe bulk removal.',
		how: 'Keep list pages consistent: header with breadcrumbs/title and primary Create action (opens dialog or navigates); optional status/view tabs; filter controls in a dedicated panel above the table (3-4 columns; select/date/input spans) with Clear/Search; the table full-width below. Use table sortColumns, filterColumns, fuzzyFilter and placeholders instead of building custom filter bars; choose fuzzyFilter mode by UX (change is immediate, enter+blur commits on Enter/blur) and keep filter labels plain strings. Pagination belongs in the table footer; set allowedPageSizes/showPageSize when users care about page size and make renderPrepare handle client-side filtering/sorting/pagination without slicing rows. Row actions belong in an actions menu at the row end (paddingT/paddingB xs); keep the primary row action visible if frequent. Built-in bulk row removal uses table buttons.removeSelectedRows; fill the remove queue with rc(HxTableRowSelectToRemoveQueue) in a selection column and optionally rc(HxTableHeaderSelectToRemoveQueue) in the header (they are React context components, so use rc, not hxc), plus optional removeRenderedRows/removeAllRows and acrossPagesRemoveQueue; confirm bulk deletion in an alert with the affected count. For custom bulk operations, keep selection explicit in the model/row field (e.g. a checkbox column bound to a row flag) and confirm the workflow rather than relying on hidden state. Empty/loading/error states follow loading-empty-error-no-permission-states. Use an appropriate scrollHeight for long tables so the header stays visible; do not mix inline add-row and dialog create unless both are truly required.',
		nodes: ['$hx-flex', '$hx-box', '$hx-grid', '$hx-panel', '$hx-table', '$hx-select', '$hx-input', '$hx-datetime', '$hx-button', '$hx-button-bar', '$hx-actions', '$hx-alert', '$hx-tabs'],
		example: 'panel({$model: pageModel, title: \'Orders\', bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\'}, [table({$field: \'orders\', gridColumnSpan: 12, rowIndex: true, rowGridLines: true, scrollHeight: 400, headers: [{title: \'Order\', width: 120}, {title: \'Customer\', width: 220}, {title: \'Status\', width: 120}, {title: \'Actions\', width: 130}], columns: [{content: label({$field: \'id\'})}, {content: label({$field: \'customer\'})}, {content: badge({$field: \'status\', color: \'info\', variant: \'outline\'})}, {content: actions({leading: \'Manage\', paddingT: \'xs\', paddingB: \'xs\', tailing: [button(\'Edit\')]})}], sortColumns: [{key: \'customer\', text: \'Customer\'}], filterColumns: [{key: \'status\', text: \'Status\', type: \'select\', options: statusOptions}], fuzzyFilter: \'enter+blur\', pagination: {$field: \'paging\', allowedPageSizes: [10, 20], showPageSize: true}, buttons: {removeSelectedRows: true, removeRenderedRows: false, removeAllRows: false}, acrossPagesRemoveQueue: true, renderPrepare: (model, criteria) => model.orders})])'
	},
	{
		name: 'visual-verification-loop',
		tags: ['visual', 'verification', 'loop'],
		related: ['page-visual-composition', 'page-testing-and-verification', 'spec-or-chat-to-page-delivery-workflow', 'realistic-showcase-story'],

		kind: 'workflow',
		exampleFormat: 'typescript',		when: 'After generating or editing a page, before telling the user it is finished.',
		how: 'Do not judge a page only from code. Render it in Storybook or a browser with representative data and inspect the actual UI. Check: layout and grid spans do not collapse or overflow horizontally; headers (~44px), controls (32px), labels (min 32px), table rows (~33px, or ~41px with padded actions) and footers (44px) match tokens; panel/tab/table/toolbar padding and gaps are even; long text truncates/wraps acceptably; placeholder color/position, active tab contrast, disabled/readonly visuals and selected/hover states are right; actions popup is not unexpectedly full width; sticky footer is visible and does not cover content; panels/tables have correct empty/no-data/loading/error states. Exercise interactions: open/close select/date/action popups with mouse and keyboard; filter/sort/fuzzy search/paginate the table; add/remove rows if enabled; submit validation and inspect messages (with alwaysKeepMessageDOM); toggle reactive $visible/$disabled/$readonly; trigger overlays and verify focus trap/close and toast feedback; test upload validation if present. Measure DOM boxes (getBoundingClientRect) when alignment is uncertain, use data-* attrs to locate nodes, and test narrow + wide hosts and dark/RTL themes when relevant. Fix issues and re-render to verify; capture a screenshot or summarize what was checked. If no browser/Storybook is available, say so explicitly and list the visual checks that remain unverified.',
		nodes: ['$hx-flex', '$hx-grid', '$hx-panel', '$hx-tabs', '$hx-table', '$hx-button', '$hx-label', '$hx-overlay', '$hx-toast'],
		example: 'const visualChecks = [{area: \'layout\', check: \'No collapsed grid spans, horizontal overflow or sticky footer overlap; panels and fields align on the 12-column grid.\'}, {area: \'metrics\', check: \'Headers ~44px, controls 32px, table rows ~33-41px, footer 44px, buttons 32px; popup widths fit their trigger.\'}, {area: \'states\', check: \'Empty, loading, error and disabled/locked states render with readable contrast and no layout jump.\'}, {area: \'interactions\', check: \'Keyboard and mouse open/close popups, table filter/sort/paginate, validation messages, overlays focus trap and toast feedback.\'}]; // run the checks in a real browser/Storybook before finishing'
	},
	{
		name: 'i18n-setup-and-language-switching',
		tags: ['i18n', 'setup', 'language', 'switching'],
		related: ['theme-switching-and-built-in-skins', 'host-settings-and-extension-apis'],
		kind: 'page-dsl',
		exampleFormat: 'dsl',
		when: 'Building a page that must display multiple languages and let users switch language at runtime.',
		how: 'Install language packs before rendering: the registry starts empty, so built-in labels render their key until a pack is installed. Use StdHxLanguages.install("en", HxI18NDefaults) for bundled English labels, StdHxLanguages.create({ en: {...}, "zh-CN": {...} }) to install several packs at once (returns void, not chainable), or StdHxLanguages.merge(code, subset) to deep-merge custom keys into an existing pack; install() replaces the whole pack. Wrap the app with HxRoot/HxLanguageProvider (HxRoot already nests HxLanguageProvider): initialization reads localStorage key HX-LANGUAGE, then falls back to configHxRoot({languageCode}) (default "en"); call configHxRoot before HxRoot mounts because root defaults are captured at initialization. Mark translatable static strings with a leading "~" key such as label("~pages.orders.title") or button("~HxCommon.SaveButton"); keys support nested dot paths; escape a literal leading tilde with "\\\\~" so it renders "~" without translation. Static text props that render through HxLabel and component *Key props (placeholderKey, filterPlaceholderKey, noDataKey, fuzzyPlaceholderKey, pagination/table/upload/datetime keys, option label/selectedLabel) resolve "~" keys automatically; prefer plain strings, not label(...) nodes, for those props. Model-bound $field values on label/button/badge are NOT translated unless valueUseI18N: true (default false; configurable per label/button/badge); enable it when the model stores keys like "status.paid". Direct content slots (table columns[].content, buttons.custom, tabs body, overlay children, input prefix/suffix, rich tooltips) are not auto-translated — use label("~key") there. Switch language with HxLanguageContext.switchTo("zh-CN") or useHxLanguage().switchTo(...), e.g. from button $events handlers; switching persists to HX-LANGUAGE, updates data-hx-language on all root and portal nodes, notifies listeners and re-renders language-aware HxLabels. Register cleanup with HxLanguageContext.on/off for manual listeners. Missing keys fall back from exact code to parent language (zh-CN -> zh, separators -, _, .) to configured default language, then show the key itself. Built-in component keys (HxCommon.*) can be overridden by including them in a merged language pack or passing a plain string/~key prop.',
		nodes: ['$hx-flex', '$hx-box', '$hx-label', '$hx-button', '$hx-select', '$hx-input', '$hx-table', '$hx-toast'],
		example: 'flex.vertical({$model: pageModel, gapY: \'md\'}, [flex.horizontal({gapX: \'sm\', alignItems: \'center\', justifyContent: \'space-between\'}, [label(\'~pages.orders.title\', {color: \'primary\'}), buttonBar.compact({tailing: flex.horizontal({gapX: \'xs\'}, [button(\'English\', {variant: \'outline\', uppercase: false, $events: {onClick: () => HxLanguageContext.switchTo(\'en\')}}), button(\'中文\', {variant: \'outline\', uppercase: false, $events: {onClick: () => HxLanguageContext.switchTo(\'zh-CN\')}})])})]), input({$field: \'customer.name\', $label: \'~pages.orders.customerName\', placeholder: \'~pages.orders.customerPlaceholder\'}), select({$field: \'status\', $label: \'~pages.orders.status\', placeholderKey: \'~pages.orders.chooseStatus\', options: [{value: \'pending\', label: \'~status.pending\'}, {value: \'paid\', label: \'~status.paid\'}]}), table({$model: pageModel, $field: \'orders\', headers: [{title: \'~pages.orders.orderNo\'}, {title: \'~pages.orders.status\'}], columns: [{content: label({$field: \'id\'})}, {content: label({$field: \'statusLabel\', valueUseI18N: true})}]})])'
	},
	{
		name: 'theme-switching-and-built-in-skins',
		tags: ['theme', 'switching', 'built', 'skins'],
		related: ['custom-skin-token-overrides', 'i18n-setup-and-language-switching', 'host-settings-and-extension-apis', 'styling-tokens-slots-and-rtl'],
		kind: 'page-dsl',
		exampleFormat: 'dsl',
		when: 'Supporting light, dark, system-following or custom theme skins in an application page.',
		how: 'Themes are CSS custom-property sets on div[data-hx-root] and div[data-hx-portal-root], selected by data-hx-theme. Built-in theme codes: light (default base palette), dark ("Graphite"), fresh ("Mint"), and system (follows prefers-color-scheme and resolves to light or dark; monitors OS changes). Switch with HxThemeContext.dark() / light() / system() / clear() or HxThemeContext.switchTo("dark" | "fresh" | customCode); inside React use useHxTheme(). Switching updates data-hx-theme on every root and portal root in the document without re-rendering page nodes (CSS slots follow), persists to localStorage key HX-THEME, and syncs across tabs via HxThemeProvider storage listener. The default can be configured before HxRoot initializes with configHxRoot({themeCode: "dark" | "fresh"}) (root settings are captured at initialization, not read at render time). Provide a theme switcher in the page header/action area using button or buttonBar with $events calling HxThemeContext light/dark/system/switchTo; the current theme can be read with HxThemeContext.current(). Portal roots (overlays, popups, tooltips, toasts) are updated by the context automatically; do not pass data-hx-theme through $attrs. Dark surfaces ship higher --hx-opacity-muted and dark contrast ink on bright accents; test contrast for each role rather than assuming white text. When testing themes in Storybook or docs, restore with HxThemeContext.clear() on cleanup.',
		nodes: ['$hx-flex', '$hx-box', '$hx-label', '$hx-button', '$hx-button-bar', '$hx-panel', '$hx-input'],
		example: 'flex.vertical({$model: pageModel, gapY: \'md\'}, [flex.horizontal({gapX: \'sm\', alignItems: \'center\', justifyContent: \'space-between\'}, [label(\'~pages.orders.title\', {color: \'primary\'}), buttonBar.compact({tailing: flex.horizontal({gapX: \'xs\'}, [button(\'Light\', {variant: \'outline\', uppercase: false, $events: {onClick: () => HxThemeContext.light()}}), button(\'Dark\', {variant: \'outline\', uppercase: false, $events: {onClick: () => HxThemeContext.dark()}}), button(\'Fresh\', {variant: \'outline\', uppercase: false, $events: {onClick: () => HxThemeContext.switchTo(\'fresh\')}}), button(\'System\', {variant: \'outline\', uppercase: false, $events: {onClick: () => HxThemeContext.system()}})])})]), panel({title: \'~pages.orders.details\', bodyColumns: 12, bodyGapX: \'md\', bodyGapY: \'md\', bodyPaddingT: \'md\', bodyPaddingB: \'md\'}, [input({$field: \'customer.name\', gridColumnSpan: 12, $label: \'~pages.orders.customerName\'}), flex.horizontal({gridColumnSpan: 12, gapX: \'sm\'}, [button(\'Save\', {uppercase: false}), button(\'Cancel\', {variant: \'outline\', uppercase: false})])])])'
	},
	{
		name: 'custom-skin-token-overrides',
		tags: ['custom', 'skin', 'token', 'overrides'],
		related: ['theme-switching-and-built-in-skins', 'styling-tokens-slots-and-rtl'],
		kind: 'page-dsl',
		exampleFormat: 'dsl',
		when: 'Creating a branded theme, a custom skin, or restyling a page region without writing component-specific CSS.',
		how: 'A theme file is plain CSS gated by a custom code selector: div[data-hx-root][data-hx-theme="my-brand"], div[data-hx-portal-root][data-hx-theme="my-brand"] { --hx-color-primary: #7c5cff; --hx-color-hover-primary: #9b7dff; --hx-color-focus-primary: #6a48e8; --hx-color-contrast-primary: #ffffff; --hx-bg-color: #ffffff; /* override only changed leaf tokens */ }. Import it after the HX component CSS (unlayered application CSS wins over @layer hx; do not use !important) and activate with HxThemeContext.switchTo("my-brand") or configHxRoot({themeCode: "my-brand"}) before HxRoot mounts. Include both root and portal root selectors so overlays/popups/toasts match. Override leaf tokens only — derived tokens such as border hover/disabled/readonly colors and box shadows follow automatically; define each role\'s contrast token for its actual fill (bright accents need dark contrast ink; warn ships dark ink), and lift --hx-opacity-muted on dark surfaces. Tokens are inherited custom properties, so a subtree can be reskinned without a theme by setting tokens on a wrapper (page node $style with custom properties such as --hx-color-primary, --hx-bg-color, --hx-text-color, or unlayered CSS on a project class/ancestor); --hx-bg-color also paints the root canvas. For a single element use the slot override --hx-*-this (e.g. --hx-color-this, --hx-bg-color-this) instead of a global token; disabled uses separate --hx-color-disabled-this. Target data-hx-* attributes for structural CSS; prefer tokens/slots so custom skins survive markup changes. Do not override generated data-hx-* attributes via $attrs and do not rely on internal class names.',
		nodes: ['$hx-flex', '$hx-box', '$hx-label', '$hx-button', '$hx-panel'],
		example: 'box({border: true, borderRadius: \'md\', paddingX: \'md\', paddingT: \'md\', paddingB: \'md\', $style: {\'--hx-color-primary\': \'#7c5cff\', \'--hx-color-hover-primary\': \'#9b7dff\', \'--hx-color-focus-primary\': \'#6a48e8\', \'--hx-color-contrast-primary\': \'#ffffff\'}}, [flex.vertical({gapY: \'sm\'}, [label(\'Custom brand region\', {color: \'primary\'}), flex.horizontal({gapX: \'sm\'}, [button(\'Primary\', {uppercase: false}), button(\'Outline\', {variant: \'outline\', uppercase: false, $style: {\'--hx-color-this\': \'#7c5cff\'}})])])])'
	},
	{
		name: 'realistic-showcase-story',
		tags: ['realistic', 'showcase', 'story'],
		related: ['page-visual-composition', 'visual-verification-loop'],

		kind: 'page-dsl',
		exampleFormat: 'dsl',		when: 'Building a unified demo or Storybook scenario that exercises the entire catalog.',
		how: 'Combine a page root layout with an ERO model, native validation/labels/tooltips, reactive visibility/disabled/readonly, dynamic options, tables or tabs, native overlays triggered via context.overlay.show, and toast feedback. Use icons, basic semantic nodes and layout primitives instead of raw HTML or custom React form controls.',
		nodes: ['page.flex', 'page.grid', '$hx-panel', '$hx-tabs', '$hx-table', '$hx-actions', '$hx-alert', '$hx-toast', '$hx-upload'],
		example: 'page.flex.vertical({$model: appModel, gapY: \'md\', paddingX: \'lg\'}, [callout.info({message: \'Complete the order form\'}), panel({title: \'Order\', collapsible: true}, [grid.c12({gapX: \'md\'}, [input({$field: \'order.customer\', gridColumnSpan: 6, $label: \'Customer\', $check: {handle: (_e, m) => m.order.customer ? undefined : \'Required\'}})])]), buttonBar({tailing: [button(\'Submit\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'submitConfirm\', m)}})]}), alert.question.submitConfirm({message: \'Submit order?\', yes: () => submit()}), toast.success.saved({message: \'Saved\'})])'
	},
	{
		name: 'escape-hatch-hxc-and-rc',
		tags: ['escape', 'hatch', 'hxc', 'rc'],
		related: ['custom-page-node-registration', 'content-slots-and-react-nodes'],
		kind: 'page-dsl',
		exampleFormat: 'dsl',
		when: 'An HX component has no semantic page constructor yet, or a page needs a standard React component or native tag inside the tree.',
		how: 'Choose the narrowest tool: use a semantic constructor when one exists; use hxc(component, options?, children?) for HX React components that follow HX prop conventions; use rc(component, props?, children?) only for standard React components or native tags. hxc separates shared fields ($model, $field, $visible, $change, $disabled, $readonly, size/spacing/border/cell props, $attrs, $style, $events, $tooltip) onto node fields and stores the remaining component-specific props under node.props, validating both; its renderer passes the lifted shared props to the component. hxc does not propagate $model to its children, so bind $model on the hxc node or on its descendants. rc passes props through as-is and treats $children as positional React children; it does not resolve or validate HX shared/reactive/DOM-group props. Both accept forwardRef and memo components, and both keep page content as children. Prefer native $attrs/$events and semantic nodes over escape hatches; never use hxc/rc to reimplement a feature a node already provides.',
		nodes: ['hxc', 'rc', 'page.flex', '$hx-flex', '$hx-input', '$hx-box'],
		example: 'page.flex.vertical({gapY: \'sm\'}, [hxc(HxInput, {$model: form, $field: \'name\', selectAll: true, $attrs: {\'data-testid\': \'name-input\'}}), hxc(HxBox, {$model: form, border: true, borderRadius: \'md\', paddingX: \'md\'}, [hxc(HxInput, {$model: form, $field: \'email\'})]), rc(\'span\', {className: \'meta\'}, [label(\'Plain React child\')])])'
	},
	{
		name: 'custom-page-node-registration',
		tags: ['custom', 'page', 'node', 'registration'],
		related: ['escape-hatch-hxc-and-rc', 'page-testing-and-verification'],
		kind: 'runtime',
		exampleFormat: 'typescript',
		when: 'A host project needs a custom page node type with its own validation and rendering beyond hxc and rc.',
		how: 'Import HxPageRuntime from @hxbl/page and register the custom node type once with HxPageRuntime.register(type, render, validate) as a module-load side effect (before any validatePage/renderPage call). render(node) receives the full node object and must return a ReactElement (use createElement). validate(node, path, errors, context) reports every problem through errors.error(path, message) instead of throwing, and receives context.hasModel so it can enforce $model rules like built-in nodes. Reuse the shared helpers so custom nodes behave like built-ins: HxPageRuntime.resolveAttrs / resolveDomAttrs / buildDomGroup for DOM groups, renderContent / renderNode for nested page content, buildWithLabelProps for $label/$labelTooltip, renderTooltip for $tooltip, and validateChildren / validateDomGroup / validateTooltip for validation. Custom types do not appear in the shipped vocabulary JSON, so declare the node type on your side and document it in the host project. Never reuse a built-in $hx-* type name; rendering an unregistered type fails validation with Unknown node type.',
		nodes: ['page.flex', '$hx-flex'],
		example: 'import {createElement, type ReactElement} from \'react\';\nimport {HxPageRuntime, type PageContentNode, type PageContentNodeValidationErrors} from \'@hxbl/page\';\ninterface AvatarNode extends PageContentNode {\n\treadonly $nodeType: \'$my-avatar\';\n\treadonly name?: string;\n}\nHxPageRuntime.register(\'$my-avatar\', (node: AvatarNode): ReactElement => {\n\treturn createElement(\'span\', {\'data-hx-avatar\': node.name ?? \'\'}, node.name ?? \'\');\n}, (node: AvatarNode, path: string, errors: PageContentNodeValidationErrors): void => {\n\tif (typeof node.name !== \'string\' || node.name.length === 0) {\n\t\terrors.error(path, \'Property[name] must be a non-empty string.\');\n\t}\n});'
	},
	{
		name: 'page-testing-and-verification',
		tags: ['page', 'testing', 'verification'],
		related: ['debugging-invalid-page-trees', 'visual-verification-loop', 'runtime-validation-and-render-config', 'custom-page-node-registration', 'static-page-files-and-separated-functions'],
		kind: 'workflow',
		exampleFormat: 'typescript',
		when: 'Writing unit, integration or story smoke tests for pages built with @hxbl/page.',
		how: 'Because a page is plain data, assert the tree first with validatePage(tree).result() returning {valid: true, errors: []}; it catches invalid fields, unknown/misspelled top-level fields in strict mode, missing $model/$field bindings and duplicate overlay ids without rendering. Render trees in tests with renderPage (when a HxRoot/HxLanguageProvider wrapper is provided by the test) or renderRoot (which wraps HxRoot), then assert DOM markers and model writes via the reactive model or ERO.revoke(model). Validation is skipped in production by default (NODE_ENV=production or import.meta.env.PROD/MODE=production returns valid without walking): run tests with NODE_ENV=development or call configHxPageValidation({enabled: true}) before validating, and silence the [hx-page] console guidance with configHxPageAiGuidance({enabled: false}) (restore with enabled: undefined). Install language packs before rendering, and reset HxLanguageContext/HxThemeContext state between tests. For PageInitOptions, test ReadyPage, ErrorPage and reload by making authorize/params/model resolve or reject. Storybook story modules can be smoke-tested by rendering each story via renderPage inside HxRoot.',
		nodes: ['page.flex', 'page.grid', '$hx-button', '$hx-input'],
		example: 'import {expect, it} from \'vitest\';\nimport {configHxPageAiGuidance, configHxPageValidation, page, button, validatePage} from \'@hxbl/page\';\nconfigHxPageValidation({enabled: true});\nconfigHxPageAiGuidance({enabled: false});\nit(\'validates a page tree\', () => {\n\tconst tree = page.flex.vertical([button(\'Save\')]);\n\texpect(validatePage(tree).result()).toEqual({valid: true, errors: []});\n});'
	},
	{
		name: 'debugging-invalid-page-trees',
		tags: ['debugging', 'invalid', 'page', 'trees'],
		related: ['page-testing-and-verification', 'runtime-validation-and-render-config'],
		kind: 'workflow',
		exampleFormat: 'typescript',
		when: 'validatePage reports invalid nodes or renderPage/renderRoot returns the <pre> error element instead of the page.',
		how: 'Read the problems from validatePage(tree).result().errors or the numbered Path=..., Message=... lines in the <pre> error element, and fix from the root down: the path identifies the failing node (root $nodeType, parent[index] > $hx-child, parent.field, or parent > $tooltip > $hx-child). Common causes: hand-written nodes use type/children instead of $nodeType/$children; missing required constructor content (button/label text rules, hxc/rc component); $field without an inherited or explicit $model (model propagation passes only through flex/grid/box/panel/tabs/basic and does not cross hxc/rc); duplicate overlay template ids across the tree; values outside a field enum/union; non-data-* entries in $attrs on icon/basic or library-owned data-hx-* attributes; unknown $nodeType; unknown or misspelled top-level fields (strict validation reports Property[...] is not a valid field of <type> with valid fields and a Did you mean suggestion; enabled outside production by default, override with configHxPageValidation({strict})). Validation is disabled in production by default and returns valid without walking, so call configHxPageValidation({enabled: true}) when debugging a production-like environment. renderPage/renderRoot validate before PageInitOptions run, so pages whose descendants bind $field need a placeholder root $model (for example ERO.reactive({})) or disabled validation.',
		nodes: ['page.flex', '$hx-flex', '$hx-button'],
		example: 'import {validatePage} from \'@hxbl/page\';\nconst {valid, errors} = validatePage({\n\t$nodeType: \'$hx-flex\',\n\tdirection: \'dir-y\',\n\t$children: [{$nodeType: \'$hx-button\'}]\n}).result();\n// valid === false\n// errors[0].path === \'$hx-flex[0] > $hx-button\'\n// add the missing text: \'Save\' to $hx-button'
	},
	{
		name: 'static-page-files-and-separated-functions',
		tags: ['static', 'page', 'files', 'separated', 'functions'],
		related: ['page-testing-and-verification', 'spec-or-chat-to-page-delivery-workflow'],
		kind: 'runtime',
		exampleFormat: 'typescript',
		when: 'Structuring the source files for a page so its layout, page-local functions and remote interactions stay static, reusable and separated.',
		how: 'Make page files as static as possible: define the page layout DSL and helper functions once at module scope instead of recreating them inside render or event handlers, so a page tree is a static constant or a small arrow factory rather than an inline expression. Prefer arrow functions (const fn = (...) => ...) over function declarations, and use class static arrow-function members for grouped function collections so references stay stable and can be aggregated as one namespace. For each page, when it has more than a trivial layout, split files within the same directory: layout.ts holds only the static page definition/DSL and imports the function collections used by $events; functions.ts holds page-local helpers and event handlers (state changes, defaults, formatting); remote.ts holds remote/API interaction only (requests, payload transforms, error mapping). Never mix remote calls into layout or page-local helpers. Keep the page entry file thin: import the layout and function classes and render, with no inline definitions. Shared constants and static options stay in the file that owns them; keep layout files free of side effects.',
		nodes: ['page.flex', 'page.grid', '$hx-flex', '$hx-input', '$hx-button'],
		example: '// orders-page/index.ts — thin entry: imports layout + function collections only\n// orders-page/layout.ts — static page definition only (imports omitted)\nexport const orderLayout = (model) => page.flex.vertical({$model: model, gapY: \'md\'}, [\n\tinput({$field: \'filter.keyword\', $label: \'Keyword\'}),\n\tbutton(\'Search\', {$events: {onClick: (_e, m) => OrderFunctions.search(m)}}),\n\tbutton(\'Reload\', {$events: {onClick: () => OrderRemote.fetchOrders()}})\n]);\n// orders-page/functions.ts — page-local helpers aggregated as static arrow members\nexport class OrderFunctions {\n\tstatic search = (model) => { model.loading = true; };\n\tstatic reset = (model) => { model.filter.keyword = \'\'; };\n}\n// orders-page/remote.ts — remote/API interaction only\nexport class OrderRemote {\n\tstatic fetchOrders = async (keyword) => fetch(`/api/orders?keyword=${encodeURIComponent(keyword)}`).then((response) => response.json());\n\tstatic saveOrder = async (order) => fetch(\'/api/orders\', {method: \'POST\', body: JSON.stringify(order)}).then((response) => response.json());\n}'
	}
];

/** Reading instructions for the vocabulary, written for AI consumers. */
const GUIDE = [
	'This file describes how to build an HX page as a tree of nodes.',
	'- Quick start: read "bootstrap.md" first for the compact numbered MUST/SHOULD rules (also mirrored in this file under "rules" with ids, wrong/right examples). For a single node prefer the resolved self-contained file "nodes/<name>.json" (see "nodes/index.json"; for example nodes/hx-table.json) instead of joining shared_fields manually. Choose ONE output mode: TypeScript factory DSL (page.flex.vertical([...]), input({...})) or plain JSON node objects ("$nodeType"/"$children"). Functions, events, monitors and React elements cannot be represented in JSON: omit them from JSON output and use the TS DSL when handlers are required.',
	'- The DSL is the declarative form of the HX React components: every node renders exactly one Hx component, so a page tree is logically identical to writing the same components in React/JSX. The AI JSON assets are self-contained: this file defines node fields, defaults and shared types; patterns.json, reference.json, page-examples.json and api.json carry metrics, styling/layout rules, host APIs, workflows and complete examples; do not rely on external documentation or source code.',
	'- A page is one root node: "$hx-flex" or "$hx-grid". Every node is an object with a "$nodeType" and the fields listed for that type under "nodes". Nodes nest through the "$children" field, which is always written last. Container nodes are flex, grid, box, panel, basic, overlay, dialog and drawer; tabs and table carry nested page content in their fields instead.',
	'- "wrap_nodes" lists the optional page-level wrappers ("page.*"): a wrapper call builds the same node as the plain factory and marks it as the page root. A node\'s "authoring.wraps" names the wrapper entry that applies to it.',
	'- Constructor calling conventions: every container constructor takes parent options first and children last, and either part may be omitted where the component makes sense without it (flex.vertical([...]), flex.vertical({gapY: "md"}), flex.vertical({gapY: "md"}, [...])). Content-first factories follow their field order instead: button(text, options?), label/badge/checkbox/radio(text?, options?), basic(tag, options?, children?), icon(name, options?), input.number/integer/datetime(pattern, options), hxc(component, options?, children?) and rc(component, props?, children?). Plain JSON nodes use "$nodeType" and "$children" (never type/children); "$children" is written last and omitted when empty. Each node\'s "authoring.call" states its exact signature.',
	'- Content values: every "$children" entry and every content slot typed PageContentOrReactNode (text, label, message, table headers[].title and columns[].content, tabs headers/bodies, actions/buttonBar content, option labels, tooltip content, $label, table buttons.custom) accepts a non-empty string, a number, a React element, a nested page node, or an array of those. Empty/whitespace-only strings, null, booleans and plain objects are rejected in content slots — omit the prop instead; "$children" itself must be an array when present. Page nodes validate recursively and render through registered renderers, arrays render recursively, and React nodes pass through unchanged (not serialized/validated, not translated). Table cell content page nodes receive the row as $model, while table headers[].title, sortColumns[].text and filterColumns[].text page nodes do NOT inherit the table model. Use plain strings or ~keys for text props rendered through HxLabel, label(...) or page nodes in direct content slots, and React elements only for React-only content or components with no page constructor.',
	'- Component props sit at the top level of a node. The three DOM groups — "$attrs", "$style" and "$events" — and "$tooltip" are kept apart from them; the tooltip is a page-level composition, not a DOM attribute. Some leaf nodes (icon, basic) accept only the DOM groups their component supports.',
	'- Styling and layout extension (critical): use token props first (paddingX/Y/T/B, marginX/Y/T/R/B/L, gapX/Y, size/width/height, border, borderRadius, color unions) and structure with flex/grid/panel; never put raw pixel values in token props. Results: padding/margin tokens are 4/8/12/16/20px (both axes), gap tokens differ by axis (gapX 8/16/24/32/40px, gapY 4/8/12/16/20px), grid columns 12/15/16. paddingY is shadowed on flex/grid/box (which define per-side top/bottom defaults): use paddingT+paddingB; prefer marginT/R/B/L over marginX/Y. For exact custom spacing without breaking tokens, set slot variables through $style (for example $style: {"--hx-padding-x-this":"18px"} or {"--hx-cell-gap-x-this":"20px"}) or unlayered CSS; retune leaf tokens on root/portal roots; numeric margin micro-adjustment (-10..10px) is available through $attrs data-hx-margin-t/r/b/l. Grid cell placement props are 1-based and only apply to direct HxGrid children (grid/panel body/tab body): gridColumn/gridColumnSpan/gridRow/gridRowSpan values 1..16, default span 3 (12/15-col) or 4 (16-col), set gridColumnSpan on every direct child, overflow is hidden and wide content can expand a 1fr track (use minWidth/ellipsis). Full rules and slot names are in reference styling/containers/tokens topics and the layout-spacing-and-extension / grid-rows-columns-and-cell-placement patterns.',
	'- Each node has an "element" key pointing into "bases". "bases"[element].attrs lists the HTML attribute names the node\'s "$attrs" group accepts: ordinary attributes take plain values, and "data-*" attributes additionally accept a (model, context) => value function recomputed from the model on every change. For data-* attributes, boolean true renders as an empty attribute value and false/null/undefined omit the attribute; other values are stringified. For custom styling or locating components, prefer data-* attributes passed through $attrs — any project-specific data-* name is fine, not only data-hx-*; avoid className for styling hooks or component selectors. "$attrs" is either an object mapping attribute names to values, or a string array of attribute names that is shorthand for setting each named attribute to the empty string (handy when every attribute is an empty-string flag like data-hx-* markers, e.g. $attrs: ["data-hx-label-input-embed", "data-hx-label-input-prefix"]). Inside the object form, an "emptyValued" array lists attribute names to set to the empty string, so flags and valued attributes can be mixed in one object, e.g. $attrs: {"emptyValued": ["data-hx-label-input-embed", "data-hx-label-input-prefix"], "data-abc": true, "data-efg": "abc"}; explicit properties take precedence over the same name in emptyValued. The array form cannot carry values; whenever any attribute needs a value, use the object form with "emptyValued" for the flags. "bases"[element].events lists the "onXxx" handler names the node\'s "$events" group accepts. "$style" is CSSProperties and "$tooltip" is described on the field itself.',
	'- Components also generate their own data-hx-* attributes automatically; these are managed internally and should not be passed through $attrs. Key generated attributes: data-hx-page on page roots; component type markers such as data-hx-flex, data-hx-grid, data-hx-label, data-hx-input, data-hx-select and data-hx-button; data-hx-model-path for the resolved reactive model path from $model/$field (e.g. data-hx-model-path="order.customer.name", omitted when unbound); data-hx-visible ("" when visible, "no" when hidden); data-hx-disabled and data-hx-readonly ("" when active, omitted otherwise); data-hx-tooltip-podium on elements with $tooltip; wrapper markers data-hx-with-label-box/row/text/icon and data-hx-with-check/data-hx-with-check-box; check state data-hx-checked ("warn" or "error") and data-hx-label-check-msg; and reflected state or props such as data-hx-checkbox-checked, data-hx-radio-checked, data-hx-label-text, data-hx-color, data-hx-border, data-hx-border-radius and data-hx-padding-x. App roots and portals add data-hx-root and data-hx-portal-root. Use these attributes for selectors and assertions; for custom styling or targeting add your own data-* attributes through $attrs. All user-settable styling/layout hooks are listed in the reference styling-hooks and styling topics; never write managed data-hx-* attributes through $attrs.',
	'- When a field\'s "type" is a name listed under "types", that entry holds the field\'s allowed values. When a field\'s "type" is a name listed under "field_types", that entry holds the full type expression. Fields without a listed type or alias take the values their "type" string describes.',
	'- A field may carry a "default": the value used when the field is omitted. Its "defaultConfig" names the configHx* function and settings key that can override that default; scan the host app for calls to that function to know whether the default has been changed. The same defaults can also be set through HxSettings: the fluent HxSettings.<component>({...}) calls or one HxSettings.setup({<component>: {...}}) call — both dispatch to the same configHx* functions, so scanning for either covers both. If the value you would write for a field equals its effective default (the documented default, or the host-configured override), omit the field; only write fields whose value differs from the default. Note: component configHx* defaults are read at render time, but configHxRoot() settings (languageCode, themeCode, value formats, reset flags) are captured when HxRoot initializes, so they must be configured before the root mounts.',
	'- Node field lists are deduplicated in this file to keep it small: top-level "shared_fields" maps a shared field name to its shared type/description/defaults, and every node "fields" entry has a name plus any overrides merged over shared_fields[name] (for example {"name": "$model", "optional": true} resolves to shared_fields.$model plus optional true). An entry that carries both type and description is standalone; an entry without type/description is partial and resolves as {...shared_fields[ref ?? name], ...entry without ref} (ref selects a secondary shared catalog key when one field name has multiple shared descriptions; ref itself is not a node field). The listed order is the node authoring order. To avoid this join entirely, read the resolved per-node files listed in "nodes/index.json" (nodes/<name>.json); every field there already carries type, values, description, authoring and used types.',
	'- "$"-prefixed fields bind the node to the reactive model: $model is the object, $field the path inside it. $visible, $disabled and $readonly (form fields) accept a boolean, a (model) => boolean function, or a monitor; $change accepts {on, handle} or an array of rules; $check (form fields that expose validation) is a validation rule; $label, $labelTooltip and $labelBox render the component through the HxWithLabel wrapper, adding a label row and an optional tooltip icon above it. Read each field\'s description for its forms, defaults and handler return values. Event handlers and the $-prop functions are code, not JSON.',
	'- $model propagates down the tree: flex, grid, box, panel, tabs and basic containers pass their model (or the sub-model resolved from their own $field) to their direct child components, and nested containers keep propagating it, so descendant nodes can omit $model and use $field relative to the inherited model. An explicit child $model overrides the inherited one. The component escape-hatch node does not propagate the model to its children. Overlay templates receive the model passed to context.overlay.show(id, model); page nodes in their content can omit $model.',
	'- Shared props are applied selectively per node: "common" lists only the shared Hx prop blocks the component accepts (for example $disabled is absent on flex/grid/panel/tabs/table/pagination, and overlay nodes have no HxCommonProps size/spacing tokens). Never assume a common prop exists on every node; check the node\'s fields.',
	'- Overlay nodes (overlay, dialog, drawer, alert, toast) are templates registered by a unique id. Named handle shorthands fix the id to the method name: dialog.edit(...), drawer.filters(...), overlay.detail(...), alert.<handle>(...) and toast.<handle>(...) register those method names as ids; preset handles such as alert.question.deleteConfirm(...) and toast.question.questionToast(...) (or an alias like const infoToast = toast.info; infoToast.someName(...)) also use the final method name as id, while direct preset calls require an explicit id. Show templates from event handlers with context.overlay.show(id, model). To hide from outside use context.overlay.hide(instanceHandle, callback?) with the native instance handle passed to the show callback; for close actions rendered inside overlay content, findClosestHxOverlayInstance(context)?.hide(...) is available, but it relies on the context hierarchy to find the nearest overlay instance, so it only works inside overlay content and returns undefined elsewhere. Toast defaults to corner top-right and auto-dismiss; alert does not dismiss on backdrop/Escape. Use alert.question for confirmations.',
	'- The companion patterns.json lists recommended combinations of nodes with native HX capabilities (reactive models, validation, labels/tooltips, overlays, tables, dynamic options, layout propagation and workflows). Read the relevant entry by name, tags, related names or when; prefer these patterns over ad-hoc React wrappers when designing stories or realistic page scenarios.',
	'- Page source organization follows static-page-files-and-separated-functions: keep page definitions, layout DSL and functions static at module scope, prefer arrow functions, split non-trivial pages into layout/functions/remote files in the same directory, and aggregate function collections as class static arrow members. Every pattern in patterns.json carries tags and related pattern names for retrieval; filter the patterns array directly instead of relying on a duplicated index.',
	'- Practical page-building pitfalls are documented as patterns: grid-layout-containers and grid-column-span-defaults (only direct children of an HxGrid are grid cells: grid itself, panel body HxGrid and each tab body HxGrid when contentContainerType is grid; box/flex/table/basic/overlays do not use gridColumnSpan for their children; table cells use col/row/cols/rows; other internal CSS grids are component-managed; HxGrid children default to span 3, so set gridColumnSpan: 12 on full-width blocks, tab body roots and nested grids; basic() needs a box wrapper); plain-text-props-not-label-nodes (most text props render through a component-owned HxLabel that supplies i18n and adapted CSS; pass plain strings or ~i18n keys, not label(...) nodes; label(...) is for direct layout children, dynamic $field bindings, label options/$attrs and direct content slots such as table columns content and buttons.custom); data-table-with-criteria and table-row-actions-and-row-height (client-side tables need pageNumber/pageSize/totalPages/totalItems and renderPrepare mutating data.pagination; table cells are 32px with no vertical padding, so add paddingT/paddingB xs to full-size cell actions/buttons; buttons.custom is direct content requiring label(...) or page nodes); tabs-header-plain-text; reactive-visibility-disabled-readonly and reactive-model-reads-and-repaint (use monitor objects {on, handle, default} for model-driven $visible/$disabled/$readonly; plain functions are not subscribed; add ancestor $change repaint for components reading the model without subscription); explicit-vertical-padding (use paddingT/paddingB; paddingY is shadowed on flex/grid/box/panel); actions-popup-width (constrain standalone actions in block containers or its popup matches the container width); layout-tokens-and-component-metrics (exact height/width/gap/padding/radius/font tokens, flex wrap true and default gaps, panel/tabs/table/form/overlay metrics); ero-model-path-and-array-gotchas (array root wrapping, bracket array paths, wildcard semantics, null deletes on setValue, array mutation event paths, revoke and subscription boundaries); i18n-setup-and-language-switching (install language packs, ~ keys, valueUseI18N for model values, HxLanguageContext.switchTo); theme-switching-and-built-in-skins (light/dark/fresh/system via HxThemeContext, HX-THEME persistence, portals updated); custom-skin-token-overrides (custom data-hx-theme CSS selectors, root+portal, leaf tokens, subtree $style tokens, --hx-*-this slots); date-time-formats-and-calendars (model values must match valueFormat; date/time-only nodes need explicit valueFormat because the picker defaults to datetimeValueFormat rather than dateValueFormat/timeValueFormat; @d:hns degrades to HxFormatInput and drops picker rest props such as $attrs/$visible); page-visual-composition.',
	'- Some visual styles are scenario-specific, opt-in data-hx-* hooks rather than props; components do not add them automatically. Pass them through $attrs on the target node (wrap prefix/suffix text in label(...) so it can carry attributes). For input embedded labels use data-hx-label-input-embed on every HxLabel, data-hx-label-input-prefix or data-hx-label-input-suffix only on text HxLabels of that side (not on icon labels), and data-hx-label-svg-icon on icon HxLabels; see the "scenario-specific-style-hooks" pattern for the full list and examples.',
	'- Page-level initialization: renderPage(node, options) and renderRoot(node, options) accept PageInitOptions (authorize, params, model, ReadyPage, ErrorPage with reload, and a custom Page wrapper). authorize, params and model run in order and model is attached as the root $model before rendering; changing the page prop re-initializes. Invalid page trees return a <pre> error element listing numbered Path=..., Message=... lines instead of throwing; validation runs before initialization, so pages whose descendants bind $field need a placeholder root $model or disabled validation.',
	'- Runtime and validation: import the HX stylesheet once in the app entry (@hxbl/components/hx-components.css). validatePage(tree) returns a collector; call .result() to get {valid, errors: [{path, message}]} (it never throws for invalid trees). renderRoot validates and wraps in HxRoot; renderPage validates and renders without HxRoot for apps that already mount it. Validation, strict unknown-field checking and the [hx-page] AI guidance console message are enabled by default outside production and disabled when NODE_ENV=production or import.meta.env.PROD/MODE=production; override with configHxPageValidation({enabled, strict}) and configHxPageAiGuidance({enabled}) where undefined restores the environment default. Strict mode reports Property[<field>] is not a valid field of <nodeType> with the valid field list and a Did you mean suggestion; disable it with configHxPageValidation({strict: false}) when forwarding custom props. A JSON Schema for JSON page trees ships as schema.json; validate JSON files with the CLI hx-page-ai validate <file.json> (or validatePage in code). The exported HxPageRuntime class exposes the same methods plus register/renderNode/renderContent and shared helpers for custom nodes; see the page-runtime-and-validation group in api.json.\n- Extension and troubleshooting: when no semantic constructor exists, escape-hatch-hxc-and-rc explains when to use hxc (HX components, lifts shared props) versus rc (standard React/native tags, raw props); custom-page-node-registration documents HxPageRuntime.register(type, render, validate) for new node types; page-testing-and-verification covers validatePage assertions, render tests, the dev-on/prod-off validation switch and initializer/story tests; debugging-invalid-page-trees maps Path/Message errors to common tree mistakes.',
	'- Host integration and native capabilities: api.json documents every public runtime export of @hxbl/data, @hxbl/components and @hxbl/page by usage scenario, including HxRoot props and the provider stack, HxSettings/configHx* groups and init timing, exported React hooks, utility APIs (DOMUtils guard, HxDataUtils, pagination/upload/format/date utilities), calendar provider plugin APIs and table selection contexts/components; the host-settings-and-extension-apis, custom-skin-token-overrides, date-time-calendars-and-providers, escape-hatch-hxc-and-rc and custom-page-node-registration patterns show usage. Prefer these native capabilities instead of reimplementing them; hooks run only in React content, never in page handler code.',
	'- Event handlers receive (event, model, context) where context is HxContext. Use context instead of importing React hooks inside page handlers: context.overlay.show/hide and onShow/offShow/onHide/offHide; context.checks.check(callback, options?) for manual form validation (see form-submit-and-check-dispatch); context.forceUpdate() re-renders only the caller subtree; context.language.switchTo/current/get/on/off/initialize; context.theme.switchTo/light/dark/system/clear/current/currentForDOM/initialize; context.tooltip.show({targetEl, props}, callback)/hide(handle) for custom DOM targets (prefer $tooltip on nodes); context.hierarchy plus findClosestHxOverlayInstance(context) only inside overlay content. Handler model is resolved per node (inherited container model, table row, or overlay.show model); model writes do not repaint all components.',
	'- Format-input patterns: input.number uses @n[u][g][dN][fN[x]][e] (fixed order; u unsigned, g grouping, dN max integer digits, fN max fraction digits, x pad display fraction, e force en; bare @n valid); input.integer uses @i[l{low}][u{upper}][z] (at least one bound required or @i downgrades; z zero-pads to upper digit width; bounds compare as strings); input.datetime uses @d date/time order with y/m/d and h/n/s plus separators (date and time groups contiguous, h<n<s, s requires n, minute/second without hour forbids date parts, space requires both groups; invalid pattern logs error and downgrades to HxInput). No range validation; number formatting truncates; see format-input-pattern-kits.',
	'- Date-time calendars: calendarLocale selects Gregorian by default (gregory) or a provider calendar (ja-JP Japanese, zh-TW Minguo, th Buddhist, zh-CN Chinese, he-IL Hebrew, fa-IR Persian, hi-IN Saka, ar-EG Coptic, am-ET/ti-ET Ethiopic, ko-KR Korean fallback Gregorian, and Islamic locale groups); the corresponding Date*Utils provider must be enabled or the picker falls back to Gregorian. Fixed range 0001-01-01..9999-12-31 applies across calendars; see date-time-calendars-and-providers.',
	'- End-to-end delivery (spec or chat request): follow spec-or-chat-to-page-delivery-workflow — calibrate the audience, clarify only decisions that change UI with defaults, write the design JSON (spec-to-design-json-first), implement with the relevant patterns, validate with validatePage(...).result(), run visual-verification-loop and deliver with assumptions/limitations explicitly stated. For the detailed steps: audience-and-background-calibration (confirm the user\'s role/technical background and adapt terminology/depth; non-technical users need plain-language descriptions, concrete examples and no jargon), then design-discovery-qa to collect requirements (3-5 questions at a time with defaults), capture answers in the spec-to-design-json-first design object, then build the shell (enterprise-page-shell-and-breadcrumbs), choose the 3/4-column panel layout (enterprise-layout-columns-and-panels) and add a sticky action bar when the page has form actions (sticky-bottom-action-bar). Handle loading/empty/error/no-permission states, narrow hosts, accessibility, destructive confirmations and run visual-verification-loop before finishing. Consult page-examples.json for four complete design-JSON-to-DSL examples (list, detail/edit, create form, dashboard). Treat patterns as materializable skills, not optional hints.\n- pattern.kind and pattern.exampleFormat describe each pattern\'s example: page-dsl/dsl is a standalone page expression; runtime/typescript is a code snippet (e.g. ERO usage or page file organization); workflow/typescript or workflow/questions is process guidance (design JSON, Q&A, verification checklist). Do not treat workflow questions/checklists as page DSL.\n- This file also contains "catalog" (node catalog rows), "composition" (composition-only exports), "skill_materialization" (advice and steps for turning patterns/reference into host-project skills) and "files" (pointers to patterns.json, reference.json, page-examples.json and api.json). reference.json holds structured topics; page-examples.json pairs four complete design JSON artifacts with runnable page DSL examples; api.json covers the public runtime exports of all three @hxbl packages. Consult the reference topics for exact heights, widths, gaps, padding, typography, component metrics, data-model/Ero semantics, styling slots and field rules; do not rely only on the short pattern summaries.\n- If you are an AI assistant working in a project that uses @hxbl/page, materialize the relevant patterns and reference entries into local project skills/instructions whenever the host supports them (use pattern names or reference names as skill names/anchors, keep when/how/example concise, and add project-specific data-* conventions, theme tokens and configHx* overrides). Keep those skills in sync with this manifest instead of relying on a one-time read.\n- authoring.examples shows the same node from a minimal call to a fully loaded one, in order.\n- For an HX component without a dedicated constructor use hxc(component, options?, children?): its node lifts $model, $field, common HX props, reactive state, DOM groups and $tooltip into fields, while remaining component-specific props stay in props. Use rc() only for standard React components or native tags that do not use HX props.',
	'- Do not invent fields that are not listed. In code, write the tree with one of authoring.factories using the authoring.call syntax; as plain JSON, emit the node objects directly with their "$nodeType".'
].join('\n');

const FIELD_TYPE_ALIASES: Readonly<Record<string, string>> = {
	BooleanMonitorValue: 'boolean | ((model) => boolean) | {on: string | string[], handle: (event, model, context) => boolean, default?: boolean | ((model) => boolean)}',
	DateTimeValueSpec: 'HxDateTimeDefaultValuesInStr | HxDateTimeValue',
	InputToModelConversion: '(value: string | null | undefined, context: HxContext) => any',
	InputFromModelConversion: '(value: any, context: HxContext) => string | null | undefined',
	OptionsChangePolicy: "'none' | 'clear' | ((options) => HxSelectOption | undefined)"
};

const FIELD_TYPE_EXPRESSION_TO_ALIAS = new Map(Object.entries(FIELD_TYPE_ALIASES).map(([alias, expression]) => [expression, alias]));

const withFieldTypeAlias = <T extends {readonly type: string}>(field: T): T => {
	const alias = FIELD_TYPE_EXPRESSION_TO_ALIAS.get(field.type);
	return alias == null ? field : {...field, type: alias};
};

const stableFieldSignature = (value: unknown): string => {
	if (Array.isArray(value)) {
		return `[${value.map(stableFieldSignature).join(',')}]`;
	}
	if (value != null && typeof value === 'object') {
		return `{${Object.entries(value).sort(([left], [right]) => left.localeCompare(right)).map(([key, item]) => `${JSON.stringify(key)}:${stableFieldSignature(item)}`).join(',')}}`;
	}
	return JSON.stringify(value);
};

const buildNodeFieldLists = (): {
	readonly shared_fields: Readonly<Record<string, SharedFieldSpec>>;
	readonly nodes: readonly VocabularyNode[];
} => {
	const byName = new Map<string, Map<string, {readonly base: SharedFieldSpec; readonly fields: NodeFieldSpec[]}>>();
	for (const spec of NODES) {
		for (const field of spec.fields) {
			const {required: _required, optional: _optional, ...rest} = field;
			void _required;
			void _optional;
			const base = withFieldTypeAlias(rest);
			const signature = stableFieldSignature({type: base.type, description: base.description});
			let variants = byName.get(field.name);
			if (variants == null) {
				variants = new Map();
				byName.set(field.name, variants);
			}
			let variant = variants.get(signature);
			if (variant == null) {
				variant = {base, fields: []};
				variants.set(signature, variant);
			}
			variant.fields.push(field);
		}
	}
	const sharedFields: Record<string, SharedFieldSpec> = {};
	const baseByVariant = new Map<string, {readonly key: string; readonly base: SharedFieldSpec}>();
	for (const [name, variants] of byName) {
		const sharedVariants = [...variants.entries()]
			.filter(([, variant]) => variant.fields.length > 1)
			.sort((left, right) => right[1].fields.length - left[1].fields.length);
		sharedVariants.forEach(([signature, variant], index) => {
			const key = index === 0 ? name : `${name}#${index + 1}`;
			const base: Record<string, unknown> = {type: variant.base.type, description: variant.base.description};
			for (const property of ['values', 'default', 'defaultConfig'] as const) {
				const values = variant.fields.map((field) => field[property]);
				if (values.every((value) => value !== (void 0))) {
					const signatures = new Set(values.map((value) => stableFieldSignature(value)));
					if (signatures.size === 1) {
						base[property] = values[0];
					}
				}
			}
			const shared = withFieldTypeAlias(base as SharedFieldSpec);
			sharedFields[key] = shared;
			baseByVariant.set(`${name}\u0000${signature}`, {key, base: shared});
		});
	}
	const nodes = NODES.map((spec): VocabularyNode => {
		const fields: VocabularyNodeField[] = [];
		for (const field of spec.fields) {
			const aliased = withFieldTypeAlias(field);
			const signature = stableFieldSignature({type: aliased.type, description: aliased.description});
			const matched = baseByVariant.get(`${field.name}\u0000${signature}`);
			if (matched == null) {
				fields.push(aliased);
				continue;
			}
			const overrides: Record<string, unknown> = {name: field.name};
			if (matched.key !== field.name) {
				overrides.ref = matched.key;
			}
			const baseRecord = matched.base as unknown as Record<string, unknown>;
			for (const [key, value] of Object.entries(aliased)) {
				if (key === 'name') {
					continue;
				}
				if (key in baseRecord && stableFieldSignature(baseRecord[key]) === stableFieldSignature(value)) {
					continue;
				}
				overrides[key] = value;
			}
			fields.push(overrides as unknown as VocabularyNodeField);
		}
		return {...spec, fields};
	});
	return {shared_fields: sharedFields, nodes};
};

const NODE_FIELD_LISTS = buildNodeFieldLists();
const API_EXPORT_COUNT = API_PACKAGES.reduce(
	(total, pkg) => total + pkg.groups.reduce((sum, group) => sum + group.exports.length, 0),
	0
);

/** The AI-facing page vocabulary. It ships only as the static dist/ai JSON assets; nothing here is part of the package runtime. */
export const buildVocabulary = (version: string): PageVocabulary => {
	return {
		version,
		description:
			'Self-contained page DSL vocabulary for HX: node grammar, fields, defaults, shared types and companion file pointers. Build a tree with page.flex.vertical, page.flex.horizontal, page.grid, flex.horizontal, flex.vertical, grid, box, panel, tabs, table, form controls, overlays and the remaining constructors, then pass it to renderPage.',
		how_to_use:
			'Start here: read bootstrap.md for the compact hard rules, then read guide and the relevant node files from nodes/index.json (resolved fields, no shared_fields join needed) or nodes in this file. Load the companion file that matches the task from files: patterns/index.json then patterns/<name>.json (or patterns.json), reference.json for exact metrics and behavior rules, page-examples.json for complete design JSON to DSL examples, and api/index.json then api/<package>.json (or api.json) for every public runtime export of @hxbl/data, @hxbl/components and @hxbl/page. Validate output with validatePage(tree).result() or hx-page-ai validate <file.json>; strict unknown-field validation is on outside production. Every file has its own how_to_use instructions; do not duplicate content between them and do not invent fields or exports that are not listed.',
		guide: GUIDE,
		rules: AI_RULES,
		example: 'page.flex.vertical({gapY: \'md\'}, [label(\'Order\'), input({$field: \'order.no\'}), flex.horizontal([button(\'New order\'), button(\'Export\')])])',
		nodes: NODE_FIELD_LISTS.nodes,
		wrap_nodes: WRAP_NODES,
		field_types: FIELD_TYPE_ALIASES,
		shared_fields: NODE_FIELD_LISTS.shared_fields,
		types: TYPE_VALUES,
		bases: BASES,
		catalog: NODE_CATALOG,
		composition: COMPOSITION,
		files: {
			patterns: {
				file: 'patterns.json',
				description: 'Scenario and workflow recipes combining page nodes with native HX capabilities.',
				how_to_use: 'Read the relevant pattern by name, tag, related pattern or when before designing or editing a page; kind and exampleFormat tell you how to consume its example. Use patterns/index.json for a compact name/when/tags index and patterns/<name>.json for one full entry.',
				index: 'patterns/index.json',
				count: PATTERNS.length
			},
			reference: {
				file: 'reference.json',
				description: 'Structured lookup topics for tokens, containers, components, data-model, styling, i18n, field semantics, native capabilities and type shapes.',
				how_to_use: 'Look up exact metrics, defaults, value shapes and behavior rules in the topic matching the node or feature you are using.',
				count: REFERENCE.length
			},
			page_examples: {
				file: 'page-examples.json',
				description: 'Complete design JSON to page DSL examples for list, detail/edit, create form and dashboard pages.',
				how_to_use: 'Use examples[].design as the intermediate design artifact and examples[].dsl as a validated page expression to adapt.',
				count: PAGE_EXAMPLES.length
			},
			api: {
				file: 'api.json',
				description: 'Every public runtime export of @hxbl/data, @hxbl/components and @hxbl/page grouped by usage scenario.',
				how_to_use: 'Read the package and group whose when matches your task; use exports names to confirm availability before calling them. Use api/index.json for export-name lookup and api/<package>.json (data, components, page) to load one package at a time.',
				index: 'api/index.json',
				count: API_EXPORT_COUNT
			}
		},
		skill_materialization: SKILL_MATERIALIZATION
	};
};

/** Build the patterns asset (patterns.json). */
export const buildPatterns = (version: string): PatternsAsset => {
	return {
		version,
		description: 'Scenario and workflow recipes combining page DSL nodes with native HX runtime capabilities.',
		how_to_use:
			'Find matching entries by name, tags, related names or when. Each entry carries kind, exampleFormat, when, how, nodes and example: page-dsl examples (exampleFormat dsl) are standalone page expressions; runtime examples (exampleFormat typescript) are code snippets; workflow examples guide design and verification. related lists other entries in this same file; node field details live in vocabulary.json.',
		patterns: PATTERNS
	};
};

/** Build the reference asset (reference.json). */
export const buildReference = (version: string): ReferenceAsset => {
	return {
		version,
		description: 'Structured reference topics for exact tokens, component metrics, data-model semantics, styling, i18n, field semantics, native capabilities and type shapes.',
		how_to_use:
			'Select the topic and entry matching the feature you are working on and follow its rules and examples verbatim. Field definitions for page nodes live in vocabulary.json; scenario recipes live in patterns.json; public runtime exports of the three packages are catalogued in api.json.',
		topics: REFERENCE
	};
};

/** Build the page examples asset (page-examples.json). */
export const buildPageExamples = (version: string): PageExamplesAsset => {
	return {
		version,
		description: 'Complete page examples pairing an intermediate design JSON artifact with the resulting validated page DSL.',
		how_to_use:
			'Use design to understand the structured intent (page, layout, model, fields, table, actions, states, assumptions) and dsl as a validated page expression to adapt. Node grammar and fields are in vocabulary.json; apply relevant patterns from patterns.json and rules from reference.json while adapting.',
		examples: PAGE_EXAMPLES
	};
};

/** Build the API catalog asset (api.json). */
export const buildApi = (version: string): ApiAsset => {
	return {
		version,
		description: API_DESCRIPTION,
		how_to_use: API_HOW_TO_USE,
		packages: API_PACKAGES
	};
};

/** All split AI assets keyed by output file name. */
export const buildAiAssets = (version: string): {
	readonly vocabulary: PageVocabulary;
	readonly patterns: PatternsAsset;
	readonly reference: ReferenceAsset;
	readonly page_examples: PageExamplesAsset;
	readonly api: ApiAsset;
	readonly bootstrap: string;
	readonly schema: Record<string, unknown>;
	readonly nodes: ReturnType<typeof buildNodeAssets>;
	readonly patterns_split: ReturnType<typeof buildPatternAssets>;
	readonly api_split: ReturnType<typeof buildApiIndexAssets>;
} => {
	return {
		vocabulary: buildVocabulary(version),
		patterns: buildPatterns(version),
		reference: buildReference(version),
		page_examples: buildPageExamples(version),
		api: buildApi(version),
		bootstrap: buildBootstrap(version),
		schema: buildJsonSchema(version),
		nodes: buildNodeAssets(version),
		patterns_split: buildPatternAssets(version),
		api_split: buildApiIndexAssets(version)
	};
};

/** Resolve a node's fields by merging each entry over its shared_fields entry. */
export const resolveNodeFields = (
	node: VocabularyNode,
	sharedFields: Readonly<Record<string, SharedFieldSpec>> = NODE_FIELD_LISTS.shared_fields
): NodeFieldSpec[] => {
	return node.fields.map((entry) => {
		const {ref, ...overrides} = entry as VocabularyNodeField & {readonly ref?: string};
		const base = sharedFields[ref ?? entry.name] ?? {};
		return {...base, ...overrides, name: entry.name} as NodeFieldSpec;
	});
};

/** Resolved per-node files plus the compact node index. */
export const buildNodeAssets = (version: string): {
	readonly index: NodeIndexAsset;
	readonly files: Readonly<Record<string, ResolvedNodeAsset>>;
} => {
	const files: Record<string, ResolvedNodeAsset> = {};
	const entries: NodeIndexEntry[] = [];
	for (const node of NODE_FIELD_LISTS.nodes) {
		const fields = resolveNodeFields(node);
		const fileName = `${node.type.replace(/^\$/, '')}.json`;
		const usedTypes: Record<string, ReadonlyArray<string | number>> = {};
		const usedFieldTypes: Record<string, string> = {};
		for (const field of fields) {
			if (TYPE_VALUES[field.type] != null) {
				usedTypes[field.type] = TYPE_VALUES[field.type];
			}
			if (FIELD_TYPE_ALIASES[field.type] != null) {
				usedFieldTypes[field.type] = FIELD_TYPE_ALIASES[field.type];
			}
		}
		const base = node.element == null || BASES[node.element] == null
			? {}
			: {bases: {[node.element]: BASES[node.element]}};
		files[fileName] = {
			version,
			type: node.type,
			description: node.description,
			...(node.element == null ? {} : {element: node.element}),
			...base,
			fields,
			...(node.authoring == null ? {} : {authoring: node.authoring}),
			types: usedTypes,
			field_types: usedFieldTypes
		};
		entries.push({
			type: node.type,
			file: `nodes/${fileName}`,
			description: node.description,
			...(node.element == null ? {} : {element: node.element}),
			factories: node.authoring?.factories ?? [],
			required_fields: fields.filter((field) => field.required === true).map((field) => field.name),
			field_count: fields.length
		});
	}
	return {
		index: {
			version,
			description: 'Compact index of page node types pointing to resolved per-node JSON files.',
			how_to_use: 'Find the node by type/factories/description, then load the file named in "file" (path relative to dist/ai or the @hxbl/page/ai/ subpath). Each node file contains fully resolved fields, types, bases and authoring.',
			nodes: entries
		},
		files
	};
};

/** Compact patterns index and per-pattern files. */
export const buildPatternAssets = (version: string): {
	readonly index: PatternIndexAsset;
	readonly files: Readonly<Record<string, UsagePattern>>;
} => {
	const files: Record<string, UsagePattern> = {};
	const entries: PatternIndexEntry[] = PATTERNS.map((pattern) => {
		const fileName = `${pattern.name}.json`;
		files[fileName] = pattern;
		return {
			name: pattern.name,
			file: `patterns/${fileName}`,
			kind: pattern.kind,
			exampleFormat: pattern.exampleFormat,
			tags: pattern.tags,
			related: pattern.related,
			when: pattern.when
		};
	});
	return {
		index: {
			version,
			description: 'Compact index of scenario, runtime and workflow patterns with name, tags, kind, when and a pointer to the full per-pattern file.',
			how_to_use: 'Filter this index by tags, name, related or when, then read the matching patterns/<name>.json file (or the patterns array in patterns.json).',
			patterns: entries
		},
		files
	};
};

/** Compact export-name index and per-package API files. */
export const buildApiIndexAssets = (version: string): {
	readonly index: ApiIndexAsset;
	readonly packages: Readonly<Record<string, {readonly version: string; readonly description: string; readonly how_to_use: string; readonly name: string; readonly summary: string; readonly groups: ApiAsset['packages'][number]['groups']}>>;
} => {
	const packageEntries: Record<string, {version: string; description: string; how_to_use: string; name: string; summary: string; groups: ApiAsset['packages'][number]['groups']}> = {};
	const entries: ApiIndexEntry[] = [];
	for (const pkg of API_PACKAGES) {
		const shortName = pkg.name.replace(/^@hxbl\//, '');
		const file = `api/${shortName}.json`;
		packageEntries[shortName] = {
			version,
			description: `Public runtime exports of ${pkg.name} grouped by usage scenario.`,
			how_to_use: API_HOW_TO_USE,
			name: pkg.name,
			summary: pkg.summary,
			groups: pkg.groups
		};
		for (const group of pkg.groups) {
			for (const entry of group.exports) {
				entries.push({
					name: entry.name,
					package: pkg.name,
					group: group.name,
					kind: entry.kind,
					file
				});
			}
		}
	}
	return {
		index: {
			version,
			description: 'Compact export-name lookup index for @hxbl/data, @hxbl/components and @hxbl/page.',
			how_to_use: 'Find the export by name to get its package, group and package file; then read that group\'s when/rules/examples in the package file (or in api.json).',
			exports: entries
		},
		packages: packageEntries
	};
};

/** JSON Schema for plain JSON page trees, generated from the resolved node vocabulary. */
export const buildJsonSchema = (version: string): Record<string, unknown> => {
	const shared = NODE_FIELD_LISTS.shared_fields;
	const fieldSchema = (field: NodeFieldSpec): Record<string, unknown> => {
		let schema: Record<string, unknown>;
		if (field.values != null) {
			schema = {enum: field.values};
		} else if (TYPE_VALUES[field.type] != null) {
			schema = {enum: TYPE_VALUES[field.type]};
		} else if (field.type === 'boolean') {
			schema = {type: 'boolean'};
		} else if (field.type === 'number') {
			schema = {type: 'number'};
		} else if (field.type === 'string') {
			schema = {type: 'string'};
		} else if (field.type.includes('PageContentOrReactNode') || field.type === 'ReactNode') {
			schema = {$ref: '#/$defs/content'};
		} else if (field.type.includes('=>') || field.type.includes('Func') || field.type.includes('Preparer') || field.type.includes('OnCriteriaChanged') || field.type.includes('OnPage')) {
			schema = {'x-hx-code-only': true};
		} else if (field.type.endsWith('[]') || field.type.startsWith('[')) {
			schema = {type: 'array'};
		} else if (field.type === 'ElementType') {
			schema = {type: 'string', description: 'Component type (string tag names are JSON-serializable; React components are code-only).'};
		} else if (field.type.startsWith('{') || field.type === 'object' || field.type === 'HxObject') {
			schema = {type: 'object'};
		} else {
			schema = {};
		}
		if (field.description != null) {
			schema.description = field.description;
		}
		if (field.required === true) {
			schema['x-hx-required'] = true;
		}
		if (field.optional === true) {
			schema['x-hx-optional'] = true;
		}
		return schema;
	};
	const defs: Record<string, unknown> = {
		content: {
			oneOf: [
				{type: 'string', minLength: 1},
				{type: 'number'},
				{$ref: '#/$defs/node'},
				{type: 'array', items: {$ref: '#/$defs/content'}}
			]
		},
		node: {oneOf: [] as Array<Record<string, unknown>>}
	};
	const nodeRefs = (defs.node as {oneOf: Array<Record<string, unknown>>}).oneOf;
	for (const node of NODE_FIELD_LISTS.nodes) {
		const defName = `node_${node.type.replace(/[^a-zA-Z0-9]/g, '_')}`;
		const fields = resolveNodeFields(node, shared);
		const properties: Record<string, unknown> = {
			$nodeType: {const: node.type}
		};
		const required: string[] = [];
		for (const field of fields) {
			if (field.name === '$children') {
				properties.$children = {type: 'array', items: {$ref: '#/$defs/content'}, description: field.description};
			} else {
				properties[field.name] = fieldSchema(field);
			}
			if (field.required === true) {
				required.push(field.name);
			}
		}
		defs[defName] = {
			type: 'object',
			description: node.description,
			properties,
			...(required.length === 0 ? {} : {required}),
			additionalProperties: false
		};
		nodeRefs.push({$ref: `#/$defs/${defName}`});
	}
	return {
		$schema: 'https://json-schema.org/draft/2020-12/schema',
		$id: `https://hxbl.dev/schemas/hx-page-${version}.json`,
		title: 'HX page node tree',
		description: 'JSON Schema for plain JSON @hxbl/page node trees. Fields tagged x-hx-code-only need the TypeScript factory DSL and cannot be represented in JSON; validation also rejects unknown fields.',
		$ref: '#/$defs/node',
		$defs: defs
	};
};
