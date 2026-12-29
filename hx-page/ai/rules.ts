import type {AiRule} from './types';

/**
 * Single source of the hard/soft rules for AI agents. The generated bootstrap.md,
 * vocabulary.json `rules` and package docs all read from this list; keep rule ids stable.
 */
export const AI_RULES: readonly AiRule[] = [
	{
		id: 'root-flex-or-grid',
		category: 'structure',
		severity: 'must',
		rule: 'A page is one root node: $hx-flex or $hx-grid (page.flex.* / page.grid.* wrappers mark the root with data-hx-page). Children nest through $children, written last.',
		wrong: '{type: "flex", children: []}',
		right: 'page.flex.vertical({gapY: "md"}, [label("Order")])'
	},
	{
		id: 'node-spelling',
		category: 'structure',
		severity: 'must',
		rule: 'Every node is an object with $nodeType and fields from nodes[].fields. In plain JSON use $nodeType and $children, never type or children.',
		wrong: '{"type": "$hx-button", "label": "Save"}',
		right: '{"$nodeType": "$hx-button", "text": "Save"}'
	},
	{
		id: 'choose-output-mode',
		category: 'output',
		severity: 'must',
		rule: 'Choose one output mode and do not mix them: TypeScript factory DSL (page.flex.vertical([...]), input({...})) or plain JSON node trees ($nodeType/$children). Functions, events, monitors and React elements cannot be serialized to JSON: omit them from JSON and use the TS factory DSL instead.',
		wrong: '{"$nodeType": "$hx-button", "$events": {"onClick": "save()"}}',
		right: 'button("Save", {$events: {onClick: (_e, model, ctx) => save(model)}})'
	},
	{
		id: 'no-invented-fields',
		category: 'structure',
		severity: 'must',
		rule: 'Do not invent fields. Read the node from ai/nodes/<name>.json (resolved fields, types, values, defaults, authoring) or vocabulary.json nodes[].fields. Strict validation rejects unknown top-level fields and suggests the closest valid name.',
		wrong: 'gridColumnSpan on a child of flex or panel body without an HxGrid',
		right: 'gridColumnSpan: 12 only on direct HxGrid children'
	},
	{
		id: 'constructor-conventions',
		category: 'structure',
		severity: 'must',
		rule: 'Container constructors take parent options first and children last (either part may be omitted). Content-first factories follow field order: button(text, options?), label/badge/checkbox/radio(text?, options?), basic(tag, options?, children?), icon(name, options?), input.number(pattern, options), hxc(component, options?, children?), rc(component, props?, children?).',
		wrong: 'flex.vertical([button("Save")], {gapY: "md"})',
		right: 'flex.vertical({gapY: "md"}, [button("Save")])'
	},
	{
		id: 'content-values',
		category: 'content',
		severity: 'must',
		rule: '$children entries and content slots accept non-empty strings, numbers, React elements, page nodes or arrays of them. Empty/whitespace strings, null, booleans and plain objects are rejected: omit the field instead. React elements cannot be serialized to JSON.',
		wrong: '$children: ["", null]',
		right: '$children: ["Total", 42]'
	},
	{
		id: 'text-props-plain',
		category: 'content',
		severity: 'must',
		rule: 'Most text props render through a component-owned HxLabel: pass plain strings or ~i18n keys, not label(...) nodes. Use label(...) only for direct layout children, $field bindings and direct content slots (table columns[].content, buttons.custom, tabs body, overlay children).',
		wrong: 'panel({title: label("Orders")})',
		right: 'panel({title: "Orders"})'
	},
	{
		id: 'grid-direct-children',
		category: 'layout',
		severity: 'must',
		rule: 'gridColumn/gridColumnSpan/gridRow/gridRowSpan apply only to direct HxGrid children (grid, panel body grid, tab body grid). They are 1-based, 1..16; default span is 3 (12/15-col) or 4 (16-col), so set gridColumnSpan (usually 12) explicitly on every direct child. basic() needs a box wrapper inside a grid.',
		wrong: 'flex.horizontal([input({$field: "name", gridColumnSpan: 6})])',
		right: 'grid.c12([input({$field: "name", gridColumnSpan: 6})])'
	},
	{
		id: 'vertical-padding',
		category: 'layout',
		severity: 'must',
		rule: 'paddingY is shadowed on flex, grid, box and actions because they declare top/bottom defaults. Use paddingT + paddingB there. Spacing props accept tokens only; never raw pixels.',
		wrong: 'flex.vertical({paddingY: "md"}, [...])',
		right: 'flex.vertical({paddingT: "md", paddingB: "md"}, [...])'
	},
	{
		id: 'token-spacing-extension',
		category: 'layout',
		severity: 'should',
		rule: 'Padding/margin tokens are 4/8/12/16/20px; gapX is 8/16/24/32/40px and gapY is 4/8/12/16/20px. For exact spacing use $style slot variables (--hx-padding-*-this, --hx-cell-gap-*-this, --hx-margin-*-this) or unlayered CSS; numeric margins -10..10px use $attrs data-hx-margin-t/r/b/l.',
		right: '$style: {"--hx-padding-x-this": "18px"}'
	},
	{
		id: 'model-propagation',
		category: 'reactive',
		severity: 'must',
		rule: '$model propagates through flex, grid, box, panel, tabs and basic containers (resolving the container $field first). Descendants can omit $model and bind $field relative to the inherited model. hxc and rc do not propagate $model.',
		wrong: 'flex.vertical({$model: form}, [hxc(HxInput, {$field: "name"})])',
		right: 'flex.vertical({$model: form}, [input({$field: "name"})])'
	},
	{
		id: 'input-model-field',
		category: 'reactive',
		severity: 'must',
		rule: 'Form controls bind through $model/$field: $field is required; $model may be inherited from an ancestor container. Pages whose descendants bind $field need a placeholder root $model (for example ERO.reactive({})) for validation and renderPage initialization.',
		right: 'flex.vertical({$model: ERO.reactive({name: ""})}, [input({$field: "name"})])'
	},
	{
		id: 'reactive-monitors',
		category: 'reactive',
		severity: 'must',
		rule: 'For model-driven $visible/$disabled/$readonly use monitor objects {on, handle, default} (or $change {on, handle} returning "repaint"). Plain (model) => boolean functions are evaluated only at mount/identity change and are not subscribed. Event handlers and monitors receive (event, model, context).',
		wrong: '$disabled: (model) => !model.name',
		right: '$disabled: {on: "name", handle: (_e, m) => !m.name, default: true}'
	},
	{
		id: 'table-render-prepare',
		category: 'table',
		severity: 'must',
		rule: 'renderPrepare(model, data, context) receives the table bound model object (the parent containing the $field row array), not the rows array. Return the full filtered/sorted list and mutate data.pagination totals; the table slices by pagination itself. Client-side tables need a pagination model with pageNumber, pageSize, totalPages, totalItems.',
		wrong: 'renderPrepare: (rows) => rows.filter(...)',
		right: 'renderPrepare: (model, data) => { const rows = model.orders.filter(...); data.pagination.totalItems = rows.length; return rows; }'
	},
	{
		id: 'table-cell-model',
		category: 'table',
		severity: 'must',
		rule: 'Table cell content page nodes receive the row as $model (use label({$field: "name"})). Table header/sort/filter title nodes do NOT inherit the table model: use plain strings/React content or pass an explicit $model. Custom footer content (buttons.custom) is a direct content slot: use label(...) or page nodes, not a bare string.',
		right: 'columns: [{content: label({$field: "name"})}]'
	},
	{
		id: 'overlay-ids-context',
		category: 'overlays',
		severity: 'must',
		rule: 'Overlay nodes (overlay, dialog, drawer, alert, toast) are templates registered by a unique id; named handle shorthands fix the id to the method name (dialog.edit(...) registers "edit"). Show from handlers with context.overlay.show(id, model); hide with context.overlay.hide(instanceHandle, callback?) or findClosestHxOverlayInstance(context)?.hide(...) only inside overlay content. Use alert.question for confirmations.',
		right: 'context.overlay.show("edit", model)'
	},
	{
		id: 'form-check-dispatch',
		category: 'forms',
		severity: 'must',
		rule: 'Declare field validation with $check = {on?, handle, scopes?} returning undefined, a string or {level, message}. Save/submit through context.checks.check(({hasError, errors}) => {...}, {scopes}) instead of re-checking fields manually; treat hasError: true with errors: [] as an evaluation failure and do not submit. Set alwaysKeepMessageDOM: true.',
		right: 'onClick: (_e, _m, ctx) => ctx.checks.check(({hasError}) => { if (!hasError) { save(); } })'
	},
	{
		id: 'datetime-formats',
		category: 'forms',
		severity: 'must',
		rule: 'Date/time model values must match valueFormat. The picker default is datetimeValueFormat (y/m/dTh:n:s), not the date-only/time-only root format: pass an explicit valueFormat for date or time fields. @d:hns time-only nodes degrade to HxFormatInput and drop picker rest props ($attrs/$visible).',
		right: 'date({$field: "day", valueFormat: dateValueFormat})'
	},
	{
		id: 'format-input-pattern',
		category: 'forms',
		severity: 'should',
		rule: 'input.number uses @n[u][g][dN][fN[x]][e]; input.integer uses @i[l{low}][u{upper}][z] (at least one bound); input.datetime uses @d date/time tokens. Invalid patterns log an error and downgrade to HxInput; there is no range validation.',
		right: 'input.number("@ngf2", {$field: "price"})'
	},
	{
		id: 'dynamic-options',
		category: 'forms',
		severity: 'should',
		rule: 'optionsDependsOn reloads dependent options. onOptionsChange defaults to "clear" for select/mSelect/mCheckbox/mRadio and clears the bound value on every dependent reload even when the value still exists.',
		right: 'select({$field: "city", options: loadCities, optionsDependsOn: "country", onOptionsChange: "keep"})'
	},
	{
		id: 'dom-groups-attrs',
		category: 'dom',
		severity: 'must',
		rule: 'Component props sit at the top level; $attrs, $style, $events and $tooltip are separate groups. Use $attrs for data-* attributes (object form supports reactive functions and emptyValued) and never pass managed data-hx-* attributes or rely on className for styling hooks. The available attrs/events are listed in bases[element].',
		right: '$attrs: {"data-testid": "name-input"}'
	},
	{
		id: 'i18n',
		category: 'i18n',
		severity: 'should',
		rule: 'Install HX language packs before rendering; ~ strings are translation keys. Model-bound label/button/badge values that must be translated need valueUseI18N: true. Switch runtime language with HxLanguageContext.switchTo(code).',
		right: 'label({$field: "statusLabel", valueUseI18N: true})'
	},
	{
		id: 'theming',
		category: 'theme',
		severity: 'should',
		rule: 'Use HxThemeContext (switchTo/light/dark/system/clear) for built-in skins. Custom skins are CSS token blocks on div[data-hx-root][data-hx-theme="code"] and div[data-hx-portal-root][data-hx-theme="code"]; leaf tokens can be overridden on a subtree or through --hx-*-this slots.',
		right: 'HxThemeContext.switchTo("dark")'
	},
	{
		id: 'escape-hatch',
		category: 'extension',
		severity: 'must',
		rule: 'Prefer a semantic page constructor. For an HX component without one use hxc(component, options?, children?); use rc(component, props?, children?) only for standard React components or native tags. Do not use hxc/rc to reimplement an existing node capability.',
		right: 'hxc(HxInput, {$model: form, $field: "name"})'
	},
	{
		id: 'custom-node',
		category: 'extension',
		severity: 'should',
		rule: 'Register custom node types with HxPageRuntime.register(type, render, validate); validate every field and report errors through errors.error(path, message).',
		right: 'HxPageRuntime.register("$my-avatar", renderAvatar, validateAvatar)'
	},
	{
		id: 'page-source-organization',
		category: 'code-style',
		severity: 'should',
		rule: 'Keep page layout DSL and helper functions static at module scope (never recreate them in render or handlers); prefer arrow functions. For non-trivial pages split into layout.ts (static DSL), functions.ts (page-local handlers) and remote.ts (API calls); aggregate function collections as classes with static arrow-function members.',
		right: 'export const OrderFunctions = { search: (model) => {...} }'
	},
	{
		id: 'validation-loop',
		category: 'workflow',
		severity: 'must',
		rule: 'Before delivering a page, validate it with validatePage(tree).result() (strict unknown-field validation is on outside production; override with configHxPageValidation({enabled, strict})) or the CLI hx-page-ai validate <file.json> for JSON trees. Fix every Path/Message error from the root down, then render in Storybook/browser and inspect the real UI.',
		right: 'const {valid, errors} = validatePage(tree).result()'
	},
	{
		id: 'no-guess-exports',
		category: 'api',
		severity: 'must',
		rule: 'Before calling any imported runtime export, confirm it in api/index.json (name -> package/group) then read the group in api/<package>.json or api.json. Do not guess node names, props, exports or configHx* settings from memory.',
		right: 'hx-page-ai api HxSettings'
	}
];
