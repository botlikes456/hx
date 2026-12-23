import type {
	CompositionEntry,
	NodeCatalogEntry,
	ReferenceTopic,
	SkillMaterializationGuide
} from './types';

/** Node catalog rows for the vocabulary manifest. */
export const NODE_CATALOG: readonly NodeCatalogEntry[] = [
	{
		"area": "Layout",
		"node": "$hx-flex",
		"role": "HxFlex; page root or nested rows/columns."
	},
	{
		"area": "Layout",
		"node": "$hx-grid",
		"role": "HxGrid; page root or nested 12/15/16-column grids."
	},
	{
		"area": "Layout",
		"node": "$hx-box",
		"role": "HxBox; styled grouping container with model propagation."
	},
	{
		"area": "Layout",
		"node": "$hx-panel",
		"role": "HxPanel; collapsible header + grid body."
	},
	{
		"area": "Layout",
		"node": "$hx-separator",
		"role": "HxSeparator; horizontal or vertical divider."
	},
	{
		"area": "Layout",
		"node": "$hx-basic",
		"role": "HxMain, HxHeader, HxFooter, HxNav, HxAside, HxSection, HxArticle, HxBlockquote, HxDiv, HxSpan, HxH1-HxH6, HxP, HxPre, HxCode, HxUl, HxOl, HxLi, HxDl, HxDd, HxDt and HxFragment."
	},
	{
		"area": "Display",
		"node": "$hx-label",
		"role": "HxLabel; static/i18n/formatted/model-bound text."
	},
	{
		"area": "Display",
		"node": "$hx-badge",
		"role": "HxBadge; status tags, counts and annotations."
	},
	{
		"area": "Display",
		"node": "$hx-callout",
		"role": "HxCallout; icon + message banner."
	},
	{
		"area": "Display",
		"node": "$hx-options-label",
		"role": "HxOptionsLabel; option display text for a model value."
	},
	{
		"area": "Display",
		"node": "$hx-icon",
		"role": "All built-in SVG icon components by preset name."
	},
	{
		"area": "Action",
		"node": "$hx-button",
		"role": "HxButton."
	},
	{
		"area": "Action",
		"node": "$hx-actions",
		"role": "HxActions; dropdown action menu."
	},
	{
		"area": "Action",
		"node": "$hx-button-bar",
		"role": "HxButtonBar and HxCompactButtonBar (via buttonBar.compact)."
	},
	{
		"area": "Form",
		"node": "$hx-input",
		"role": "HxInput / HxWithCheckInput; input.pwd writes password type."
	},
	{
		"area": "Form",
		"node": "$hx-format-input",
		"role": "HxFormatInput / HxWithCheckFormatInput via input.number/integer/datetime(pattern, options)."
	},
	{
		"area": "Form",
		"node": "$hx-textarea",
		"role": "HxTextarea / HxWithCheckTextarea."
	},
	{
		"area": "Form",
		"node": "$hx-checkbox",
		"role": "HxCheckbox / HxWithCheckCheckbox."
	},
	{
		"area": "Form",
		"node": "$hx-radio",
		"role": "HxRadio / HxWithCheckRadio."
	},
	{
		"area": "Form",
		"node": "$hx-m-checkbox",
		"role": "HxMCheckbox / HxWithCheckMCheckbox."
	},
	{
		"area": "Form",
		"node": "$hx-m-radio",
		"role": "HxMRadio / HxWithCheckMRadio."
	},
	{
		"area": "Form",
		"node": "$hx-select",
		"role": "HxSelect / HxWithCheckSelect."
	},
	{
		"area": "Form",
		"node": "$hx-m-select",
		"role": "HxMSelect / HxWithCheckMSelect."
	},
	{
		"area": "Form",
		"node": "$hx-datetime",
		"role": "HxDateTimePicker / HxWithCheckDateTimePicker via datetime(...); defaults to @d/ymd :hns."
	},
	{
		"area": "Form",
		"node": "$hx-date",
		"role": "HxDateTimePicker / HxWithCheckDateTimePicker via date(...); defaults to @d/ymd."
	},
	{
		"area": "Form",
		"node": "$hx-time",
		"role": "HxDateTimePicker / HxWithCheckDateTimePicker via time(...); defaults to @d:hns."
	},
	{
		"area": "Form",
		"node": "$hx-upload",
		"role": "HxUpload / HxWithCheckUpload (no $checkBox)."
	},
	{
		"area": "Structure",
		"node": "$hx-tabs",
		"role": "HxTabs; tab descriptors with page content headers/bodies."
	},
	{
		"area": "Structure",
		"node": "$hx-table",
		"role": "HxTable (with-check composed through HxWithCheckWithSupplyOn)."
	},
	{
		"area": "Structure",
		"node": "$hx-pagination",
		"role": "HxPagination."
	},
	{
		"area": "Overlay",
		"node": "$hx-overlay",
		"role": "HxOverlay; base template with explicit role."
	},
	{
		"area": "Overlay",
		"node": "$hx-dialog",
		"role": "HxDialog."
	},
	{
		"area": "Overlay",
		"node": "$hx-drawer",
		"role": "HxDrawer with position."
	},
	{
		"area": "Overlay",
		"node": "$hx-alert",
		"role": "HxAlert, HxInfoAlert, HxSuccessAlert, HxWarnAlert, HxErrorAlert, HxQuestionAlert via alert.* factories."
	},
	{
		"area": "Overlay",
		"node": "$hx-toast",
		"role": "HxToast, HxInfoToast, HxSuccessToast, HxQuestionToast, HxWarnToast, HxErrorToast via toast.* factories."
	},
	{
		"area": "Escape hatch",
		"node": "hxc",
		"role": "hxc(component, options?, children?) for HX components: supports $model/$field, shared HX props, reactive state, DOM groups, tooltip and children."
	},
	{
		"area": "Escape hatch",
		"node": "rc",
		"role": "Arbitrary standard React component or tag without HX prop handling."
	}
];

/** Composition-only exports and their owning page nodes. */
export const COMPOSITION: readonly CompositionEntry[] = [
	{
		"name": "HxInputBox",
		"description": "Represented by $box on input/format-input and the textarea box."
	},
	{
		"name": "HxWithCheck / HxWithCheck*",
		"description": "Represented by $check + $checkBox/$checkMsg."
	},
	{
		"name": "HxWithLabel",
		"description": "Represented by $label/$labelTooltip/$labelBox."
	},
	{
		"name": "Select options providers",
		"description": "Represented by options/optionsDependsOn/onOptionsChange."
	},
	{
		"name": "Popup infrastructure",
		"description": "Represented by popup-backed select/actions/date-time controls."
	},
	{
		"name": "Overlay portal/backdrop internals",
		"description": "Represented by the overlay nodes."
	},
	{
		"name": "Table/tabs/panel/upload providers",
		"description": "Represented by their owning nodes."
	},
	{
		"name": "tree",
		"description": "TODO with no implementation in @hxbl/components."
	}
];

/** Structured AI-facing reference topics: tokens, containers, components, data model, styling, hooks, fields, capabilities, runtime, skills, manifest. */
export const REFERENCE: readonly ReferenceTopic[] = [
	{
		"name": "tokens",
		"title": "Design tokens and shared visual scales",
		"summary": "All tokens are declared on div[data-hx-root], div[data-hx-portal-root] and can be overridden as CSS custom properties.",
		"entries": [
			{
				"name": "heights",
				"summary": "Standard component and header heights.",
				"metrics": {
					"--hx-height-100": "32px (standard single-line control, label min-height, table body cell, calendar day, badge std)",
					"--hx-height-header-100": "44px (panel header, tab header, table single-row header, table footer, no-data row)",
					"--hx-height-080": "25.6px (80% of 32; badge sm)",
					"--hx-height-075": "24px",
					"--hx-height-060": "19.2px",
					"--hx-height-050": "16px",
					"--hx-height-embed-badge-100": "26px (mSelect chips)",
					"--hx-height-embed-badge-080": "20px"
				},
				"rules": [
					"Line heights: --hx-line-height-100 = 22px, --hx-line-height-080 = 17px, --hx-line-height-075 = 16px."
				]
			},
			{
				"name": "size-props",
				"summary": "width/height/min/max props use HxSize tokens, not arbitrary pixels.",
				"metrics": {
					"xs": "100px",
					"sm": "120px",
					"md": "150px",
					"lg": "200px",
					"xl": "300px"
				},
				"rules": [
					"These size tokens apply to width/height/minWidth/minHeight/maxWidth/maxHeight props; raw CSS lengths must go through $style or CSS rules.",
					"Overlay/dialog/alert/toast/drawer width and maxHeight use separate viewport-percentage mappings, not these pixel tokens."
				]
			},
			{
				"name": "gaps",
				"summary": "gapX and gapY share token names but have different pixel scales.",
				"metrics": {
					"none": "gapX 0 / gapY 0",
					"xs": "gapX 8px / gapY 4px",
					"sm": "gapX 16px / gapY 8px",
					"md": "gapX 24px / gapY 12px",
					"lg": "gapX 32px / gapY 16px",
					"xl": "gapX 40px / gapY 20px"
				},
				"rules": [
					"HxFlex and HxGrid default to gapX = 24px (md) and gapY = 0.",
					"HxButtonBar defaults gapX/gapY = xs (8px/4px); HxMCheckbox/HxMRadio default gapX = 8px and gapY = 0.",
					"Do not assume gapY md equals gapX md; md is 12px vertical vs 24px horizontal.",
					"gapX/gapY props compile to data-hx-cell-gap-x/y attributes, which set the slots --hx-cell-gap-x-this / --hx-cell-gap-y-this; CSS consumers read column-gap/row-gap from those slots. Only token names (none/xs/sm/md/lg/xl) have CSS rules for the data attributes; for an exact pixel gap set the slot directly through $style or unlayered CSS (for example $style: {'--hx-cell-gap-x-this': '20px'} on a flex/grid/box), or override the token leaf (--hx-gap-x-24) globally.",
					"Gap only applies to flex/grid-like containers that declare column-gap/row-gap (HxFlex, HxGrid, HxMCheckbox/HxMRadio, buttonBar HxFlex root, pagination HxFlex root). HxBox and basic elements are block flow: use margin or padding, not gapX/gapY."
				]
			},
			{
				"name": "padding-margin",
				"summary": "Padding and margin tokens are 4/8/12/16/20px for xs..xl.",
				"metrics": {
					"none": "0",
					"xs": "4px",
					"sm": "8px",
					"md": "12px",
					"lg": "16px",
					"xl": "20px",
					"--hx-padding-x-text / --hx-text-indent": "8px",
					"--hx-padding-y-text-100-border": "4px",
					"--hx-padding-y-text-no-border": "5px"
				},
				"rules": [
					"Both padding and margin props accept only token values none/xs/sm/md/lg/xl = 0/4/8/12/16/20px; paddingX and paddingY use the same vertical/horizontal scale (unlike gap tokens). Raw pixel values are not valid prop values — use $style or the slot/numeric mechanisms below.",
					"CSS resolution order per side: --hx-padding-t-this (explicit slot/prop) -> --hx-padding-t-this-default (component default) -> --hx-padding-y-this (axis prop) -> --hx-padding-y-this-default -> 0; same for margin. Because side defaults are checked before axis props, paddingY is shadowed on components that declare top/bottom defaults: HxFlex, HxGrid and HxBox set padding top/bottom defaults to none, so paddingY never reaches them; use paddingT + paddingB. HxLabel, HxBadge, HxSeparator, HxButton, inputs, selects, textarea and pickers declare x/y defaults without per-side top/bottom defaults, so paddingY works there. HxActions renders an HxFlex root, so its paddingY is shadowed by flex side defaults. Panel header/body and table internal spacing are component-owned props (header*/body* on panel, cell indent on table), not node padding props.",
					"marginX/marginY are likewise shadowed when the component declares t/b or l/r defaults (for example overlay/dialog/alert root margins are auto centered; select/datetime icons use negative side margins internally). For exact user spacing prefer marginT/marginR/marginB/marginL over marginX/marginY; never fight built-in overlay centering with marginY (use width/maxHeight props).",
					"Exact custom spacing without breaking tokens: set the slot on the element with $style (e.g. $style: {'--hx-padding-x-this': '18px', '--hx-padding-t-this': '10px', '--hx-margin-t-this': '6px'}), or add unlayered CSS for a data-* hook/project class. -this overrides any prop/component default; -this-default is the component-owned default (override only when intentionally restyling the component). Slots use @property inherits:false, so set them on the matching element (not an ancestor); theme tokens are the inheriting variables.",
					"Numeric margin micro-adjustment (including negative overlap values): besides token props, the user-settable attributes data-hx-margin-t/r/b/l accept integer pixel values -10..10 (strings '4', '-2', '0'); they map directly to --hx-margin-*-this. Pass them through $attrs (e.g. $attrs: {'data-hx-margin-t': '-2'}) or set --hx-margin-t-this via $style for arbitrary values outside -10..10. There are no numeric data attributes for padding or gap — use slots for those. Icon nodes accept numeric marginT/R/B/L props which map to these data attributes.",
					"Vertical container spacing is usually better expressed with gapY than margins; use padding for internal card/form spacing and gap for sibling spacing. Avoid margin collapse assumptions inside flex/grid (margins do not collapse there)."
				],
				"examples": [
					"box({border: true, borderRadius: 'md', paddingX: 'md', paddingT: 'md', paddingB: 'md'}, [label('Card content')])"
				]
			},
			{
				"name": "radius-border",
				"summary": "Border radius and border width tokens.",
				"metrics": {
					"none": "0",
					"xs": "2px",
					"sm": "4px",
					"md": "6px",
					"lg": "8px",
					"xl": "10px",
					"atomic": "4px (buttons/inputs/selects/checkboxes/radio)",
					"container": "6px (panels/tabs/cards/dialogs)",
					"border-width": "0 or 1px"
				},
				"rules": [
					"Badge default radius is round; border color atomic/container tokens are separate."
				]
			},
			{
				"name": "typography",
				"summary": "Font size, weight and line-height tokens.",
				"metrics": {
					"--hx-font-size-sm": "16px (normal/control text)",
					"--hx-font-size-xs": "14px (badge sm, validation messages, secondary text)",
					"--hx-font-size-xxs": "12px (table row index)",
					"--hx-font-weight": "400 normal",
					"--hx-font-weight-semi-bold": "500 (table headers, tabs, calendar weekdays)",
					"--hx-font-weight-bold": "600",
					"--hx-line-height-100": "22px",
					"--hx-line-height-080": "17px",
					"--hx-line-height-075": "16px"
				}
			},
			{
				"name": "reset-scope",
				"summary": "The library resets only its own roots; html/body reset is opt-in via HxRoot flags.",
				"rules": [
					"box-sizing: border-box and position: relative apply only inside [data-hx-root] and [data-hx-portal-root].",
					"HxRoot resetHtmlStyles / resetBodyStyles default true and set data-hx-reset-styles on html/body to reset margin/padding/box-sizing; opt out per provider or via configHxRoot.",
					"All positioning uses logical properties, so dir=rtl mirrors automatically."
				]
			}
		]
	},
	{
		"name": "containers",
		"title": "Layout containers and page roots",
		"summary": "Container-specific layout defaults, heights, gaps and child placement rules.",
		"entries": [
			{
				"name": "flex",
				"summary": "HxFlex: direction dir-x, wrap true, normal alignment, default gapX 24px / gapY 0.",
				"nodes": [
					"$hx-flex"
				],
				"rules": [
					"direction defaults to dir-x; flex.horizontal sets dir-x and flex.vertical sets dir-y.",
					"wrap defaults to true — set wrap: false for single-line toolbars/headers that must not wrap.",
					"alignItems/justifyContent/alignContent default to normal; normal behaves as stretch for flex items. justifyContent applies to the main axis (dir-x => horizontal, dir-y => vertical); alignItems is the cross axis.",
					"Default gapX is 24px (md) and gapY is 0 unless specified; gapX/gapY token values differ by axis. gapX is column-gap and gapY is row-gap even when direction is dir-y (a vertical stack still uses gapY for spacing between rows; gapX is cross-axis gap between columns if wrapped).",
					"Children use flexGrow (fGrow, rendered as data-hx-flex-cell-grow; CSS supports integer 1..10) and flexAlignSelf (fAlignSelf, rendered as data-hx-align-self; auto/start/end/center/baseline/stretch). Grid placement props on flex children do nothing; flexGrow/flexAlignSelf on grid children do nothing.",
					"A flex node as a block child fills its parent width; inside a flex parent it shrinks to content. HxFlex root has overflow:hidden and flex items keep min-width/min-height:auto, so long unbreakable content can push siblings/clip; for ellipsis rows set the child's $style:{minWidth:0} (or width/maxWidth tokens) and put overflow/ellipsis on the inner label.",
					"paddingY is shadowed by per-side defaults (flex sets paddingT/B defaults to none); use paddingT/paddingB. marginX/marginY work normally on flex children but gap is preferred for sibling spacing; numeric margins via data-hx-margin-t/r/b/l are available for micro-adjustment (-10..10px).",
					"Bare flex node (not page root) can also act as a grid cell child (set gridColumnSpan on the flex node itself); inside flex it does not place grid tracks."
				]
			},
			{
				"name": "grid",
				"summary": "HxGrid: 12/15/16 columns, default gapX 24px / gapY 0, default child span 3/3/4.",
				"nodes": [
					"$hx-grid"
				],
				"rules": [
					"columns defaults to 12; grid.c12/c15/c16 fix it. Template is repeat(columns, 1fr), grid-auto-columns is 0 (implicit out-of-bounds columns have zero width) and grid-auto-rows is auto. gapX defaults to 24px (md) and gapY to 0; gapX = column-gap (between columns), gapY = row-gap (between rows).",
					"Children without gridColumnSpan default to span 3 in 12/15-column grids and span 4 in 16-column grids. Always set gridColumnSpan explicitly on every direct grid child that should not use that default (usually 12 for full-width blocks/panels/nested grids).",
					"Grid placement props are 1-based and map to data attributes: gridColumn -> data-hx-grid-cell-col (1..16), gridColumnSpan -> data-hx-grid-cell-cols (1..16), gridRow -> data-hx-grid-cell-row (1..16), gridRowSpan -> data-hx-grid-cell-rows (1..16), gridJustifySelf -> data-hx-justify-self (stretch/start/end/center), gridAlignSelf -> data-hx-align-self (stretch/start/end/center). CSS has rules only for integers 1..16; values outside that range silently produce no placement (and column/row beyond the grid columns land in zero-width implicit columns or are clipped by overflow:hidden).",
					"Placement props only affect a node that is a direct child of an HxGrid (div[data-hx-grid] > *): grid/page.grid, panel body, and tab body when contentContainerType is grid. They do nothing inside flex/box/basic/table content/overlays/hxc/rc; table cells use col/row/cols/rows instead.",
					"To pin a cell at an exact intersection set both gridColumn and gridRow (plus spans); using only gridRow or only gridColumn lets CSS grid auto-placement decide the other axis and can leave holes or wrap unexpectedly. Grid auto-flow is row sparse; columns fill left-to-right in the inline direction, rows grow downward.",
					"Grid rows size to the tallest cell (auto); alignItems normal stretches cells to the row height. A cell's gridRowSpan spans multiple auto rows including gapY between them. Use gapY for vertical spacing and gapX for column spacing, not margins; paddingY is shadowed by per-side defaults (use paddingT/paddingB). Margins on a cell reduce its inner box inside the track; avoid horizontal margins on spanned cells (use gap/padding).",
					"overflow is hidden on the grid root. Grid tracks are 1fr with min-width:auto by default, so wide unbreakable content can expand a column and push/clip siblings. For long text in a cell give the cell minWidth token or $style:{minWidth:0} and ellipsis on inner label; use width tokens or `1fr` string widths on table headers where relevant.",
					"A nested grid needs its own gridColumnSpan (usually 12) in the parent grid in addition to spans on its children; without it a 3-span cell can squeeze 12 tracks to 0 when gaps exceed cell width.",
					"basic() has no HxCommonProps and cannot take gridColumnSpan; wrap it in box({gridColumnSpan: ...}) or flex/grid. cell slot override names: --hx-grid-template-columns-this (default 12), --hx-grid-cell-column-start-this, --hx-grid-cell-column-end-this, --hx-grid-cell-row-start-this, --hx-grid-cell-row-end-this (set via $style/CSS; @property inherits:false)."
				],
				"examples": [
					"grid.c12({gapX: 'md', gapY: 'sm'}, [input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}), button('Save', {gridColumnSpan: 12})])"
				]
			},
			{
				"name": "box",
				"summary": "HxBox: display block, border false, radius none, padding none, overflow hidden.",
				"nodes": [
					"$hx-box"
				],
				"rules": [
					"Not a flex or grid container: children flow as blocks and take full width unless constrained. No gapX/gapY spacing: use child margins or container padding.",
					"Supports shared size/spacing/border/cell props for itself and resolves/propagates $field to direct children.",
					"paddingY is shadowed because box sets padding top/bottom defaults to none; use paddingT + paddingB for vertical padding. marginX/marginY apply to the box itself; numeric data-hx-margin-* attrs can micro-adjust (-10..10px).",
					"Commonly used to wrap basic() content when a gridColumnSpan is needed."
				]
			},
			{
				"name": "panel",
				"summary": "HxPanel: header flex 44px + body HxGrid; border true and radius md by default.",
				"nodes": [
					"$hx-panel"
				],
				"rules": [
					"Root is an internal CSS grid (1fr, rows auto 1fr) with overflow hidden; border defaults true, borderRadius md.",
					"Header is an HxFlex with min-height 44px, justify-content space-between, align-items start by default; padding top/bottom 6px ((44-32)/2), horizontal padding 12px when bordered (0 otherwise); title is a 32px HxLabel and collapse button is 32x32 ghost.",
					"Title should be a plain string or i18n key; passing label(...) nests HxLabel and grows header to about 55px.",
					"Body is an HxGrid with bodyColumns 12 (12/15/16), default bodyPaddingX 12px when bordered, bodyPaddingT none, bodyPaddingB 0, default gapX 24px and gapY 0. Set bodyPaddingT/B for inner spacing.",
					"Every direct child is a body grid cell; give it gridColumnSpan (usually 12 for full-width blocks). gridColumnSpan on the panel node itself only places the panel in its parent grid.",
					"Collapse sets grid-template-rows auto 0fr and keeps the body mounted; restoreScroll defaults true; title is not clickable — only the dedicated collapse button toggles."
				]
			},
			{
				"name": "tabs",
				"summary": "HxTabs: header flex, tabs-body grid, default grid tab bodies with 12 columns.",
				"nodes": [
					"$hx-tabs"
				],
				"rules": [
					"Root is an internal CSS grid (1fr, rows auto 1fr) with overflow hidden; header is a nowrap flex with hidden horizontal scrolling; tab headers are 44px high, min-width 80px, padding 12px, 1px overlap margin between headers.",
					"border false (default) shows a 2px sliding active indicator; border true hides the indicator and fills the active header with primary + contrast text.",
					"Tab headers are wrapped in HxLabel only when given strings; active/hover/disabled CSS targets the direct child span[data-hx-label], so use plain string headers (custom React headers must style themselves).",
					"tabs-body default padding is 12px X/Y only when neither contentPaddingX nor contentPaddingT/B is set; setting only contentPaddingX leaves top/bottom 0 — set the sides explicitly.",
					"contentContainerType defaults to 'grid': each tab body is wrapped in a 12-column HxGrid (default gapX 24px, gapY 0), so the rendered body of each tab is a direct grid child and needs gridColumnSpan 12 for a full-width root; use 'block' (HxDiv) or 'flex' (HxFlex) to avoid the per-tab grid.",
					"Inactive tab bodies stay mounted with display:none; hidden/disabled active tabs auto-advance; overflowing headers collapse into a more select pinned to the inline end.",
					"gridColumnSpan on the tabs node places the whole tabs node in its parent grid."
				],
				"examples": [
					"tabs({gridColumnSpan: 12, content: [{mark: 'a', header: 'Overview', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 12})])}]})"
				]
			},
			{
				"name": "table",
				"summary": "HxTable: toolbar, CSS grid content, 32px body cells, 44px header/footer, criteria pipeline and footer rules.",
				"nodes": [
					"$hx-table"
				],
				"rules": [
					"Root is a column flex with overflow hidden; defaults border true, borderRadius md, stripeRow true, columnGridLines/rowGridLines false, headerCellIndent/bodyCellIndent sm (8px).",
					"Toolbar renders only when sortColumns/filterColumns/fuzzyFilter are declared: criteria row flex nowrap padding 8px 12px with fuzzy input width 50% min-width 150px and 32px ghost sort/filter buttons; applied criteria row wraps with padding 8px 12px, gaps 8px/4px and top border; clear button aligns right.",
					"Content is an internal CSS grid whose tracks come from headers; overflow-x auto; overflow-y hidden unless scrollHeight is set (then header sticks while scrolling); fixedStartColumns/fixedEndColumns pin columns by grid column count including rowIndex; rowIndex column minmax(40px,48px); nested operator column 32px with 19.2px icon.",
					"Header cells min-height 32px generally; single-row headers get 44px; flex align center, font-weight 500; header title uses HxLabel semibold. Width number becomes minmax(npx,auto), CSS function/fr/auto string as-is, other string minmax(width,auto); minWidth/maxWidth are declared in type but NOT applied (use width). Headers must form a complete matrix; missing cells are auto-filled with assist empty cells; overlaps log an error.",
					"Body cells min-height 32px, flex align center, horizontal indent 8px, no vertical padding; rowGridLines adds 1px row border (~33px standard row). Cell content receives the row as $model and is rendered directly (not auto HxLabel); use label(...) or page nodes for styled/i18n cell text. Row actions/buttons are 32px high and need paddingT/paddingB xs (~41px row with row line); table has no rowHeight prop.",
					"Cell merging uses col/row/cols/rows on header/column entries; gridColumnSpan on cell content does nothing. Put gridColumnSpan on the table node when the table is a grid child.",
					"columns may be a function (tableModel, rows, row, rowIndex) => column entries instead of a static array; it can append extra group/full-line rows below a specific data row. Static columns arrays are auto-detected for nested cells; when a columns function returns nested cells without rowIndex, set nestedRow: true. renderAsForm treats an object model value as a single form-like row; ignoreHeaders hides the header while keeping headers for layout.",
					"Footer is CSS grid auto 1fr auto with min-height 44px, paddingX 8px, top border; default footerLayout page-end puts pagination at col 3 and buttons at col 1; page-start swaps; footer is not rendered when neither pagination nor buttons exist; predefined buttons use HxCompactButtonBar (gap 8px, no padding); buttons.custom is direct content and needs label(...)/page nodes for aligned styled text (raw strings sit high).",
					"Table width with all explicit column widths equals the sum of widths (does not stretch to container); setting a fixed table width lets data columns grow to fill the remainder (row index stays capped).",
					"Client-side pagination model needs pageNumber, pageSize, totalPages, totalItems before render. renderPrepare($model, criteria, context) returns the full filtered/sorted row list (do not slice it yourself) and may mutate criteria.pagination totals/pageNumber; the table slices returned rows by pagination and writes corrected totals back. renderPrepare first argument is the table's bound model object (the parent containing the $field row array), not the row array: e.g. $field 'orders' -> read $model.orders. Omit onCriteriaChanged for pure client-side; server-side writes rows into model and fixes snapshot totals, rejection rolls back; overlapping criteria requests are rejected.",
					"Fuzzy 'change' and Enter commits debounce 200ms; 'enter+blur' blur commits only when text changed; criteria props changes reconcile via 'props-change'.",
					"All table text props (headers[].title, sort/filter text, options labels, fuzzy/filter placeholders, noData/popup/button/pagination *Key names) are plain strings or ~i18n keys rendered through HxLabel. Do not attach ERO.on listeners to pagination data fields; use pagination callbacks.",
					"Header title, sortColumns[].text and filterColumns[].text page nodes are validated and rendered without the table model, so they cannot inherit $model from the table: use plain text/React content or give the node an explicit $model.",
					"Footer buttons act on the $field model array: addInlineRow true appends {} or the factory result; removeSelectedRows removes rows in the table remove queue; removeRenderedRows removes the current rendered page; removeAllRows clears the model (writes undefined when empty); acrossPagesRemoveQueue defaults true and false prunes the queue to the current page. Rows enter the remove queue through plain React context components placed with rc(...), not hxc: rc(HxTableHeaderSelectToRemoveQueue) in a header cell and rc(HxTableRowSelectToRemoveQueue) in a column cell (exported by @hxbl/components). renderAsForm treats an object model as a single form row, disables row hover and rejects add/remove on non-array data."
				]
			},
			{
				"name": "other-internal-grids",
				"summary": "Component-managed CSS grids that are not HxGrid cell systems.",
				"rules": [
					"HxTabs root (1fr, auto 1fr) and tabs-body (1fr grid) wrappers.",
					"HxPanel root (1fr, auto 1fr).",
					"HxTable content grid and footer grid (auto 1fr auto).",
					"HxTextarea wrapper grid (1fr auto).",
					"HxMCheckbox/HxMRadio with direction dir-x and lanes 1..10 use repeat(lanes, auto).",
					"HxDateTimePicker popup panels (days 7 columns, months 3 columns, years 5 columns, time/header/footer grids).",
					"HxUpload file rows use auto 1fr auto.",
					"Only HxGrid, panel body and tab bodies (when contentContainerType is grid) make page tree nodes grid cells configurable with gridColumnSpan."
				]
			}
		]
	},
	{
		"name": "components",
		"title": "Component metrics, alignment and behavior",
		"summary": "Per-component heights, widths, paddings, gaps, alignment and behavioral defaults gathered from source, styles, tests, stories and docs.",
		"entries": [
			{
				"name": "button",
				"summary": "HxButton: 32px high, paddingX 16px, inner label 30px, uppercase true by default.",
				"nodes": [
					"$hx-button"
				],
				"metrics": {
					"height": "32px",
					"paddingX": "16px",
					"paddingY": "4px",
					"border": "1px",
					"radius": "4px",
					"inner-label-height": "30px",
					"icon-button": "32x32px",
					"min-width-hook": "100px via data-hx-button-min-width"
				},
				"rules": [
					"uppercase defaults to true (data-hx-button-text-uppercase); set uppercase: false for sentence case; model-bound text ignores uppercase.",
					"Disabled keeps box size; disabled/hover/focus use slot tokens; ghost/link/outline/solid variants change colors not dimensions.",
					"Text static strings are wrapped in HxLabel internally for i18n/styling; pass strings not label(...) nodes; icons/icon+text React nodes are content.",
					"onClick is guarded by the repeated-event (AEMT) guard: a transient data-hx-aemt-click attribute is written before the handler runs and a second click is ignored; a synchronous handler releases it on return, a promise-returning handler holds it until the promise settles, and a promise still pending after 10s logs an error unless data-hx-aemt-suppress-error-report is set. Only the handler own promise is tracked. DOMUtils.setAvoidEventsMultipleTrigger configures guarded tag/event pairs (default {button: ['click']})."
				]
			},
			{
				"name": "button-bar",
				"summary": "HxButtonBar: auto justification and default gaps/padding; compact removes padding.",
				"nodes": [
					"$hx-button-bar"
				],
				"metrics": {
					"gapX": "xs (8px)",
					"gapY": "xs (4px)",
					"paddingX": "lg (16px)",
					"paddingT": "md (12px)",
					"paddingB": "md (12px)",
					"compact-padding": "none"
				},
				"rules": [
					"Justification auto: both leading and tailing => space-between; leading only => start; tailing only => end.",
					"Total bar height is paddingT+B + 32px button height (~56px standard).",
					"Compact variant sets paddingX/T/B to none while keeping gaps."
				]
			},
			{
				"name": "actions",
				"summary": "HxActions: dropdown trigger/popup sizing and width rules.",
				"nodes": [
					"$hx-actions"
				],
				"rules": [
					"Root is a block-level HxFlex: as a block child it stretches to the container width, and popup sameWidthAtMinimum makes popup at least trigger/root width. Use $style: {width: 'fit-content'} or a flex row to avoid a full-card popup.",
					"Popup buttons are forced ghost, full width, left-aligned, separated by 2px divider margins; grouped trigger buttons overlap borders by -1px.",
					"String leading trigger label has an 8px trailing gap before the dots icon.",
					"leading also accepts HxLabel (custom trigger) or a button group; tailing accepts only HxButton elements (flat or nested arrays); popup zIndex default 2000 and gapToEdge 5."
				]
			},
			{
				"name": "pagination",
				"summary": "HxPagination: 32px controls, 258px popup, callback and rollback semantics.",
				"nodes": [
					"$hx-pagination"
				],
				"metrics": {
					"control-height": "32px",
					"gapX": "xs (8px)",
					"prev-next": "32x32px",
					"embedded-icon": "24px",
					"popup-max-height": "258px (8*32+2)",
					"slash-spacing": "1ch"
				},
				"rules": [
					"Page number slash has 1ch spacing; total items use nf0 format; previous disabled on page 1; next omitted on last page; total comma only renders when page size exists.",
					"Single page size with showPageSize renders read-only text; multiple sizes render selector.",
					"Default allowedPageSizes [20], showPageSize false, loading none, gapX xs.",
					"While any change callback is in flight interactions are blocked in all loading modes; loading only toggles spinner (start/end reserves height-080 + 8px padding).",
					"onPageNumberChange/onPageSizeChange rejection rolls back; onPageChanged rejection does not roll back and is logged. Do not attach ERO.on listeners to pagination data fields; use callbacks."
				]
			},
			{
				"name": "label",
				"summary": "HxLabel: 32px min-height, line-height 22px, paddingY 5px, ellipsis and i18n rules.",
				"nodes": [
					"$hx-label"
				],
				"metrics": {
					"display": "inline-flex",
					"min-height": "32px",
					"line-height": "22px",
					"paddingY": "5px",
					"text-indent": "8px"
				},
				"rules": [
					"overflow hidden + text-overflow ellipsis; paddingX accepts HxPadding or 'text-indent' (8px); indent is same as paddingX:'text-indent'.",
					"color changes text color; opaque adds solid color background + contrast text; as a flex-column child opaque label stretches full width (use badge or horizontal flex for chips; do not use opaque labels as section headings).",
					"Text starting with ~ is i18n key; \\~ displays literal ~; model values are not i18n-translated unless valueUseI18N:true; format supports built-in or registered codes/functions."
				]
			},
			{
				"name": "badge",
				"summary": "HxBadge: sm 25.6px / std 32px, paddingX 12px, radius round.",
				"nodes": [
					"$hx-badge"
				],
				"metrics": {
					"sm-height": "25.6px",
					"sm-line-height": "17px",
					"sm-font": "14px",
					"std-height": "32px",
					"std-line-height": "22px",
					"std-font": "16px",
					"paddingX": "md (12px)",
					"radius": "round"
				},
				"rules": [
					"Defaults color primary, variant solid (opaque background), size sm, borderRadius round, paddingX md.",
					"Built directly on HxLabel: same i18n/string rules; use $field for model text rather than nesting label nodes."
				]
			},
			{
				"name": "callout",
				"summary": "HxCallout: padding 20px, radius 8px, content gap 16px, icon 22px.",
				"nodes": [
					"$hx-callout"
				],
				"metrics": {
					"paddingX/T/B": "xl (20px)",
					"borderRadius": "lg (8px)",
					"content-gapX": "sm (16px)",
					"icon": "22x22px"
				},
				"rules": [
					"Defaults border false; outer vertical flex with a 5%-opacity color background layer; content row aligns start.",
					"Icon exclamation is 90% size with 2px top offset; message is a 32px HxLabel.",
					"kind presets info/success/question/warn/error map icons/colors; callout.info/success/question/warn/error factories avoid repeating kind."
				]
			},
			{
				"name": "separator",
				"summary": "HxSeparator: 1px line, directional size tokens, none margins by default.",
				"nodes": [
					"$hx-separator"
				],
				"metrics": {
					"thickness": "1px",
					"horizontal": "width 100%, height 1px",
					"vertical": "width 1px, height 100%",
					"size-xs..xl": "1em, 2em, 3em, 4em, 5em"
				},
				"rules": [
					"direction defaults dir-x (horizontal line); dir-y is vertical.",
					"size sets horizontal length or vertical height; thickness is fixed 1px; marginX/marginY default none."
				]
			},
			{
				"name": "basic",
				"summary": "HxBasic semantic elements: tag list, model propagation and restricted shared props.",
				"nodes": [
					"$hx-basic"
				],
				"rules": [
					"Tags: main, header, footer, nav, aside, section, article, blockquote, div, span, h1-h6, p, pre, code, ul, ol, li, dl, dd, dt and fragment (HxFragment).",
					"Accepts only $model (own or inherited), $children and the $attrs/$style/$events groups; no HxCommonProps size/spacing/border/cell placement, no $visible/$disabled, no $tooltip and no gridColumnSpan.",
					"The fragment tag renders HxFragment and requires a model (own or inherited).",
					"Wrap in box/flex/grid when it sits directly in a grid or needs layout/grid placement; children propagate the resolved model."
				]
			},
			{
				"name": "icon",
				"summary": "Built-in SVG icon preset: 62 ICON_NAMES, restricted options, content-only use.",
				"nodes": [
					"$hx-icon"
				],
				"rules": [
					"name is one of the 62 ICON_NAMES presets (also exported as ICON_NAMES from @hxbl/page); invalid names fail validation listing the allowed names.",
					"Accepts only marginT/marginR/marginB/marginL in pixels, $style on the svg and data-hx-* $attrs; no HxCommonProps, $visible/$disabled, $tooltip or event handlers.",
					"Only data-hx-* attributes in $attrs are honored; other attributes are ignored. Use icons as content inside buttons, labels, callouts or actions, not as layout nodes."
				]
			},
			{
				"name": "options-label",
				"summary": "HxOptionsLabel: read-only option display text for a model value, dynamic option sources and repaint caveat.",
				"nodes": [
					"$hx-options-label"
				],
				"rules": [
					"options and $field are required; $model may be inherited. Shares the option model (static array or sync/async provider, optionsDependsOn reload, onOptionsChange) with select/mSelect/mCheckbox/mRadio.",
					"Maps the bound value through option label/selectedLabel; supports single values and arrays; optionsOnLoadKey, noOptionsKey and optionNotFoundKey default to ~HxCommon keys and accept page content.",
					"Value matching is loose (==), so a numeric model value matches a numeric option value. Array values are joined with ',' in order; missing array values are skipped; for an unmatched single value the fallback text is optionNotFoundKey, while an array with no matches renders empty.",
					"The root span exposes data-hx-options-label-state (loading | no-options | no-value | option-found | some-option-not-found | option-not-found), data-hx-options-label-value (bound value, arrays joined with ','), and separator spans with data-hx-options-label-separator. Do not set these generated attributes through $attrs.",
					"Supports $label/$labelTooltip/$labelBox, $visible/$disabled, DOM groups and $tooltip.",
					"optionsLabel reads the model during render and does not subscribe itself; add ancestor $change {on, handle: () => 'repaint'} (or forceUpdate) when the bound value changes externally. Option labels are rendered through HxLabel; prefer plain strings/~keys over label(...) nodes."
				]
			},
			{
				"name": "input-and-format-input",
				"summary": "HxInput/HxFormatInput: 32px control, overlay placeholder, emit delay, empty value semantics.",
				"nodes": [
					"$hx-input",
					"$hx-format-input"
				],
				"metrics": {
					"height": "32px",
					"paddingX": "8px",
					"paddingY": "4px",
					"border": "1px",
					"radius": "4px"
				},
				"rules": [
					"Placeholder is an absolutely positioned HxLabel overlay measured by ResizeObserver; hidden when disabled or readonly.",
					"prefix/suffix arrays are direct children; embedded labels require data-hx-label-input-embed; text labels also need -prefix/-suffix (8px padding, 4px icon-facing side, duplicate left padding removed); icon labels need data-hx-label-svg-icon and no prefix/suffix marker.",
					"Empty input commits undefined (never empty string); model value '' is normalized to undefined.",
					"emitChangeDelay defaults 150ms: model is written silently on every change while the change event is delayed (0 = synchronous; external writes during delay can make event payload stale). emitChangeOnBlur writes silently and emits on blur/Enter. selectAll default true.",
					"FormatInput: no range validation (2024/13/40 accepted), number formatting truncates not rounds, datetime emits full valueFormat with missing parts from defaultValue/0, unknown patterns downgrade to HxInput, excluded native type/disabled/readonly/value attributes."
				]
			},
			{
				"name": "textarea",
				"summary": "HxTextarea: rows 5 default (~120px min-height), overlay placeholder, grid wrapper.",
				"nodes": [
					"$hx-textarea"
				],
				"rules": [
					"Wrapper is CSS grid 1fr auto; rows default 5 (min-height = border*2 + vertical padding*2 + 22px*rows ≈ 120px for 5 rows); resize defaults none; selectAll true; emitChangeDelay 150ms.",
					"autoRows activates only when numeric cap > rows; placeholder overlay is shown even disabled/readonly while empty; charLimit shows <count> / <limit> display-only and hides disabled/readonly; $box wrapper props; $label adds label row."
				]
			},
			{
				"name": "select-and-m-select",
				"summary": "Select/MSelect: 32px control, 258px popup, filter threshold 8, MSelect chips 26px.",
				"nodes": [
					"$hx-select",
					"$hx-m-select"
				],
				"metrics": {
					"height": "32px",
					"paddingX": "8px",
					"paddingY": "4px",
					"popup-max-height": "258px (8 rows*32+2)",
					"chip-height": "26px",
					"chip-paddingX": "8px",
					"chip-radius": "4px",
					"chip-container-paddingY": "2px"
				},
				"rules": [
					"Popup defaults sameWidthAtMinimum true (at least trigger width), maxPopupHeight 258px (config min 200), filterWhenOptionExceed 8 (config min 8), enterToOpenPopup false, spaceToOpenPopup true, showSelectedOnPopupOpen true.",
					"Filter is client-side substring on loaded labels (does not re-query); filter text survives options reload; when options shrink below threshold filter clears and restores hidden options.",
					"Selected label truncates with ellipsis; clearable shows only with value; popup has no focus trap; Tab from trigger enters filter then next tabbable.",
					"When the data-hx-temporary-paralysis attribute is present on the select, pointer activation, keyboard activation and the clear button are ignored while the control keeps its normal (non-disabled) appearance and focus; an already-open popup is unaffected. HxPagination sets it on its selects while requests are in flight; use $disabled for a real disabled state and reserve this attribute for temporary locking via $attrs: {'data-hx-temporary-paralysis': true}.",
					"MSelect: clearable defaults true; selected options are chips height 26px, paddingX 8px, radius 4px, flex-wrap container paddingY 2px, gaps 8px/4px; compact true keeps one line and collapses overflow into +N chip and sorts selected to top; empty selection writes undefined; Delete/Backspace clears all only when clearable, per-chip delete works unless disabled."
				]
			},
			{
				"name": "datetime-picker",
				"summary": "HxDateTimePicker: 32px input, independent-width popup, calendar grids, formats and bounds.",
				"nodes": [
					"$hx-datetime",
					"$hx-date",
					"$hx-time"
				],
				"metrics": {
					"control-height": "32px",
					"panel-padding": "8px Y / 12px X",
					"days-grid": "7 columns, day cell min-width 48px height 32px",
					"months-grid": "3 columns",
					"years-grid": "5 columns (25 years per page)"
				},
				"rules": [
					"Popup width is NOT forced to trigger width (sameWidthAtMinimum false); popup panel padding 8px Y/12px X.",
					"Header grid auto 1fr auto auto 1fr auto; footer grid auto 1fr auto auto with 1px separator; days panel 7 columns; months 3 columns; years 5 columns.",
					"valueSyncMode default is draft until day/OK; immediate writes every edit. clearable defaults false; placeholder true; space opens, enter false by default.",
					"forceGregorian defaults true; locale calendar providers must be enabled (e.g. DateJapaneseUtils.enable()) or picker falls back to Gregorian; fixed range 0001-01-01..9999-12-31; no min/max/step props.",
					"displayFormat vs valueFormat: displayFormat controls visible text/popup parts (defaults @d/ymd :hns, @d/ymd, @d:hns); valueFormat controls model parsing/writing and the model string MUST match it. @d display patterns auto-detect availableParts (declared availableParts ignored); dayjs auto-detects only when availableParts omitted; function formats require availableParts.",
					"Current value-format resolution: picker path uses valueFormat || HxDateTimePickerDefaults.valueFormat || HxRootDefaults.datetimeValueFormat (default y/m/dTh:n:s); degraded HxFormatInput uses explicit valueFormat only when passed, otherwise HxFormatInputDefaults.datetimeValueFormat || HxRootDefaults.datetimeValueFormat. The picker does NOT automatically choose dateValueFormat/timeValueFormat by node kind, so pass explicit valueFormat matching date-only/time-only models (e.g. y-m-d/y/m/d, h:n:s); mismatches render placeholderKey (HxCommon.DtpPlaceholder) or empty/incorrect format input.",
					"Degradation: missing full ymd date or inconsistent time sequence (minutes without hour, seconds without minute) renders HxFormatInput instead of calendar popup; time({$field}) with default @d:hns always degrades (no picker popup). The degraded fallback forwards only $model/$field/pattern/options (explicit valueFormat/defaultValue) and intentionally drops picker rest props ($attrs, $style, $visible, $disabled, $change, visual/layout props, calendarIcon); do not rely on data-testid/data-hx-visible or shared picker props on $hx-time/degraded nodes.",
					"defaultValue fills missing parts when availableParts does not cover valueFormat; format-input datetime patterns emit full valueFormat with missing parts from defaultValue/0."
				]
			},
			{
				"name": "checkbox-and-radio",
				"summary": "HxCheckbox/HxRadio: 32px rows, 22px icon area, ARIA spans, toggle keys.",
				"nodes": [
					"$hx-checkbox",
					"$hx-radio"
				],
				"metrics": {
					"row-height": "32px",
					"paddingY": "4px",
					"paddingRight": "8px",
					"control": "22x22px",
					"checkbox-mark": "17.6px",
					"radio-dot": "13.2px",
					"label-padding-left": "10px"
				},
				"rules": [
					"Controls are ARIA span role=checkbox/radio, not native inputs; no native change event — use model/onClick.",
					"values default [true, false]; third element can be a custom check predicate; checkbox and radio ignore Enter by default (enterToSwitchValue false) and Space toggles (spaceToSwitchValue true).",
					"Radio allowUnchecked defaults false; disabled removes tab stop; text/$label are HxLabel strings."
				]
			},
			{
				"name": "m-checkbox-and-m-radio",
				"summary": "HxMCheckbox/HxMRadio: vertical default, 8/0 gaps, lanes grid.",
				"nodes": [
					"$hx-m-checkbox",
					"$hx-m-radio"
				],
				"metrics": {
					"default-direction": "dir-y",
					"default-gapX": "8px",
					"default-gapY": "0",
					"option-row-height": "32px"
				},
				"rules": [
					"direction defaults dir-y; dir-x + lanes (1..10) switches to internal CSS grid repeat(lanes, auto); lanes ignored when vertical.",
					"Options are 32px rows; individual option $disabled supported; optionsOnLoadKey/noOptionsKey default i18n keys.",
					"MCheckbox supports maxChecked, toModel/fromModel, loose equality, empty writes undefined; MRadio strict equality, no toModel/fromModel, no group allowUnchecked."
				]
			},
			{
				"name": "upload",
				"summary": "HxUpload: variants, sizes, IO contract and validation rules.",
				"nodes": [
					"$hx-upload"
				],
				"metrics": {
					"default-variant": "solid",
					"gallery-tile": "100x100px",
					"gallery-gap": "12px",
					"gallery-padding": "8px",
					"file-row": "grid auto 1fr auto, gap 8px",
					"action-button": "22x22px",
					"progress-bar": "2px",
					"dnd-icon": "40px"
				},
				"rules": [
					"variant accepts button variants solid/outline/ghost/link plus dnd and gallery; color defaults primary; maxFileCount and maxFileSize values <= 0 become Infinity (unlimited).",
					"upload and download are required; upload(files, model, context) receives File[] and must resolve HxUploadingFile[] (details required, upload callback, percentageSupport, abort); each HxUploadingFile.upload(callback) resolves HxUploadFile or a non-empty error string — reserved strings 'over-max-size', 'not-acceptable' and 'error' map to the built-in i18n messages, any other string displays as custom per-file error, and a rejected per-file promise is treated as generic 'error'. percentageSupport true is required for progress callbacks and the progress bar; abort aborts when deleting an in-flight file or replacing a single file. If the upload prop promise itself rejects, the selection is cleared and fileReadErrorKey is raised.",
					"maxFileSize is per file: oversized files stay in list with error and never upload; retry rechecks; single-file replacement selecting oversized leaves empty model; exceeding maxFileCount rejects the whole selection; file size is measured only when details.size is present (omitting it skips the size check). The per-file upload callback may replace the HxUploadingFile.details object or mutate it in place before success; the details pointed to at success are written to the model.",
					"gallery tiles and trigger 100x100px, tile/trigger flex-wrap gaps 12px, hover/focus reveals action overlay, gallery warns when accept is not image like; thumbnail falls back to preview; dnd zone has bordered/radius container and 40px icon; button trigger aligns start.",
					"Keys buttonUploadKey/galleryUploadKey/dndUploadKey/dndDescKey are plain strings/HxLabel; read/write transform model; model stores HxUploadFile array; supports $check/$checkMsg but not $checkBox."
				]
			},
			{
				"name": "with-label",
				"summary": "HxWithLabel: vertical wrapper, 4px gaps, layout props lifted, full-width control.",
				"rules": [
					"Wrapper is vertical flex with row-gap 4px; label row flex align center column-gap 4px; wrapped component forced width 100%; a label row adds ~36px (32px label + 4px gap).",
					"Preset icons: required = asterisk danger, info = info icon, question = question icon; info/question get extra inline-start 4px margin; icons have 2px top offset.",
					"$visible/$disabled/$readonly resolved by wrapper and passed down; cell placement props (gRow/gCols/etc.) are consumed by wrapper; $label is HxLabel text (plain string)."
				]
			},
			{
				"name": "with-check",
				"summary": "HxWithCheck: validation wrapper, message metrics, timing and manual dispatch.",
				"rules": [
					"Wrapper is vertical flex; first child width 100%; message HxLabel 14px font, 17px line-height, min-height 25.6px, 4px vertical padding; data-hx-checked warn/error.",
					"alwaysKeepMessageDOM defaults false and causes layout shift when message appears/disappears; set true for stable forms (only effective when a $check rule is declared).",
					"DynamicCheck is a single rule: on defaults to $supplyOn when omitted, otherwise no value-change monitoring (only manual dispatch); scopes limit manual dispatch; handle returns undefined pass, string error, or {level:'warn'|'error', message}.",
					"Manual dispatch via context.checks.check(callback, {scopes, autofocus, ignoreWarn}); async callback; invocation budget default 100ms (min 100); throws/timeouts fail closed {hasError:true, errors:[]}.",
					"Upload supports $check/$checkMsg but no $checkBox; wrapper consumes layout props and writes resolved state/data attrs."
				]
			},
			{
				"name": "overlay-dialog-drawer",
				"summary": "Overlay templates: portal, padding, viewport widths, focus/tab trap and lifecycle.",
				"nodes": [
					"$hx-overlay",
					"$hx-dialog",
					"$hx-drawer"
				],
				"rules": [
					"Overlay roots are templates rendered to document.body via portal only when shown; content padding is none by default — dialog/drawer content must add its own padding/flex layout; 6px container radius and box shadow.",
					"Defaults: zIndex 1000 (per-instance used as-is; config min 10), autoGrabFocus true, tabTrap true, hideOnClickBackdrop false, hideOnEscape false.",
					"Dialog/overlay/drawer width tokens xs..xl = 30/40/60/80/90vw; maxHeight xl = 30/40/60/80/90vh; alert width mapping differs; toast width mapping differs.",
					"Drawer side roles height 100vh width by vw tokens (maxHeight ignored for side roles); top/bottom drawer width 100vw height by vh tokens; default drawer position right.",
					"Focus: on open focus [data-hx-first-element] or first focusable then content container; on close restore focus to previous element if connected; portal root traps Tab/Shift+Tab; Escape closes when enabled anywhere inside; backdrop/content focusable.",
					"Show callback runs once after mount before animation; hide during mounting frame is rejected with console warning; both backdrop and content accept only data-attribute props, not DOM handlers; toast opts out of focus/tab trap and restore; role list includes alert/dialog/drawer-*/toast-*."
				]
			},
			{
				"name": "alert-and-toast",
				"summary": "Alert/Toast sizing, padding and dismissal semantics.",
				"nodes": [
					"$hx-alert",
					"$hx-toast"
				],
				"rules": [
					"Alert default width sm = 40vw; alert width xs..xl = 30/40/50/60/70vw; alert ignores backdrop/Escape dismissal.",
					"Toast default width md = 30vw; toast width xs..xl = 20/25/30/35/40vw; corner edge gap 24px; toast disables focus/tab trap and focus restore.",
					"Alert/Toast inner container padding 20px X/T/B; content row align start gap 8px margin-bottom 16px; icon 22px; footer buttons justify space-between when both groups, else end/start.",
					"Toast auto-dismiss default 5000ms (number clamped min 2000ms; false/undefined disables manual bar? false = manual no bar; true uses global default); onDismissed fires at most once through accepted hide; dismiss bar 4px high (32/8) patterned progress.",
					"Alert question takes yes required and no optional; ok alerts take confirm; alert/toast presets render icons/colors; toast defaults corner top-right."
				]
			},
			{
				"name": "popup",
				"summary": "HxPopupProvider: anchoring, sameWidthAtMinimum, z-index and lifecycle.",
				"nodes": [
					"$hx-actions",
					"$hx-select",
					"$hx-m-select",
					"$hx-datetime",
					"$hx-date",
					"$hx-time"
				],
				"rules": [
					"HxPopupProvider requires sameWidthAtMinimum; popup width is at least trigger width when true, and minWidth render option is ignored when false.",
					"Defaults zIndex 2000 (min 20), gapToEdge 5px (min 2), show/close fallback animation 200ms/50ms; auto placement prefers bottom then top, align logical left/right mirrors in RTL.",
					"Popup portal DOM exists only while shown; hidden→prepare→prepared→active→hide→hidden lifecycle; nested popups count as inside (clicking nested option does not close outer); sibling popups close each other.",
					"Custom triggers must use usePopupVisibleRef for outside-click/scroll/resize relayout; popup itself does not install those listeners."
				]
			},
			{
				"name": "tooltip",
				"summary": "HxTooltip: placement, delays, padding, flip and content rules.",
				"rules": [
					"Tooltip is an accessory via shared tooltip prop/$tooltip on common-prop nodes; hover only (no focus trigger).",
					"Defaults zIndex 1500 (min 15), showDelay 300ms (min 100), hideDelay 5000ms (min 1000), paddingX sm=8px, paddingY xs=4px, arrow 8px, minTriggerSize 40px, animationGapSize 16px, gapToEdge 0.",
					"12 positions: top/top-left/top-right, bottom/bottom-left/bottom-right, left/left-top/left-bottom, right/right-top/right-bottom; flips once to opposite when no room (top↔bottom, left↔right); RTL mirrors.",
					"Content string is i18n-translated, ReactNode rendered as node; tooltip hides after hideDelay and on ancestor scroll/resize; content container has no HxLabel wrapper."
				]
			}
		]
	},
	{
		"name": "data-model",
		"title": "@hxbl/data and reactive model semantics",
		"summary": "ERO proxy behavior, path syntax, events, array mutations and React subscription boundaries.",
		"entries": [
			{
				"name": "reactive-root",
				"summary": "reactive() accepts an object root (never an array), shares the target and creates independent roots for reactive inputs.",
				"rules": [
					"reactive()/ERO.reactive() accepts a plain object; passing an array throws 'Root cannot be an array' — wrap arrays as {rows: [...]}.",
					"The proxy shares the original target object; wrapping an existing reactive object creates an independent root sharing the underlying plain object with separate listeners.",
					"Assigning a reactive proxy/object into another reactive tree unwraps it to the plain object before storing.",
					"Only root objects manage listeners; nested objects/arrays delegate events to the root; root path is empty string.",
					"ERO.get/set support absolute paths starting with / and relative paths starting with ./ or ../."
				]
			},
			{
				"name": "paths-and-wildcards",
				"summary": "Dot paths, bracket array segments, wildcard matching rules and reserved characters.",
				"rules": [
					"Path notation uses dots; array indices are bracket segments: items.[0].name (not items.0.name); '.' and '*' are reserved and cannot be literal property names.",
					"Exact path matches only that path; '*' matches every change in the tree; 'path.*' matches descendants at any depth but NOT replacement of 'path' itself; 'a.*.b' matches one segment (including array indices); there is no '**'.",
					"The same handler registered twice on the same path is added once; ERO.off requires the same path and handler; listener exceptions are caught and console.error logged, remaining listeners still run.",
					"ERO.pathOf/rootOf require a reactive object and throw for plain objects; loosePathOf used by components preserves empty paths."
				]
			},
			{
				"name": "writes-and-events",
				"summary": "Assignment/delete events, setValue null deletion, intermediate creation and silent modes.",
				"rules": [
					"Direct property assignment emits an event only when old !== new; deleting an existing property emits with newValue undefined; deleting a missing property or writing symbol properties emits nothing.",
					"ERO.setValue(obj, path, value) assigns and auto-creates intermediate objects/arrays; path.set with null/undefined DELETES the final property (and can extend arrays with nulls when setting out-of-range indices).",
					"ERO.setValueSilent modes: mute-all (default, no events), mute-leaf (suppress leaf change event but emit intermediate creation events), loud (same as setValue).",
					"ERO.emit manually triggers a change event without mutation and accepts relative/absolute paths; old/new payloads are arbitrarily supplied.",
					"Event shape: {root, parent, oldValue, newValue, pathToRoot, pathToParent}."
				]
			},
			{
				"name": "arrays",
				"summary": "Array mutation event path and index event semantics.",
				"rules": [
					"push/pop/shift/unshift/splice/sort/reverse/fill/copyWithin are wrapped: one event is emitted on the ARRAY property path with shallow-copied oldValue/newValue arrays; length updates are suppressed during mutation to avoid duplicate events.",
					"Array element assignment emits path items.[i]; replacing the array emits path items; nested object writes inside array elements emit items.[i].field.",
					"indexOf/lastIndexOf/includes compare by underlying revoked objects so reactive proxies and plain objects match; fromIndex handling preserved.",
					"Wildcard items.* receives index/descendant changes; ERO arrays cannot be the reactive root."
				]
			},
			{
				"name": "revoke-and-identity",
				"summary": "revoke exposes plain objects without events; proxy identity is path-based and fresh wrappers are normal.",
				"rules": [
					"ERO.revoke(obj) returns the underlying plain object (or the input if not reactive); mutations through the revoked object do not emit events, while the proxy remains reactive and keeps working.",
					"Arrays of len >0 revoke to a plain array; nested object proxies are recreated on access; rely on properties/paths not proxy identity.",
					"Wrapping a reactive object in reactive() shares data but does not share listeners."
				]
			},
			{
				"name": "react-rendering-boundary",
				"summary": "ERO events are not React state: subscriptions and ancestor repaint are required.",
				"rules": [
					"Native subscriptions: HxLabel $model/$field bindings, monitor-object $visible/$disabled/$readonly, $change monitors, optionsDependsOn.",
					"Components that only read model values during render do not subscribe (optionsLabel, externally changed checkbox/radio, derived custom labels); add $change {on: paths, handle: () => 'repaint'} on the nearest common ancestor (grid/box/panel/root).",
					"context.forceUpdate re-renders only the component subtree that called it, never parents or siblings.",
					"Plain boolean/function $visible/$disabled/$readonly values are evaluated at mount/parent re-render and are not registered as monitors; use {on, handle, default} for model-driven changes.",
					"Refs/identities: HxLabel subscribes to ERO field paths itself; checkbox/radio switchValue calls context.forceUpdate after setValue."
				]
			},
			{
				"name": "model-propagation",
				"summary": "Container model propagation and silent object materialization.",
				"rules": [
					"flex, grid, box, panel, tabs and basic containers resolve their own $field as a child model and propagate the model to direct children; explicit child $model overrides.",
					"If a container $field resolves to null/undefined, resolveChildModel writes {} silently (mute-all) during render so children receive a writable object; clearing with ERO.setValue(parent, field, null) deletes it and it re-materializes next render.",
					"Only objects are materialized — arrays cannot be inferred; containers propagate object models only; leaf components such as MCheckbox bind array values directly.",
					"Overlay templates receive the model passed to context.overlay.show(id, model); the component escape hatch hxc does not propagate model to children."
				]
			},
			{
				"name": "input-and-format-caveats",
				"summary": "Value commit, delayed event, formatting and pagination listener caveats.",
				"rules": [
					"HxInput/HxFormatInput empty input commits undefined, never ''; model value '' normalizes to undefined; selectAll defaults true.",
					"emitChangeDelay defaults 150ms: model is written silently on each change and the change event fires after delay; external model writes during delay can make event old/new payloads stale — model is source of truth; emitChangeOnBlur writes silently and emits on blur/Enter.",
					"HxFormatInput has no range validation and datetime patterns write full valueFormat with missing parts defaulted from defaultValue or 0; number formatting truncates rather than rounds; unknown patterns downgrade to HxInput.",
					"Do not attach ERO.on listeners to pagination data fields because HxPagination syncs internal state and model in multiple steps; use onPageNumberChange/onPageSizeChange/onPageChanged callbacks (rejecting change callbacks rolls back; onPageChanged rejection only logs)."
				]
			},
			{
				"name": "inspection-and-path-utilities",
				"summary": "ERO inspection helpers, root/relative path conversion and standalone @hxbl/data path utilities.",
				"rules": [
					"ERO.getValue(obj, path) / ERO.setValue(obj, path, value) / ERO.setValueSilent(obj, path, value, mode) accept plain or reactive objects; for reactive objects a path starting with '/' resolves from the root, './' or '../' resolves relative to the given object, and a plain path is evaluated on the given object itself.",
					"ERO.rootOf(obj) / ERO.parentOf(obj) / ERO.pathToRoot(obj) / ERO.pathToParent(obj) inspect a reactive object's position; the helpers throw for plain objects (use ERO.loosePathOf when an object may be null/undefined). pathToRoot is the full dot path from the root (e.g. 'user.name'); pathToParent is the segment relative to the parent (e.g. 'name' or '[0]').",
					"ERO.isReactiveRoot(obj) / ERO.isReactiveObject(obj) are type guards for root vs nested proxies; ERO.changeEventOf(obj, key, oldValue, newValue) builds a ValueChangedEvent without emitting, while ERO.emit(obj, key, oldValue, newValue) triggers listeners with caller-supplied payloads.",
					"Standalone @hxbl/data exports parsePath(path), get(obj, path) and set(obj, path, value) work on plain objects with the same dot/bracket notation (e.g. 'items.[0].name'); EventEmitter is a separate lightweight emitter unrelated to the reactive proxy tree.",
					"ERO.fake<T>() returns a placeholder proxy whose every get returns undefined and whose get/set/delete log console.error; do not use it for real page models or input models — create a real ERO.reactive object (an empty {} placeholder is fine for validation)."
				]
			}
		]
	},
	{
		"name": "styling",
		"title": "Styling, tokens, slots, cascade and RTL",
		"summary": "How to style or override HX components safely.",
		"entries": [
			{
				"name": "cascade-layer",
				"summary": "All HX CSS is imported in @layer hx; unlayered application CSS wins without !important.",
				"rules": [
					"Styles are split into variables/, common/ slot rules, components/<name>/ modules and reset/ scoped roots; do not rely on internal class names or nesting depth.",
					"Only elements inside [data-hx-root] and [data-hx-portal-root] are styled; portals inherit theme/language and mirror direction.",
					"Do not use !important; add unlayered CSS matching data attributes when token/slot overrides are insufficient."
				]
			},
			{
				"name": "slot-variables",
				"summary": "Slot resolution: --hx-*-this (override) → --hx-*-this-default (component) → fallback.",
				"rules": [
					"Set --hx-*-this on an element (inline or class) to override one element regardless of variant; set theme tokens on an ancestor wrapper to retint a subtree.",
					"Variants are just rules that assign --hx-*-this-default; disabled state uses separate --hx-color-disabled-this pair so enabled colors are preserved.",
					"Props compile to data-hx-* attributes; CSS keys on attributes and pseudo-classes rather than class names."
				]
			},
			{
				"name": "spacing-resolution-and-extension",
				"summary": "How margin/padding/gap props resolve through data attributes and CSS slots, and how to extend exact spacing without breaking tokens.",
				"rules": [
					"Prop -> data attribute -> slot chain: marginT/R/B/L and marginX/Y write data-hx-margin-t/r/b/l (x/y); paddingX/Y/T/B write data-hx-padding-x/y/t/b; gapX/gapY write data-hx-cell-gap-x/y; width/height/min/max write data-hx-width/height/...; border/borderRadius write data-hx-border/border-radius. Stylesheet rules assign the matching --hx-*-this variable (for padding/margin: --hx-padding-t-this, --hx-padding-r-this, --hx-padding-b-this, --hx-padding-l-this, --hx-margin-t-this, ...; for gap: --hx-cell-gap-x-this, --hx-cell-gap-y-this; for grid cells: --hx-grid-cell-column-start-this, --hx-grid-cell-column-end-this, --hx-grid-cell-row-start-this, --hx-grid-cell-row-end-this; for flex cells: --hx-flex-cell-grow-this, --hx-align-self-this; for width/height/border/color: --hx-width-this, --hx-height-this, --hx-border-width-this, --hx-border-radius-this, --hx-border-color-this, --hx-color-this, --hx-bg-color-this).",
					"Priority for padding/margin side: --hx-*-this (explicit prop/slot) > --hx-*-this-default (component default; for padding/margin the side default is checked before axis: --hx-padding-t-this > --hx-padding-t-this-default > --hx-padding-y-this > --hx-padding-y-this-default > 0). For gap: --hx-cell-gap-x-this > --hx-cell-gap-x-this-default. For grid template: --hx-grid-template-columns-this (default 12). Because component side defaults sit before axis props, paddingY is ignored on HxFlex/HxGrid/HxBox and marginY is ignored where components set t/b defaults (overlay roots auto-center); prefer explicit paddingT/paddingB and marginT/marginB for exact control.",
					"Extend exact spacing on one element with $style slots: e.g. $style: {'--hx-padding-x-this': '18px', '--hx-padding-t-this': '10px', '--hx-margin-t-this': '6px', '--hx-cell-gap-x-this': '20px'}. Set the slot on the element that consumes it; slots are declared with @property inherits:false so they do not inherit from ancestors. Use --hx-*-this-default only when intentionally restyling every instance matched by your selector (e.g. [data-hx-button] { --hx-padding-x-this-default: 14px; }).",
					"Retune the token scale globally by overriding leaf tokens on div[data-hx-root], div[data-hx-portal-root] (or an ancestor for a subtree): e.g. --hx-padding-x-md: 14px; --hx-gap-x-24: 20px; --hx-margin-x-8: 6px; --hx-size-100: 34px. Props only accept the strict token names (xs..xl/none), so adding a brand-new token name is not possible through typed props — use a slot or $style for values outside the scale. Do not hard-code --hx-cell-gap-x-8 etc. in component overrides unless you keep both axes consistent.",
					"Numeric margins: data-hx-margin-t/r/b/l accept integer pixel values -10..10 (CSS maps them to --hx-margin-*-this). Use through $attrs ({'data-hx-margin-t': '-2'}) for micro-alignment/negative overlap; for values outside -10..10 or for padding/gap use $style slot variables. Numeric margin attrs are ignored on elements whose CSS does not consume --hx-margin-*-this (icons use marginT/R/B/L numeric props which write these attrs; all normal Hx components share the common margin rule).",
					"User-settable layout attributes (pass via $attrs or as props when the component exposes them; these are allowed, unlike generated type/state markers): data-hx-margin-t/r/b/l (token or -10..10 numeric px), data-hx-flex-cell-grow (1..10), data-hx-align-self (start/end/center/stretch/baseline), data-hx-justify-self (start/end/center/stretch), data-hx-grid-cell-row/rows/col/cols (1..16). Prefer the node fields flexGrow/flexAlignSelf/gridRow/gridRowSpan/gridColumn/gridColumnSpan/gridJustifySelf/gridAlignSelf when available; data attributes are the escape hatch for raw HTML/react content or CSS-driven updates.",
					"User data-* attributes go through $attrs (any data-* name; avoid className as a styling hook): boolean true -> empty attribute, false/null/undefined omitted, functions receive (model, context). $attrs arrays are flag-only shorthand; object form with emptyValued mixes flags and values with explicit properties taking precedence. Never pass component-managed data-hx-* attributes (type markers, state markers, data-hx-model-path, data-hx-visible/disabled/readonly, generated prop mirrors such as data-hx-color/data-hx-width) through $attrs."
				],
				"examples": [
					"box({paddingX: 'md', paddingT: 'md', paddingB: 'md', $attrs: {'data-hx-margin-t': '4'}, $style: {'--hx-padding-x-this': '18px'}}, [label('Card')])",
					"flex.vertical({gapY: 'md', $style: {'--hx-cell-gap-y-this': '14px'}}, [label('A'), label('B')])"
				]
			},
			{
				"name": "layout-data-attributes-and-slots",
				"summary": "Complete user-settable layout data attributes and the slot variables they feed.",
				"rules": [
					"Spacing props -> attrs -> slots: paddingX paddingY paddingT paddingB -> data-hx-padding-x/y/t/b -> --hx-padding-x/y/t/b-this; marginX marginY marginT marginR marginB marginL -> data-hx-margin-x/y/t/r/b/l -> --hx-margin-*-this; gapX gapY -> data-hx-cell-gap-x/y -> --hx-cell-gap-x/y-this. Token values only for props; numeric only for margin t/r/b/l (-10..10).",
					"Size/border: width height minWidth minHeight maxWidth maxHeight -> data-hx-width/height/min-width/min-height/max-width/max-height -> --hx-width/height/min-width/min-height/max-width/max-height-this; border -> data-hx-border -> --hx-border-width-this: var(--hx-border-width-1); borderRadius -> data-hx-border-radius -> --hx-border-radius-this; color -> data-hx-color -> --hx-color-polychrome-* role variables; border color via data-hx-border-color -> --hx-border-color-this.",
					"Flex cells: flexGrow -> data-hx-flex-cell-grow (1..10; CSS only defines 1..10) -> --hx-flex-cell-grow-this; flexAlignSelf -> data-hx-align-self -> --hx-align-self-this. Grid cells: gridColumn/gridColumnSpan/gridRow/gridRowSpan -> data-hx-grid-cell-col/cols/row/rows -> --hx-grid-cell-column-start/end-this and --hx-grid-cell-row-start/end-this; gridJustifySelf -> data-hx-justify-self -> --hx-justify-self-this; gridAlignSelf -> data-hx-align-self -> --hx-align-self-this. Grid columns -> data-hx-grid-columns -> --hx-grid-template-columns-this.",
					"Direct CSS/token overrides: --hx-size-100=32px etc feed size tokens; --hx-width-xs=--hx-size-100; --hx-gap-x-* and --hx-cell-gap-x-* feed gaps; --hx-padding-x-4..40 feed padding token leaves; --hx-margin-* feed margins. Override leaf tokens on root/portal roots or an ancestor to retune; override *-this slots on the element for one-offs; override *-this-default on a selector to change component defaults.",
					"Do not write auto-generated data-hx-* markers (data-hx-button, data-hx-input, data-hx-visible, data-hx-disabled, data-hx-readonly, data-hx-model-path, data-hx-label-*, data-hx-flex, data-hx-grid etc.) through $attrs; these are emitted by the runtime. User-settable hooks are listed in the scenario-specific hooks entry and the layout attributes above."
				]
			},
			{
				"name": "data-attributes",
				"summary": "User data-* vs auto-generated data-hx-* separation.",
				"rules": [
					"For custom styling/locating use project-specific data-* via $attrs (any data-* name, not only data-hx-*); avoid className for styling hooks/selectors.",
					"$attrs accepts string[] only for empty-string flags; for mixed flags and valued attributes use an object with emptyValued; explicit properties override emptyValued entries.",
					"In object form, data-* boolean true becomes empty attribute value, false/null/undefined omit it, functions receive (model, context) and recompute on model changes; string array cannot carry values.",
					"Never pass library-generated data-hx-* attributes through $attrs; components manage them."
				]
			},
			{
				"name": "rtl-logical-properties",
				"summary": "All spacing/positioning is logical; direction comes from document dir and mirrors portals/tabs/drawers/toasts.",
				"rules": [
					"Use logical concepts (inline-start/end, block-start/end) in mental model; data attributes and CSS variables are logical.",
					"Tabs active indicator/overflow more tab, drawers, toasts, tooltip arrow and upload gallery preview mirror in RTL."
				]
			},
			{
				"name": "global-config",
				"summary": "configHx* and HxSettings defaults; component defaults read at render time, configHxRoot captured at HxRoot initialization; explicit props win.",
				"rules": [
					"Each component group exports configHx* and HxSettings.setup({group:{...}}) dispatches the same functions; component defaults are read at render time not captured in closures.",
					"configHxRoot() settings (languageCode, themeCode, datetime/date/time value formats, reset flags) are captured when HxRoot/HxLanguageProvider/HxThemeProvider initialize, so they must be configured before the root mounts; changing them later does not update an initialized root.",
					"Effective default = documented default overridden by host configHx*/HxSettings; omit props equal to effective defaults when generating concise node trees.",
					"Use tokens/slots for visual values, configHx* for project-wide conventions, configHxRoot for app-wide language/theme/value-format defaults."
				]
			},
			{
				"name": "theme-switching-and-built-in-skins",
				"summary": "Themes are data-hx-theme token blocks on root and portal roots; built-in light/dark/fresh/system switch through HxThemeContext with localStorage persistence.",
				"rules": [
					"Built-in codes: light (default base palette), dark (Graphite), fresh (Mint), system (follows prefers-color-scheme and resolves to light/dark while monitoring OS changes).",
					"Switch via HxThemeContext.switchTo('dark' | 'fresh' | customCode), dark(), light(), system(), clear() (configured default), or useHxTheme() in React; HxThemeContext.current() reads the code and currentForDOM() the resolved code.",
					"Switching updates data-hx-theme on every div[data-hx-root] and div[data-hx-portal-root] in the document (portals included) without re-rendering page nodes; CSS slots re-tint from tokens.",
					"Persists to localStorage key HX-THEME; HxThemeProvider listens to storage events to sync across tabs. Clear with HxThemeContext.clear() or restore config in tests.",
					"Set the default before HxRoot mounts with configHxRoot({themeCode:'dark' | 'fresh' | customCode}); HxRoot already nests HxThemeProvider.",
					"Dark skin overrides contrast tokens for dark ink on bright accents, raises --hx-opacity-muted, and deepens backdrop/shadow; check per-role contrast.",
					"Do not pass data-hx-theme through $attrs; manage themes with HxThemeContext/configHxRoot and CSS themes."
				]
			},
			{
				"name": "custom-themes-and-skins",
				"summary": "Custom themes are CSS token blocks gated by data-hx-theme='<code>'; override leaf tokens on root and portal roots, plus subtree and slot overrides.",
				"rules": [
					"Custom theme CSS selector must include both: div[data-hx-root][data-hx-theme='my-brand'] and div[data-hx-portal-root][data-hx-theme='my-brand']; import after HX component styles, activate with HxThemeContext.switchTo('my-brand') or configHxRoot({themeCode:'my-brand'}).",
					"Theme files live in unlayered CSS and win over @layer hx without !important; do not rely on internal class names, use data-hx-* selectors for structural rules and tokens/slots for visuals.",
					"Override only changed leaf tokens (theme color roles ×6 with color/hover/focus/contrast/border variants, --hx-bg-color surfaces, --hx-text-color ramp, --hx-border-color/-light/-fix, --hx-opacity-muted, --hx-bg-color-backdrop, --hx-color-box-shadow); derived border/disabled/readonly/shadow tokens follow automatically.",
					"Define each role contrast token for its own fill (e.g. warn uses dark ink on amber); bright accents need dark contrast ink; lift --hx-opacity-muted on dark surfaces so dimmed clear icons stay legible.",
					"Subtree re-skin: tokens inherit, so set custom properties on an ancestor wrapper via CSS or page node $style (e.g. {'--hx-color-primary':'#7c5cff','--hx-bg-color':'#ffffff','--hx-text-color':'#4a5560'}); --hx-bg-color paints the root canvas, so root-level override re-tints the whole surface.",
					"Single-element override: set the slot variable --hx-*-this (e.g. --hx-color-this, --hx-bg-color-this, --hx-border-color-this) on the element; disabled uses separate --hx-color-disabled-this; variants only assign --hx-*-this-default.",
					"Keep custom themes in plain CSS files; avoid CSS-in-JS/runtime style generation and avoid overriding generated data-hx-* attributes through $attrs."
				]
			}
		]
	},
	{
		"name": "i18n",
		"title": "Internationalization, translation keys and language switching",
		"summary": "How HX language packs, ~ keys, model value translation, fallbacks, formats and runtime language switching work.",
		"entries": [
			{
				"name": "setup-and-language-packs",
				"summary": "Language registry starts empty; install or merge language packs before rendering and rely on HxRoot/HxLanguageProvider for initialization.",
				"rules": [
					"The library ships no default installed language pack: built-in labels render their key until a pack is installed. Install bundled English labels with StdHxLanguages.install('en', HxI18NDefaults).",
					"StdHxLanguages.create({en: {...}, 'zh-CN': {...}}) installs several packs at once; StdHxLanguages.install(code, pack) replaces a pack; StdHxLanguages.merge(code, subset) deep-merges keys into an existing pack (install custom keys via merge when keeping HxCommon defaults); all mutators return void (not chainable).",
					"StdHxLanguages.uninstall(code) removes a pack; StdHxLanguages.switchTo(languages) replaces all packs.",
					"HxRoot already nests HxLanguageProvider; when building outside HxRoot use HxLanguageProvider. Provider initialization reads localStorage HX-LANGUAGE then falls back to configHxRoot({languageCode}) (default 'en'); call configHxRoot before HxRoot mounts.",
					"Install at least the default language pack and any switchable language packs before rendering; custom React nodes (rc) that read translations need useHxLanguage/context.language themselves."
				]
			},
			{
				"name": "key-syntax-and-translation-scope",
				"summary": "Static strings use ~ prefix for translation; model values require valueUseI18N; component *Key props and option labels render through HxLabel.",
				"rules": [
					"A string prefixed with ~ is a translation key resolved from the language pack, e.g. label('~pages.orders.title') or button('~HxCommon.SaveButton'); nested keys use dot paths (Common.Save).",
					"Escape a literal leading tilde with a double backslash in source (\\~) so HxLabel displays ~text without translating; plain strings without ~ display literally.",
					"I18NUtils.isI18NKey returns [isKey, keyOrText]; I18NUtils.addI18NPrefix / delI18NPrefix manage the prefix.",
					"Static text props rendered through HxLabel (button.text, label text, badge text, panel title, tab headers, callout/alert/toast messages, placeholders, table headers/sort/filter/noData/fuzzyPlaceholder, pagination/upload/datetime/select/mSelect/mCheckbox/mRadio *Key props, input placeholder, option label/selectedLabel, $label, $labelTooltip.content, $check messages) resolve ~ strings automatically; pass plain strings, not label(...) nodes.",
					"Model-bound $field values on label/button/badge are NOT translated by default (valueUseI18N false; configurable via configHxLabel/Button/Badge.valueUseI18N); set valueUseI18N: true when the model stores translation keys. Button value-bound text also ignores uppercase.",
					"label format overrides i18n translation when specified (format applies to any value including static text); custom format functions receive the value and context; HxLabel with format enables language listener.",
					"Direct content slots (table columns[].content, buttons.custom, tabs body, overlay children, input prefix/suffix, rich tooltips, actions custom content) are not auto-translated: wrap with label('~key') or page nodes.",
					"Built-in component keys (HxCommon.* such as SaveButton, CancelButton, SelectPlaceholder, TableNoData, UploadError, PerPage, TotalItems1/2, DtpPlaceholder, etc.) can be overridden in a language pack or passed as a plain string/~Key prop."
				]
			},
			{
				"name": "language-switching-and-persistence",
				"summary": "Switch runtime language with HxLanguageContext.switchTo or useHxLanguage; persists to HX-LANGUAGE, updates root/portal attributes and notifies labels.",
				"rules": [
					"Programmatic switch: HxLanguageContext.switchTo('zh-CN'); inside React use useHxLanguage().switchTo(code); read current code with current(); translate keys manually with get(key).",
					"Switching updates data-hx-language on every div[data-hx-root] and div[data-hx-portal-root] (portals included), persists to localStorage key HX-LANGUAGE, and notifies listeners with (languageCode, 'language-code-change').",
					"Language-aware HxLabels (static ~ keys, valueUseI18N, format) subscribe to context.language.on and re-render on change; HxLanguageProvider also listens to window storage events so tabs stay in sync.",
					"Manual listeners use HxLanguageContext.on(listener) / off(listener); listener second argument is 'language-code-change' or 'languages-change'.",
					"HxLanguageContext.initialize() re-runs saved preference -> configured default; HxLanguageContext.clear/setting default is via configHxRoot({languageCode}) before root initialization.",
					"Build language switchers with button, buttonBar/actions or select in the page header; use button $events onClick: () => HxLanguageContext.switchTo('...') for explicit choices (the language switcher itself should use literal language names, not ~ keys, or keys present in all packs)."
				]
			},
			{
				"name": "fallback-chain",
				"summary": "Missing translation keys fall back from exact code to parent language, then configured default language, then the key itself.",
				"rules": [
					"Resolution order: exact language code (e.g. zh-CN) -> parent language (zh; separators '-', '_' and '.' are recognized) -> configured default language (HxRootDefaults.languageCode) -> the key string itself as visible fallback.",
					"StdHxLanguages.get(code) falls back to parent when exact pack missing; fallbackLanguage(code) returns parent or configured default; returns undefined when already at default.",
					"Language pack lookup uses nested dot path via ERO.getValue; missing nested keys display the key, which makes untranslated labels easy to spot.",
					"Language codes follow BCP-47 conventions (en, zh-CN, fr, etc.); install packs for codes you switch to and include HxCommon defaults where needed."
				]
			},
			{
				"name": "localized-formats-and-model-values",
				"summary": "Localized format functions use HxFmt.install with optional languageCode; date/time value formats are configured by configHxRoot before root init.",
				"rules": [
					"HxFormats is a code string or (value, context) => string. Built-in codes: ng (Intl number grouping, dynamic fraction digits), nf0..nf6 (Intl number, fixed 0..6 fraction digits, grouping on), df (YYYY-MM-DD), tf (HH:mm:ss), dtf (YYYY-MM-DD HH:mm:ss). Predefined number formats are registered for English only; other languages need HxFmt.install(code, func, languageCode) with localized variants. Unknown code logs a console error and returns the original value. HxFmt.install(code, func, languageCode?) registers a custom format; HxFmt.uninstall(code, languageCode?) removes it; lookup tries current language -> parent languages -> global code. Date-string formatting preserves the literal date/time fields from strings even with timezone suffixes (Z, ±HH:mm) by normalizing offsets; Date objects format their local fields; numeric values are rendered as raw strings for df/tf/dtf, not treated as timestamps.",
					"Format code resolution tries current language (@suffix cache/key), then parent languages, then global code without suffix; predefined number formats (ng/nf0-6) are English-grouped, so install localized variants per language when needed.",
					"Built-in date/time display codes df/tf/dtf apply to model values. configHxRoot({datetimeValueFormat, dateValueFormat, timeValueFormat}) settings are captured before root init, but current HxDateTimePicker uses datetimeValueFormat as its effective default (picker and HxFormatInput fallback), not dateValueFormat/timeValueFormat by node kind; pass explicit valueFormat for date-only/time-only models (see date-time-formats-and-calendars).",
					"Label format takes precedence over valueUseI18N: when format is set, it formats the value with context language; otherwise static ~ keys and valueUseI18N translate text.",
					"Date picker locale calendars (Japanese/ROC/Buddhist/Chinese/Korean) require enabling the corresponding locale providers; otherwise picker falls back to Gregorian."
				]
			},
			{
				"name": "language-data-attributes",
				"summary": "data-hx-language on root and portal roots exposes the active language for language-specific CSS and testing.",
				"rules": [
					"data-hx-language is set on div[data-hx-root] and div[data-hx-portal-root] with the active language code (e.g. 'zh-CN'); updated automatically by HxLanguageContext.",
					"Use [data-hx-language='zh-CN'] selectors for language-specific layout/typography tweaks; portals carry the attribute too.",
					"Do not pass data-hx-language through $attrs; manage via language context/config."
				]
			}
		]
	},
	{
		"name": "styling-hooks",
		"title": "Scenario-specific opt-in data-hx-* hooks",
		"summary": "Hooks not added automatically; pass through $attrs and wrap text/icon prefix/suffix content in label(...) because plain strings cannot carry attributes.",
		"entries": [
			{
				"name": "attrs-semantics",
				"summary": "$attrs flag/object forms and data-* rules.",
				"rules": [
					"$attrs array shorthand sets each listed attribute to ''; use only when every attribute is an empty-string flag.",
					"Object form {emptyValued: [...], 'data-x': value} mixes flags and valued attributes; explicit properties take precedence over emptyValued.",
					"data-* true -> empty value, false/null/undefined -> omitted, functions receive (model, context)."
				],
				"examples": [
					"$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']",
					"$attrs: {emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'], 'data-testid': 'price-prefix'}"
				]
			},
			{
				"name": "data-hx-label-input-embed",
				"summary": "HxLabel inside input prefix/suffix: full-height sizing and input state color linkage.",
				"rules": [
					"Marks label embedded in input box: full-height sizing, focus/hover/disabled/readonly color linkage, and input padding/border-radius adjustment around the adornment."
				]
			},
			{
				"name": "data-hx-label-input-prefix/suffix",
				"summary": "Text embedded labels: 8px horizontal padding, deduplicated spacing, never on icon labels.",
				"rules": [
					"Requires data-hx-label-input-embed; put marker on every text HxLabel of that side; adds standard 8px horizontal padding, narrows icon-facing side to 4px next to icon label, removes duplicated left padding between subsequent text labels; do not put on icon labels."
				]
			},
			{
				"name": "data-hx-label-svg-icon",
				"summary": "Icon-only embedded label: square sizing and centered SVG.",
				"rules": [
					"Sizes the label as a square and centers the SVG icon; combine with data-hx-label-input-embed only, not prefix/suffix markers."
				]
			},
			{
				"name": "data-hx-label-single-line-ellipsis",
				"summary": "Text-only label single-line ellipsis.",
				"rules": [
					"Single-line ellipsis for overflowing text; element children keep flex layout."
				]
			},
			{
				"name": "data-hx-label-check-msg",
				"summary": "Custom validation message styling hook.",
				"rules": [
					"Marks check-message HxLabel text styling hook."
				]
			},
			{
				"name": "data-hx-button-input-embed + data-hx-button-svg-icon",
				"summary": "Compact icon button embedded in input/select/datetime controls.",
				"rules": [
					"Used internally by selects/date-time pickers; custom controls can pass through $attrs."
				]
			},
			{
				"name": "data-hx-svg-icon-animation",
				"summary": "Icon animation control.",
				"rules": [
					"Icon animation control on HxIcon/icon element."
				]
			},
			{
				"name": "data-hx-button-min-width",
				"summary": "Overrides minimum button width to 100px.",
				"rules": [
					"Button min-width hook."
				]
			},
			{
				"name": "data-hx-first-element",
				"summary": "Overlay content focus target on open.",
				"rules": [
					"Marks the element that receives focus when the overlay opens instead of first focusable/content."
				]
			},
			{
				"name": "data-hx-temporary-paralysis",
				"summary": "Temporarily locks HxSelect activation points without a visual disabled state.",
				"rules": [
					"Only HxSelect honours data-hx-temporary-paralysis: while present, pointer click, keyboard activation (including Escape/Enter/Space/arrows) and the clear button are ignored, but the control keeps its normal appearance and focus and an already-open popup is not closed or blocked.",
					"Pass it through $attrs on a select node (for example $attrs: {'data-hx-temporary-paralysis': true}) for a short in-flight operation; remove it when done. HxPagination sets and removes it on its internal page/page-size selects while a change request is in flight. Prefer $disabled for a real disabled state."
				]
			},
			{
				"name": "user-settable-layout-data-attributes",
				"summary": "Layout/styling data attributes users may set directly: margins (numeric -10..10), cell grow/align/justify, grid cell row/col/span, first focus target, temporary paralysis.",
				"rules": [
					"data-hx-margin-t / -r / -b / -l accept token names (none/xs/sm/md/lg/xl) or integer pixels -10..10 (for example '4', '-2'); they set --hx-margin-*-this. Pass through $attrs or icon marginT/R/B/L numeric props; no equivalent numeric data attrs exist for padding or gap.",
					"data-hx-flex-cell-grow (1..10), data-hx-align-self (start/end/center/stretch/baseline), data-hx-justify-self (start/end/center/stretch), data-hx-grid-cell-row/rows/col/cols (1..16) mirror the grid/flex cell props for raw/React content or CSS-driven placement; prefer node props where listed.",
					"data-hx-temporary-paralysis (HxSelect honours; HxPagination sets while loading) locks pointer/keyboard/clear activation without disabled appearance; data-hx-first-element marks the overlay initial focus target; data-hx-aemt-suppress-error-report opt-out is read by the repeated-event guard.",
					"data-hx-svg-icon-animation and data-hx-button-min-width (default 100px) are opt-in visual hooks; data-hx-label-input-embed/-prefix/-suffix/-svg-icon, data-hx-label-single-line-ellipsis and data-hx-label-check-msg are label hooks. Values are stringified; booleans follow data-* normalization (true -> empty, false/null/undefined omit)."
				]
			},
			{
				"name": "input-prefix-example",
				"summary": "Icon + text prefix and text suffix on an input.number.",
				"examples": [
					"input.number('@ngd8f2x', {$model: form, $field: 'price', prefix: [label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}), label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})], suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]})"
				],
				"nodes": [
					"$hx-input",
					"$hx-format-input",
					"$hx-label"
				]
			}
		]
	},
	{
		"name": "field-semantics",
		"title": "Fields, wrappers, shared props and generated attributes",
		"summary": "Applicability of shared props, wrapper semantics, defaults and reactive fields.",
		"entries": [
			{
				"name": "shared-props",
				"summary": "Which open Hx prop blocks each node accepts.",
				"rules": [
					"HxStdProps adds $visible + $change; HxEditProps adds $disabled; ReadonlyProps adds $readonly; single-field form components add $model/$field ($field required; $model inherited allowed).",
					"HxCommonProps adds size/width/height, padding, margin, border, border radius, flex/grid cell placement and tooltip (lifted to $tooltip); nodes list only blocks they accept.",
					"$model propagates through flex, grid, box, panel, tabs and basic; overlay templates receive show() model.",
					"With-label fields ($label/$labelTooltip/$labelBox) exist on label/badge and supported form nodes; with-check fields ($check/alwaysKeepMessageDOM/$checkBox/$checkMsg) exist on supported form nodes (upload omits $checkBox).",
					"Overlay nodes do not inherit HxCommonProps size/spacing tokens; expose width/maxHeight/zIndex etc. plus $model/DOM groups/tooltip where rendered content accepts.",
					"Basic elements accept only DOM groups and optional $model; icons accept marginT/R/B/L, $style and data-hx-* $attrs only (other data attrs ignored)."
				]
			},
			{
				"name": "auto-generated-attributes",
				"summary": "Library-managed data-hx-* attributes not for user $attrs.",
				"rules": [
					"data-hx-model-path: resolved reactive path from $model/$field (example order.customer.name), omitted when unbound.",
					"Component type markers: data-hx-flex/grid/box/panel/label/input/select/button/table/overlay; page roots also data-hx-page.",
					"Reactive state: data-hx-visible ('' visible, 'no' hidden), data-hx-disabled, data-hx-readonly ('' when active, omitted otherwise).",
					"Tooltip: data-hx-tooltip-podium on elements with $tooltip.",
					"Wrappers/validation: data-hx-with-label-box/-row/-text/-icon; data-hx-with-check and data-hx-with-check-box; check messages carry data-hx-checked (warn/error) and data-hx-label-check-msg.",
					"Reflected state/props: data-hx-checkbox-checked, data-hx-radio-checked, data-hx-label-text, data-hx-input-box, data-hx-options-label-state/-value/-separator, token attrs data-hx-color/border/border-radius/padding-x/cell-gap-x/width; app roots/portals add data-hx-root/data-hx-portal-root/data-hx-theme/data-hx-language (HxRoot also writes data-hx-root-handle, and DOM-bound component contexts carry data-hx-hierarchy-context); transient data-hx-aemt-<event> marks guarded handlers while they run (data-hx-aemt-suppress-error-report is an opt-in user flag).",
					"Other generated attributes exist per component for internal state/layout (data-hx-panel-header/body/collapsed, data-hx-tab-header/body/mark/active/index, data-hx-table-*, data-hx-select-option-*, data-hx-upload-*, data-hx-dtp-panel-*, data-hx-pagination-*, data-hx-overlay-state, data-hx-popup-state); use them as CSS selectors/assertions but never set them through $attrs."
				]
			},
			{
				"name": "defaults-and-omission",
				"summary": "How to omit props equal to effective defaults.",
				"rules": [
					"Field default is used when omitted; defaultConfig names configHx*/HxSettings key overriding it.",
					"Effective default = documented default overridden by host configHx*/HxSettings; scan host app for configHx*/HxSettings and omit fields equal to effective default.",
					"Only write fields whose value intentionally differs; keeps nodes concise and real overrides obvious."
				]
			},
			{
				"name": "reactive-fields",
				"summary": "Dollar-prefixed reactive binding fields and overlay ids.",
				"rules": [
					"$visible/$disabled/$readonly accept boolean, (model)=>boolean function, or monitor {on, handle, default?}; use monitor for model-driven changes.",
					"$change takes {on, handle} or arrays of rules; returning 'repaint' (or array containing it) requests subtree repaint.",
					"$check (supported form fields) is one DynamicCheck: handle returns undefined pass, string error, or {level,message}; on defaults to node $field; scopes limits manual dispatch; invocation budget 100ms min, fail closed.",
					"$label/$labelTooltip/$labelBox render through HxWithLabel; without $label or $labelTooltip plain component renders and $labelBox ignored.",
					"Overlay nodes are templates registered by unique id (direct id, named handle shorthand e.g. dialog.edit(...), toast.info.infoToast(...), or direct preset explicit id); content can omit $model because show(id, model) interposes it."
				]
			},
			{
				"name": "constructor-calling-conventions",
				"summary": "Constructors take options first and children last; content-first factories follow their field order; plain JSON uses $nodeType and $children.",
				"rules": [
					"Container constructors take parent options first and children last; either part may be omitted where valid: flex.vertical([...]), flex.vertical({gapY: 'md'}), flex.vertical({gapY: 'md'}, [...]). The children array is recognized by Array.isArray (isChildrenNodes). Plain data nodes use $nodeType and $children — never type or children; $children is written last and omitted when empty.",
					"Content-first factories keep their semantic first argument: button(text, options?), label(text?, options?), badge(text?, options?), checkbox(text?, options?), radio(text?, options?), basic(tag, options?, children?), icon(name, options?), input(options)/input.text/input.pwd, input.number/integer/datetime(pattern, options), callout({kind, message}), callout.<kind>({message}), hxc(component, options?, children?), rc(component, props?, children?), alert({id, kind, message}), dialog.<handle>(options?, children?).",
					"The page wrappers page.flex.* and page.grid.* build the same flex/grid nodes as the plain factories and add data-hx-page to $attrs; they do not introduce another node type."
				]
			},
			{
				"name": "content-values-and-react-nodes",
				"summary": "Content slots accept non-empty strings, numbers, React elements, page nodes or arrays; empty strings/null/booleans are rejected, and React nodes pass through untouched.",
				"rules": [
					"Any content slot and every $children entry accepts PageContentOrReactNode: a non-empty string, a number, a React element, a nested page node, or an array of those. Validation rejects empty/whitespace-only strings, null, booleans and plain objects in content slots — omit the prop instead. $children must be an array when present.",
					"Rendering walks content recursively: page nodes dispatch to their registered renderer, arrays map recursively, and strings/numbers/React elements pass through unchanged. Page nodes are validated recursively; React elements are only checked to be renderable, are not serializable JSON, and are not translated.",
					"Use plain strings or ~keys for text props that the component wraps in HxLabel; use label(...) or page nodes in direct content slots (table columns[].content and buttons.custom, tabs body, overlay children, input prefix/suffix, rich tooltips); use React elements only for React-only content or components with no page constructor.",
					"Table cell content page nodes receive the row as $model. Table headers[].title, sortColumns[].text and filterColumns[].text page nodes are validated/rendered without the table model, so they cannot inherit $model from the table — bind an explicit $model or use plain text/React content."
				]
			}
		]
	},
	{
		"name": "native-capabilities",
		"title": "Native capabilities and known component nuances",
		"summary": "Recommended native HX capabilities and non-obvious component details.",
		"entries": [
			{
				"name": "reactive-model-and-binding",
				"summary": "ERO reactive model, $model propagation, $field binding and $change rules."
			},
			{
				"name": "validation-and-label-wrapper",
				"summary": "Use $label/$labelTooltip/$check/$checkBox/$checkMsg/alwaysKeepMessageDOM instead of custom validation markup; upload lacks $checkBox."
			},
			{
				"name": "reactive-state-monitors",
				"summary": "Monitor objects {on, handle, default} subscribe and update; plain functions/booleans are render-time only. $readonly exists only on input/format-input/textarea; $disabled absent on flex/grid/panel/tabs/table/pagination."
			},
			{
				"name": "tooltips-and-label-tooltips",
				"summary": "Use $tooltip on tooltip-capable nodes and $labelTooltip with required/info/question icons; do not build ad-hoc positioned tooltip elements."
			},
			{
				"name": "overlay-templates-and-handles",
				"summary": "Overlay templates by unique id; named handle shorthands; preset variants; context.overlay.show/hide; findClosestHxOverlayInstance only inside overlay content; alert no backdrop/Escape; toasts warn/error defaults; alert.question yes required/no optional."
			},
			{
				"name": "format-inputs-and-datetime",
				"summary": "input.number/integer/datetime(pattern, options); datetime/date/time display defaults @d/ymd :hns, @d/ymd, @d:hns; model values must match valueFormat and date/time-only models need explicit valueFormat (picker defaults to datetimeValueFormat; @d:hns degrades to HxFormatInput and drops picker rest props); datetime factory owns valueFormat/defaultValue/charPlaceholderOnEmpty."
			},
			{
				"name": "callout-kind-factories",
				"summary": "callout.info/success/question/warn/error factories; callout({kind: icon(...), message}) for custom icon/kind."
			},
			{
				"name": "tables-with-criteria",
				"summary": "Bind $field to row array; cell content nodes get row model; renderPrepare client-side / onCriteriaChanged server-side; pagination nested config; toolbar/footer keys page-level props."
			},
			{
				"name": "dynamic-option-controls",
				"summary": "select/m-select/m-checkbox/m-radio/options-label share options model: static array or sync/async function; optionsDependsOn reload; onOptionsChange 'none'/'clear'/mapper; option labels accept page content but prefer plain strings.",
				"rules": [
					"options may be a static array or a sync/async function (model, context) => options | Promise<options>; the provider receives the model and HxContext, not a search string, and select/mSelect filtering stays client-side over loaded option labels.",
					"optionsDependsOn lists model path(s); when a dependent path changes the provider runs again and the options reload. The first load does not run onOptionsChange. On a dependent reload: 'none' keeps the bound value; 'clear' sets the bound value to null whenever it is non-null (even if the value still exists in the new options) and is the default for select/mSelect/mCheckbox/mRadio; a mapper returns the new option/value or undefined to clear; optionsLabel has no clear default (omit it to preserve the value).",
					"Option shape is {value, label, selectedLabel?, $visible?, $disabled?}; there is no disabled field and no search argument in the provider. Option labels/selectedLabel accept page content but prefer plain strings/~i18n keys because they render through HxLabel."
				]
			},
			{
				"name": "layout-composition",
				"summary": "Use flex/grid cell placement props, box, panel, tabs, buttonBar/compact, basic semantic elements and icon presets instead of raw HTML wrappers."
			},
			{
				"name": "known-nuances",
				"summary": "Special component implementation details.",
				"rules": [
					"$hx-icon only honors data-hx-* attributes in $attrs.",
					"HxUpload accepts $check/$checkMsg but not $checkBox.",
					"$hx-table composes with-check through HxWithCheckWithSupplyOn because no pre-built HxWithCheckTable export exists.",
					"HxTable minWidth/maxWidth fields are in types but not applied by layout; HxFormatInput has no range validation; HxDateTimePicker popup width is independent from trigger."
				]
			},
			{
				"name": "native-dom-groups-and-events",
				"summary": "$attrs/$style/$events keep DOM concerns apart; handlers receive (event, model, context); avoid className hooks; use hxc() for HX components without page constructor and rc() only for non-HX React components/tags.",
				"rules": [
					"$events handler model argument is resolved model: container inherited model normally, row object inside table cells, model passed to overlay.show inside overlay content.",
					"Writing model in event handler does not auto-re-render all components; use monitor objects or ancestor $change repaint."
				]
			},
			{
				"name": "realistic-showcase-stories",
				"summary": "Combine ERO model, page layout, validation/labels/tooltips, reactive state, dynamic options, tables/tabs, overlays via named handles and context.overlay.show, and toast feedback; avoid custom React controls duplicating HX features."
			},
			{
				"name": "page-initializer-and-states",
				"summary": "renderPage/renderRoot PageInitOptions: authorize, params, model, ReadyPage, ErrorPage with reload, custom Page; invalid pages return a <pre> error element.",
				"rules": [
					"authorize, params and model run in order; model receives (params, auth) and its result is attached as the root $model before rendering; changing the page prop (or changing the initializer callback identities) re-runs initialization.",
					"ReadyPage renders {page} while pending; ErrorPage renders {page, error, reload} on failure and reload() resets to ready and retries; when ReadyPage/ErrorPage are omitted the pending/error phase renders nothing, so always supply them for user-visible loading/error states.",
					"Invalid trees return a <pre> element with numbered Path=..., Message=... lines instead of throwing; validation runs before initialization, so pages binding $field need a placeholder root $model or validation disabled.",
					"Custom Page wrapper receives {page, options} where options omits Page; default PageWithHxRoot wraps in HxRoot and PageWithoutHxRoot renders without it."
				]
			},
			{
				"name": "form-submit-and-check-dispatch",
				"summary": "Validate on submit with context.checks.check, $check.scopes, async {hasError, errors} callback, warn handling, fail-closed budget and alwaysKeepMessageDOM.",
				"rules": [
					"$check is a single DynamicCheck {on?, handle, scopes?}; handle returns undefined (pass), string (error) or {level:'warn'|'error', message}. Omit on to follow the node $field; list all dependent paths in on for cross-field rules.",
					"Call context.checks.check(callback, {scopes?, autofocus?, ignoreWarn?}) from Save/Submit handlers; it runs all registered matching rules and updates messages. Callback is async and receives {hasError, errors?} after rules run and messages render.",
					"Normal results: {hasError:false} when all pass; {hasError:true, errors} when any rule returned a message (warn counts as error). Fail-closed: a throwing rule or one exceeding invokeTimeout (default 100ms, minimum 100, configHxWithCheckContext) yields {hasError:true, errors:[]} — treat as evaluation failure and do not submit.",
					"scopes: a rule with scopes runs only when the dispatch names one of them; a rule with HxAnyCheckScope or no scopes runs on every dispatch; a dispatch without scopes (or with HxAnyCheckScope) runs every rule. Value changes ignore scopes. Manual check event has pathToParent HxManualCheckField.",
					"autofocus/ignoreWarn defaults come from configHxWithCheckContext (autoFocusFirst true, ignoreWarn false). Set alwaysKeepMessageDOM:true on form fields so messages do not shift layout."
				]
			},
			{
				"name": "event-handler-context-api",
				"summary": "Third handler argument is HxContext; use its overlay/checks/forceUpdate/language/theme/tooltip/hierarchy members instead of React hooks in page handlers.",
				"rules": [
					"Event handlers and $check handles receive (event, model, context) where context is HxContext; the model is resolved per node (inherited container model, table row object, or overlay.show model) and writes do not repaint all components (use monitors or $change).",
					"context.overlay: show(id, model, callback?) receives the native instance handle in callback; hide(instanceHandle, callback) reports accepted boolean (false when still mounting); onShow/offShow/onHide/offHide exist. Use findClosestHxOverlayInstance(context) only inside overlay content.",
					"context.checks.check(callback, options?) dispatches manual validation rules (see form-submit-and-check-dispatch).",
					"context.forceUpdate() re-renders only the calling component subtree, never parents or siblings; use ancestor $change for wider repaint.",
					"context.language: switchTo(code), current(), get(key), on(listener)/off(listener), initialize() (same methods as HxLanguageContext). context.theme: switchTo(code), light(), dark(), system(), clear(), current(), currentForDOM(), initialize() (same as HxThemeContext).",
					"context.tooltip: show({targetEl, props}, callback) and hide(handle) for custom DOM targets; prefer $tooltip on nodes. context.hierarchy supports hierarchy walks/findClosest* helpers; do not call hooks or rely on React state inside page handlers."
				]
			},
			{
				"name": "format-input-pattern-kits",
				"summary": "input.number/integer/datetime pattern grammar (@n, @i, @d), validations and syntax rules; invalid patterns downgrade to HxInput.",
				"rules": [
					"@n grammar: @n[u][g][d{N}][f{N}[x]][e] in that order; bare @n is valid. u = unsigned (no leading minus), g = grouping, dN = max integer digits (d0 means integer part must be 0), fN = max fraction digits, x = pad model display to at least N fraction digits (extra model fraction preserved; typed input still capped at N), e = force en separators. Grouping/decimal separators follow current language; number formatting truncates rather than rounds; d/f limits are edit guards only.",
					"@i grammar: @i[l{low}][u{upper}][z]; at least one bound (l or u) is required or bare @i downgrades. l{low} defaults to 0, or -Infinity when u is negative; u omitted = unbounded; a negative upper alone means unbounded below; z zero-pads to digit width of upper and is ignored when min < 0 or max is unbounded. Bounds compare as strings (values beyond MAX_SAFE_INTEGER stay strings in model); sign becomes typable when min < 0.",
					"@d grammar: @d with date parts y/m/d and time parts h/n/s plus separators / - : and a space between date and time (e.g. @d/ymd, @d-mdy, @d/ymd :hns, @d:hns, @dymd, @dhns, @d:h, @d:hn, @d:ns). While editing, . is accepted for / - : and T for space. Date parts must be contiguous; time parts contiguous in h<n<s order and s requires n; a separator needs at least two parts in its group; h with any date part requires d; minute/second without hour forbids date parts; space requires both groups. Violations log an error and downgrade to HxInput.",
					"Datetime options: valueFormat (default y/m/dTh:n:s) controls model string; toModel emits full valueFormat with missing parts from defaultValue or 0; charPlaceholderOnEmpty shows underscore placeholders; there is no range validation (2024/13/40 accepted) and no arrow-key step controls. valueFormat/defaultValue/charPlaceholderOnEmpty are rejected on number/integer patterns.",
					"Invalid or unrecognized patterns silently downgrade to plain HxInput and log console error. Exported constants: HxFormatDefaultDatePattern, HxFormatDefaultTimePattern, HxFormatDefaultDateTimePattern."
				]
			},
			{
				"name": "date-time-calendars-and-providers",
				"summary": "calendarLocale selects Gregorian or provider calendars; enable corresponding Date*Utils providers or picker falls back to Gregorian; fixed range and interaction rules.",
				"rules": [
					"calendarLocale mapping: gregory/default = Gregorian; ja-JP = Japanese Imperial (era-based Reiwa/Heisei/Showa etc.); zh-TW = Minguo (ROC); th = Buddhist; zh-CN/zh/zh-Hans = Chinese; ko-KR/ko = Korean locale resolves to Gregorian; ar-EG = Coptic (Anno Martyrum); am-ET/ti-ET = Ethiopic; he-IL = Hebrew; ar-DZ/ar-MA/ar-TN = Islamic tabular; ar-AE/ar-BH/ar-IQ/ar-KW/ar-LB/ar-QA/ar-SY = Islamic civil; ar-OM/ar-SA/ar-SD/ar-YE = Islamic Umalqura; fa-IR = Persian; hi-IN = Indian (Saka).",
					"Each non-Gregorian calendar provider must be enabled first via its Date*Utils.enable() (disabling removes the mapping); otherwise the picker falls back to Gregorian. Locale week start/weekday/date order follows ICU data for Gregorian locales (e.g. en-US Sunday, en-GB Monday).",
					"Date input keeps numeric Gregorian y/m/d for @d patterns; era text appears in popup header/formatted output; use a displayFormat function if input must show era. Fixed Gregorian bounds 0001-01-01..9999-12-31 apply across all calendars; boundary nav buttons disabled; no year 0; Japanese/Minguo/Buddhist lower bound starts at 01/03 due Julian-to-Gregorian drift.",
					"Value sync: default valueSyncMode keeps popup edits as draft (with time parts only OK commits; date-only day click commits immediately); immediate syncs every edit and hides OK. Clear empties model and closes. Time rows use integer inputs for h/n/s plus Start/Noon/End shortcuts; shortcuts fill only present fields; typing second digit auto-advances; out-of-range digits rejected; emptied field shows 00 on blur.",
					"Keyboard: Enter/Space open when enabled; arrow keys move grid highlight; Enter/Space select; Escape closes and restores focus; Delete/Backspace on trigger clears; Tab/Shift+Tab moves through header/grid/time/footer; focus stays on popup with visual cell highlight."
				]
			}
		]
	},
	{
		"name": "runtime",
		"title": "Runtime entry points, validation and configuration switches",
		"summary": "Package setup, validatePage/renderRoot/renderPage, validation error shapes and the dev-on/prod-off validation and AI guidance switches.",
		"entries": [
			{
				"name": "package-exports-and-setup",
				"summary": "Stylesheet import, package entry points, renderRoot vs renderPage and the exported HxPageRuntime class.",
				"rules": [
					"Import the HX stylesheet once in the app entry: import '@hxbl/components/hx-components.css'. @hxbl/page renders HX components but does not bundle their CSS.",
					"Package root (@hxbl/page) exports constructors (page, flex, grid, ..., hxc, rc), ICON_NAMES, runtime functions renderRoot/renderPage/validatePage/configHxPageValidation/configHxPageAiGuidance, HxPageRuntime and node/option types (PageContentNode, PageInitOptions, ReadyPageProps, ErrorPageProps, PageAuthorization, PageParameters, ...).",
					"renderRoot(node, initializer?) validates the tree and wraps the result in HxRoot (theme/language providers) so it can be mounted directly. renderPage(node, initializer?) validates and renders without HxRoot for apps that already provide one (for example inside an app shell or docs demos).",
					"A page root is an outermost $hx-flex or $hx-grid node; page.flex/page.grid add the data-hx-page marker. Constructors only build plain data and register node types on load.",
					"HxPageRuntime is the exported class behind the runtime functions: static validatePage/renderPage/renderRoot/renderContent/renderNode/configHxPageValidation/configHxPageAiGuidance, register(type, render, validate) for custom nodes, node factory helpers (buildContentNode(type, options, moreOptions?, $children?), isContentNode, isReactNode, isChildrenNodes, isNodeOptions) and shared helpers (resolveAttrs, resolveDomAttrs, buildDomGroup, buildReactProps, renderTooltip, validateDomGroup, validateTooltip, validateContentValue, validateChildren, ...). Standard pages do not call it directly; it is public for advanced integrations and custom node work.",
					"HxRoot (used by renderRoot) wraps the page in HxRootProvider, which nests theme, language, hierarchy, with-check, tooltip and overlay providers plus the DOM root/global reset. renderPage does not add HxRoot, so the host app must provide HxRoot for themes, language packs, validation providers, tooltips and overlays to work; tests and Storybook stories rendering via renderPage need that wrapper when they exercise those features."
				],
				"examples": [
					"import '@hxbl/components/hx-components.css';\nimport {page, button, renderRoot} from '@hxbl/page';\nconst element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));"
				]
			},
			{
				"name": "validatePage-and-error-shape",
				"summary": "validatePage(node) returns a collector whose result() gives {valid, errors}; renderPage/renderRoot return a <pre> error element for invalid trees.",
				"rules": [
					"validatePage(node) never throws for invalid trees; call .result() to get {valid: boolean, errors: Array<{path: string, message: string}>}. errors is empty when valid is true. Destructuring validatePage(node) directly as {valid, errors} is wrong — the collector has error(path, message) and result() methods.",
					"Root path is the root $nodeType (or 'root' when the root is not an object); children are addressed as parent[index] > $hx-child; field paths use parent.field or parent > $tooltip > $hx-child; a child missing $nodeType reports the node path itself with 'Node.$nodeType must be a non-empty string.'",
					"Validation checks node shape and $nodeType registration (unknown types report Unknown node type \"...\"), required fields, types, enum/literal values, content values (non-empty strings, page nodes, React nodes, arrays), reactive props and monitors, $change rules, $check rules, tooltips, DOM groups, with-label/with-check fields, model binding ($model required unless propagated; $field required on single-field form nodes) and unique overlay template ids across the tree.",
					"renderPage/renderRoot validate before initialization and, when invalid, return a <pre> element listing numbered '1. Path=..., Message=...' lines instead of throwing. Because validation runs before initialization, a page whose descendants bind $field needs a placeholder root $model (for example ERO.reactive({})) or disabled validation.",
					"Invalid tree (plain data or constructor output) may be passed to validatePage; unknown node types are reported by validation, while rendering an unvalidated unknown node through HxPageRuntime.renderNode throws Unknown node type \"...\"."
				],
				"examples": [
					"const {valid, errors} = validatePage({$nodeType: '$hx-flex', direction: 'dir-y', $children: [{$nodeType: '$hx-button'}]}).result();\n// valid === false\n// errors[0].path === '$hx-flex[0] > $hx-button'"
				]
			},
			{
				"name": "validation-and-guidance-switches",
				"summary": "Page validation and the [hx-page] AI guidance console message are dev-on/prod-off by default and can be overridden at runtime.",
				"rules": [
					"Environment default: enabled outside production, disabled when NODE_ENV=production or import.meta.env.PROD/MODE=production. In production validatePage returns {valid: true, errors: []} without walking the tree, and renderPage/renderRoot render directly without validation.",
					"Override with configHxPageValidation({enabled: true | false}) and configHxPageAiGuidance({enabled: true | false}); enabled: undefined restores the environment default. The same methods exist on HxPageRuntime.",
					"Every validatePage/renderPage/renderRoot call logs a [hx-page] AI guidance console.info message pointing to @hxbl/page/ai/vocabulary.json and AGENTS.md unless disabled, regardless of whether validation succeeds or fails; it is independent of the validation switch.",
					"Use the switches in tests or hosts to silence console guidance or force validation in production builds; do not rely on validation to catch malformed trees in production unless validation is explicitly re-enabled."
				],
				"examples": [
					"configHxPageValidation({enabled: true}); // force validation in production\nconfigHxPageAiGuidance({enabled: false}); // silence console guidance\nconfigHxPageValidation({enabled: undefined}); // restore env default"
				]
			}
		]
	},
	{
		"name": "type-shapes",
		"title": "Exact shapes for referenced value types",
		"summary": "Concrete object/function structures for type names used in node fields so the JSON is self-contained: table cells/criteria, options, upload, pagination, checks, dates, format patterns and the design JSON.",
		"entries": [
			{
				"name": "table-cells-and-criteria",
				"summary": "Header/body cell objects, nested/group rows, sort/filter columns, footer options, pagination criteria and callbacks.",
				"rules": [
					"Header cell: {title?, width?, minWidth?, maxWidth?, indent? (HxPadding), row?, col?, rows?, cols?} (all 1-based; merged cells use row/col/rows/cols; headers must form a complete matrix; width number = px, minmax/calc/fit-content/fr/auto strings as-is, other string = minmax(width, auto); minWidth/maxWidth are not applied).",
					"Body cell: {content?, indent?, row?, col?, rows?, cols?}; nested cell: {nested: true, content?}; group full-line cell: {fullLine: true, content?, row?}; group cell array: [cell | fullLineCell, ...]; columns array: [bodyCell, ...bodyCells] or [bodyCells..., {nested:true,...}]; columns function (tableModel, rows, row, rowIndex) => entries with optional trailing {nested:true} and/or group-cell array. Only one nested cell per row, at the end before optional group array.",
					"Pagination node reads its state from the bound model at $field (or the $model root when $field is absent): the value is {pageNumber, pageSize?, totalPages?, totalItems?} and is mutated back on changes; pageNumber/pageSize/totalPages/totalItems are NOT node props. Node props: allowedPageSizes?: [number, ...number[]] (default [20]), showPageSize?, loading?: 'none'|'start'|'end', read?, write?, onPageNumberChange?, onPageSizeChange?, onPageChanged?, key content fields; table.pagination takes the same options plus keepPageNumberWhenSizeChange? (client-side only), nested $model/$field defaulting to the table model, and no onPage* callbacks (the table dispatches onCriteriaChanged instead).",
					"Footer buttons: {addInlineRow?: boolean | (() => rowObject), removeSelectedRows?: boolean, removeRenderedRows?: boolean, removeAllRows?: boolean, custom?: PageContentOrReactNode, addInlineRowKey?, removeSelectedRowsKey?, removeRenderedRowsKey?, removeAllRowsKey?}. Sort column: {key: string, text: page content, defaultMethod?: 'asc'|'desc'}. Filter column: {key: string, text: page content, type: 'words'|'select'|'m-select'|'range', options?: HxSelectOptions (required for select/m-select else downgrades to words), defaultMethod?: 'match'|'not-match'|'between'|'not-between' (default between for range, match otherwise), defaultValue?}.",
					"Criteria passed to onCriteriaChanged: {type: 'props-change'|'page-size-change'|'page-number-change'|'sort-change'|'filter-change'|'clear-sort-and-filter'|'fuzzy-change'|'refresh-data', pagination?: {pageNumber,pageSize,totalPages,totalItems}, sort?: [{key,method}], filter?: [{key,method?,value?}], fuzzy?: string|string[]|Array<string|string[]>}. onCriteriaChanged($model, criteria, context) returns Promise<void>: resolve accepts, reject rolls back (table writes rows/pagination back to model; fix pageNumber if it exceeds totalPages). renderPrepare receives the criteria without type (Omit<...,'type'>) and returns the full filtered/sorted row array (table then slices by pagination); first arg is the table bound model object, not rows. Fuzzy strings: 'a b,c' means a OR (b AND c)."
				]
			},
			{
				"name": "options-and-selects",
				"summary": "HxSelectOption, options source union and onOptionsChange semantics.",
				"rules": [
					"Option object: {value: any (required), label: ReactNode (required), selectedLabel?: ReactNode, $visible?: boolean|function|monitor, $disabled?: boolean|function|monitor}. No disabled/other fields; labels render through HxLabel (prefer plain strings/~keys).",
					"Options source: Array<Option> | ((model, context) => Array<Option>) | ((model, context) => Promise<Array<Option>>). Provider receives model and HxContext, not filter text; filtering is client-side over loaded labels. optionsDependsOn is a path string or string[].",
					"onOptionsChange: 'none' | 'clear' (default for select/mSelect/mCheckbox/mRadio; sets bound value to null on every dependent reload even if still present) | (options: Option[]) => Option | undefined (returns the option matching the bound value or undefined to clear). First load is skipped; optionsLabel has no clear default (omit to preserve value). optionsLabel matches values loosely (==), joins array values with ',' and renders optionNotFoundKey for unmatched single value."
				]
			},
			{
				"name": "upload-and-pagination-callbacks",
				"summary": "Upload file/uploading entry shapes and pagination callback signatures.",
				"rules": [
					"Upload model value is HxUploadFile[]: HxUploadFile {name: string (required), size?: number (bytes; MUST copy File.size or size limit is skipped), mimeType?: string}. Gallery bytes are optional {bytes?: Uint8Array}.",
					"upload(files, $model, context) returns Promise<HxUploadingFile[]>; each entry: {details: HxUploadFile & {bytes?}, upload: (callback: (percentage 0..100) => void) => Promise<HxUploadFile | errorString>, percentageSupport?: boolean (required for progress), abort?: AbortController}. Reserved error strings: 'over-max-size', 'not-acceptable', 'error' map to built-in i18n messages; any other non-empty string is a custom error; rejected per-file promise becomes 'error'. The upload prop promise itself should not reject (if it does, selection clears + fileReadErrorKey).",
					"download(file, $model, context): Promise<void>; preview(file, $model, context): Promise<Uint8Array | undefined>; thumbnail(file, $model, context): Promise<Uint8Array | undefined> (fallback to preview when omitted). read($model, $field, value, context) => HxUploadFile[]; write($model, $field, files, context) => void.",
					"Pagination read($model, value, context) => Partial<{pageSize,pageNumber,totalPages,totalItems}>; write($model, data, context) => void; onPageNumberChange/onPageChanged($model, data, context) => Promise<void>; onPageSizeChange($model, dataWithRequiredPageSize, context) => Promise<void>. Rejections from onPageNumberChange/onPageSizeChange roll back; onPageChanged rejection only logs. Callbacks may mutate totalPages/totalItems in the model to repaint."
				]
			},
			{
				"name": "checkbox-radio-datetime-and-format",
				"summary": "Value tuples, datetime formats/defaults, and format-input pattern objects.",
				"rules": [
					"checkbox/radio values: [checkedValue, uncheckedValue, predicate?] (2 or 3 items; predicate decides whether a model value counts as checked). Default [true, false]. checkbox/radio bind a single value; radio allowUnchecked lets clicking a checked radio clear to unchecked value. mRadio binds a single value with strict equality; mCheckbox binds an array with loose comparison and maxChecked.",
					"HxDateTimeValue = {year?, month?, day?, hour?, minute?, second?} (numbers). HxDateTimeDefaultValuesInStr grammar [y{N}][m{N}][d{N}][h{N}][n{N}][s{N}] (case-insensitive, e.g. 'y1980m1d1' or 'h23n59s59'). Value/display formats use y/m/d/h/n/s letters + literal separators; date 'y/m/d', time 'h:n:s', datetime 'y/m/d h:n:s' style (page defaults: datetime '@d/ymd :hns', date '@d/ymd', time '@d:hns'; picker valueFormat default y/m/dTh:n:s).",
					"Format-input pattern objects: number {type:'number', unsigned?, grouping?, maxIntegerDigits?, maxFractionDigits?, fixedFraction?, forceEn?}; integer {type:'integer', min?: number|bigint, max?: number|bigint, padZero?}; datetime {type:'datetime', year?, month?, day?, hour?, minute?, second?, groupSeparator?, dateSeparator?, timeSeparator?} (plus string forms @n.../@i.../@d... documented in format-input-pattern-kits).",
					"DynamicCheck ($check): {on?: string|string[], handle: (event, model, context) => undefined | string | {level:'warn'|'error', message: ReactNode}, scopes?: string|string[]}. Manual dispatch event on manual checks has pathToParent HxManualCheckField ('$$ManualCheckFakeField'); HxAnyCheckScope is '$$AnyCS'."
				]
			},
			{
				"name": "page-design-json",
				"summary": "Shape of the intermediate design JSON recommended before writing page DSL.",
				"rules": [
					"{page: {title: string, pageType: string (list/detail/form/dashboard), breadcrumbs: string[], summary?: string}, layout: {columns: number (3|4), panels: [{name, span, purpose?}], stickyFooter?: boolean}, model: object, fields?: [{name, label, type, required?, readonly?, options?: {source: 'static'|'api'|'function', values?: string[], note?}, validation?, note?}], table?: {enabled: boolean, columns?: [{name, label?, width?}], pagination?: {mode:'client'|'server', pageSize} | false, filter?, sort?, fuzzySearch?, addRow?: 'none'|'inline'|'dialog', rowActions?: string[], bulkSelection?, note?}, actions?: [{label, kind:'primary'|'secondary'|'danger', placement:'header'|'sticky-footer'|'table-footer'|'row'|'dialog-footer', note?}], states?: {loading?, empty?, error?}, assumptions?: string[]}.",
					"Design JSON is an intermediate artifact, not page DSL: derive ERO.reactive(design.model), $model/$field paths, grid/panel spans, table props and action buttons from it; keep it updated with the DSL when the user changes requirements."
				]
			}
		]
	},
	{
		"name": "host-apis",
		"title": "Host React APIs, providers, settings, hooks and utilities",
		"summary": "The non-page-DSL capabilities exported by @hxbl/components: HxRoot/providers, HxSettings/configHx*, React hooks, event-driven contexts, formatting/date/utility APIs and table selection contexts. Use these when building the host shell, custom components, custom page nodes or React content inside rc/hxc.",
		"entries": [
			{
				"name": "root-and-provider-stack",
				"summary": "HxRoot props, the providers it nests, and the contexts available to host React components.",
				"rules": [
					"HxRoot (exported) accepts {$handle?, resetHtmlStyles?, resetBodyStyles?, children}. $handle is a unique root id (auto-generated 'root...' when omitted) exposed as data-hx-root-handle; reset flags default true and toggle data-hx-reset-styles on html/body. renderRoot wraps pages in HxRoot; renderPage does not.",
					"HxRoot nests in order: theme provider -> global reset -> language provider -> hierarchy provider -> with-check provider -> tooltip provider -> overlay provider -> root DOM element. Do not duplicate these providers inside a page rendered with renderRoot; when using renderPage or raw React components outside HxRoot, wrap the tree with HxRoot (or the matching providers).",
					"Context objects/hooks for host React code: useHxContext() (returns {theme, language, checks, tooltip, overlay, hierarchy, forceUpdate}), useHxTheme(), useHxLanguage(), useHxWithCheck(), useHxTooltip(), useHxOverlay(), useHxOverlayTemplate(), useHxOverlayInstance(), useHxHierarchy(), useHxHierarchyBound(ref); findClosestHxOverlayInstance(context) resolves the nearest overlay inside overlay content. Static facades HxThemeContext and HxLanguageContext work outside React for theme/language switching; overlay operations inside React use useHxOverlay() / inside page handlers use context.overlay.",
					"HxDOMRoot renders div[data-hx-root][data-hx-theme][data-hx-language][data-hx-root-handle]; overlay/popup/toast/tooltip portals mount div[data-hx-portal-root] with the same theme/language so portal CSS selects them too.",
					"HxHierarchyProvider attaches component context chains (HxRootContext, HxPanelContext, HxTabsContext, HxTabHeaderContext, HxTabBodyContext, HxOverlayInstanceContext, HxTableContext, HxTableBodyContext, HxTableBodyRowContext, HxTableBodyCellContext and custom contexts) mirrored from the React tree; portal content resolves declaration-site ancestors. DOM-bound contexts carry data-hx-hierarchy-context; from DOM use closestComponentContextOf(el, 'HxPanelContext'), componentContexts(el), componentContextsAndNames(el)."
				]
			},
			{
				"name": "settings-and-config",
				"summary": "HxSettings fluent/setup API and configHx* groups; which defaults are render-time vs root-initialization-time.",
				"rules": [
					"HxSettings (exported from @hxbl/components) has fluent methods HxSettings.<group>(settings) returning HxSettings, and HxSettings.setup({<group>: settings, ...}) dispatching each non-null group to the matching configHx* function. Groups: root, label, badge, input, formatInput, textarea, checkbox, mCheckbox, radio, mRadio, select, mSelect, optionsLabel, datetimePicker, upload, button, actions, separator, callout, box, flex, grid, panel, buttonBar, tabs, table, pagination, overlay, tooltip, withCheck, withPopup, withCheckContext. configHxWithPopup controls popup zIndex/gapToEdge/showAnimationTime/closeAnimationTime; configHxWithCheckContext controls check dispatch defaults.",
					"Each component module also exports its configHx<Name>(settings) directly (configHxButton, configHxFlex, configHxGrid, configHxTable, configHxOverlay, configHxDateTimePicker, configHxWithCheck, configHxWithPopup, configHxTooltip, configHxWithCheckContext, ...). Component-level defaults are read at render time, so calling configHx* later affects subsequent renders; explicit node props always win.",
					"configHxRoot(settings) covers only app-level defaults: resetHtmlStyles, resetBodyStyles, themeCode, languageCode, datetimeValueFormat, dateValueFormat, timeValueFormat. root defaults are captured when HxRoot/HxLanguageProvider/HxThemeProvider initialize (and HX-LANGUAGE/HX-THEME localStorage takes precedence for language/theme), so call configHxRoot before mounting HxRoot; changing it later does not update an initialized root. Constants exported: HxDefaultLanguageCode='en', HxDefaultThemeCode='light', HxModelDateFormat='y/m/d', HxModelTimeFormat='h:n:s', HxModelDateTimeFormat='y/m/dTh:n:s'.",
					"Generated node field metadata carries default/defaultConfig per field: scan the host app for both configHx* and HxSettings calls (and HxSettings.setup) to know effective defaults and omit props equal to them. Component configHx* functions generally ignore empty strings and trim string values; number/boolean settings use nullish coalescing.",
					"Use slots/tokens for visual overrides on a page/subtree, configHx*/HxSettings for project-wide component defaults, configHxRoot only for root language/theme/reset/value-format defaults, and configHxWithCheckContext for check dispatch defaults (autoFocusFirst, ignoreWarn, invokeTimeout)."
				]
			},
			{
				"name": "react-hooks",
				"summary": "Exported React hooks for building custom components, triggers, popups, select options, tables, tabs, panels and input bindings.",
				"rules": [
					"Core/context hooks: useHxContext, useHxTheme, useHxLanguage, useHxWithCheck, useHxTooltip, useHxOverlay, useHxOverlayTemplate, useHxOverlayInstance, useHxHierarchy, useHxHierarchyBound.",
					"Utility hooks: useForceUpdate (re-render only the calling component), useDualRef, useDelayedFunc(defaultTimeout=100), useFuncResultRef, usePropsToDomExpose, useDataMonitor (handles $visible/$disabled/$readonly/$change), useCheckMonitor, computeMonitorPaths.",
					"Component-family hooks: usePopupVisibleRef + useHxPopup (popup trigger/outside-click/scroll handling and popup content control), useSelectOptions + useHxSelectOptions (option loading/subscription; useSelectOptions returns {options, loaded} ref), useHxInputValueChangeAndCommit + useHxInputCompositionHandlers (input controlled-text/IME core), useHxPanel, useHxTabs, useHxTabHeader, useHxTabBody, findClosestHxTabs/findClosestHxTabBody, useHxTable, useHxTableBody, useHxTableBodyRow, useHxTableBodyCell.",
					"Not exported from the package barrel (internal): useHxUpload, useAcceptCheck, HxDatePicker internal focus/state hooks, useHxPopupInternalContext, HxOverlayInternalContext. Do not import internal modules by path; build custom behavior on the exported hooks/context components.",
					"Rules of thumb: call hooks only inside React components (rc content or custom page node renderers), never inside page DSL event handler code (use the third handler argument context instead). useForceUpdate re-renders only the calling component; context.forceUpdate does the same for page handlers. useDataMonitor subscribes monitors and must receive stable $model/$field/$visible/$disabled/$readonly/$change props."
				]
			},
			{
				"name": "utilities-and-contexts",
				"summary": "Exported utility classes/functions for DOM events, data/attrs, pagination, uploads, icons, formatting, numbers/strings/files, and event-driven component contexts.",
				"rules": [
					"DOM/repeated-event: DOMUtils.getAvoidEventsMultipleTrigger() / setAvoidEventsMultipleTrigger(map) configures guarded tag->event lists (default {button:['click']}); DOMUtils.testAvoidEventsMultipleTrigger(event, mark?) exposes the guard for custom handlers; HxConsole supports custom delegates.",
					"Data/attrs: HxDataUtils.resolveChildModel($model, $field) (silently materializes {} for null/undefined object slots, never arrays), HxDataPropToAttrValueComputer (per-component prop->data-hx-* registry), HxDataAttributesUtils, HxCommonDataPropToAttrValueComputerKey='HxCommon'.",
					"Content/pagination/upload: buildContent(items) builds action content arrays ({label, onClick}, {type:'separator'}, disabled etc.); readPaginationData({$model,$field,allowedPageSizes,read}, context) and writePaginationData are pagination helpers; parseFileName, mapError, isImage (JPEG/PNG/GIF/WEBP/BMP/APNG/AVIF magic-byte detection), toImageSrc, releaseImage; computeAccept(normalizes accept string -> comma string or undefined).",
					"Formatting/text/date: HxFmt (= HxFormatSettings) format/install/uninstall; StringUtils, StringChange, NumberUtils, FileUtils.sizeToStr, AnyUtils, DeviceCheck, BodyScrollLock; I18NUtils.isI18NKey/addI18NPrefix/delI18NPrefix; computeSvgIconDefaults (15x15, viewBox '0 0 15 15', fill none, xmlns, data-hx-svg-icon, maps marginT/R/B/L -> data-hx-margin-t/r/b/l).",
					"Format pattern kits: HxFormatInputNumberPatternKit, HxFormatInputIntegerPatternKit, HxFormatInputDateTimePatternKit and HxFormatInputPatternKitsInner registry (@n/@i/@d); the abstract base class is not exported, so custom kits register through HxFormatInputPatternKitsInner.register(builder). Unrecognized patterns downgrade to HxInput and log a console error.",
					"Event-driven contexts (re-exported where noted): HxPanelProvider/useHxPanel (checkCollapsed/collapse/expand), HxTabHeaderProvider, HxTabBodyProvider, HxTabsProvider/useHxTabs (getActiveMarkAndIndex, checkActive, checkActiveable, active, doActive, activeChanged), HxSelectOptionsProvider/useHxSelectOptions (askOptions/optionsLoad/optionsChange/valueChange), HxOverlayInternalContextProvider (hide/hideComplete; internal), HxUploadProvider (internal). Each method has on/off listener counterparts; these are event channels, not React state stores."
				]
			},
			{
				"name": "calendar-provider-plugin-api",
				"summary": "Locale calendar provider classes, custom calendar/move provider registration, UTCDate formatting and week info.",
				"rules": [
					"Provider classes (exported): DateBuddhistUtils, DateChineseUtils, DateCopticUtils, DateEthiopicUtils, DateHebrewUtils, DateIndianUtils, DateIslamicUtils, DateIslamicCivilUtils, DateIslamicUmalquraUtils, DateJapaneseUtils, DateKoreanUtils, DateMinguoUtils, DatePersianUtils. Each exposes enable()/disable(); call enable() before rendering to map locales to non-Gregorian calendars (otherwise picker falls back to Gregorian).",
					"Locale map when enabled: ja/ja-JP -> japanese; zh-TW/zh-Hant-TW -> roc (Minguo); th/th-TH -> buddhist; zh/zh-Hans (not zh-TW) -> chinese; ko/ko-KR -> Gregorian via Korean plugin; ar-EG -> coptic; am-ET/ti-ET -> ethiopic; he/he-IL -> hebrew; hi/hi-IN/en-IN -> indian; fa-AF/fa-IR/ckb-IR/lrc/lrc-IR/mzn/mzn-IR/ps-AF and uz-Arab/uz-Arab-AF -> persian; ar-DZ/ar-MA/ar-TN -> islamic; ar-AE/ar-BH/ar-IQ/ar-KW/ar-LB/ar-QA/ar-SY -> islamic-civil; ar-OM/ar-SA/ar-SD/ar-YE -> islamic-umalqura. Bare fa/ps are not accepted by the Persian plugin; bare ko resolves Gregorian.",
					"Custom calendars: implement DateLocaleNotGregorianProvider (accept(lang), calendar(), supportedLanguages(), optional eraAs/yearAs/yearHeaderLabel/monthHeaderLabel/eraOfDays/monthsOfYear/yearsAround) and register with DateLocaleFormatUtils.enableNotGregorianLocaleProvider(plugin) / disableNotGregorianLocaleProvider(plugin). For navigation implement DateMoveNotGregorianProvider (accept, moveYear, moveMonth, boundary hooks isPreviousYearAllowed/isNextYearAllowed/isPreviousMonthAllowed/isNextMonthAllowed) and register with DateMoveUtils.enableNotGregorianMoveProvider(plugin).",
					"DateLocaleFormatUtils formats parts with Intl.DateTimeFormat.formatToParts() using UTCDate (timezone-free wrapper: UTCDate.of(y, m0, d), etc.): formatYear(date, lang, gregorianDigits), formatMonth, formatDay, formatWeekday, formatEra; getWeekInfo(lang) -> {weekends, firstDayOfWeek} from CLDR (en-US weekends sat/sun first sun; ar-SA fri/sat first sat). HxDateTimeFormatCalendar supports all 18 ECMA-402 calendar values plus custom plugin calendars.",
					"Date utilities exported for host code: UTCDate, DateParseUtils, DateUtils, DateLocaleFormatUtils, DateLocaleUtils, DateLocaleGregorianProvider, DateLocaleNotGregorianHelper, DateLocaleGregorianAndJulianHelper, DateMoveUtils, DateMoveGregorianProvider, DateLocaleCopticAndEthiopicHelper and the per-calendar Date*Utils classes. Date picker/format utilities use UTCDate and preserve literal y/m/d h:n:s components regardless of host timezone."
				]
			},
			{
				"name": "table-contexts-and-selection-components",
				"summary": "Table React contexts, hooks and predefined selection components usable inside table cells/headers via rc or custom React content.",
				"rules": [
					"Table React context hooks: useHxTable (rows, add/remove rows, criteria, remove queue, selection listeners), useHxTableBody, useHxTableBodyRow (rowData(), selectToRemoveQueue(selected), isSelectedOfRemoveQueue(callback), remove()), useHxTableBodyCell. Providers expose event-driven listeners (onAddRows/offAddRows, onSelectToRemoveQueue/off..., askSelectedOfRemoveQueue, askRenderedRows, etc.).",
					"Predefined selection components: HxTableRowSelectToRemoveQueue (row checkbox toggles remove-queue membership), HxTableHeaderSelectToRemoveQueue (header select-all for rendered rows), HxTableRowSelectToCategory({name}), HxTableHeaderSelectToCategory({name}). These are plain React context components — in page DSL place them with rc(...) inside columns[].content / headers[].title (e.g. rc(HxTableRowSelectToRemoveQueue)), not hxc.",
					"Page DSL built-in table removal (buttons.removeSelectedRows) reads the remove queue populated by those components; acrossPagesRemoveQueue controls whether selections survive paging. For custom row operations use nested cells/group rows or a model-bound checkbox column and page event handlers; avoid directly mutating table-internal queue state from DOM code."
				]
			},
			{
				"name": "component-hocs-and-raw-components",
				"summary": "Reusable HOCs and raw semantic components exported alongside the page constructors: HxWithCheck/HxWithCheckWithSupplyOn, HxWithLabel, HxInputBox, HxPopupProvider, HxFragment/PenetrableBasic and semantic tags.",
				"rules": [
					"HxWithCheck(C) wraps a reactive component with validation using per-instance $supplyOn; HxWithCheckWithSupplyOn(C, {$supplyOn}) supplies the monitor path at creation time (the pre-built HxWithCheck* components use HxWithCheckWithSingleFieldOptions). Wrapper props: $check, alwaysKeepMessageDOM, $domCheckBox, $domCheckMsg; it supplies $supplyOn from $field for single-field components and resolves $visible/$disabled/$readonly.",
					"HxWithLabel(C) wraps any reactive component with a label row; props $label, $labelTooltip, $domLabelBox; layout placement props are consumed by the wrapper. Create wrapped components once at module scope (not inside render) to keep identity stable. HxInputBox is the shared input box used by input/format-input (prefix/placeholder/suffix, $box DOM groups).",
					"HxPopupProvider is the public popup entry ({trigger, children, sameWidthAtMinimum, zIndex?, gapToEdge?, steady?}); HxPopup itself is internal. Use usePopupVisibleRef for trigger outside-click/scroll/resize handling and useHxPopup inside content for hide/relayout/on/off/emit. HxPopupProvider is what select/actions/date-time use internally.",
					"PenetrableBasic(tag) returns a ref-forwarding component forwarding extra DOM props and propagating optional $model to HX children; predefined exports HxMain/HxHeader/HxFooter/HxNav/HxAside/HxSection/HxArticle/HxBlockquote/HxDiv/HxSpan/HxH1-HxH6/HxP/HxPre/HxCode/HxUl/HxOl/HxLi/HxDl/HxDd/HxDt/HxFragment. They interpret only $model (and ref); HxCommonProps such as paddingX are NOT interpreted — use style/className. HxFragment adds no DOM and requires $model; model propagation reaches HX children only.",
					"Internal/not exported from barrel: HxPopup, tree (unimplemented), HxDateTimePicker internal state hooks, useHxUpload/useAcceptCheck, overlay/popup internal contexts; do not import internal paths."
				]
			}

		]
	},
	{
		"name": "skills",
		"title": "Detailed skill rules and content-slot exceptions",
		"summary": "Condensed rules backing the pattern names; patterns are the primary machine-readable skill entries.",
		"entries": [
			{
				"name": "grid-layout-containers-and-spans",
				"summary": "Only direct children of HxGrid are grid cells; panel body and default tab body are HxGrid; nested grids need their own span 12; basic() needs box wrapper.",
				"rules": [
					"Grid placement props: gridColumn, gridColumnSpan, gridRow, gridRowSpan, gridJustifySelf, gridAlignSelf (1-based; mapped to gCol/gCols/gRow/gRows/data-hx-grid-cell-*).",
					"Containers creating grid cells: grid/page.grid (columns 12/15/16), panel body (bodyColumns default 12), tab body when contentContainerType grid (default, 12 cols, gapX md).",
					"Containers not creating grid cells: box (block), flex (flex), table (internal CSS grid, cells use col/row/cols/rows, content gridColumnSpan no effect), basic (no HxCommonProps), overlays (portal templates, no HxCommonProps).",
					"Nested grid needs own gridColumnSpan:12 plus spans on its children; unspanned nested grid defaults span 3 and with 24px gaps 12 tracks can collapse to 0px.",
					"Other internal CSS grid components are component-managed and not configured via gridColumnSpan: Tabs root/body, Panel root, Table content/footer, Textarea wrapper, MCheckbox/MRadio lanes, DateTime popup grids, Upload rows."
				]
			},
			{
				"name": "text-props-vs-label-nodes",
				"summary": "Most text props are internally HxLabel-wrapped for i18n and adapted CSS; pass plain strings/~i18n keys there, reserve label(...) nodes for content slots, dynamic bindings and label options.",
				"rules": [
					"Pass plain strings/~i18n keys to: button.text; badge text (or use $field); panel title; tabs content[].header; callout/alert/toast message; pagination ofTotalPagesKey/perPageKey/totalItemsKey1/totalItemsKey2/totalCommaKey; optionsLabel optionsOnLoadKey/noOptionsKey/optionNotFoundKey and option label/selectedLabel; input/format-input/textarea placeholder; select/mSelect placeholderKey/filterPlaceholderKey/optionsOnLoadKey/noOptionsKey and option label/selectedLabel; datetime/date/time placeholderKey/startOfDayKey/noonOfDayKey/endOfDayKey/todayKey/clearKey/confirmKey; checkbox/radio text; mCheckbox/mRadio optionsOnLoadKey/noOptionsKey and option label; upload buttonUploadKey/galleryUploadKey/dndUploadKey/dndDescKey; table headers[].title, sortColumns[].text, filterColumns[].text, filterColumns[].options[].label, fuzzyPlaceholderKey, noDataKey, all sort/filter popup *Key props, buttons *Key props and nested pagination.*Key props; actions leading string; shared $label on with-label nodes/fields; $check returned message strings.",
					"Exceptions rendered directly without automatic HxLabel: table columns[].content and buttons.custom, tabs body, overlay children, actions.tailing/leading custom label, input prefix/suffix, rich tooltips. Use label(...)/page nodes there for styled/i18n text (raw string buttons.custom misaligns vertically).",
					"Use label(...) for: direct children of layout containers, dynamic model bindings label({$field, format}), label options/$attrs (e.g. input prefix/suffix embedded labels), and direct content slots.",
					"Double-label nesting symptoms: placeholder loses placeholder color/position, panel title grows taller (~55px), pagination stretches/misaligns, callout/upload/alert/toast gains spacing, active tab/disabled contrast breaks."
				]
			},
			{
				"name": "table-row-actions-and-footer-content",
				"summary": "Table cells have 32px min-height and no vertical padding; buttons/actions are 32px; add paddingT/paddingB xs; buttons.custom must be label/page node.",
				"rules": [
					"Put paddingT:'xs', paddingB:'xs' on actions/button node in a cell (or wrap in box with padding) to raise whole row to ~41px; use explicit paddingT/paddingB not paddingY.",
					"buttons.custom is direct content rendered in footer flex/grid cell; raw string is not HxLabel wrapped and sits high — use label('...') or page node for alignment.",
					"Table pagination keys are strings; custom text content slots ignore HxLabel."
				]
			},
			{
				"name": "tabs-header-plain-text",
				"summary": "HxTabs active/hover/disabled colors target direct child span[data-hx-label]; plain string headers required.",
				"rules": [
					"A header built with flex.horizontal([icon(...), label(...)]) puts label one level deeper and active tab background turns primary while label/icon keep normal colors; use plain string headers and move icons/extra text into body; custom headers must style themselves."
				]
			},
			{
				"name": "reactive-reads-and-monitors",
				"summary": "ERO mutations need subscriptions or ancestor repaint; use monitor object form for cross-field reactive state.",
				"rules": [
					"Use monitor objects {on, handle, default} for model-driven $visible/$disabled/$readonly; plain functions/booleans are render-time and not monitored.",
					"Add $change: {on: [paths], handle: () => 'repaint'} on nearest common ancestor for render-only readers (optionsLabel, externally changed checkbox/radio, derived labels); forceUpdate only subtree.",
					"Example: grid $change on ['filterStatus','locked'] refreshes select/optionsLabel/checkbox after lock button mutation."
				]
			},
			{
				"name": "explicit-vertical-padding",
				"summary": "Use paddingT/paddingB; paddingY shortcut is shadowed on flex/grid/box/panel/actions.",
				"rules": [
					"Shared padding CSS resolves --hx-padding-t/b-this-default before --hx-padding-y-this; HxFlex/HxGrid/HxBox/HxPanel header/body set per-side defaults, shadowing paddingY.",
					"paddingX works; set all required sides explicitly for exact spacing; same for marginT/marginB where margin defaults exist."
				]
			},
			{
				"name": "table-data-flow-and-footer",
				"summary": "Client-side table pagination/data contract and direct content slots.",
				"rules": [
					"Bind $field to row array; columns[].content receives row as $model.",
					"Client-side initial pagination model needs pageNumber, pageSize, totalPages, totalItems.",
					"renderPrepare($model, data, context) returns full filtered/sorted rows (do not slice) and mutates data.pagination totals/pageNumber in place; table slices returned rows by pagination and writes corrected totals back. $model is the table's bound model object that contains the $field row array (read $model.<field>), not the rows array.",
					"Pure client-side omits onCriteriaChanged; server-side fetch writes rows and fixes snapshot totals, reject rolls back; overlapping requests rejected.",
					"Headers/sort/filter/option/table/pagination text keys are strings; columns[].content and buttons.custom direct content; table cell merging uses col/row/cols/rows; gridColumnSpan belongs on table node in outer grid.",
					"Do not attach ERO.on listeners to pagination data fields; use callbacks."
				]
			},
			{
				"name": "visual-composition",
				"summary": "Make realistic pages look like product screens, not test harnesses.",
				"rules": [
					"Use real domain copy/states, no implementation notes ($check, renderPrepare, wrapper/rendered-by text).",
					"Plain label text with color (no opaque) or basic headings for section titles; opaque colored labels in flex column stretch full width into solid bars — use badge for compact chips and reserve opaque labels for inline horizontal chips.",
					"Group controls in bordered box/panel with explicit paddingT/B, gridColumnSpan on every grid child, callouts for info/warn, realistic tables/actions/overlays; review browser alignment/contrast/empty/loading states."
				]
			},
			{
				"name": "actions-popup-width",
				"summary": "HxActions root fills block containers making popup same width at minimum.",
				"rules": [
					"Root is block-level HxFlex and popup uses sameWidthAtMinimum true; block child stretches to container width and popup min-width follows trigger/root width.",
					"Put actions in flex row or set $style:{width:'fit-content'} / explicit width."
				]
			},
			{
				"name": "enterprise-page-shell-and-breadcrumbs",
				"summary": "Compose a consistent internal-page shell from flex/box: breadcrumb row above title row, header actions on the right, flexible content region below.",
				"rules": [
					"There is no dedicated page/header/breadcrumb node; use flex.vertical root with $style:{minHeight:'100vh'} and gapY none.",
					"Header: box/flex with paddingX xl, paddingT lg, paddingB md; breadcrumb row flex.horizontal gapX sm alignItems center with labels (current crumb color primary); title row justifyContent space-between with title label color primary on left and compact secondary actions (Refresh etc.) on right.",
					"Keep header actions secondary (outline/ghost/buttonBar.compact) so the page title is the visual anchor; page-level Save/Cancel belongs in a sticky bottom bar, not the header.",
					"Breadcrumbs come from route/spec data; make earlier crumbs interactive with $events or link/ghost buttons and keep the current crumb non-interactive.",
					"List-page filters go in a panel/toolbar above the table, not in the page header."
				]
			},
			{
				"name": "enterprise-layout-columns-and-panels",
				"summary": "Enterprise pages use 12-column grids mapped to 3- or 4-column fields and task-grouped panels; spans must be explicit.",
				"rules": [
					"Span mapping on a 12-column grid/panel body: 4-column field row => span 3 each; 3-column => span 4 each; 2-column => span 6 each; 2/3+1/3 split => 8+4; 3/4+1/4 => 9+3; 4-up metric cards => span 3 each; full-width panel/section => span 12.",
					"Panels are the grouping unit: full-width panel gridColumnSpan 12; main+side row 8+4 or 9+3. Every child in panel body is an HxGrid cell (bodyColumns default 12) and needs gridColumnSpan; set bodyGapX/bodyGapY/bodyPaddingT/bodyPaddingB explicitly as needed.",
					"Set grid/panel gapY explicitly (default 0); use paddingT/paddingB not paddingY.",
					"Group panels by user task (Basic info, Assignment, Schedule, Attachments, Notes), not by database table; prefer 1-3 panels above the fold and reserve full width for tables.",
					"Tabs default contentContainerType grid: each tab body root needs gridColumnSpan 12 or choose contentContainerType flex/block.",
					"No responsive breakpoint props exist in the DSL; choose desktop 3/4-column layouts and explicitly reduce columns/spans for narrow hosts."
				]
			},
			{
				"name": "sticky-bottom-action-bar",
				"summary": "Pin form/detail actions to the bottom with a flex.vertical 100vh shell, flexGrow content and a sticky background-backed buttonBar box.",
				"rules": [
					"Root flex.vertical with $style:{minHeight:'100vh'} (or host scroll height) and gapY none; content region flexGrow 1; action bar last child.",
					"Bar: box with $style:{position:'sticky', bottom:0, zIndex:1, background:'var(--hx-bg-color)'} wrapping buttonBar; buttonBar default padding (16px X, 12px Y) yields a ~56px bar — do not duplicate padding.",
					"Use buttonBar leading/tailing (space-between) for Cancel left + primary Save right, or tailing only for right-aligned actions; primary solid, secondary outline/ghost.",
					"Dialogs/drawers have no default content padding: use flex.vertical content root with maxHeight, scrollable flexGrow 1 middle and pinned footer.",
					"Prefer sticky over position fixed; fixed bars require offsetting fixed sidebars and bottom padding so content is not covered.",
					"On list pages keep table pagination/buttons in the table footer; page-level Create/Save goes in header or sticky bar."
				]
			},
			{
				"name": "audience-and-background-calibration",
				"summary": "Before asking design questions, confirm the user's role and technical background, then adapt terminology, question depth, explanations and recommendations.",
				"rules": [
					"Ask briefly and without judgement early: role (business/product/operations, designer, QA, developer/engineer, mixed team) and familiarity with the page/component system; allow skipping and infer from context when obvious, confirming lightly.",
					"Non-technical users: use plain product language and visible outcomes; avoid jargon such as ERO, reactive model, $field, monitor, renderPrepare, optionsDependsOn, HX node names, API/schema terms; explain why each question matters, give concrete examples/analogies, offer options with a recommended default, and describe the proposed screen section by section before technical details.",
					"Technical users: concise node/prop/API wording, data shape, validation timing, events and state questions are fine.",
					"Recommendations: default to standard conservative enterprise patterns for non-technical users and mention extension points to developers; for mixed audiences aim questions at the least technical person and add technical notes separately.",
					"State the communication approach once (e.g. plain-language description of the page with default technical choices) and never use an unexplained technical term with a non-technical user."
				]
			},
			{
				"name": "spec-to-design-json-first",
				"summary": "Turn the spec into a structured design JSON/TS object first (page, layout, model, fields, table, actions, permissions, assumptions), then derive nodes, ERO model and props from it.",
				"rules": [
					"Design object keys: page (title, breadcrumbs, route, pageType list/detail/form/dashboard); layout (columns 3/4, panels with names/spans, stickyFooter); model (entities, defaults, field paths, types, required/optional, readonly); fields (input type, label, placeholder, options source/values, validation, visibility/disabled conditions); table (source, columns, sort/filter/fuzzy, pagination client/server + pageSize, addRow inline/dialog/none, rowActions, bulkSelection, footer buttons); actions (label, kind, placement header/footer/row, confirmation/overlay); permissions/states (edit/delete rules, loading/empty/error, i18n); assumptions/open questions.",
					"Validate before coding: every spec field appears once; option sources and defaults are explicit; table actions/permissions match the actions list.",
					"Derivation map: model -> ERO.reactive(defaults) + $model/$field; options -> options/optionsDependsOn; validation -> $check; permissions/derived state -> monitor objects or $change repaint; layout -> grid/panel spans; table -> headers/columns/pagination/renderPrepare/onCriteriaChanged; actions -> header/buttonBar/sticky bar/row actions; labels -> plain strings/~keys.",
					"Keep the design object as an intermediate artifact and update it when answers arrive; never emit raw JSON as page DSL."
				]
			},
			{
				"name": "design-discovery-qa",
				"summary": "After audience calibration, ask a small batch of Q&A questions with concrete defaults; word questions for the user's background; proceed with defaults for unanswered items and state assumptions.",
				"rules": [
					"Step 0: run audience-and-background-calibration first and adapt wording/depth to the user's role and technical background.",
					"Ask 3-5 questions at a time grouped by topic; offer a concrete default per question so the user can say 'use defaults'.",
					"For non-technical users: explain each question in plain product language with visible behavior, concrete examples and why it matters; avoid technical terms. Example phrasings: status source -> '订单有哪些状态？这些状态是固定的，还是会在别的系统里新增或修改？'; table add-row -> '用户需要在这个列表里直接新增一行吗？还是点上方的“新建”按钮打开表单？'; page size -> '每页大概想看到多少条记录？翻页时是从当前列表里分，还是每次重新加载？'; filters -> '用户最常按什么条件找记录？需要关键字搜索吗？'; footer -> '保存/取消按钮希望固定在底部还是跟着内容走？保存成功后要提示什么？'.",
					"For technical users: concise API/data-shape wording is fine (static enum/API/optionsDependsOn, pagination client/server + pageSize, filterColumns, fuzzyFilter, addRow, sticky footer); ask about API payloads, validation timing and events directly.",
					"Must-ask topics: purpose/page type; title/breadcrumbs/back target and 3/4-column panel layout; entity fields, API payload sample, required/optional/defaults/readonly; status/enum option source (static enum, API/config, async, dependsOn) and empty label; table behavior (client/server pagination + pageSize, default sort, filter fields, fuzzy search, add-row inline/dialog/none, row actions, bulk selection, export/custom footer); validation/submission (required/cross-field, save draft vs submit, button placement header/sticky/table footer, success toast or overlay close); permissions and disabled/readonly conditions; loading/empty/error/no-permission states; i18n; files/overlays/special flows.",
					"Ask only what changes the design; infer obvious defaults and state assumptions explicitly.",
					"Default fallbacks: static options, 3-4 columns, 20 rows/page, no add-row unless asked, sticky bottom Save/Cancel on edit forms, toast on success; summarize assumptions in wording suited to the user's background."
				]
			},
			{
				"name": "page-initializer-and-states",
				"summary": "Page-level async initialization and loading/error states through renderPage/renderRoot PageInitOptions.",
				"rules": [
					"Use renderPage(node, {authorize, params, model, ReadyPage, ErrorPage}) or renderRoot with the same options when a page needs auth/params/model before rendering; model is attached as root $model and page prop changes re-run initialization.",
					"Render ReadyPage while pending and ErrorPage ({page, error, reload}) on failure; call reload() to retry. Errors in authorize, params or model each set an error status.",
					"Invalid trees render a <pre> error element with numbered Path=..., Message=... lines instead of throwing; validation runs before initialization so binding pages need a placeholder root $model or validation disabled.",
					"Provide a custom Page wrapper only for advanced host integration; defaults wrap in HxRoot (renderRoot) or omit it (renderPage)."
				]
			},
			{
				"name": "form-submit-and-check-dispatch",
				"summary": "Wire Save/Submit to context.checks.check with $check scopes, async callback results, fail-closed budget and alwaysKeepMessageDOM.",
				"rules": [
					"Declare $check on each validated field; handle returns undefined, string or {level, message}. Omit on to follow $field; list dependent paths in on for cross-field checks; scopes limits rules to manual dispatches naming one of them (value changes ignore scopes).",
					"Button $events onClick calls context.checks.check(({hasError, errors}) => { if (!hasError) proceed(); }, {scopes: 'save'}); callback runs asynchronously after rules and message render. warn counts as hasError true.",
					"A rule that throws or exceeds invokeTimeout (default 100ms, min 100) fails closed with {hasError:true, errors:[]}; treat as evaluation failure and do not submit. alwaysKeepMessageDOM:true avoids layout shift.",
					"Use button loading/validating state around async checks; do not duplicate validation logic in the click handler and do not call React hooks inside page handlers."
				]
			},
			{
				"name": "form-value-conversion-and-commit",
				"summary": "Route mismatched stored/display control values through toModel/fromModel, checkbox/radio value pairs and upload/pagination read/write; know which controls support transforms and how commit timing works.",
				"rules": [
					"toModel(value, context) converts the control value to the stored model value; fromModel(value, context) converts the stored model value to the control value. Only input (including input.number/integer/datetime), m-select and m-checkbox accept both; select, m-radio, textarea, checkbox and radio do not.",
					"m-radio is a single-choice group with strict equality and a single bound value (not an array, no toModel/fromModel); m-checkbox binds a selected array, compares loosely, supports maxChecked and writes undefined when empty. checkbox/radio use values: [checkedValue, uncheckedValue, predicate?] for boolean or custom single values.",
					"upload read/write transform the stored file array (model stores HxUploadFile[]); pagination read/write transform pagination data; both connect UI state to a different API/model shape.",
					"Empty input/format-input commits undefined (never ''); model '' normalizes to undefined. emitChangeDelay defaults 150ms (model writes silently immediately, change event delayed); emitChangeOnBlur writes silently and emits on blur/Enter; selectAll defaults true.",
					"fromModel must accept null/undefined and return the type the control expects; keep the ERO model shape aligned with the API payload so validation, display and toModel/fromModel round-trip cleanly."
				]
			},
			{
				"name": "event-handler-context-api",
				"summary": "HxContext is the third handler argument; use overlay/checks/forceUpdate/language/theme/tooltip/hierarchy members instead of React hooks.",
				"rules": [
					"Handler signature is (event, model, context); model is resolved per node (inherited container, table row, overlay.show model) and writes do not repaint all components.",
					"context.overlay.show(id, model, callback?) / hide(handle, callback); context.checks.check(callback, options?); context.forceUpdate() re-renders only caller subtree.",
					"context.language.switchTo/current/get/on/off/initialize; context.theme.switchTo/light/dark/system/clear/current/currentForDOM/initialize; context.tooltip.show/hide for custom targets; context.hierarchy + findClosestHxOverlayInstance only inside overlay content.",
					"Do not import or call React hooks inside page event handlers; use context APIs or page nodes.",
					"Guard against double submission with the repeated-event (AEMT) guard instead of ad-hoc flags: button and label clicks are guarded by default, a second click while the handler runs is ignored, a promise-returning handler holds the guard until it settles, and a promise pending after 10s logs an error unless data-hx-aemt-suppress-error-report is set. Only the handler own promise is tracked; async work started elsewhere is not covered."
				]
			},
			{
				"name": "format-input-pattern-kits",
				"summary": "Number @n, integer @i and datetime @d pattern grammar, downgrade behavior and model conversion.",
				"rules": [
					"@n: @n[u][g][dN][fN[x]][e] fixed order; u unsigned, g grouping, dN max integer digits, fN max fraction digits, x pad display fraction, e force en; renders truncate, no range validation.",
					"@i: @i[l{low}][u{upper}][z]; at least one bound required; string bounds exact beyond MAX_SAFE_INTEGER; z pads to upper digit width; negative upper alone means unbounded below.",
					"@d: date y/m/d + time h/n/s with / - : and space; contiguous groups, h<n<s, s requires n, minute/second without hour forbids date, space requires both groups; invalid pattern downgrades to HxInput.",
					"Datetime toModel emits full valueFormat with defaultValue/0 fallback; valueFormat/defaultValue/charPlaceholderOnEmpty only valid on datetime; invalid pattern logs error and downgrades."
				]
			},
			{
				"name": "loading-empty-error-no-permission-states",
				"summary": "Design explicit loading, empty, error and no-permission states instead of only the happy path.",
				"rules": [
					"Loading: stable layout, loading label/callout, monitor-based $disabled on triggering actions, table pagination loading mode; never show empty while loading.",
					"Empty: table noDataKey and/or callout.info or box with explanation + next-step primary action; say why empty and what to do.",
					"Error: callout.error or toast.error with retry action; keep previous data/form values; criteria rejections roll back, server failures need visible messages; clear stale errors on retry.",
					"No permission: hide with monitor-based $visible when not discoverable, or disable with $disabled + $tooltip explaining why; whole restricted area uses callout.warn with contact/role guidance.",
					"Drive flags from reactive model fields with monitor objects {on, handle, default} or ancestor $change repaint; always reset loading on both success and failure."
				]
			},
			{
				"name": "responsive-narrow-layout-without-breakpoints",
				"summary": "Handle narrow/embedded hosts without breakpoint props by choosing spans for the host width and using wrapping flex/button bars, table scrolling and drawer/dialog sizes.",
				"rules": [
					"No responsive/breakpoint props exist: gridColumnSpan/widths are code-chosen, not CSS media queries. Wide 4-col (span 3)/3-col (span 4) -> medium 2-col (span 6) -> narrow 1-col (span 12); side panels 8+4 or 9+3 stack to 12+12; 4-up cards -> 6+6 -> 12.",
					"Flex wrap defaults true and buttonBar wraps; put toolbars/actions in flex.horizontal or buttonBar, use flexBasis/width tokens or $style min widths instead of fixed single-line px rows.",
					"Tables: scrollHeight + fixedStartColumns for horizontal scroll; drop low-priority columns on narrow layouts; keep primary actions/identifiers visible.",
					"Overlays: dialog width xs/sm (viewport % tokens) for modest forms or drawer bottom/left/right for narrow hosts; avoid fixed px widths.",
					"For adaptive spans, choose/construct the page definition from ResizeObserver/matchMedia in the host shell; do not rely on CSS overrides of grid spans. Verify widths like 360/768/1280px."
				]
			},
			{
				"name": "accessibility-labels-focus-keyboard",
				"summary": "Use visible labels, accessible names, native interactive components, logical focus order and sufficient contrast; verify keyboard operation.",
				"rules": [
					"Every control needs a visible $label string (placeholders are hints, not labels); use $labelTooltip for extra help; icon-only buttons need $attrs {'aria-label': '...'}.",
					"Use native HX interactive components (button/select/checkbox/radio/tabs/actions/pagination/overlay/dialog/drawer) instead of clickable labels/boxes; keep built-in keyboard behavior and focus outlines.",
					"Overlays: keep autoGrabFocus/tabTrap true; initial focus target can use $attrs {'data-hx-first-element': true}; close/cancel must be keyboard reachable; alerts/toasts are not form input.",
					"Keep DOM/focus order logical (header -> content -> sticky footer); don't reorder interactive controls with CSS order.",
					"Use palette colors with sufficient contrast; avoid opaque labels in flex columns; use basic headings wrapped in box inside grids for document structure.",
					"Set alwaysKeepMessageDOM true on forms so validation messages don't cause layout jumps; test Tab/Shift+Tab/Enter/Space/Escape/arrow keys on popups/selects/tabs/overlays."
				]
			},
			{
				"name": "destructive-confirmation-and-feedback",
				"summary": "Use alert.question confirmation with explicit yes/no and item-naming message for destructive actions; use toast.success/toast.error for subsequent feedback.",
				"rules": [
					"Mark destructive triggers color danger and trigger alert.question.<handle> via context.overlay.show('handle', row); message names the affected item; yes performs the change and shows success feedback, no leaves state.",
					"Alerts ignore backdrop/Escape and are blocking for consequential confirmation; use alert.info for simple acknowledgement, dialog/drawer for forms, toast for non-blocking success/error feedback.",
					"Error toasts explain what failed and optionally offer retry; destructive confirmation stays blocking until answered.",
					"Never put an unconfirmed destructive primary action in sticky footer/header; avoid confirmation for harmless reversible actions (consider Undo toast); bulk destructive confirmations include affected count.",
					"After deletion clear selection/related errors and stay on the list page."
				]
			},
			{
				"name": "list-page-toolbar-filters-and-bulk-actions",
				"summary": "Standardize enterprise list pages: header Create action, filter panel, table sort/filter/fuzzy/pagination in footer, row actions and safe bulk removal.",
				"rules": [
					"Page structure: header breadcrumbs/title + primary Create action (dialog or navigate); optional status/view tabs; filter panel above table (3-4 columns select/date/input spans) with Clear/Search; full-width table below.",
					"Use table sortColumns/filterColumns/fuzzyFilter defaults instead of custom filter bars; fuzzyFilter change is immediate, enter+blur commits on Enter/blur; filter labels plain strings.",
					"Pagination in table footer; configure allowedPageSizes/showPageSize when needed; renderPrepare handles client-side filtering/sorting/pagination without slicing rows.",
					"Row actions in actions menu at row end with paddingT/paddingB xs; keep frequent primary action visible.",
					"Built-in bulk removal: buttons.removeSelectedRows with rc(HxTableRowSelectToRemoveQueue) in a selection column and optional rc(HxTableHeaderSelectToRemoveQueue) in the header (React context components, so rc not hxc), plus optional removeRenderedRows/removeAllRows and acrossPagesRemoveQueue; confirm bulk deletion with affected count; custom bulk operations keep selection explicit in model/row field.",
					"Long tables set scrollHeight so header stays visible; do not mix inline add-row and dialog create unless both are required; states follow loading-empty-error-no-permission-states."
				]
			},
			{
				"name": "visual-verification-loop",
				"summary": "After generating/editing a page, render it in a real browser/Storybook, inspect layout/metrics/states and exercise interactions before finishing.",
				"rules": [
					"Check layout: no collapsed grid spans, horizontal overflow or sticky footer overlap; panels/fields align on the 12-column grid; long text truncates/wraps acceptably.",
					"Check metrics: headers ~44px, controls 32px, labels min 32px, table rows ~33px or ~41px with padded actions, footers 44px, buttons 32px, popup widths fit trigger; padding/gaps even; placeholder/active tab/disabled/readonly/selected/hover visuals right.",
					"Check states: empty/no-data, loading, error, no-permission, validation messages (alwaysKeepMessageDOM) render with readable contrast and no layout jump.",
					"Exercise interactions: mouse/keyboard popups (select/date/actions), table filter/sort/fuzzy/paginate, add/remove rows if enabled, validation submit, reactive $visible/$disabled/$readonly, overlays focus trap/close and toast feedback, upload validation.",
					"Measure DOM boxes with getBoundingClientRect when uncertain, use data-* attrs to locate nodes, test narrow+wide hosts and dark/RTL when relevant; fix and re-render; if no browser/Storybook is available, state what remains unverified."
				]
			},
			{
				"name": "i18n-setup-and-language-switching",
				"summary": "Install language packs before rendering, use ~ keys and *Key props, translate model values with valueUseI18N, and switch runtime language with HxLanguageContext.",
				"rules": [
					"Registry starts empty: StdHxLanguages.install('en', HxI18NDefaults) or create({...}); merge(code, subset) for custom keys; install replaces a pack; mutators return void.",
					"HxRoot/HxLanguageProvider initializes from HX-LANGUAGE then configHxRoot({languageCode}) (must be set before root mounts); install all needed language packs before rendering.",
					"Static strings use ~keys (nested dot paths); escape literal ~ with \\~; component *Key props and option labels resolve ~ automatically; pass plain strings not label(...) nodes; direct slots need label('~key').",
					"Model $field values on label/button/badge need valueUseI18N: true (default false); format overrides i18n; format translation resolves current language then parent then global.",
					"Switch via HxLanguageContext.switchTo(code) or useHxLanguage().switchTo; persists HX-LANGUAGE, updates data-hx-language on roots/portals, notifies labels/listeners; fallback exact -> parent -> default -> key."
				]
			},
			{
				"name": "theme-switching-and-built-in-skins",
				"summary": "Switch built-in light/dark/fresh/system skins through HxThemeContext; theme is a token block on data-hx-theme applied to root and portal roots without re-render.",
				"rules": [
					"Built-ins: light, dark (Graphite), fresh (Mint), system (prefers-color-scheme monitor); codes select CSS token blocks on root and portal roots.",
					"HxThemeContext.switchTo/dark/light/system/clear or useHxTheme(); current()/currentForDOM(); switching updates all root/portal data-hx-theme attrs without re-rendering nodes.",
					"Persists to localStorage HX-THEME; HxThemeProvider storage listener syncs tabs; HxRoot already nests HxThemeProvider; configHxRoot({themeCode}) default must be set before root init.",
					"Theme switchers in page headers use buttons/buttonBar with $events calling HxThemeContext; restore with clear() in tests.",
					"Dark skin overrides contrast tokens and --hx-opacity-muted; verify contrast per role; portals update automatically."
				]
			},
			{
				"name": "custom-skin-token-overrides",
				"summary": "Custom skins are plain CSS token overrides gated by data-hx-theme selectors on root and portal roots; subtree overrides use inherited tokens and single elements use --hx-*-this slots.",
				"rules": [
					"Custom theme CSS must target both div[data-hx-root][data-hx-theme='code'] and div[data-hx-portal-root][data-hx-theme='code']; import after component styles; activate via HxThemeContext.switchTo('code') or configHxRoot({themeCode:'code'}).",
					"Override only changed leaf tokens (colors/roles + hover/focus/contrast/border variants, bg surfaces, text ramp, borders, opacity-muted, backdrop, box-shadow); derived tokens follow; define contrast per role and raise opacity-muted on dark surfaces.",
					"Tokens inherit: set custom properties on an ancestor wrapper via CSS or page node $style (e.g. --hx-color-primary, --hx-bg-color, --hx-text-color); --hx-bg-color paints the root canvas; avoid overriding at root accidentally when only a region should change.",
					"Single element: set --hx-*-this slot variable (--hx-color-this, --hx-bg-color-this, --hx-border-color-this); disabled uses --hx-color-disabled-this; variants only assign -this-default.",
					"Use unlayered CSS without !important over @layer hx; target data-hx-* for structure; avoid CSS-in-JS, className hooks and setting library-managed data-hx-* via $attrs."
				]
			},
			{
				"name": "date-time-formats-and-calendars",
				"summary": "Display format and model valueFormat are independent; mismatched formats cause placeholders/blank inputs, time-only @d:hns degrades to HxFormatInput and drops picker rest props; pass explicit valueFormat for date-only/time-only models.",
				"rules": [
					"displayFormat controls visible format/popup parts (page defaults @d/ymd :hns, @d/ymd, @d:hns); valueFormat controls model parse/write and MUST match the model string. Use explicit valueFormat for date-only/time-only values (e.g. y-m-d/y/m/d, h:n:s); do not assume dateValueFormat/timeValueFormat are selected automatically by kind — current picker default is HxDateTimePickerDefaults.valueFormat || HxRootDefaults.datetimeValueFormat (y/m/dTh:n:s), fallback HxFormatInput defaults to datetimeValueFormat too.",
					"Format mismatch symptoms: picker shows placeholderKey (HxCommon.DtpPlaceholder) or format input empty/incorrect; check valueFormat/model shape first, not missing data.",
					"Degradation: displayFormat/availableParts without full ymd or with inconsistent time sequence (minutes without hour, seconds without minute) render HxFormatInput instead of the calendar popup; $hx-time with @d:hns always degrades (no picker popup).",
					"Degraded fallback only receives $model/$field/pattern/options (explicit valueFormat/defaultValue); picker rest props ($attrs, $style, $visible, $disabled, $change, visual/layout props, calendarIcon) are intentionally not forwarded, so do not expect data-testid/data-hx-visible on $hx-time; wrap for attrs/layout or use a full ymd displayFormat for the popup.",
					"defaultValue fills missing parts when availableParts does not cover valueFormat; format-input datetime patterns emit full valueFormat with defaultValue/0 fallback, have no range validation (2024/13/40 accepted), number patterns truncate; locale calendar providers must be enabled or fallback to Gregorian.",
					"calendarLocale maps Gregorian (gregory/default), Japanese ja-JP, Minguo zh-TW, Buddhist th, Chinese zh-CN/zh/zh-Hans, Korean ko-KR/ko (Gregorian fallback), Coptic ar-EG, Ethiopic am-ET/ti-ET, Hebrew he-IL, Islamic tabular ar-DZ/ar-MA/ar-TN, Islamic civil ar-AE/ar-BH/ar-IQ/ar-KW/ar-LB/ar-QA/ar-SY, Islamic Umalqura ar-OM/ar-SA/ar-SD/ar-YE, Persian fa-IR, Indian Saka hi-IN; enable the corresponding Date*Utils.enable() provider first or fall back to Gregorian.",
					"Picker fixed bounds 0001-01-01..9999-12-31 apply across calendars; input keeps Gregorian y/m/d for @d patterns while era text appears in popup/formatted; default valueSyncMode drafts edits (OK commits time, day click commits date-only), immediate syncs each edit; keyboard and time-row shortcut behavior follow the picker rules."
				]
			},
			{
				"name": "panel-layout-and-collapse",
				"summary": "HxPanel is a grid root with a 44px header and a 12-column body grid; title must be a plain string and every body child needs gridColumnSpan.",
				"rules": [
					"Defaults: border true, borderRadius md; root is an internal CSS grid 1fr with auto 1fr rows and overflow hidden; header is 44px min-height with 6px vertical and 12px horizontal padding when bordered.",
					"Title is a 32px HxLabel (pass a plain string or ~key; label(...) nests labels and grows the header to ~55px). Collapse is toggled only by the 32x32 ghost button; the title is not clickable.",
					"Body is an HxGrid with bodyColumns 12, bodyPaddingX 12px when bordered, bodyPaddingT none, bodyPaddingB 0, gapX 24px and gapY 0; set bodyPaddingT/B explicitly. gridColumnSpan on panel places the panel in its parent grid; body children need their own span (usually 12). Collapse keeps the body mounted and restoreScroll defaults true."
				]
			},
			{
				"name": "tabs-layout-and-body-container",
				"summary": "Tabs headers are 44px scrolling flex items and the body is a 12-column grid by default; inactive bodies stay mounted.",
				"rules": [
					"Header is a nowrap scrolling flex: tabs 44px high, min-width 80px, padding 12px, -1px overlap, no scrollbar. border false (default) shows a 2px sliding active indicator; border true hides it, adds borders and fills the active header with primary + contrast.",
					"Use plain string headers so direct child span[data-hx-label] active/hover/disabled color rules apply. tabs-body padding defaults to 12px X/Y only when neither contentPaddingX nor contentPaddingT/B is set; set every needed side explicitly.",
					"contentContainerType defaults to grid: each body is wrapped in a 12-column HxGrid with gapX 24px/gapY 0, so a full-width root needs gridColumnSpan 12 (or use contentContainerType block/flex). Inactive bodies stay mounted as display none; hidden/disabled active tabs auto-advance; overflow tabs collapse into a more select pinned to inline-end."
				]
			},
			{
				"name": "table-layout-metrics-and-columns",
				"summary": "Table tracks come from header widths, minWidth/maxWidth are ignored, cells are 32px with no vertical padding and footer is a 44px auto 1fr auto grid.",
				"rules": [
					"Root is column flex overflow hidden; defaults border true, radius md, stripe true. Content grid tracks derive from headers: numeric width -> minmax(npx, auto), CSS function/fr/auto string as-is, other string -> minmax(width, auto). minWidth/maxWidth are declared but not applied; use width.",
					"Table width equals the sum of column widths by default; setting an explicit table width lets data columns grow into the remainder (rowIndex stays capped). Single-row header cells min-height 44px, multi-row base 32px; body cells min-height 32px, indent 8px, no vertical padding (rowGridLines adds ~1px; row actions need paddingT/B xs).",
					"Cell content receives the row as $model and is direct content (wrap text in label(...)/page nodes); merges use col/row/cols/rows, not gridColumnSpan. scrollHeight makes the header sticky; fixedStartColumns/fixedEndColumns count grid columns including rowIndex; cell indexes receive no gridColumnSpan.",
					"columns can be a function (tableModel, rows, row, rowIndex) => column entries; it can append extra group/full-line rows below a specific data row. Nested cells returned from a columns function require nestedRow true when rowIndex is off; static arrays are auto-detected. renderAsForm renders an object model as a single form-like row; ignoreHeaders hides the header while keeping headers for layout.",
					"Footer grid auto 1fr auto with min-height 44px and paddingX 8px; footerLayout page-end puts pagination in col 3 and buttons in col 1 (page-start swaps); footer hides when no pagination/buttons; predefined buttons use compact button bar and buttons.custom is direct content needing label(...)."
				]
			},
			{
				"name": "table-nested-and-group-rows",
				"summary": "Use a columns function to append expandable nested cells and group/full-line rows; know operator/shared row-index cells, group row numbering, hover zones and fixed columns.",
				"rules": [
					"Only a columns function (tableModel, rows, row, rowIndex) can append extra rows; appending {nested: true, content} at the end of returned cells adds an expandable nested row per data row spanning all columns except the operator/first column. With rowIndex on, the operator shares the row index column (hover swaps number/operator); otherwise an operator column of nestedRowOperatorWidth (32px) is inserted. Nested cells from a function without rowIndex require nestedRow: true; static column arrays and rowIndex cases are auto-detected.",
					"Appending one more array after the standard cells adds a group row for that data row; its items are standard column cells (supports cols/rows) and/or {fullLine: true, content} cells that grab all columns, ignore col/cols and stay sticky inline-start. Group cells are appended after the nested cell when both exist. Cells starting on a later line of a multi-row group must set row, restarting at 1 within group cells.",
					"Hover zones: standard cells (including row index/operator) highlight together; group cells always hover independently; nested cell hover follows nestedRowHover and nestedRowIndependentHover (defaults false/true): independent true + hover true highlights only the nested cell and operator; independent true + hover false makes the nested cell highlight like the standard row; independent false + hover true merges standard and nested into one zone; independent false + hover false makes the nested cell highlight like the standard row. renderAsForm disables row hover.",
					"fixedStartColumns/fixedEndColumns pin the first/last N grid columns and count rowIndex as column 1; scrollHeight makes headers sticky and supports horizontal scrolling with pinned columns. Selected rows for built-in removal use the table remove queue (selectToRemoveQueue) and buttons.removeSelectedRows/removeRenderedRows/removeAllRows; acrossPagesRemoveQueue controls cross-page retention."
				]
			},
			{
				"name": "table-inline-add-and-bulk-removal",
				"summary": "Table footer add/remove buttons act on the bound array; row selection checkboxes are React context components placed with rc(HxTableRowSelectToRemoveQueue)/rc(HxTableHeaderSelectToRemoveQueue).",
				"rules": [
					"buttons.addInlineRow true appends {} and a function appends its returned row to the $field array (null/undefined treated as empty); the bound value must be an array, and renderAsForm rejects add/remove on a non-array object model with a console error.",
					"buttons.removeSelectedRows removes the remove queue rows, removeRenderedRows removes currently rendered rows, removeAllRows clears the model (writes undefined when empty); acrossPagesRemoveQueue defaults true and false prunes the queue to the current page.",
					"Use rc(HxTableHeaderSelectToRemoveQueue) in a header cell for select-all of rendered rows and rc(HxTableRowSelectToRemoveQueue) in a column cell for per-row selection; both are plain React context components from @hxbl/components, so rc is required (hxc does not apply).",
					"Confirm destructive bulk deletion with alert.question naming the affected count; for custom bulk operations keep selection in the model/row field instead of the remove queue."
				]
			},
			{
				"name": "content-slots-and-react-nodes",
				"summary": "Content slots accept non-empty strings, numbers, React elements, page nodes and arrays; empty strings/null/booleans fail validation; header/sort/filter title nodes do not inherit the table model.",
				"rules": [
					"Content values are non-empty strings, numbers, React elements, page nodes or arrays of those; empty/whitespace-only strings, null, booleans and plain objects are rejected by validation — omit the prop instead. $children must be an array.",
					"Rendering dispatches page nodes to registered renderers, maps arrays recursively and passes strings/numbers/React elements through unchanged; React elements are neither serialized nor translated and are only checked for renderability.",
					"Use plain strings/~keys for HxLabel-wrapped text props, label(...)/page nodes for direct content slots (table cells, buttons.custom, tabs body, overlay children, input prefix/suffix, rich tooltips) and React elements only when no page constructor/component exists."
				]
			},
			{
				"name": "form-control-sizing-and-commit",
				"summary": "Single-line controls are 32px high; empty input commits undefined, emitChangeDelay defaults 150ms and textarea/select/date-time/choice controls have fixed metrics.",
				"rules": [
					"Single-line controls (input, format-input, select, m-select, date-time) are 32px high with 8px horizontal / 4px vertical padding, 1px border and 4px radius. Input placeholder is an absolute HxLabel overlay hidden while disabled/readonly; empty input commits undefined (never '').",
					"emitChangeDelay defaults 150ms: model writes are silent immediately and the change event is delayed; emitChangeOnBlur writes silently and emits on blur/Enter; selectAll defaults true. Prefix/suffix adornments are direct arrays and embedded label hooks need the data-hx-label-input-* attributes.",
					"Textarea wrapper is grid 1fr auto with rows default 5 (min-height ~ border*2 + padding*2 + 22px*rows), autoRows only when numeric cap > rows, resize none, placeholder shown while empty even disabled/readonly, charLimit display-only. Select/MSelect popup max-height 258px, width >= trigger, filter threshold 8; MSelect chips 26px high, paddingX 8px, radius 4px, container paddingY 2px and 8/4 gaps, compact single-line with +N overflow.",
					"DateTime picker is a 32px input with an independent-width popup, panel padding 8px Y/12px X, days 7 columns (48x32px cells), months 3 columns, years 5 columns, draft sync by default, fixed 0001-9999 range. Checkbox/radio rows are 32px with a 22px icon area and 10px label padding; m-checkbox/m-radio default dir-y gaps 8/0 and dir-x + lanes 1..10 use an internal grid. WithLabel adds ~36px (32px row + 4px gap); WithCheck message is 14px/17px, min-height 25.6px, paddingY 4px, and alwaysKeepMessageDOM false causes layout shift."
				]
			},
			{
				"name": "overlay-and-popup-sizing",
				"summary": "Overlay/dialog/drawer content has no default padding; widths/maxHeights use separate viewport percentage tables per overlay kind and popups/tooltips have fixed z-index and sizing defaults.",
				"rules": [
					"Overlay/dialog/drawer content padding is none by default — add padding and flex layout inside content. z-index defaults: overlay 1000, popup 2000, tooltip 1500; overlay radius 6px with box shadow; popup/tooltip gapToEdge default 5px/0.",
					"Dialog/overlay/drawer width tokens xs..xl are 30/40/60/80/90vw and maxHeight 30/40/60/80/90vh; alert widths are 30/40/50/60/70vw (default sm 40vw); toast widths are 20/25/30/35/40vw (default md 30vw) with 24px corner gaps. Drawer side roles are 100vh tall (maxHeight ignored); top/bottom roles are 100vw wide and sized by vh tokens.",
					"autoGrabFocus and tabTrap default true except toast opts out; hideOnClickBackdrop and hideOnEscape default false and alerts ignore both; toast hide flags are disabled. Toast auto-dismiss defaults 5000ms (number min 2000ms; false/undefined manual; true uses global default); show callback runs once after mount and hide during the mounting frame is rejected.",
					"Popup provider requires sameWidthAtMinimum: popup min width follows the trigger when true and minWidth is ignored when false; show/close fallbacks are 200ms/50ms; portal DOM exists only while shown; nested popups count as inside. Tooltip paddingX sm 8px/paddingY xs 4px, arrow 8px, minTriggerSize 40px, showDelay 300ms (min 100), hideDelay 5000ms (min 1000), 12 positions flip once, hover only."
				]
			},
			{
				"name": "keyboard-and-focus-behavior",
				"summary": "Keyboard and focus rules for choice controls, selects, tabs, actions, overlays and pagination.",
				"rules": [
					"Checkbox/radio are ARIA spans: Space toggles by default; Enter toggles only with enterToSwitchValue true; disabled removes the tab stop. Select/MSelect: ArrowUp/Down open or navigate, Enter selects the highlighted option (closed Enter opens only with enterToOpenPopup true), Space opens/selects, Escape closes, Delete/Backspace clears when clearable; there is no focus trap and Tab enters the filter.",
					"Tabs: Enter/Space on a header activates it; each header is its own tab stop with no arrow-group navigation; hidden/disabled tabs are skipped and disabling/hiding the active tab auto-advances. Actions: Escape closes, Enter/Space selects the hovered item, ArrowUp/Down open/navigate with wrap-around and disabled skipping.",
					"Overlays: Escape closes when hideOnEscape is enabled even from child controls; the portal root traps Tab/Shift+Tab; focus starts at [data-hx-first-element] or the first focusable element then the content container (autoGrabFocus true) and restores prior focus on close except for toast; backdrop and content are focusable with tabindex -1.",
					"Pagination blocks interactions while callbacks are in flight; previous is disabled on page 1 and next is omitted on the last page. Tooltip is hover-only with no focus trigger."
				]
			},
			{
				"name": "upload-io-and-validation",
				"summary": "Upload requires upload and download IO functions, stores an HxUploadFile array and applies per-file size/count rules with variant metrics.",
				"rules": [
					"upload and download are required. upload(files, model, context) resolves HxUploadingFile[] (details required, upload callback returns HxUploadFile or an error string, percentageSupport true enables progress, abort cancels); the model stores an HxUploadFile array with read/write transforms.",
					"Variants: solid/outline/ghost/link render a button trigger aligned start; dnd renders a bordered zone with a 40px icon; gallery renders flex-wrap 100x100px tiles and trigger with 12px gaps and 8px padding and warns unless accept is image-like. Preview zIndex defaults to overlay zIndex.",
					"maxFileSize is per file: oversized files stay in the list with an error and never upload, retry rechecks; single-file replacement aborts the in-flight upload and an oversized replacement leaves the model empty; exceeding maxFileCount rejects the whole selection; upload promise rejection clears the selection and raises a read error; uploaded file details may be rewritten during upload.",
					"Key props buttonUploadKey/galleryUploadKey/dndUploadKey/dndDescKey are strings/HxLabel; upload supports $check/$checkMsg but no $checkBox."
				]
			},
			{
				"name": "layout-tokens-and-component-metrics",
				"summary": "Consolidated token scales and default component metrics for sizing, gaps, padding, radius, typography, layout, forms, tables, overlays and uploads.",
				"rules": [
					"Tokens: component height 32px, header height 44px, badge sm 25.6px/std 32px, embed chips 26px/20px; size props xs..xl = 100/120/150/200/300px (raw pixels via $style). gaps are axis-specific: gapX xs/sm/md/lg/xl = 8/16/24/32/40px and gapY = 4/8/12/16/20px; HxFlex/HxGrid default gapX 24px and gapY 0. Padding/margin xs..xl = 4/8/12/16/20px; paddingY is shadowed on flex/grid/box/panel/actions (use paddingT+paddingB). Radius: atomic 4px, container 6px, badge round; border 1px. Typography: 16/14/12px, line heights 22/17/16px, weights 400/500/600.",
					"Component defaults: Button 32px high, paddingX 16px, uppercase true by default, icon button 32px; ButtonBar gapX/Y xs (8/4px), paddingX 16px, paddingT/B 12px, compact bar padding none, auto justification space-between/start/end; Label min-height 32px, line-height 22px, paddingY 5px, inline-flex ellipsis; Badge sm 25.6px/std 32px, paddingX 12px; Callout padding 20px, radius 8px, icon 22px, gap 16px; Separator 1px thickness with size xs..xl = 1em..5em and no margins.",
					"Layout defaults: Flex direction dir-x, wrap true, alignItems normal, gapX 24px; Grid columns 12, gapX 24px, gapY 0, overflow hidden, auto columns 0. Panel/body and Tabs/body metrics follow panel-layout-and-collapse and tabs-layout-and-body-container. WithLabel wrapper row-gap 4px adds ~36px; WithCheck message min-height 25.6px and paddingY 4px.",
					"Form, table, overlay and upload metrics follow form-control-sizing-and-commit, table-layout-metrics-and-columns, overlay-and-popup-sizing and upload-io-and-validation (control heights 32px, textarea rows 5 ~120px, select popup 258px, upload gallery tiles 100x100px, dialog/drawer/alert/toast viewport token tables)."
				]
			},
			{
				"name": "styling-tokens-slots-and-rtl",
				"summary": "HX CSS is unlayered-overridable, slot variables control single-element visuals, logical properties handle RTL and data-* attrs are the styling/selector contract.",
				"rules": [
					"All HX CSS is inside @layer hx so unlayered application CSS wins without !important; target data-* attributes rather than internal class names. Slots resolve var(--hx-*-this, var(--hx-*-this-default, fallback)): set --hx-*-this on an element for a one-off override, or set theme tokens on an ancestor wrapper to retint a subtree.",
					"Spacing and positioning rules use logical properties, so RTL mirrors automatically (tabs indicator/more, drawers, toasts, tooltips, upload preview). Layout direction follows the document; do not duplicate left/right CSS for RTL.",
					"User data-* attributes go through $attrs (any project-specific name; avoid className as a styling hook): boolean true -> empty attr, false/null/undefined omitted, functions receive (model, context). $attrs arrays are flag-only shorthand; the object form with emptyValued mixes flags and values with explicit properties taking precedence. Never pass generated data-hx-* attributes through $attrs.",
					"configHx*/HxSettings defaults are read at render time and explicit props win; scan the host app's configuration and omit props equal to the effective default. Use tokens/slots for visuals, not hard-coded CSS overrides."
				]
			},
			{
				"name": "escape-hatch-hxc-and-rc",
				"summary": "Use semantic constructors first, hxc for HX components (lifts shared props, does not propagate model to children), and rc only for standard React components/native tags (raw props).",
				"rules": [
					"Decision order: semantic constructor > hxc(component, options?, children?) for HX components > rc(component, props?, children?) for standard React components or native tags. Both support forwardRef and memo components and render $children as page content.",
					"hxc lifts $model, $field, $visible, $change, $disabled, $readonly, shared size/spacing/border/cell props, $attrs/$style/$events and $tooltip onto the node and moves remaining component-specific props to node.props; validation checks both. hxc does not propagate $model to its children.",
					"rc passes props through verbatim and does not resolve or validate HX shared/reactive/DOM-group props; use plain props (including className/data-*/style/onClick) as the component expects them.",
					"Never use hxc/rc to reimplement a feature a dedicated node already provides; for new node types with their own validation/rendering see custom-page-node-registration."
				]
			},
			{
				"name": "custom-page-node-registration",
				"summary": "Register custom node types with HxPageRuntime.register(type, render, validate) as a module-load side effect and reuse the HxPageRuntime helpers for consistent behavior.",
				"rules": [
					"HxPageRuntime.register(type, render, validate) registers a node type before validatePage/renderPage runs (import for side effect). render(node) receives the full node object and returns a ReactElement (createElement).",
					"validate(node, path, errors, context) must not throw; push problems with errors.error(path, message) and use context.hasModel to enforce $model propagation rules. Unknown $nodeType fails validation and rendering.",
					"Reuse HxPageRuntime helpers: buildContentNode(type, options, moreOptions?, $children?) and isChildrenNodes/isContentNode/isReactNode/isNodeOptions for custom factories, resolveAttrs/resolveDomAttrs/buildDomGroup for DOM groups, renderContent/renderNode for nested page nodes/React content, buildWithLabelProps for $label/$labelTooltip, renderTooltip for $tooltip, and validateChildren/validateDomGroup/validateTooltip for validation.",
					"Custom node types are not listed in the shipped vocabulary JSON; declare and document them in the host project and never reuse a built-in $hx-* type name."
				]
			},
			{
				"name": "page-testing-and-verification",
				"summary": "Test page trees as plain data with validatePage(...).result(), then render with renderPage/renderRoot; account for the dev-on/prod-off validation switch and guidance logs.",
				"rules": [
					"Assert trees with validatePage(tree).result() ({valid, errors: [{path, message}]}) before mounting; test that constructors and hand-written JSON produce valid trees and that invalid variants report the expected path/message.",
					"Render with renderPage(tree) when the test provides HxRoot/HxLanguageProvider or renderRoot(tree) to wrap HxRoot; assert DOM markers/data attributes and model writes through the reactive model or ERO.revoke(model).",
					"Validation is skipped in production by default (NODE_ENV=production or import.meta.env.PROD/MODE=production returns valid without walking): run tests in development or call configHxPageValidation({enabled: true}); silence console guidance with configHxPageAiGuidance({enabled: false}) and restore with enabled: undefined.",
					"Install language packs before rendering and reset language/theme context state between tests; test PageInitOptions ReadyPage/ErrorPage/reload with resolving and rejecting authorize/params/model; smoke-test Storybook stories by rendering each story through renderPage inside HxRoot."
				]
			},
			{
				"name": "debugging-invalid-page-trees",
				"summary": "Start from Path/Message errors and fix root-down; most failures come from $nodeType/field/required/model-propagation/overlay-id mistakes or validation being disabled in production.",
				"rules": [
					"Read errors from validatePage(tree).result().errors or the <pre> error element's numbered Path=..., Message=... lines. Path syntax: root $nodeType, parent[index] > $hx-child, parent.field, parent > $tooltip > $hx-child. Fix the earliest/root-most error first.",
					"Common mistakes: using type instead of $nodeType; missing required content (button/label text, hxc/rc component); $field without $model when no flex/grid/box/panel/tabs/basic ancestor propagates one (hxc/rc do not propagate); duplicate overlay ids; value outside its enum; non-data-* $attrs on icon/basic or generated data-hx-* attributes; unknown $nodeType. Validation does not reject unknown top-level fields — confirm names against nodes[].fields because unlisted props are forwarded or ignored silently.",
					"Validation defaults to off in production and returns valid without walking: call configHxPageValidation({enabled: true}) when debugging production-like builds. renderPage/renderRoot validate before PageInitOptions run, so initializer-driven pages whose descendants bind $field need a placeholder root $model (e.g. ERO.reactive({})) or disabled validation."
				]
			},
			{
				"name": "static-page-files-and-separated-functions",
				"summary": "Keep page layout, page-local functions and remote interaction static and separated per page, using arrow functions and class static arrow members as function collections.",
				"rules": [
					"Define page layout DSL and helper functions once at module scope (static const or small arrow factory), never recreated inside render or event handlers; prefer const arrow functions over function declarations.",
					"For non-trivial pages split files in the same directory: layout.ts holds only the static page definition/DSL, functions.ts holds page-local helpers and event handlers, remote.ts holds remote/API interaction only (requests, payload transforms, error mapping); never mix remote calls into layout or page-local helpers.",
					"Aggregate function collections as a class with static arrow-function members (for example OrderFunctions.search, OrderRemote.fetchOrders) so references stay stable and the collection is one namespace; keep the page entry file thin by importing the layout and function collections only."
				]
			}
			,
			{
				"name": "layout-spacing-and-extension",
				"summary": "Spacing token/slot resolution: tokens, paddingY shadowing, exact slot overrides via $style, numeric margins -10..10, leaf-token retuning.",
				"rules": [
					"Padding/margin tokens: none/xs/sm/md/lg/xl = 0/4/8/12/16/20px both axes; gap tokens differ by axis (gapX 8/16/24/32/40px, gapY 4/8/12/16/20px). Raw px not accepted by token props.",
					"Resolution per side: --hx-*-this > --hx-*-this-default > axis slot > axis default > 0; paddingY is shadowed on flex/grid/box/action roots with per-side defaults — use paddingT+paddingB; marginY similarly shadowed where t/b defaults exist.",
					"Exact extension: set --hx-padding-*-this / --hx-margin-*-this / --hx-cell-gap-*-this through $style on the element or unlayered CSS (-this beats props; -this-default changes component defaults; slots do not inherit). Retune leaf tokens (--hx-padding-x-md, --hx-gap-x-24, --hx-size-100) on root/portal roots or ancestor for global/subtree scale.",
					"Numeric margins data-hx-margin-t/r/b/l accept integers -10..10px; use $attrs or icon marginT/R/B/L numeric props; arbitrary values via $style slot; padding/gap have no numeric data attrs."
				]
			},
			{
				"name": "grid-rows-columns-and-cell-placement",
				"summary": "Grid tracks are repeat(columns,1fr) with auto rows, zero implicit columns and hidden overflow; placement props are 1-based, 1..16, direct HxGrid children only.",
				"rules": [
					"Props map to data attrs: gridColumn->data-hx-grid-cell-col, gridColumnSpan->data-hx-grid-cell-cols, gridRow->data-hx-grid-cell-row, gridRowSpan->data-hx-grid-cell-rows (1..16 CSS range); gridJustifySelf/gridAlignSelf -> data-hx-justify-self/data-hx-align-self. Default span 3 (12/15-col) or 4 (16-col).",
					"Only direct children of grid/page.grid, panel body and default tab body are cells; flex/box/basic/table cells/overlays ignore placement; table cells use col/row/cols/rows.",
					"Set both gridColumn and gridRow to pin a cell; auto rows size to tallest cell with align stretch; gridRowSpan spans auto rows including gapY; use gapX/gapY (not margins), set gapY explicitly (default 0); paddingY shadowed on grid (use T/B).",
					"overflow hidden plus 1fr min-width:auto means wide content can expand tracks and clip; constrain cells (minWidth token or $style minWidth 0) and ellipsis labels; nested grids need own gridColumnSpan 12; basic needs box wrapper."
				]
			},
			{
				"name": "host-settings-and-extension-apis",
				"summary": "Host setup with configHxRoot (before HxRoot mount), HxSettings/configHx* groups (render-time), exported hooks/utilities, calendar providers and table selection contexts.",
				"rules": [
					"Call configHxRoot before mounting HxRoot (languageCode, themeCode, reset flags, value formats); HxSettings.setup/fluent methods dispatch component configHx* read at render time; explicit node props win. Predefined number formats ng/nf0..nf6/df/tf/dtf are in i18n; HxFmt.install adds localized/custom formats.",
					"HxRoot nests theme/reset/language/hierarchy/with-check/tooltip/overlay providers and renders data-hx-root; renderRoot does it automatically. Host React components use exported hooks (useHxContext, useHxTheme, useHxLanguage, useHxOverlay, useHxTooltip, useHxHierarchy, useHxPanel, useHxTabs, table hooks, usePopupVisibleRef/useHxPopup, useSelectOptions, input hooks) and utilities (DOMUtils, readPaginationData, buildContent, computeAccept, HxFmt, DateLocaleFormatUtils/UTCDate, HxDataUtils).",
					"Calendar plugins: Date*Utils.enable() before rendering; custom DateLocaleNotGregorianProvider/DateMoveNotGregorianProvider registered through DateLocaleFormatUtils/DateMoveUtils. Table selection: HxTableRowSelectToRemoveQueue/HxTableHeaderSelectToRemoveQueue (and ToCategory variants) are React context components — use rc(...) in page DSL.",
					"See reference host-apis for full lists; never import internal/non-barrel hooks by path; hooks only inside React content (rc/custom node)."
				]
			},
			{
				"name": "spec-or-chat-to-page-delivery-workflow",
				"summary": "Ordered playbook: calibrate audience -> classify request -> clarify with defaults -> design JSON -> choose patterns/layout -> implement -> validate -> visual verify -> deliver with assumptions and verification notes.",
				"rules": [
					"Steps 0-2: calibrate audience, classify spec vs chat request, list known facts/unknowns/assumptions with defaults; ask 3-5 questions at a time; proceed with stated defaults if user says so or does not answer.",
					"Steps 3-4: write structured design JSON first (page/layout/model/fields/table/actions/states/assumptions); derive ERO model paths and layout; pick patterns for table/forms/options/overlays/states/a11y/i18n/themes and apply spacing/grid rules.",
					"Steps 5-7: implement plain-data tree with single root model + $field leaves + $check + context.checks.check; handle loading/empty/error/no-permission; validatePage(tree).result(); run visual-verification-loop in Storybook/browser with representative data and interactions.",
					"Step 8 deliver: state page structure, assumptions, verified checks, and unverified items; update design JSON/DSL together on changes and re-verify. Never skip design JSON, validation or visual verification; if environment prevents a check, say so explicitly."
				]
			}
		]
	},
	{
		"name": "manifest",
		"title": "Reading and maintaining this vocabulary manifest",
		"summary": "How the static JSON asset is structured, kept in sync and consumed by AI assistants.",
		"entries": [
			{
				"name": "manifest-fields",
				"summary": "Top-level fields of dist/ai/vocabulary.json.",
				"rules": [
					"version: package version; description: one-paragraph DSL summary; guide: how to read tree/fields/groups/bases/types/defaults/patterns/reference.",
					"example: complete valid page expression; nodes: one entry per node type; wrap_nodes: page.flex/page.grid wrappers; types: shared type values; bases: pass-through attrs/events per element; patterns: usage patterns with tags, related, kind (page-dsl/runtime/workflow) and exampleFormat (dsl/typescript/questions); catalog: node catalog rows; composition: composition-only exports; reference: structured tokens/containers/components/data-model/styling/i18n/styling-hooks/field-semantics/capabilities/runtime/host-apis/type-shapes/skills/manifest topics; page_examples: four complete design JSON + DSL pairs (list, detail/edit, form, dashboard); skill_materialization: advice for turning patterns into host-project skills."
				]
			},
			{
				"name": "node-entry-shape",
				"summary": "Node entries contain fields with required/optional type/default/defaultConfig and authoring details.",
				"rules": [
					"Each node entry has type, description, element key into bases, fields (each exactly one of required true or optional true with type, optional values/default/defaultConfig and description) and authoring (factories, call, optional notes, wraps, ordered examples from minimal to fully loaded).",
					"Page root is simply the outermost $hx-flex or $hx-grid node; there is no separate page node type."
				]
			},
			{
				"name": "keeping-in-sync",
				"summary": "Field tables are hand-maintained and checked by tests.",
				"rules": [
					"Update components/<name>/fields.ts when a component prop changes; no build-time generation. Add or change patterns/reference entries in ai/vocabulary.ts and ai/reference.ts; test/ai-spec.test.ts validates pattern kind/exampleFormat pairs, example syntax and that pattern node names exist in nodes/wrap_nodes.",
					"Adding a page node spans runtime, AI vocabulary and tests: src/model/components/<name>/{types,node,render,validate}.ts (register in node.ts), export through src/model/components/index.ts and add the node type to PredefinedPageContentNode in src/model/types.ts; ai/components/<name>/{fields.ts,builder.ts,index.ts} and export in ai/components/index.ts; update test/ai-spec.test.ts NODE_FIELD_TABLES and shared-field sets, test/acceptance-fixtures.ts FIXTURES, and test/stories.test.ts storyModules when a story module is added; update hx-docs/content/{en,zh-CN,fr,lzh}/page sections plus the package README/AGENTS quick reference; run vp run build:page to regenerate dist/ai/vocabulary.json and vp run test:page.",
					"test/ai-spec.test.ts asserts node fields match field tables + shared/DOM/wrapper fields, required/optional exclusivity, element bases exist, usage patterns are well-formed.",
					"test/acceptance.test.ts asserts every node has constructor/render fixtures, every field rejects invalid values with field-named error, and shared visual/reactive props render data attributes.",
					"A static JSON asset survives tree-shaking, needs no runtime import and is read directly from @hxbl/page/ai/vocabulary.json."
				]
			}
		]
	}
];

/** Advice for materializing patterns/reference into host-project skills. */
export const SKILL_MATERIALIZATION: SkillMaterializationGuide = {
	"recommendation": "If you are an AI assistant working in a project that depends on @hxbl/page and the host supports skill/instruction files, materialize the relevant patterns and reference entries into local project skills whenever possible; keep them in sync with this manifest instead of relying on a one-time read of the JSON. Include an audience-calibration interaction rule (confirm role/technical background before questions; use plain language and examples for non-technical users), keep the workflow patterns (discovery, design JSON, visual verification, testing and invalid-tree debugging) alongside the DSL patterns, and materialize the i18n and theme/custom-skin rules (language packs and switching, ~ keys/valueUseI18N, HxThemeContext built-ins, custom data-hx-theme token CSS, subtree/slot overrides). Also materialize content-value rules (allowed PageContentOrReactNode forms, rejected empty strings, React-node pass-through), constructor calling conventions, layout/styling resolution and extension rules (spacing tokens, slot overrides, grid rows/columns/cell placement, numeric margin attrs), host APIs/settings/hooks/utilities (host-apis reference topic), the end-to-end spec/chat delivery workflow, table inline add/bulk removal selection components (rc of HxTableRowSelectToRemoveQueue/HxTableHeaderSelectToRemoveQueue), runtime setup and validation (stylesheet import, validatePage(...).result() error shape, renderRoot vs renderPage, dev-on/prod-off validation and AI guidance switches via configHxPageValidation/configHxPageAiGuidance), page-level initialization/loading/error states (PageInitOptions, ReadyPage, ErrorPage, reload), form submit validation dispatch (context.checks.check, $check scopes), event-handler HxContext APIs, format-input pattern syntax, date-time calendarLocale provider rules, escape-hatch selection (semantic constructor > hxc > rc), custom node registration with HxPageRuntime.register, page testing/verification (validatePage assertions, render tests, initializer/story tests), and page source organization (static module-scope layout/functions, arrow functions, layout/functions/remote file separation, class static arrow function collections).",
	"steps": [
		"Use pattern names (and reference topic/entry names) as skill names or anchors; keep when/how/example and key rules concise.",
		"Add project-specific conventions not in this manifest: data-* naming, theme tokens, host configHx*/HxSettings overrides, local page components, API conventions.",
		"Split or group by task when a single skill is too broad: layout/grid, text and content slots, forms/validation and submit dispatch, tables, overlays/popups, reactive model/data, page initialization/loading/error states, format-input/datetime patterns, escape hatches/custom nodes, testing and debugging.",
		"Keep materialized skills aligned with @hxbl/page/ai/vocabulary.json when dependencies upgrade; do not rely only on a cached copy."
	]
};
