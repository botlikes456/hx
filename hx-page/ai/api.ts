import type {ApiPackage} from './types';

/** Complete catalog of public runtime exports from @hxbl/data, @hxbl/components and @hxbl/page. */
export const API_PACKAGES: readonly ApiPackage[] = [
	{
		"name": "@hxbl/data",
		"summary": "Reactive proxy model, path utilities, the ERO facade and the generic EventEmitter.",
		"groups": [
			{
				"name": "reactive-model-and-paths",
				"summary": "Create reactive models, subscribe to path changes and read or write nested paths.",
				"when": "Creating or mutating page/host models, reading or writing nested paths, subscribing to model changes, or navigating a reactive object hierarchy.",
				"rules": [
					"reactive(target, options?) wraps a plain object root in a reactive proxy and returns ReactiveRoot & T; nested objects and arrays become reactive on access; wrap array roots as {items: [...]}. ERO.reactive is the same function exposed through the ERO facade.",
					"ERO (alias ExposedReactiveObject) is the static facade: reactive/fake create roots; on/off subscribe with pathToRoot and handle(event); changeEventOf/emit build and dispatch events; rootOf/parentOf/pathToRoot/pathToParent/pathOf/loosePathOf navigate; revoke returns the plain underlying object; getValue/setValue/setValueSilent read and write paths.",
					"Path utilities are typed standalone helpers: parsePath(path) splits on dots; get(obj, path) returns PathValue<T,P> | undefined; set(obj, path, value) mutates and returns obj, creating intermediate objects/arrays and deleting properties for null values; array indices use [0] segments.",
					"In page code use ERO.reactive for root models and ERO.revoke(model) when sending plain payloads; page event handlers receive the model directly. Do not mirror reactive models into React state.",
					"Path syntax, wildcard matching, array mutations and subscription boundaries are documented in reference.json data-model."
				],
				"examples": [
					"const model = reactive({filter: {keyword: ''}, rows: []});\nERO.on(model, 'filter.keyword', (event) => console.log(event.newValue));\nset(model, 'filter.keyword', 'ada');",
					"const name = get(model, 'rows.[0].name');\nconst plain = ERO.revoke(model);"
				],
				"exports": [
					{
						"name": "ERO",
						"kind": "constant",
						"summary": "Convenience alias for ExposedReactiveObject. Use ERO for shorter, idiomatic access to reactive object utilities."
					},
					{
						"name": "ExposedReactiveObject",
						"kind": "class",
						"summary": "Static utility class providing the public API for working with reactive objects. This class provides methods for checking, observing, and managing reactive objects."
					},
					{
						"name": "get",
						"kind": "function",
						"summary": "Get a deeply nested value from an object using a path string"
					},
					{
						"name": "parsePath",
						"kind": "function",
						"summary": "Parse a dot-delimited path string into an array of path segments Supports both object property access (e.g. \"user.name\") and array index access (e.g. \"[0]\")"
					},
					{
						"name": "reactive",
						"kind": "function",
						"summary": "Creates a reactive object from the given target."
					},
					{
						"name": "set",
						"kind": "function",
						"summary": "Set a deeply nested value in an object using a path string Automatically creates intermediate objects/arrays if they don't exist"
					}
				]
			},
			{
				"name": "event-emitter",
				"summary": "Generic event-name emitter for non-model event channels.",
				"when": "Building a host integration that needs a simple named event bus rather than path-based model subscriptions.",
				"rules": [
					"EventEmitter (on/off/once/emit/offAll) is a generic event-name emitter. Prefer ERO.on/off for model paths; use EventEmitter only for non-model event channels."
				],
				"examples": [
					"const emitter = new EventEmitter();\nemitter.on('saved', (payload) => console.log(payload));\nemitter.emit('saved', {id: 1});"
				],
				"exports": [
					{
						"name": "EventEmitter",
						"kind": "class",
						"summary": "A simple event emitter that allows subscribing to and emitting events"
					}
				]
			}
		]
	},
	{
		"name": "@hxbl/components",
		"summary": "HX React components, providers, hooks, settings, utilities and calendar providers.",
		"groups": [
			{
				"name": "react-components",
				"summary": "Raw React UI components exported by @hxbl/components for host React code and React content.",
				"when": "Rendering an HX component directly in a React app, inside rc(...) page content, or inside a custom page node renderer.",
				"rules": [
					"Each Hx* component accepts HxCommonProps (size/spacing/border/flex-cell/grid-cell tokens), HxStdProps (visible/change), HxEditProps (disabled) and, for form controls, $model/$field. Inside page trees prefer the semantic page constructors from vocabulary.json nodes so fields, defaults, validation and model propagation are checked by validatePage.",
					"Form controls participate in automatic $model propagation; HxRoot and its providers supply theme, language, checks, overlays and tooltips. Components render data-hx-* markers and styling slots instead of class hooks; do not reimplement behavior that a page node already provides."
				],
				"examples": [
					"import {HxButton, HxInput} from '@hxbl/components';\nconst view = <HxButton color=\"primary\">Save</HxButton>;"
				],
				"exports": [
					{
						"name": "HxAlert",
						"kind": "component",
						"summary": "Base alert dialog component Renders a modal alert with icon, message, and customizable action buttons Supports built-in alert types with predefined icons and colors, or custom icon Automatically adjusts button alignme..."
					},
					{
						"name": "HxCheckMessage",
						"kind": "component"
					},
					{
						"name": "HxDialog",
						"kind": "component"
					},
					{
						"name": "HxDrawer",
						"kind": "component"
					},
					{
						"name": "HxErrorAlert",
						"kind": "component",
						"summary": "Error alert variant with red error icon and OK button"
					},
					{
						"name": "HxErrorToast",
						"kind": "component",
						"summary": "Error toast variant with red error icon and Dismiss button, does NOT auto close by default"
					},
					{
						"name": "HxInfoAlert",
						"kind": "component",
						"summary": "Info alert variant with blue info icon and OK button"
					},
					{
						"name": "HxInfoToast",
						"kind": "component",
						"summary": "Info toast variant with blue info icon and Dismiss button, auto closes after default delay"
					},
					{
						"name": "HxOverlay",
						"kind": "component",
						"summary": "Overlay template component. Registers an overlay with the overlay system using the provided ID. Does not render anything until HxOverlayContext.show() is called with the matching ID."
					},
					{
						"name": "HxOverlayBackdrop",
						"kind": "component",
						"summary": "Overlay backdrop component. Renders a semi-transparent overlay behind overlay content that blocks interaction with the page. Handles smooth enter/exit animations using CSS transitions. Automatically locks body scroll..."
					},
					{
						"name": "HxOverlayContent",
						"kind": "component",
						"summary": "Overlay content container component Renders the main overlay content wrapper with proper ARIA role for accessibility Automatically propagates the reactive model to all child components"
					},
					{
						"name": "HxOverlayPortal",
						"kind": "component",
						"summary": "Overlay portal component. Renders overlay content into `document.body` using React Portal to escape parent stacking contexts. Provides overlay instance context to all child overlay components. Applies current theme an..."
					},
					{
						"name": "HxOverlayPortalRoot",
						"kind": "component"
					},
					{
						"name": "HxQuestionAlert",
						"kind": "component",
						"summary": "Question/confirmation alert component Renders an alert with a question mark icon and two buttons: No (cancel) and Yes (confirm)"
					},
					{
						"name": "HxQuestionToast",
						"kind": "component",
						"summary": "Question toast variant with a question icon and Dismiss button, auto closes after default delay"
					},
					{
						"name": "HxSuccessAlert",
						"kind": "component",
						"summary": "Success alert variant with green success icon and OK button"
					},
					{
						"name": "HxSuccessToast",
						"kind": "component",
						"summary": "Success toast variant with green success icon and Dismiss button, auto closes after default delay"
					},
					{
						"name": "HxToast",
						"kind": "component",
						"summary": "Toast notification component Lightweight, non-intrusive notification that appears at the edge of the screen Does not block user interaction with the rest of the page Supports auto-dismiss with animated progress indica..."
					},
					{
						"name": "HxTooltip",
						"kind": "component"
					},
					{
						"name": "HxTooltipPortal",
						"kind": "component"
					},
					{
						"name": "HxWarnAlert",
						"kind": "component",
						"summary": "Warning alert variant with orange warning icon and OK button"
					},
					{
						"name": "HxWarnToast",
						"kind": "component",
						"summary": "Warning toast variant with orange warning icon and Dismiss button, auto closes after default delay"
					}
				]
			},
			{
				"name": "semantic-html-components",
				"summary": "PenetrableBasic, the predefined semantic HTML components and HxFragment.",
				"when": "Building semantic HTML wrappers in React or page content while keeping HX $model propagation.",
				"rules": [
					"PenetrableBasic(tag) returns a ref-forwarding component forwarding extra DOM props and propagating optional $model to HX children; predefined exports HxMain/HxHeader/HxFooter/HxNav/HxAside/HxSection/HxArticle/HxBlockquote/HxDiv/HxSpan/HxH1-HxH6/HxP/HxPre/HxCode/HxUl/HxOl/HxLi/HxDl/HxDd/HxDt/HxFragment. They interpret only $model (and ref); HxCommonProps such as paddingX are NOT interpreted — use style/className. HxFragment adds no DOM and requires $model; model propagation reaches HX children only."
				],
				"examples": ["const wrapper = <HxSection style={{padding: 16}}><HxP>Total</HxP></HxSection>;"],
				"exports": [
					{
						"name": "HxArticle",
						"kind": "component"
					},
					{
						"name": "HxAside",
						"kind": "component"
					},
					{
						"name": "HxBlockquote",
						"kind": "component"
					},
					{
						"name": "HxCode",
						"kind": "component"
					},
					{
						"name": "HxDd",
						"kind": "component"
					},
					{
						"name": "HxDiv",
						"kind": "component"
					},
					{
						"name": "HxDl",
						"kind": "component"
					},
					{
						"name": "HxDt",
						"kind": "component"
					},
					{
						"name": "HxFooter",
						"kind": "component"
					},
					{
						"name": "HxFragment",
						"kind": "component"
					},
					{
						"name": "HxH1",
						"kind": "component"
					},
					{
						"name": "HxH2",
						"kind": "component"
					},
					{
						"name": "HxH3",
						"kind": "component"
					},
					{
						"name": "HxH4",
						"kind": "component"
					},
					{
						"name": "HxH5",
						"kind": "component"
					},
					{
						"name": "HxH6",
						"kind": "component"
					},
					{
						"name": "HxHeader",
						"kind": "component"
					},
					{
						"name": "HxLi",
						"kind": "component"
					},
					{
						"name": "HxMain",
						"kind": "component"
					},
					{
						"name": "HxNav",
						"kind": "component"
					},
					{
						"name": "HxOl",
						"kind": "component"
					},
					{
						"name": "HxP",
						"kind": "component"
					},
					{
						"name": "HxPre",
						"kind": "component"
					},
					{
						"name": "HxSection",
						"kind": "component"
					},
					{
						"name": "HxSpan",
						"kind": "component"
					},
					{
						"name": "HxUl",
						"kind": "component"
					},
					{
						"name": "PenetrableBasic",
						"kind": "component"
					}
				]
			},
			{
				"name": "icon-components",
				"summary": "Named React SVG icon components exported by @hxbl/components.",
				"when": "Rendering an HX icon directly in React code or picking a valid icon name for the page icon(name) node.",
				"rules": [
					"Icon exports are React SVG components with a 15x15 viewBox and currentColor fill; size and color come from style/className or the page icon node props. ICON_NAMES in @hxbl/page lists every valid icon name; $hx-icon $attrs accepts any data-* or ordinary DOM attributes."
				],
				"examples": [
					"import {ArrowDown} from '@hxbl/components';\nconst iconView = <ArrowDown style={{color: 'var(--hx-color-primary)'}} />;"
				],
				"exports": [
					{
						"name": "Archive",
						"kind": "component"
					},
					{
						"name": "ArrowBottomLeft",
						"kind": "component"
					},
					{
						"name": "ArrowBottomRight",
						"kind": "component"
					},
					{
						"name": "ArrowDown",
						"kind": "component"
					},
					{
						"name": "ArrowLeft",
						"kind": "component"
					},
					{
						"name": "ArrowRight",
						"kind": "component"
					},
					{
						"name": "ArrowTopLeft",
						"kind": "component"
					},
					{
						"name": "ArrowTopRight",
						"kind": "component"
					},
					{
						"name": "ArrowUp",
						"kind": "component"
					},
					{
						"name": "Asterisk",
						"kind": "component",
						"summary": "https://www.svgrepo.com/collection/unicons-line-icons/"
					},
					{
						"name": "Calendar",
						"kind": "component"
					},
					{
						"name": "CaretDown",
						"kind": "component"
					},
					{
						"name": "CaretLeft",
						"kind": "component"
					},
					{
						"name": "CaretRight",
						"kind": "component"
					},
					{
						"name": "CaretUp",
						"kind": "component"
					},
					{
						"name": "Check",
						"kind": "component"
					},
					{
						"name": "ChevronDown",
						"kind": "component"
					},
					{
						"name": "ChevronLeft",
						"kind": "component"
					},
					{
						"name": "ChevronRight",
						"kind": "component"
					},
					{
						"name": "ChevronUp",
						"kind": "component"
					},
					{
						"name": "Clear",
						"kind": "component"
					},
					{
						"name": "Clock",
						"kind": "component"
					},
					{
						"name": "Close",
						"kind": "component"
					},
					{
						"name": "Collapse",
						"kind": "component"
					},
					{
						"name": "CollapseV",
						"kind": "component"
					},
					{
						"name": "Cross1",
						"kind": "component"
					},
					{
						"name": "DotsX",
						"kind": "component"
					},
					{
						"name": "DotsY",
						"kind": "component"
					},
					{
						"name": "DoubleArrowDown",
						"kind": "component"
					},
					{
						"name": "DoubleArrowLeft",
						"kind": "component"
					},
					{
						"name": "DoubleArrowRight",
						"kind": "component"
					},
					{
						"name": "DoubleArrowUp",
						"kind": "component"
					},
					{
						"name": "Download",
						"kind": "component"
					},
					{
						"name": "Error",
						"kind": "component"
					},
					{
						"name": "Exclamation",
						"kind": "component"
					},
					{
						"name": "Expand",
						"kind": "component"
					},
					{
						"name": "ExpandV",
						"kind": "component"
					},
					{
						"name": "EyeClosed",
						"kind": "component"
					},
					{
						"name": "EyeNone",
						"kind": "component"
					},
					{
						"name": "EyeOpen",
						"kind": "component"
					},
					{
						"name": "FileText",
						"kind": "component"
					},
					{
						"name": "Filter",
						"kind": "component"
					},
					{
						"name": "House",
						"kind": "component"
					},
					{
						"name": "Info",
						"kind": "component"
					},
					{
						"name": "Link2",
						"kind": "component"
					},
					{
						"name": "LinkBreak",
						"kind": "component"
					},
					{
						"name": "MagnifyingGlass",
						"kind": "component"
					},
					{
						"name": "Margin",
						"kind": "component"
					},
					{
						"name": "Minus",
						"kind": "component"
					},
					{
						"name": "Plus",
						"kind": "component"
					},
					{
						"name": "Question",
						"kind": "component"
					},
					{
						"name": "Sort",
						"kind": "component"
					},
					{
						"name": "SortAsc",
						"kind": "component",
						"summary": "SortAsc: https://www.svgrepo.com/collection/zest-interface-icons/"
					},
					{
						"name": "SortDesc",
						"kind": "component",
						"summary": "SortDesc: https://www.svgrepo.com/collection/zest-interface-icons/"
					},
					{
						"name": "Success",
						"kind": "component"
					},
					{
						"name": "Trash",
						"kind": "component"
					},
					{
						"name": "TriangleDown",
						"kind": "component"
					},
					{
						"name": "TriangleLeft",
						"kind": "component"
					},
					{
						"name": "TriangleRight",
						"kind": "component"
					},
					{
						"name": "TriangleUp",
						"kind": "component"
					},
					{
						"name": "Update",
						"kind": "component"
					},
					{
						"name": "Upload",
						"kind": "component"
					},
					{
						"name": "ZoomIn",
						"kind": "component"
					},
					{
						"name": "ZoomOut",
						"kind": "component"
					}
				]
			},
			{
				"name": "table-selection-components",
				"summary": "Predefined React context components for table row/header selection inside table cells and headers.",
				"when": "Adding remove-queue or category selection checkboxes to a table through page rc(...) or custom React cells.",
				"rules": [
					"HxTableRowSelectToRemoveQueue (row checkbox toggles remove-queue membership), HxTableHeaderSelectToRemoveQueue (header select-all for rendered rows), HxTableRowSelectToCategory({name}), HxTableHeaderSelectToCategory({name}). These are plain React context components — in page DSL place them with rc(...) inside columns[].content / headers[].title (e.g. rc(HxTableRowSelectToRemoveQueue)), not hxc.",
					"Page DSL built-in table removal (buttons.removeSelectedRows) reads the remove queue populated by those components; acrossPagesRemoveQueue controls whether selections survive paging. For custom row operations use nested cells/group rows or a model-bound checkbox column and page event handlers; avoid directly mutating table-internal queue state from DOM code."
				],
				"examples": [
					"table({buttons: {removeSelectedRows: true}, headers: [{title: rc(HxTableHeaderSelectToRemoveQueue), width: 40}, {title: 'Name'}], columns: [{content: rc(HxTableRowSelectToRemoveQueue)}, {content: label({$field: 'name'})}]})"
				],
				"exports": [
					{
						"name": "HxTableHeaderSelectToCategory",
						"kind": "component",
						"summary": "a checkbox to select/deselect rows in header to category"
					},
					{
						"name": "HxTableHeaderSelectToRemoveQueue",
						"kind": "component",
						"summary": "a checkbox to select/deselect rows in header to remove queue"
					},
					{
						"name": "HxTableRowSelectToCategory",
						"kind": "component",
						"summary": "a checkbox to select/deselect row to category"
					},
					{
						"name": "HxTableRowSelectToRemoveQueue",
						"kind": "component",
						"summary": "a checkbox to select/deselect row to remove queue"
					}
				]
			},
			{
				"name": "hocs-and-wrapped-components",
				"summary": "HOCs and pre-wrapped components for validation and labels, plus HxInputBox.",
				"when": "Building custom HX components with validation/label wrappers or using prebuilt HxWithCheck* controls in host React code.",
				"rules": [
					"HxWithCheck(C) wraps a reactive component with validation using per-instance $supplyOn; HxWithCheckWithSupplyOn(C, {$supplyOn}) supplies the monitor path at creation time (the pre-built HxWithCheck* components use HxWithCheckWithSingleFieldOptions). Wrapper props: $check, alwaysKeepMessageDOM, $domCheckBox, $domCheckMsg; it supplies $supplyOn from $field for single-field components and resolves $visible/$disabled/$readonly.",
					"HxWithLabel(C) wraps any reactive component with a label row; props $label, $labelTooltip, $domLabelBox; layout placement props are consumed by the wrapper. Create wrapped components once at module scope (not inside render) to keep identity stable. HxInputBox is the shared input box used by input/format-input (prefix/placeholder/suffix, $box DOM groups)."
				],
				"examples": [
					"const CustomField = HxWithCheck(CustomInput);\nconst view = <CustomField $model={form} $field=\"name\" $label=\"Name\" $check={{handle: (_e, m) => m.name ? undefined : 'Required'}} />;"
				],
				"exports": [
					{
						"name": "HxInputBox",
						"kind": "component"
					},
					{
						"name": "HxWithCheck",
						"kind": "component",
						"summary": "Higher-order component that adds form validation capabilities to any reactive component, with `$supplyOn` supplied on each instance through props."
					},
					{
						"name": "HxWithCheckCheckbox",
						"kind": "constant"
					},
					{
						"name": "HxWithCheckDateTimePicker",
						"kind": "constant"
					},
					{
						"name": "HxWithCheckFormatInput",
						"kind": "constant"
					},
					{
						"name": "HxWithCheckInput",
						"kind": "constant",
						"summary": "Input component with built-in form validation features. Supports all HxInput props plus additional validation rules from HxWithCheck."
					},
					{
						"name": "HxWithCheckMCheckbox",
						"kind": "constant",
						"summary": "HxMCheckbox component integrated with form validation capabilities Automatically shows validation messages and error states"
					},
					{
						"name": "HxWithCheckMRadio",
						"kind": "constant",
						"summary": "HxMRadio component integrated with form validation capabilities Automatically shows validation messages and error states"
					},
					{
						"name": "HxWithCheckMSelect",
						"kind": "constant",
						"summary": "MSelect component wrapped with validation capabilities"
					},
					{
						"name": "HxWithCheckRadio",
						"kind": "constant"
					},
					{
						"name": "HxWithCheckSelect",
						"kind": "constant",
						"summary": "Select component wrapped with validation capabilities"
					},
					{
						"name": "HxWithCheckTextarea",
						"kind": "constant",
						"summary": "Textarea component with built-in form validation features. Supports all HxTextarea props plus additional validation rules from HxWithCheck."
					},
					{
						"name": "HxWithCheckUpload",
						"kind": "constant"
					},
					{
						"name": "HxWithCheckWithSingleFieldOptions",
						"kind": "constant"
					},
					{
						"name": "HxWithCheckWithSupplyOn",
						"kind": "component",
						"summary": "Higher-order component that adds form validation capabilities to any reactive component. Wraps the base component and automatically displays validation error messages below it. Supports custom validation rules and rea..."
					},
					{
						"name": "HxWithLabel",
						"kind": "component",
						"summary": "Higher-order component that adds a label row above any reactive component. The label is rendered through HxLabel, so i18n keys prefixed with \"~\" are translated. An optional tooltip is attached to an icon next to the l..."
					}
				]
			},
			{
				"name": "root-providers-and-contexts",
				"summary": "HxRoot and the provider/context stack that supplies theme, language, hierarchy, validation, tooltips and overlays.",
				"when": "Wrapping an HX React tree, building a host shell, or reading/writing theme, language, overlay, tooltip or hierarchy contexts.",
				"rules": [
					"HxRoot (exported) accepts {$handle?, resetHtmlStyles?, resetBodyStyles?, children}. $handle is a unique root id (auto-generated 'root...' when omitted) exposed as data-hx-root-handle; reset flags default true and toggle data-hx-reset-styles on html/body. renderRoot wraps pages in HxRoot; renderPage does not.",
					"HxRoot nests in order: theme provider -> global reset -> language provider -> hierarchy provider -> with-check provider -> tooltip provider -> overlay provider -> root DOM element. Do not duplicate these providers inside a page rendered with renderRoot; when using renderPage or raw React components outside HxRoot, wrap the tree with HxRoot (or the matching providers).",
					"Context objects/hooks for host React code: useHxContext() (returns {theme, language, checks, tooltip, overlay, hierarchy, forceUpdate}), useHxTheme(), useHxLanguage(), useHxWithCheck(), useHxTooltip(), useHxOverlay(), useHxOverlayTemplate(), useHxOverlayInstance(), useHxHierarchy(), useHxHierarchyBound(ref); findClosestHxOverlayInstance(context) resolves the nearest overlay inside overlay content. Static facades HxThemeContext and HxLanguageContext work outside React for theme/language switching; overlay operations inside React use useHxOverlay() / inside page handlers use context.overlay.",
					"HxDOMRoot renders div[data-hx-root][data-hx-theme][data-hx-language][data-hx-root-handle]; overlay/popup/toast/tooltip portals mount div[data-hx-portal-root] with the same theme/language so portal CSS selects them too.",
					"HxHierarchyProvider attaches component context chains (HxRootContext, HxPanelContext, HxTabsContext, HxTabHeaderContext, HxTabBodyContext, HxOverlayInstanceContext, HxTableContext, HxTableBodyContext, HxTableBodyRowContext, HxTableBodyCellContext and custom contexts) mirrored from the React tree; portal content resolves declaration-site ancestors. DOM-bound contexts carry data-hx-hierarchy-context; from DOM use closestComponentContextOf(el, 'HxPanelContext'), componentContexts(el), componentContextsAndNames(el).",
					"Event-driven provider contexts: HxPanelProvider/useHxPanel (checkCollapsed/collapse/expand), HxTabHeaderProvider, HxTabBodyProvider, HxTabsProvider/useHxTabs (getActiveMarkAndIndex, checkActive, checkActiveable, active, doActive, activeChanged), HxSelectOptionsProvider/useHxSelectOptions (askOptions/optionsLoad/optionsChange/valueChange), HxOverlayInternalContextProvider (hide/hideComplete; internal), HxUploadProvider (internal). Each method has on/off listener counterparts; these are event channels, not React state stores."
				],
				"examples": [
					"import {HxRoot, HxThemeContext} from '@hxbl/components';\nconst app = <HxRoot><App /></HxRoot>;\nHxThemeContext.switchTo('dark');"
				],
				"exports": [
					{
						"name": "HxHierarchyProvider",
						"kind": "component",
						"summary": "Wrap a component context into the hierarchy and provide it to the subtree. The created wrapper chains onto the hierarchy context of the enclosing provider, if any, mirroring the React tree."
					},
					{
						"name": "HxLanguageContext",
						"kind": "class",
						"summary": "Internationalization context interface Defines core operation methods for internationalization functionality. it is singleton, all functions are static, and when you call - \"switchTo\" to switch language code, - \"setLa..."
					},
					{
						"name": "HxLanguageKey",
						"kind": "constant",
						"summary": "Key for storing language setting in localStorage"
					},
					{
						"name": "HxLanguageProvider",
						"kind": "component",
						"summary": "Internationalization context provider component Wraps application root component to provide internationalization functionality"
					},
					{
						"name": "HxLC",
						"kind": "constant"
					},
					{
						"name": "HxOverlayInstanceProvider",
						"kind": "component",
						"summary": "provide a hide function to enable the hide overlay for internal components"
					},
					{
						"name": "HxOverlayInternalContextProvider",
						"kind": "component"
					},
					{
						"name": "HxOverlayProvider",
						"kind": "component",
						"summary": "Provider component for HxOverlayContext Wraps application to provide overlay management capabilities to all child components"
					},
					{
						"name": "HxOverlayTemplateProvider",
						"kind": "component",
						"summary": "allow multiple instances for one overlay template. which means the passed-in children is a template of overlay."
					},
					{
						"name": "HxPanelProvider",
						"kind": "component"
					},
					{
						"name": "HxPopupProvider",
						"kind": "component",
						"summary": "Popup provider component that manages popup state and context Renders trigger element and portals popup content to document body"
					},
					{
						"name": "HxRoot",
						"kind": "component"
					},
					{
						"name": "HxSelectOptionsHolder",
						"kind": "component",
						"summary": "Options holder component that preloads options even when popup is closed This allows async options to load in the background for faster popup opening"
					},
					{
						"name": "HxSelectOptionsProvider",
						"kind": "component"
					},
					{
						"name": "HxTabBodyProvider",
						"kind": "component"
					},
					{
						"name": "HxTabHeaderProvider",
						"kind": "component"
					},
					{
						"name": "HxTableBodyCellProvider",
						"kind": "component"
					},
					{
						"name": "HxTableBodyProvider",
						"kind": "component"
					},
					{
						"name": "HxTableBodyRowProvider",
						"kind": "component"
					},
					{
						"name": "HxTableProvider",
						"kind": "component"
					},
					{
						"name": "HxTabsProvider",
						"kind": "component",
						"summary": "HxTabs Provider Component Wraps the tabs component tree and provides the tabs context to all child components Creates a new event emitter instance to manage all tab state and communication"
					},
					{
						"name": "HxThemeContext",
						"kind": "class"
					},
					{
						"name": "HxThemeKey",
						"kind": "constant",
						"summary": "Key for storing them setting in localStorage"
					},
					{
						"name": "HxThemeProvider",
						"kind": "component",
						"summary": "Provide a context to its children, enabling them to call functions exposed by the theme context to switch or clear the theme. The predefined theme codes are `\"light\"` and `\"dark\"`. Additionally, custom themes can be d..."
					},
					{
						"name": "HxTooltipProvider",
						"kind": "component",
						"summary": "Provider component for HxTooltipContext Wraps application to provide tooltip management capabilities to all child components"
					},
					{
						"name": "HxWithCheckProvider",
						"kind": "component",
						"summary": "Provider component for HxWithCheckContext HxContextProvider mounts it, so a subtree shares one check registry"
					}
				]
			},
			{
				"name": "hooks-and-context-consumers",
				"summary": "Exported React hooks for custom components, triggers, popups, select options, tables, tabs, panels and model monitors.",
				"when": "Building custom React components, triggers, popups, table/tab/panel integrations or reading HX contexts inside React content.",
				"rules": [
					"Core/context hooks: useHxContext, useHxTheme, useHxLanguage, useHxWithCheck, useHxTooltip, useHxOverlay, useHxOverlayTemplate, useHxOverlayInstance, useHxHierarchy, useHxHierarchyBound.",
					"Utility hooks: useForceUpdate (re-render only the calling component), useDualRef, useDelayedFunc(defaultTimeout=100), useFuncResultRef, usePropsToDomExpose, useDataMonitor (handles $visible/$disabled/$readonly/$change), useCheckMonitor, computeMonitorPaths.",
					"Component-family hooks: usePopupVisibleRef + useHxPopup (popup trigger/outside-click/scroll handling and popup content control), useSelectOptions + useHxSelectOptions (option loading/subscription; useSelectOptions returns {options, loaded} ref), useHxPanel, useHxTabs, useHxTabHeader, useHxTabBody, findClosestHxTabs/findClosestHxTabBody, useHxTable, useHxTableBody, useHxTableBodyRow, useHxTableBodyCell, findClosestHxPanel/findClosestHxTable/findClosestHxTableBodyRow/findClosestHxTableBodyCell/findClosestHxTabHeader/findClosestHxOverlayInstance.",
					"Not exported from the package barrel (internal): useHxUpload, useAcceptCheck, HxDatePicker internal focus/state hooks, useHxPopupInternalContext, HxOverlayInternalContext; do not import internal modules by path; build custom behavior on the exported hooks/context components.",
					"Rules of thumb: call hooks only inside React components (rc content or custom page node renderers), never inside page DSL event handler code (use the third handler argument context instead). useForceUpdate re-renders only the calling component; context.forceUpdate does the same for page handlers. useDataMonitor subscribes monitors and must receive stable $model/$field/$visible/$disabled/$readonly/$change props."
				],
				"examples": [
					"const {forceUpdate} = useHxContext();\nconst {overlay} = useHxOverlay();"
				],
				"exports": [
					{
						"name": "computeMonitorPaths",
						"kind": "function",
						"summary": "compute the monitor paths. given on path(s) will be transformed to path to root."
					},
					{
						"name": "findClosestHxOverlayInstance",
						"kind": "function"
					},
					{
						"name": "findClosestHxPanel",
						"kind": "function"
					},
					{
						"name": "findClosestHxTabBody",
						"kind": "function"
					},
					{
						"name": "findClosestHxTabHeader",
						"kind": "function"
					},
					{
						"name": "findClosestHxTable",
						"kind": "function"
					},
					{
						"name": "findClosestHxTableBodyCell",
						"kind": "function"
					},
					{
						"name": "findClosestHxTableBodyRow",
						"kind": "function"
					},
					{
						"name": "findClosestHxTabs",
						"kind": "function"
					},
					{
						"name": "useCheckMonitor",
						"kind": "hook"
					},
					{
						"name": "useDataMonitor",
						"kind": "hook"
					},
					{
						"name": "useDelayedFunc",
						"kind": "hook",
						"summary": "React hook for managing delayed execution of functions. Functions are executed after a specified timeout unless cleared or replaced. Supports multiple independent functions identified by unique keys."
					},
					{
						"name": "useDualRef",
						"kind": "hook",
						"summary": "Creates a ref to put on an element and keeps a forwarded ref in sync with it. The returned object is stable across renders. The forwarded ref is set when the element is attached and cleared when the element is detache..."
					},
					{
						"name": "useForceUpdate",
						"kind": "hook",
						"summary": "Returns a dispatch that re-renders only the component that calls this hook. The dispatch is local to the hook owner: it does not reach the context provider and does not re-render components outside the caller's subtre..."
					},
					{
						"name": "useFuncResultRef",
						"kind": "hook",
						"summary": "Creates a ref whose `current` value is the result of `func`. Unlike `useRef(func())`, where the argument is re-evaluated on every render and the result discarded, `func` runs exactly once (as a lazy `useState` initial..."
					},
					{
						"name": "useHxContext",
						"kind": "hook"
					},
					{
						"name": "useHxHierarchy",
						"kind": "hook",
						"summary": "Read the hierarchy context of the nearest enclosing provider"
					},
					{
						"name": "useHxHierarchyBound",
						"kind": "hook",
						"summary": "Bind the nearest hierarchy context to a DOM element for the element's lifetime: binds on mount and unbinds on unmount. Does nothing when there is no provider above."
					},
					{
						"name": "useHxLanguage",
						"kind": "hook",
						"summary": "Hook for accessing internationalization context Use in components to call internationalization related methods"
					},
					{
						"name": "useHxOverlay",
						"kind": "hook",
						"summary": "React hook to access overlay context"
					},
					{
						"name": "useHxOverlayInstance",
						"kind": "hook"
					},
					{
						"name": "useHxOverlayInternalContext",
						"kind": "hook"
					},
					{
						"name": "useHxOverlayTemplate",
						"kind": "hook"
					},
					{
						"name": "useHxPanel",
						"kind": "hook"
					},
					{
						"name": "useHxPopup",
						"kind": "hook",
						"summary": "Hook to access popup context"
					},
					{
						"name": "useHxSelectOptions",
						"kind": "hook"
					},
					{
						"name": "useHxTabBody",
						"kind": "hook",
						"summary": "Access the nearest tab body context to activate this tab or query its state from inside tab content."
					},
					{
						"name": "useHxTabHeader",
						"kind": "hook",
						"summary": "Access the nearest tab header context to activate this tab or query its state from a tab header."
					},
					{
						"name": "useHxTable",
						"kind": "hook"
					},
					{
						"name": "useHxTableBody",
						"kind": "hook"
					},
					{
						"name": "useHxTableBodyCell",
						"kind": "hook"
					},
					{
						"name": "useHxTableBodyRow",
						"kind": "hook"
					},
					{
						"name": "useHxTabs",
						"kind": "hook",
						"summary": "Custom hook to access the HxTabs context Must be used within a child component of HxTabsProvider"
					},
					{
						"name": "useHxTheme",
						"kind": "hook"
					},
					{
						"name": "useHxTooltip",
						"kind": "hook",
						"summary": "React hook to access tooltip context"
					},
					{
						"name": "useHxWithCheck",
						"kind": "hook",
						"summary": "React hook to access the check registry"
					},
					{
						"name": "usePopupVisibleRef",
						"kind": "hook",
						"summary": "Visibility state manager with listener installation/uninstallation Manages external event listeners for outside click, scroll and resize Automatically cleans up listeners when popup is closed or component unmounts"
					},
					{
						"name": "usePropsToDomExpose",
						"kind": "hook"
					},
					{
						"name": "useSelectOptions",
						"kind": "hook"
					}
				]
			},
			{
				"name": "input-hooks-and-helpers",
				"summary": "Hooks and helpers shared by HxInput/HxFormatInput for controlled text, IME composition, blur/Enter commit and value conversion.",
				"when": "Extending text input behavior or building a custom input-like component on top of the HxInput internals.",
				"rules": [
					"useHxInputValueChangeAndCommit and useHxInputCompositionHandlers implement controlled-text updates, IME composition and commit timing; the create*Handler helpers wire focus, keyDown, compositionStart, compositionEnd and blur events, while createCommitCurrentValue and createOnTextValueChange construct the commit/value-change callbacks and defaultHxInputFromModel derives the displayed string from a model value.",
					"Prefer HxInput/HxFormatInput or the page input node unless extending input behavior. Wire handlers with matching HxInput props and follow emitChangeDelay/emitChangeOnBlur rules in reference.json field-semantics."
				],
				"examples": ["const view = <HxInput $model={form} $field=\"name\" />; // prefer HxInput; helpers are for custom input components"],
				"exports": [
					{
						"name": "createCommitCurrentValue",
						"kind": "function",
						"summary": "Creates a commit handler that persists the current input display value to the data model and emits a change event when the value has actually changed. The handler compares the current input text (converted to a normal..."
					},
					{
						"name": "createHxInputBlurHandler",
						"kind": "function",
						"summary": "Handle input blur event - Clears pending debounced updates only when in debounce mode - Updates model immediately if emitChangeOnBlur is true"
					},
					{
						"name": "createHxInputCompositionEndHandler",
						"kind": "function"
					},
					{
						"name": "createHxInputCompositionStartHandler",
						"kind": "function"
					},
					{
						"name": "createHxInputFocusHandler",
						"kind": "function",
						"summary": "Focus event handler - handles select-all behavior and propagates to custom handler"
					},
					{
						"name": "createHxInputKeyDownHandler",
						"kind": "function",
						"summary": "Handle keyboard input events. Only active when emitChangeOnBlur is true: - Pressing Enter key commits the current value immediately (same behavior as blur event) - Supports form submission workflows without requiring..."
					},
					{
						"name": "createOnTextValueChange",
						"kind": "function",
						"summary": "Creates a text value change handler that synchronizes the input display value to the data model with configurable update strategies. **Update modes** (controlled by `emitChangeOnBlur` and `emitChangeDelay`): - **Compo..."
					},
					{
						"name": "defaultHxInputFromModel",
						"kind": "function"
					},
					{
						"name": "useHxInputCompositionHandlers",
						"kind": "hook"
					},
					{
						"name": "useHxInputValueChangeAndCommit",
						"kind": "hook"
					}
				]
			},
			{
				"name": "settings-and-config",
				"summary": "HxSettings fluent/setup API, configHx* functions and exported default constants.",
				"when": "Configuring project-wide component defaults, root language/theme/value-format defaults or validation dispatch defaults.",
				"rules": [
					"HxSettings (exported from @hxbl/components) has fluent methods HxSettings.<group>(settings) returning HxSettings, and HxSettings.setup({<group>: settings, ...}) dispatching each non-null group to the matching configHx* function. Groups: root, label, badge, input, formatInput, textarea, checkbox, triphaseCheckbox, mCheckbox, radio, mRadio, select, mSelect, optionsLabel, datetimePicker, upload, button, actions, separator, callout, box, flex, grid, panel, buttonBar, tabs, table, pagination, overlay, tooltip, withCheck, withPopup, withCheckContext. configHxWithPopup controls popup zIndex/gapToEdge/showAnimationTime/closeAnimationTime; configHxWithCheckContext controls check dispatch defaults.",
					"Each component module also exports its configHx<Name>(settings) directly (configHxButton, configHxFlex, configHxGrid, configHxTable, configHxOverlay, configHxDateTimePicker, configHxWithCheck, configHxWithPopup, configHxTooltip, configHxWithCheckContext, ...). Component-level defaults are read at render time, so calling configHx* later affects subsequent renders; explicit node props always win.",
					"configHxRoot(settings) covers only app-level defaults: resetHtmlStyles, resetBodyStyles, themeCode, languageCode, datetimeValueFormat, dateValueFormat, timeValueFormat. root defaults are captured when HxRoot/HxLanguageProvider/HxThemeProvider initialize (and HX-LANGUAGE/HX-THEME localStorage takes precedence for language/theme), so call configHxRoot before mounting HxRoot; changing it later does not update an initialized root. Constants exported: HxDefaultLanguageCode='en', HxDefaultThemeCode='light', HxModelDateFormat='y/m/d', HxModelTimeFormat='h:n:s', HxModelDateTimeFormat='y/m/dTh:n:s'.",
					"Generated node field metadata carries default/defaultConfig per field: scan the host app for both configHx* and HxSettings calls (and HxSettings.setup) to know effective defaults and omit props equal to them. Component configHx* functions generally ignore empty strings and trim string values; number/boolean settings use nullish coalescing.",
					"Use slots/tokens for visual overrides on a page/subtree, configHx*/HxSettings for project-wide component defaults, configHxRoot only for root language/theme/reset/value-format defaults, and configHxWithCheckContext for check dispatch defaults (autoFocusFirst, ignoreWarn, invokeTimeout).",
					"HxFormatDefaultDatePattern, HxFormatDefaultTimePattern and HxFormatDefaultDateTimePattern hold the default page display patterns; HxFormatInputPatternKitsInner and the format-input kit classes register/parse @n/@i/@d patterns."
				],
				"examples": [
					"HxSettings.setup({button: {uppercase: false}, grid: {columns: 12}});\nconfigHxRoot({themeCode: 'dark'});"
				],
				"exports": [
					{
						"name": "configHxActions",
						"kind": "function",
						"summary": "Configure global default settings for all HxActions component instances Should be called once during app initialization before rendering any components Automatically validates and normalizes z-index and gapToEdge valu..."
					},
					{
						"name": "configHxBadge",
						"kind": "function"
					},
					{
						"name": "configHxBox",
						"kind": "function",
						"summary": "Configure global default settings for all HxBox components. Use this function to set application-wide defaults for Box container styling."
					},
					{
						"name": "configHxButton",
						"kind": "function"
					},
					{
						"name": "configHxButtonBar",
						"kind": "function",
						"summary": "Configure global default settings for all HxButtonBar instances Should be called once during app initialization before rendering components"
					},
					{
						"name": "configHxCallout",
						"kind": "function",
						"summary": "Configure global default settings for all HxCallout components. Use this function to set application-wide defaults for Box container styling."
					},
					{
						"name": "configHxCheckbox",
						"kind": "function",
						"summary": "Configure global default settings for all HxCheckbox instances"
					},
					{
						"name": "configHxDateTimePicker",
						"kind": "function",
						"summary": "Configure global datetime-picker component settings"
					},
					{
						"name": "configHxFlex",
						"kind": "function",
						"summary": "Configure global default settings for all HxFlex components. Use this function to set application-wide defaults for Flex layout behavior."
					},
					{
						"name": "configHxFormatInput",
						"kind": "function"
					},
					{
						"name": "configHxGrid",
						"kind": "function",
						"summary": "Configure global default settings for all HxGrid components. Use this function to set application-wide defaults for Grid layout behavior."
					},
					{
						"name": "configHxInput",
						"kind": "function"
					},
					{
						"name": "configHxLabel",
						"kind": "function"
					},
					{
						"name": "configHxMCheckbox",
						"kind": "function",
						"summary": "Configure global default settings for all HxMCheckbox instances"
					},
					{
						"name": "configHxMRadio",
						"kind": "function",
						"summary": "Configure global default settings for all HxMRadio instances"
					},
					{
						"name": "configHxMSelect",
						"kind": "function",
						"summary": "Configure global default settings for all HxMSelect instances"
					},
					{
						"name": "configHxOptionsLabel",
						"kind": "function"
					},
					{
						"name": "configHxOverlay",
						"kind": "function",
						"summary": "Configure global overlay settings"
					},
					{
						"name": "configHxPagination",
						"kind": "function",
						"summary": "Configure global default settings for all HxPagination components"
					},
					{
						"name": "configHxPanel",
						"kind": "function",
						"summary": "Configure global default settings for all HxPanel components"
					},
					{
						"name": "configHxRadio",
						"kind": "function",
						"summary": "Configure global default settings for all HxRadio instances"
					},
					{
						"name": "configHxRoot",
						"kind": "function",
						"summary": "All settings must be set before hx context initialized, otherwise it doesn't work."
					},
					{
						"name": "configHxSelect",
						"kind": "function",
						"summary": "Configure global select component settings"
					},
					{
						"name": "configHxSeparator",
						"kind": "function",
						"summary": "Configure global default settings for all HxSeparator components. Use this function to set application-wide defaults for separator styling."
					},
					{
						"name": "configHxTable",
						"kind": "function",
						"summary": "Configure global table component settings"
					},
					{
						"name": "configHxTabs",
						"kind": "function",
						"summary": "Configure global default settings for all HxTabs components"
					},
					{
						"name": "configHxTextarea",
						"kind": "function",
						"summary": "Configure global default settings for all HxTextarea instances"
					},
					{
						"name": "configHxTooltip",
						"kind": "function"
					},
					{
						"name": "configHxTriphaseCheckbox",
						"kind": "function",
						"summary": "Configure global default settings for all HxTriphaseCheckbox instances"
					},
					{
						"name": "configHxUpload",
						"kind": "function"
					},
					{
						"name": "configHxWithCheck",
						"kind": "function",
						"summary": "Configure global default settings for all HxWithCheck wrapped components. Use this function to set application-wide defaults for validation behavior."
					},
					{
						"name": "configHxWithCheckContext",
						"kind": "function"
					},
					{
						"name": "configHxWithPopup",
						"kind": "function",
						"summary": "Configure global popup settings"
					},
					{
						"name": "HxDefaultLanguageCode",
						"kind": "constant"
					},
					{
						"name": "HxDefaultThemeCode",
						"kind": "constant"
					},
					{
						"name": "HxFormatDefaultDatePattern",
						"kind": "constant"
					},
					{
						"name": "HxFormatDefaultDateTimePattern",
						"kind": "constant"
					},
					{
						"name": "HxFormatDefaultTimePattern",
						"kind": "constant"
					},
					{
						"name": "HxSettings",
						"kind": "class"
					}
				]
			},
			{
				"name": "utilities-and-formatting",
				"summary": "Exported utility classes/functions for DOM events, data/attrs, content, pagination, uploads, formatting, numbers/strings/files, context helpers and popup adjustment.",
				"when": "Building host integrations, custom components, uploads or pagination, formatting text/numbers/files, or inspecting component contexts outside the page DSL.",
				"rules": [
					"DOM/repeated-event: DOMUtils.getAvoidEventsMultipleTrigger() / setAvoidEventsMultipleTrigger(map) configures guarded tag->event lists (default {button:['click']}); DOMUtils.testAvoidEventsMultipleTrigger(event, mark?) exposes the guard for custom handlers; HxConsole supports custom delegates.",
					"Data/attrs: HxDataUtils.resolveChildModel($model, $field) (silently materializes {} for null/undefined object slots, never arrays), HxDataPropToAttrValueComputer (per-component prop->data-hx-* registry), HxDataAttributesUtils, HxCommonDataPropToAttrValueComputerKey='HxCommon'.",
					"Content/pagination/upload: buildContent(items) builds action content arrays ({label, onClick}, {type:'separator'}, disabled etc.); readPaginationData({$model,$field,allowedPageSizes,read}, context) and writePaginationData are pagination helpers; parseFileName, mapError, isImage (JPEG/PNG/GIF/WEBP/BMP/APNG/AVIF magic-byte detection), toImageSrc, releaseImage; computeAccept(normalizes accept string -> comma string or undefined).",
					"Formatting/text/date-independent helpers: HxFmt (= HxFormatSettings) format/install/uninstall; StringUtils, StringChange, NumberUtils, FileUtils.sizeToStr, AnyUtils, DeviceCheck, BodyScrollLock; I18NUtils.isI18NKey/addI18NPrefix/delI18NPrefix; computeSvgIconDefaults (15x15, viewBox '0 0 15 15', fill none, xmlns, data-hx-svg-icon, maps marginT/R/B/L -> data-hx-margin-t/r/b/l); createIdAZ09/random10; amendPopupZIndex/amendPopupGapToEdge tune popup placement.",
					"Format pattern kits: HxFormatInputNumberPatternKit, HxFormatInputIntegerPatternKit, HxFormatInputDateTimePatternKit and HxFormatInputPatternKitsInner registry (@n/@i/@d); the abstract base class is not exported, so custom kits register through HxFormatInputPatternKitsInner.register(builder). Unrecognized patterns downgrade to HxInput and log a console error.",
					"Context and hierarchy helpers: AbstractHxReactContext, createHxReactContext, HxHcUtils, HxHierarchyContextUtils support custom event-driven contexts and hierarchy lookups; useDataMonitor/computeMonitorPaths/useCheckMonitor/usePropsToDomExpose/autofocus/redressFirstDayOfWeek/redressWeekendDays support component host integration."
				],
				"examples": [
					"const items = buildContent([{label: 'Edit', onClick: () => edit()}]);\nconst sizeLabel = FileUtils.sizeToStr(2048);"
				],
				"exports": [
					{
						"name": "AbstractHxReactContext",
						"kind": "class"
					},
					{
						"name": "amendPopupGapToEdge",
						"kind": "function",
						"summary": "Validate and amend popup gap-to-edge value (minimum 2px)"
					},
					{
						"name": "amendPopupZIndex",
						"kind": "function",
						"summary": "Validate and amend popup z-index value (minimum 20)"
					},
					{
						"name": "AnyUtils",
						"kind": "class"
					},
					{
						"name": "autofocus",
						"kind": "function"
					},
					{
						"name": "BodyScrollLock",
						"kind": "class",
						"summary": "Cross-platform body scroll lock implementation for modal dialogs and popups Prevents background scrolling when overlay components are displayed Based on the popular body-scroll-lock library: https://github.com/willmcp..."
					},
					{
						"name": "createHxReactContext",
						"kind": "function"
					},
					{
						"name": "createIdAZ09",
						"kind": "function"
					},
					{
						"name": "DeviceCheck",
						"kind": "class"
					},
					{
						"name": "DOMUtils",
						"kind": "class"
					},
					{
						"name": "FileUtils",
						"kind": "class"
					},
					{
						"name": "HxActions",
						"kind": "constant",
						"summary": "HxActions Component A versatile dropdown action menu component that supports multiple trigger types and nested action groups Built on top of HxPopupProvider for popup management, provides keyboard navigation and acces..."
					},
					{
						"name": "HxBadge",
						"kind": "constant",
						"summary": "HxBadge Component Badge component for displaying status indicators, tags, counts and other annotations Built on top of HxLabel for consistent text rendering and reactive capabilities"
					},
					{
						"name": "HxBox",
						"kind": "constant",
						"summary": "Generic box container component for wrapping content with consistent styling. Provides a flexible container with configurable border, border radius, and padding. Supports reactive model propagation to child components..."
					},
					{
						"name": "HxButton",
						"kind": "constant",
						"summary": "Reactive button component with support for dynamic text from reactive models. Features multiple visual variants, automatic i18n translation, and reactive disabled/visible states."
					},
					{
						"name": "HxButtonBar",
						"kind": "constant",
						"summary": "Button Bar layout component A specialized flex container for organizing action buttons in forms, dialogs and page headers Automatically aligns buttons based on which groups are provided: - Both leading and tailing: sp..."
					},
					{
						"name": "HxCallout",
						"kind": "constant"
					},
					{
						"name": "HxCheckbox",
						"kind": "constant",
						"summary": "Checkbox form component with reactive model binding Supports custom value pairs, accessible keyboard navigation, and theme integration"
					},
					{
						"name": "HxCommonDataPropToAttrValueComputerKey",
						"kind": "constant"
					},
					{
						"name": "HxCompactButtonBar",
						"kind": "constant",
						"summary": "Compact variant of HxButtonBar A pre-configured version with no internal padding, designed to be embedded inside other components (like form footers, panel headers) where padding is already provided by the parent cont..."
					},
					{
						"name": "HxConsole",
						"kind": "constant"
					},
					{
						"name": "HxDataAttributesUtils",
						"kind": "class"
					},
					{
						"name": "HxDataPropToAttrValueComputer",
						"kind": "class",
						"summary": "Maps the props of one component to its `data-*` attributes, keyed by the name passed to `create()` and looked up by `HxDataAttributesUtils.compute()`. Registration methods, by where the value comes from: - `attr` / `a..."
					},
					{
						"name": "HxDataUtils",
						"kind": "class"
					},
					{
						"name": "HxDateTimePicker",
						"kind": "constant"
					},
					{
						"name": "HxFlex",
						"kind": "constant",
						"summary": "Reactive flexbox layout component for building responsive UI layouts. Provides consistent spacing, borders, and padding based on design system tokens. Supports both horizontal and vertical directions with configurable..."
					},
					{
						"name": "HxFmt",
						"kind": "constant",
						"summary": "Short alias for HxFormatSettings"
					},
					{
						"name": "HxFormatInput",
						"kind": "constant"
					},
					{
						"name": "HxFormatInputDateTimePatternKit",
						"kind": "class"
					},
					{
						"name": "HxFormatInputDateTimePatternParser",
						"kind": "class",
						"summary": "Parser for `HxFormatInputDateTimePattern` strings. Grammar:"
					},
					{
						"name": "HxFormatInputIntegerPatternKit",
						"kind": "class",
						"summary": "Pattern kit for integer-only input editing — digits (with an optional leading minus when the domain includes negatives) bounded by `min` / `max`, with an optional zero-padded display. Designed for small bounded fields..."
					},
					{
						"name": "HxFormatInputIntegerPatternParser",
						"kind": "class",
						"summary": "Parser for `@i[l{low}][u{upper}][z]` pattern strings. Grammar, in fixed order: - `l{low}` — lowest allowed value, may be negative (`l-5`) - `u{upper}` — highest allowed value, may be negative (`u-10`; lacked = unbound..."
					},
					{
						"name": "HxFormatInputNumberPatternKit",
						"kind": "class",
						"summary": "Pattern kit for formatted number input editing. ## Deletion Deletion is always accepted — even if the result is not yet a valid number — because it may be an intermediate editing step. The handler `correctDelete` dist..."
					},
					{
						"name": "HxFormatInputNumberPatternParser",
						"kind": "class",
						"summary": "State-machine parser for `HxFormatInputNumberPattern` strings. Each grammar position is a static state object with a `HxNumFormatPatternPartParser.parse` method. The parser loop drives state transitions via `[chars, s..."
					},
					{
						"name": "HxFormatInputPatternKitsInner",
						"kind": "class"
					},
					{
						"name": "HxFormatSettings",
						"kind": "class",
						"summary": "Global format settings and formatting utility class Provides predefined formatting, custom format registration, and unified formatting entry"
					},
					{
						"name": "HxGrid",
						"kind": "constant",
						"summary": "Reactive grid layout component for building responsive UI layouts. Provides consistent column-based layout with configurable gaps, borders, and padding based on design system tokens. Supports 12, 15, and 16 column lay..."
					},
					{
						"name": "HxHcUtils",
						"kind": "constant"
					},
					{
						"name": "HxHierarchyContextUtils",
						"kind": "class"
					},
					{
						"name": "HxI18NDefaults",
						"kind": "constant",
						"summary": "en version"
					},
					{
						"name": "HxInput",
						"kind": "constant"
					},
					{
						"name": "HxLabel",
						"kind": "constant",
						"summary": "Reactive label component with built-in i18n support and value formatting. Automatically updates when language changes or reactive model values update. Supports both static text and dynamic text from reactive data models."
					},
					{
						"name": "HxMCheckbox",
						"kind": "constant",
						"summary": "Multi-option checkbox group component with dynamic options support Provides flexible layout, keyboard navigation, and integration with form validation"
					},
					{
						"name": "HxModelDateFormat",
						"kind": "constant"
					},
					{
						"name": "HxModelDateTimeFormat",
						"kind": "constant"
					},
					{
						"name": "HxModelTimeFormat",
						"kind": "constant"
					},
					{
						"name": "HxMRadio",
						"kind": "constant",
						"summary": "Multi-option radio group component with dynamic options support Provides flexible layout, keyboard navigation, and integration with form validation"
					},
					{
						"name": "HxMSelect",
						"kind": "constant",
						"summary": "MSelect component with dynamic options support Provides flexible layout, keyboard navigation, and integration with form validation"
					},
					{
						"name": "HxOptionsLabel",
						"kind": "constant"
					},
					{
						"name": "HxPagination",
						"kind": "constant",
						"summary": "HxPagination Component A responsive pagination control component for navigating through paginated data. Supports page navigation, page size selection, and integration with reactive data models. Built on top of HxFlex..."
					},
					{
						"name": "HxPanel",
						"kind": "constant",
						"summary": "Panel layout component with flexible header and grid body Supports collapsible functionality, automatic model propagation to children, and highly customizable styling and layout options"
					},
					{
						"name": "HxRadio",
						"kind": "constant",
						"summary": "Radio form component with reactive model binding Supports custom value pairs, accessible keyboard navigation, and theme integration"
					},
					{
						"name": "HxSelect",
						"kind": "constant",
						"summary": "Select dropdown component for single selection from a list of options Features: - Supports static, sync, and async option sources - Automatic positioning with viewport boundary detection - Keyboard navigation support..."
					},
					{
						"name": "HxSeparator",
						"kind": "constant",
						"summary": "Separator component for visually dividing content sections. Creates a horizontal or vertical line divider with configurable color and spacing."
					},
					{
						"name": "HxTable",
						"kind": "constant"
					},
					{
						"name": "HxTableCriteriaChangeRequestRejected",
						"kind": "constant"
					},
					{
						"name": "HxTabs",
						"kind": "constant",
						"summary": "HxTabs Component A flexible tabs component that allows switching between different content sections. Features include: - Customizable styling with borders, padding, and border radius options - Support for reactive dat..."
					},
					{
						"name": "HxTextarea",
						"kind": "constant",
						"summary": "Reactive textarea component with two-way data binding to hx-data models. Supports both immediate debounced update and blur-only update modes."
					},
					{
						"name": "HxTriphaseCheckbox",
						"kind": "constant",
						"summary": "Triphase checkbox styled consistently with HxCheckbox; binds to a reactive model field ($model/$field) with a values triple defaulting to [1, 0.5, 0] for checked, intermediate (the ARIA mixed state) and unchecked. Use it for tree and table checkboxes."
					},
					{
						"name": "HxUpload",
						"kind": "constant"
					},
					{
						"name": "I18NUtils",
						"kind": "class"
					},
					{
						"name": "NumberUtils",
						"kind": "class"
					},
					{
						"name": "random10",
						"kind": "function"
					},
					{
						"name": "readPaginationData",
						"kind": "function"
					},
					{
						"name": "redressFirstDayOfWeek",
						"kind": "function"
					},
					{
						"name": "redressWeekendDays",
						"kind": "function"
					},
					{
						"name": "StdHxLanguages",
						"kind": "class",
						"summary": "Standard internationalization manager Static class for globally managing all installed language packages, supports method chaining"
					},
					{
						"name": "StringChange",
						"kind": "class"
					},
					{
						"name": "StringUtils",
						"kind": "class"
					},
					{
						"name": "writePaginationData",
						"kind": "function"
					}
				]
			},
			{
				"name": "calendar-and-date-utilities",
				"summary": "Calendar provider classes, custom calendar/move provider registration, UTCDate formatting and week info.",
				"when": "Enabling non-Gregorian calendars, implementing custom calendar providers, or formatting dates without timezone drift in host code.",
				"rules": [
					"Provider classes (exported): DateBuddhistUtils, DateChineseUtils, DateCopticUtils, DateEthiopicUtils, DateHebrewUtils, DateIndianUtils, DateIslamicUtils, DateIslamicCivilUtils, DateIslamicUmalquraUtils, DateJapaneseUtils, DateKoreanUtils, DateMinguoUtils, DatePersianUtils. Each exposes enable()/disable(); call enable() before rendering to map locales to non-Gregorian calendars (otherwise picker falls back to Gregorian).",
					"Locale map when enabled: ja/ja-JP -> japanese; zh-TW/zh-Hant-TW -> roc (Minguo); th/th-TH -> buddhist; zh/zh-Hans (not zh-TW) -> chinese; ko/ko-KR -> Gregorian via Korean plugin; ar-EG -> coptic; am-ET/ti-ET -> ethiopic; he/he-IL -> hebrew; hi/hi-IN/en-IN -> indian; fa-AF/fa-IR/ckb-IR/lrc/lrc-IR/mzn/mzn-IR/ps-AF and uz-Arab/uz-Arab-AF -> persian; ar-DZ/ar-MA/ar-TN -> islamic; ar-AE/ar-BH/ar-IQ/ar-KW/ar-LB/ar-QA/ar-SY -> islamic-civil; ar-OM/ar-SA/ar-SD/ar-YE -> islamic-umalqura. Bare fa/ps are not accepted by the Persian plugin; bare ko resolves Gregorian.",
					"Custom calendars: implement DateLocaleNotGregorianProvider (accept(lang), calendar(), supportedLanguages(), optional eraAs/yearAs/yearHeaderLabel/monthHeaderLabel/eraOfDays/monthsOfYear/yearsAround) and register with DateLocaleFormatUtils.enableNotGregorianLocaleProvider(plugin) / disableNotGregorianLocaleProvider(plugin). For navigation implement DateMoveNotGregorianProvider (accept, moveYear, moveMonth, boundary hooks isPreviousYearAllowed/isNextYearAllowed/isPreviousMonthAllowed/isNextMonthAllowed) and register with DateMoveUtils.enableNotGregorianMoveProvider(plugin).",
					"DateLocaleFormatUtils formats parts with Intl.DateTimeFormat.formatToParts() using UTCDate (timezone-free wrapper: UTCDate.of(y, m0, d), etc.): formatYear(date, lang, gregorianDigits), formatMonth, formatDay, formatWeekday, formatEra; getWeekInfo(lang) -> {weekends, firstDayOfWeek} from CLDR (en-US weekends sat/sun first sun; ar-SA fri/sat first sat). HxDateTimeFormatCalendar supports all 18 ECMA-402 calendar values plus custom plugin calendars.",
					"Date utilities exported for host code: UTCDate, DateParseUtils, DateUtils, DateLocaleFormatUtils, DateLocaleUtils, DateLocaleGregorianProvider, DateLocaleNotGregorianHelper, DateLocaleGregorianAndJulianHelper, DateMoveUtils, DateMoveGregorianProvider, DateLocaleCopticAndEthiopicHelper and the per-calendar Date*Utils classes. Date picker/format utilities use UTCDate and preserve literal y/m/d h:n:s components regardless of host timezone."
				],
				"examples": [
					"import {DateJapaneseUtils} from '@hxbl/components';\nDateJapaneseUtils.enable();"
				],
				"exports": [
					{
						"name": "DateBuddhistUtils",
						"kind": "class"
					},
					{
						"name": "DateChineseUtils",
						"kind": "class"
					},
					{
						"name": "DateCopticUtils",
						"kind": "class"
					},
					{
						"name": "DateEthiopicUtils",
						"kind": "class"
					},
					{
						"name": "DateHebrewUtils",
						"kind": "class"
					},
					{
						"name": "DateIndianUtils",
						"kind": "class"
					},
					{
						"name": "DateIslamicCivilUtils",
						"kind": "class"
					},
					{
						"name": "DateIslamicUmalquraUtils",
						"kind": "class"
					},
					{
						"name": "DateIslamicUtils",
						"kind": "class"
					},
					{
						"name": "DateJapaneseUtils",
						"kind": "class"
					},
					{
						"name": "DateKoreanUtils",
						"kind": "class"
					},
					{
						"name": "DateLocaleCopticAndEthiopicHelper",
						"kind": "class",
						"summary": "Shared months/years-panel pieces for the Coptic and Ethiopic calendars. <p>Both calendars use 12 × 30-day months plus a 13th intercalary month (Pi Kogi Enavot / Pagumēn), so the months panel extends the generic skelet..."
					},
					{
						"name": "DateLocaleFormatUtils",
						"kind": "class",
						"summary": "Locale-aware date/time part formatting using . Provides per-locale year, month, day, weekday, and era formatting with automatic calendar detection and length heuristics for month/weekday display."
					},
					{
						"name": "DateLocaleGregorianAndJulianHelper",
						"kind": "class",
						"summary": "Shared months/years-panel implementation for Gregorian-and-Julian calendars. <p>Calendars in this family already extend for move operations, so — since single inheritance forbids a second base class — the locale side..."
					},
					{
						"name": "DateLocaleGregorianProvider",
						"kind": "class",
						"summary": "Default Gregorian locale provider: the fallback implementations for the datetime input popup header labels and the months/years panels, used when no non-Gregorian provider is registered (or when the Gregorian calendar..."
					},
					{
						"name": "DateLocaleIslamicHelper",
						"kind": "class"
					},
					{
						"name": "DateLocaleNotGregorianHelper",
						"kind": "class",
						"summary": "Shared months/years-panel skeleton for non-Gregorian calendars. <p>Months and years panels share the same walk-and-re-anchor shape across all non-Gregorian calendars; the calendar-specific parts (first day of month/ye..."
					},
					{
						"name": "DateLocaleUtils",
						"kind": "class"
					},
					{
						"name": "DateMinguoUtils",
						"kind": "class"
					},
					{
						"name": "DateMove12MonthsProvider",
						"kind": "class"
					},
					{
						"name": "DateMove13MonthsProvider",
						"kind": "class"
					},
					{
						"name": "DateMoveAnyMonthsProvider",
						"kind": "class",
						"summary": "Shared move (year/month) logic for non-Gregorian calendars with an arbitrary number of months per year. <p>Subclasses must implement four abstract methods: , , , and .</p>"
					},
					{
						"name": "DateMoveCopticAndEthiopicUtils",
						"kind": "class"
					},
					{
						"name": "DateMoveGregorianAndJulianProvider",
						"kind": "class",
						"summary": "Shared move (year/month) logic for non-Gregorian calendars that map to Gregorian dates via a Julian–Gregorian offset table (Japanese, Minguo, Buddhist). <p>Subclasses provide a table defining the offset regions and mu..."
					},
					{
						"name": "DateMoveGregorianProvider",
						"kind": "class"
					},
					{
						"name": "DateMoveIslamicSharedUtils",
						"kind": "class"
					},
					{
						"name": "DateMoveUtils",
						"kind": "class"
					},
					{
						"name": "DateParseUtils",
						"kind": "class"
					},
					{
						"name": "DatePersianUtils",
						"kind": "class"
					},
					{
						"name": "DateUtils",
						"kind": "class"
					},
					{
						"name": "HxDateTimeUtils",
						"kind": "class"
					},
					{
						"name": "UTCDate",
						"kind": "class",
						"summary": "A timezone-free date/time wrapper around the JavaScript . <p>Every getter and setter operates in <b>UTC</b> semantics — there is no local-timezone conversion anywhere. This makes the object suitable for calendar arith..."
					}
				]
			},
			{
				"name": "event-name-constants",
				"summary": "Predefined event-name constants used by actions, select, m-select and date-time picker event channels.",
				"when": "Subscribing to or emitting component event channels from custom integrations.",
				"rules": [
					"EvtHxActions_* / EvtHxSelect_* / EvtHxMSelect_* / EvtHxDateTimePicker_* are string constants identifying the event channels used by those components' contexts (hover/select/close/popup/value/calendar navigation). Prefer public component props, hooks and the page context API in normal code; use these constants only when implementing a custom integration on the same channels.",
					"The matching provider/hook pair (useHxSelectOptions, useHxTabs, useHxTable, etc.) exposes on/off/emit methods; listeners receive the component context or event payload defined by that component."
				],
				"examples": ["selectContext.on(EvtHxSelect_OptionSelect, (option) => console.log(option));"],
				"exports": [
					{
						"name": "EvtHxActions_ClosePopup",
						"kind": "constant",
						"summary": "Event emitted when trying to close the popup (via ESC key or outside click) Used for internal popup state management"
					},
					{
						"name": "EvtHxActions_HoverNextOption",
						"kind": "constant",
						"summary": "Event emitted when keyboard navigation tries to hover the next option in the popup Used for internal keyboard navigation handling"
					},
					{
						"name": "EvtHxActions_HoverPreviousOption",
						"kind": "constant",
						"summary": "Event emitted when keyboard navigation tries to hover the previous option in the popup Used for internal keyboard navigation handling"
					},
					{
						"name": "EvtHxActions_SelectHoverOption",
						"kind": "constant",
						"summary": "Event emitted when keyboard navigation tries to select the currently hovered option Used for internal keyboard navigation handling"
					},
					{
						"name": "EvtHxDateTimePicker_ArrowKey",
						"kind": "constant",
						"summary": "Event emitted when arrow key down"
					},
					{
						"name": "EvtHxDateTimePicker_ClosePopup",
						"kind": "constant",
						"summary": "Event emitted when trying to close the panel"
					},
					{
						"name": "EvtHxDateTimePicker_DaySelected",
						"kind": "constant",
						"summary": "Event emitted when a day is selected in the days panel"
					},
					{
						"name": "EvtHxDateTimePicker_GetPicker",
						"kind": "constant",
						"summary": "Event emitted when trying to get the picker DOM node"
					},
					{
						"name": "EvtHxDateTimePicker_HoverChange",
						"kind": "constant"
					},
					{
						"name": "EvtHxDateTimePicker_MonthMoved",
						"kind": "constant",
						"summary": "Event emitted when the visible month is moved in the header"
					},
					{
						"name": "EvtHxDateTimePicker_MonthSelected",
						"kind": "constant",
						"summary": "Event emitted when a month is selected in the months panel"
					},
					{
						"name": "EvtHxDateTimePicker_SelectHovered",
						"kind": "constant",
						"summary": "Event emitted when the hovered (visual) cell should be selected"
					},
					{
						"name": "EvtHxDateTimePicker_SwitchDatePanel",
						"kind": "constant",
						"summary": "Event emitted when switching the popup panel to the months view"
					},
					{
						"name": "EvtHxDateTimePicker_ValueChange",
						"kind": "constant",
						"summary": "Event emitted when a value is selected in the panel"
					},
					{
						"name": "EvtHxDateTimePicker_ValueClear",
						"kind": "constant",
						"summary": "Event emitted when value is cleared in the panel"
					},
					{
						"name": "EvtHxDateTimePicker_YearMoved",
						"kind": "constant",
						"summary": "Event emitted when the visible year is moved in the header"
					},
					{
						"name": "EvtHxDateTimePicker_YearSelected",
						"kind": "constant",
						"summary": "Event emitted when a year is selected in the years panel"
					},
					{
						"name": "EvtHxMSelect_ClosePopup",
						"kind": "constant",
						"summary": "EvtHxMSelect_ClosePopup: Event emitted when try to close popup"
					},
					{
						"name": "EvtHxMSelect_GetFilterInput",
						"kind": "constant",
						"summary": "EvtHxMSelect_GetFilterInput: Event emitted when try to get filter input dom node"
					},
					{
						"name": "EvtHxMSelect_GetSelect",
						"kind": "constant",
						"summary": "EvtHxMSelect_GetSelect: Event emitted when try to get select dom node"
					},
					{
						"name": "EvtHxMSelect_HoverNextOption",
						"kind": "constant",
						"summary": "EvtHxMSelect_HoverNextOption: Event emitted when try to hover next option"
					},
					{
						"name": "EvtHxMSelect_HoverPreviousOption",
						"kind": "constant",
						"summary": "EvtHxMSelect_HoverPreviousOption: Event emitted when try to hover previous option"
					},
					{
						"name": "EvtHxMSelect_OptionDeselect",
						"kind": "constant",
						"summary": "Event emitted when an option is deselected"
					},
					{
						"name": "EvtHxMSelect_OptionDeselectAll",
						"kind": "constant",
						"summary": "Event emitted when options are all deselected"
					},
					{
						"name": "EvtHxMSelect_OptionSelectedChange",
						"kind": "constant",
						"summary": "EvtHxMSelect_OptionSelectedChange: Event emitted when an option is selected"
					},
					{
						"name": "EvtHxMSelect_SelectHoverOption",
						"kind": "constant",
						"summary": "EvtHxMSelect_SelectHoverOption: Event emitted when try to select the hover option"
					},
					{
						"name": "EvtHxSelect_ClosePopup",
						"kind": "constant",
						"summary": "EvtHxSelect_ClosePopup: Event emitted when try to close popup"
					},
					{
						"name": "EvtHxSelect_GetFilterInput",
						"kind": "constant",
						"summary": "EvtHxSelect_GetFilterInput: Event emitted when try to get filter input dom node"
					},
					{
						"name": "EvtHxSelect_GetSelect",
						"kind": "constant",
						"summary": "EvtHxSelect_GetSelect: Event emitted when try to get select dom node"
					},
					{
						"name": "EvtHxSelect_HoverNextOption",
						"kind": "constant",
						"summary": "EvtHxSelect_HoverNextOption: Event emitted when try to hover next option"
					},
					{
						"name": "EvtHxSelect_HoverPreviousOption",
						"kind": "constant",
						"summary": "EvtHxSelect_HoverPreviousOption: Event emitted when try to hover previous option"
					},
					{
						"name": "EvtHxSelect_OptionSelect",
						"kind": "constant",
						"summary": "EvtHxSelect_OptionSelect: Event emitted when an option is selected"
					},
					{
						"name": "EvtHxSelect_SelectHoverOption",
						"kind": "constant",
						"summary": "EvtHxSelect_SelectHoverOption: Event emitted when try to select the hover option"
					}
				]
			},
			{
				"name": "runtime-constants",
				"summary": "Constants used by validation/manual check dispatch.",
				"when": "Referencing scoped validation dispatch markers in custom check integrations.",
				"rules": [
					"HxAnyCheckScope ('$$AnyCS') matches every validation scope; HxManualCheckField ('$$ManualCheckFakeField') is the pathToParent marker of the manual dispatch event passed to $check handlers."
				],
				"examples": ["context.checks.check(({hasError}) => { if (!hasError) save(); }, {scopes: HxAnyCheckScope});"],
				"exports": [
					{
						"name": "HxAnyCheckScope",
						"kind": "constant",
						"summary": "this check rule will be invoked on any check scope"
					},
					{
						"name": "HxManualCheckField",
						"kind": "constant",
						"summary": "field name of manual check's value changed event, since no value changed there"
					}
				]
			}
		]
	},
	{
		"name": "@hxbl/page",
		"summary": "Page DSL constructors, runtime validation/rendering and node helper exports.",
		"groups": [
			{
				"name": "page-dsl-constructors",
				"summary": "Page DSL constructor exports from @hxbl/page: node factories, root wrappers, overlay helpers and escape hatches.",
				"when": "Building page trees in code by composing nodes, binding models/fields, adding labels/validation/events/overlays.",
				"rules": [
					"Constructors return plain data nodes; nodes are validated and rendered by renderPage/renderRoot. Every node type, field, default, authoring factory and example is documented in vocabulary.json nodes; never invent unknown fields or pass raw React components as constructors.",
					"Factory families: page/flex/grid/box/panel/tabs/table/button/label/...; content-first factories button(text), label(text), checkbox/radio(text), input.number/integer/datetime(pattern); overlay factories dialog/drawer/alert/toast/overlay; escape hatches hxc(component) and rc(component).",
					"Use page.flex/page.grid for roots, pass $model once at the root and $field on descendants; event handlers receive (event, model, context) and use context.overlay/context.checks/context.language/context.theme/context.tooltip instead of React hooks."
				],
				"examples": [
					"page.flex.vertical({gapY: 'md'}, [label('Title'), button('Save', {$events: {onClick: (_e, m, ctx) => ctx.checks.check(({hasError}) => { if (!hasError) save(m); })}})])"
				],
				"exports": [
					{
						"name": "actions",
						"kind": "constructor",
						"summary": "Create an actions' dropdown."
					},
					{
						"name": "alert",
						"kind": "constructor",
						"summary": "Create an alert overlay; `alert.<handle>(options)` fixes the handle id to the property name, and alert.info/success/warn/error/question create presets (direct calls require id; nested methods like alert.info.infoAlert..."
					},
					{
						"name": "badge",
						"kind": "constructor",
						"summary": "Create a badge; the text may be omitted when bound to the model."
					},
					{
						"name": "basic",
						"kind": "constructor",
						"summary": "Create a basic semantic element such as `div`, `section` or `fragment`."
					},
					{
						"name": "box",
						"kind": "constructor",
						"summary": "Create a box container; the options object and/or children may be omitted."
					},
					{
						"name": "button",
						"kind": "constructor",
						"summary": "Create a button."
					},
					{
						"name": "buttonBar",
						"kind": "constructor",
						"summary": "Create a button bar; `buttonBar.compact` renders the compact variant."
					},
					{
						"name": "callout",
						"kind": "constructor",
						"summary": "Create a callout; `callout.<kind>({message, ...})` supplies the preset kind."
					},
					{
						"name": "checkbox",
						"kind": "constructor",
						"summary": "Create a checkbox; the text may be supplied as the first argument."
					},
					{
						"name": "date",
						"kind": "constructor",
						"summary": "Create a date picker bound to the reactive model; displayFormat defaults to '@d/ymd'."
					},
					{
						"name": "datetime",
						"kind": "constructor",
						"summary": "Create a datetime picker bound to the reactive model; displayFormat defaults to '@d/ymd :hns'."
					},
					{
						"name": "dialog",
						"kind": "constructor",
						"summary": "Create a dialog overlay template; `dialog.<handle>(options, children?)` fixes the handle id to the property name."
					},
					{
						"name": "drawer",
						"kind": "constructor",
						"summary": "Create a drawer overlay template; `drawer.<handle>(options, children?)` fixes the handle id to the property name."
					},
					{
						"name": "flex",
						"kind": "constructor",
						"summary": "Create a nested flex group; `flex.horizontal` and `flex.vertical` fix the direction."
					},
					{
						"name": "grid",
						"kind": "constructor",
						"summary": "Create a grid group; `grid.c12`, `grid.c15` and `grid.c16` also fix the column count."
					},
					{
						"name": "hxc",
						"kind": "constructor",
						"summary": "Create an HX component node; shared props are node fields and the rest stay in `props`."
					},
					{
						"name": "icon",
						"kind": "constructor",
						"summary": "Create an icon node."
					},
					{
						"name": "input",
						"kind": "constructor",
						"summary": "Create a text input; $model and $field bind the value to the reactive model."
					},
					{
						"name": "inputFormat",
						"kind": "constructor",
						"summary": "Format input constructors spread onto input: input.number / input.integer / input.datetime(pattern, options)."
					},
					{
						"name": "label",
						"kind": "constructor",
						"summary": "Create a label; the text may be omitted when it is bound to the model."
					},
					{
						"name": "mCheckbox",
						"kind": "constructor",
						"summary": "Create a multi-option checkbox group."
					},
					{
						"name": "mRadio",
						"kind": "constructor",
						"summary": "Create a multi-option radio group."
					},
					{
						"name": "mSelect",
						"kind": "constructor",
						"summary": "Create a multi-select control bound to the reactive model."
					},
					{
						"name": "optionsLabel",
						"kind": "constructor",
						"summary": "Create an options label reading the display text from select options."
					},
					{
						"name": "overlay",
						"kind": "constructor",
						"summary": "Create a base overlay template node; `overlay.<handle>(options, children?)` fixes the handle id to the property name."
					},
					{
						"name": "page",
						"kind": "constructor",
						"summary": "Page entry point. Choose the root layout: flex or grid. The root itself is a plain `$hx-flex` or `$hx-grid` node, marked with `data-hx-page` in its `$attrs`. `page` does not introduce a separate node type."
					},
					{
						"name": "pagination",
						"kind": "constructor",
						"summary": "Create a pagination control bound to the reactive model."
					},
					{
						"name": "panel",
						"kind": "constructor",
						"summary": "Create a panel; options and/or children may be omitted."
					},
					{
						"name": "radio",
						"kind": "constructor",
						"summary": "Create a radio; the text may be supplied as the first argument."
					},
					{
						"name": "rc",
						"kind": "constructor",
						"summary": "Create an arbitrary standard React component node."
					},
					{
						"name": "select",
						"kind": "constructor",
						"summary": "Create a single-select control bound to the reactive model."
					},
					{
						"name": "separator",
						"kind": "constructor",
						"summary": "Create a separator."
					},
					{
						"name": "table",
						"kind": "constructor",
						"summary": "Create a table bound to the reactive model."
					},
					{
						"name": "tabs",
						"kind": "constructor",
						"summary": "Create a tabs component."
					},
					{
						"name": "textarea",
						"kind": "constructor",
						"summary": "Create a textarea bound to the reactive model."
					},
					{
						"name": "time",
						"kind": "constructor",
						"summary": "Create a time picker bound to the reactive model; displayFormat defaults to '@d:hns'."
					},
					{
						"name": "toast",
						"kind": "constructor",
						"summary": "Create a toast overlay; `toast.<handle>(options)` fixes the handle id to the property name, and toast.info/success/question/warn/error create presets (direct calls require id; nested methods like toast.info.infoToast(..."
					},
					{
						"name": "upload",
						"kind": "constructor",
						"summary": "Create an upload bound to the reactive model."
					}
				]
			},
			{
				"name": "page-runtime-and-validation",
				"summary": "Package setup, renderRoot/renderPage, validatePage, HxPageRuntime and validation/guidance configuration switches.",
				"when": "Mounting pages, validating trees, implementing custom node runtimes or toggling validation/AI guidance in a host environment.",
				"rules": [
					"Import the HX stylesheet once in the app entry: import '@hxbl/components/hx-components.css'. @hxbl/page renders HX components but does not bundle their CSS.",
					"renderRoot(node, initializer?) validates the tree and wraps the result in HxRoot (theme/language providers) so it can be mounted directly. renderPage(node, initializer?) validates and renders without HxRoot for apps that already provide one (for example inside an app shell or docs demos).",
					"validatePage(node) never throws for invalid trees; call .result() to get {valid: boolean, errors: Array<{path: string, message: string}>}. errors is empty when valid is true; root path is the root $nodeType (or 'root' when not an object); children are parent[index] > $hx-child; field paths are parent.field or parent > $tooltip > $hx-child.",
					"renderPage/renderRoot validate before initialization and, when invalid, return a <pre> element listing numbered '1. Path=..., Message=...' lines instead of throwing. PageInitOptions (authorize, params, model, ReadyPage, ErrorPage with reload, custom Page) run after validation; invalid pages whose descendants bind $field need a placeholder root $model or disabled validation.",
					"Environment default: validation and the [hx-page] AI guidance console.info message are enabled outside production and disabled when NODE_ENV=production or import.meta.env.PROD/MODE=production. In production validatePage returns {valid: true, errors: []} without walking the tree. Override with configHxPageValidation({enabled: true | false}) and configHxPageAiGuidance({enabled: true | false}); enabled: undefined restores the environment default.",
					"HxPageRuntime is the exported class behind the runtime functions: static validatePage/renderPage/renderRoot/renderContent/renderNode/configHxPageValidation/configHxPageAiGuidance, register(type, render, validate) for custom nodes, node factory helpers (buildContentNode, isContentNode, isReactNode, isChildrenNodes, isNodeOptions) and shared helpers (resolveAttrs, resolveDomAttrs, buildDomGroup, buildReactProps, renderTooltip, validateDomGroup, validateTooltip, validateContentValue, validateChildren, ...). Standard pages do not call it directly; it is public for advanced integrations and custom node work.",
					"PageContentNodeValidationErrorsImpl is the collector returned by validatePage/HxPageRuntime.validatePage; use its error(path, message) and result() methods rather than constructing one. Every validatePage/renderPage/renderRoot call logs the [hx-page] guidance message unless configHxPageAiGuidance disables it."
				],
				"examples": [
					"import '@hxbl/components/hx-components.css';\nimport {page, button, renderRoot} from '@hxbl/page';\nconst element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));"
				],
				"exports": [
					{
						"name": "configHxPageAiGuidance",
						"kind": "function",
						"summary": "Override the runtime AI guidance switch. By-default it is enabled outside production and disabled when NODE_ENV is production."
					},
					{
						"name": "configHxPageValidation",
						"kind": "function",
						"summary": "Override page validation. By-default validation is enabled outside production and skipped when NODE_ENV is production."
					},
					{
						"name": "HxPageRuntime",
						"kind": "class"
					},
					{
						"name": "PageContentNodeValidationErrorsImpl",
						"kind": "class"
					},
					{
						"name": "renderPage",
						"kind": "function"
					},
					{
						"name": "renderRoot",
						"kind": "function"
					},
					{
						"name": "validatePage",
						"kind": "function"
					}
				]
			},
			{
				"name": "page-node-renderers-and-validators",
				"summary": "Per-node render and validate helper functions exported alongside the page node constructors.",
				"when": "Implementing custom page nodes, runtime extensions or low-level tests that invoke a single node renderer or validator.",
				"rules": [
					"Each page node exports render<Name>(node, context?) and validate<Name>(node, path, errors, context?) helpers; normal pages call constructors, validatePage and renderPage/renderRoot instead of these per-node helpers.",
					"Validators push errors into the collector without throwing and return without side effects; renderers return React elements using the node fields documented in vocabulary.json. Overlay helpers split validateOverlayIdentity/validateOverlayDisplayProps/validateOverlayDom/validateOverlay; validateValuesPair checks checkbox/radio value tuples."
				],
				"examples": ["const node = flex.vertical([button('Save')]); const result = validatePage(node).result();"],
				"exports": [
					{
						"name": "renderActions",
						"kind": "function"
					},
					{
						"name": "renderAlert",
						"kind": "function"
					},
					{
						"name": "renderBadge",
						"kind": "function"
					},
					{
						"name": "renderBasic",
						"kind": "function"
					},
					{
						"name": "renderBox",
						"kind": "function"
					},
					{
						"name": "renderButton",
						"kind": "function"
					},
					{
						"name": "renderButtonBar",
						"kind": "function"
					},
					{
						"name": "renderCallout",
						"kind": "function"
					},
					{
						"name": "renderCheckbox",
						"kind": "function"
					},
					{
						"name": "renderDateTime",
						"kind": "function"
					},
					{
						"name": "renderDialog",
						"kind": "function"
					},
					{
						"name": "renderDrawer",
						"kind": "function"
					},
					{
						"name": "renderFlex",
						"kind": "function"
					},
					{
						"name": "renderFormatInput",
						"kind": "function"
					},
					{
						"name": "renderGrid",
						"kind": "function"
					},
					{
						"name": "renderHxc",
						"kind": "function"
					},
					{
						"name": "renderIcon",
						"kind": "function"
					},
					{
						"name": "renderInput",
						"kind": "function"
					},
					{
						"name": "renderLabel",
						"kind": "function"
					},
					{
						"name": "renderMCheckbox",
						"kind": "function"
					},
					{
						"name": "renderMRadio",
						"kind": "function"
					},
					{
						"name": "renderMSelect",
						"kind": "function"
					},
					{
						"name": "renderOptionsLabel",
						"kind": "function"
					},
					{
						"name": "renderOverlay",
						"kind": "function"
					},
					{
						"name": "renderPagination",
						"kind": "function"
					},
					{
						"name": "renderPanel",
						"kind": "function"
					},
					{
						"name": "renderRadio",
						"kind": "function"
					},
					{
						"name": "renderRc",
						"kind": "function"
					},
					{
						"name": "renderSelect",
						"kind": "function"
					},
					{
						"name": "renderSeparator",
						"kind": "function"
					},
					{
						"name": "renderTable",
						"kind": "function"
					},
					{
						"name": "renderTabs",
						"kind": "function"
					},
					{
						"name": "renderTextarea",
						"kind": "function"
					},
					{
						"name": "renderToast",
						"kind": "function"
					},
					{
						"name": "renderUpload",
						"kind": "function"
					},
					{
						"name": "validateActions",
						"kind": "function"
					},
					{
						"name": "validateAlert",
						"kind": "function"
					},
					{
						"name": "validateBadge",
						"kind": "function"
					},
					{
						"name": "validateBasic",
						"kind": "function"
					},
					{
						"name": "validateBox",
						"kind": "function"
					},
					{
						"name": "validateButton",
						"kind": "function"
					},
					{
						"name": "validateButtonBar",
						"kind": "function"
					},
					{
						"name": "validateCallout",
						"kind": "function"
					},
					{
						"name": "validateCheckbox",
						"kind": "function"
					},
					{
						"name": "validateDateTime",
						"kind": "function"
					},
					{
						"name": "validateDialog",
						"kind": "function"
					},
					{
						"name": "validateDrawer",
						"kind": "function"
					},
					{
						"name": "validateFlex",
						"kind": "function"
					},
					{
						"name": "validateFormatInput",
						"kind": "function"
					},
					{
						"name": "validateGrid",
						"kind": "function"
					},
					{
						"name": "validateHxc",
						"kind": "function"
					},
					{
						"name": "validateIcon",
						"kind": "function"
					},
					{
						"name": "validateInput",
						"kind": "function"
					},
					{
						"name": "validateLabel",
						"kind": "function"
					},
					{
						"name": "validateMCheckbox",
						"kind": "function"
					},
					{
						"name": "validateMRadio",
						"kind": "function"
					},
					{
						"name": "validateMSelect",
						"kind": "function"
					},
					{
						"name": "validateOptionsLabel",
						"kind": "function"
					},
					{
						"name": "validateOverlay",
						"kind": "function"
					},
					{
						"name": "validateOverlayDisplayProps",
						"kind": "function"
					},
					{
						"name": "validateOverlayDom",
						"kind": "function"
					},
					{
						"name": "validateOverlayIdentity",
						"kind": "function"
					},
					{
						"name": "validatePagination",
						"kind": "function"
					},
					{
						"name": "validatePanel",
						"kind": "function"
					},
					{
						"name": "validateRadio",
						"kind": "function"
					},
					{
						"name": "validateRc",
						"kind": "function"
					},
					{
						"name": "validateSelect",
						"kind": "function"
					},
					{
						"name": "validateSeparator",
						"kind": "function"
					},
					{
						"name": "validateTable",
						"kind": "function"
					},
					{
						"name": "validateTabs",
						"kind": "function"
					},
					{
						"name": "validateTextarea",
						"kind": "function"
					},
					{
						"name": "validateToast",
						"kind": "function"
					},
					{
						"name": "validateUpload",
						"kind": "function"
					},
					{
						"name": "validateValuesPair",
						"kind": "function"
					}
				]
			},
			{
				"name": "page-constants",
				"summary": "Read-only constants exported by @hxbl/page for allowed values, icon names and shared field lists.",
				"when": "Inspecting allowed node values, icon names or validation/formatting constants.",
				"rules": [
					"ICON_NAMES lists every icon name accepted by icon(name) and the $hx-icon node; BASIC_TAGS lists semantic basic() tags; OVERLAY_ROLES lists overlay role values; BADGE_BORDER_RADII, TABLE_KEY_FIELDS and TABLE_CELL_PADDING_FIELDS are shared constants used by badge/table fields and validation.",
					"Treat these arrays as read-only reference data; allowed field values are also reflected in nodes[].fields[].values in vocabulary.json."
				],
				"examples": ["const firstIcon = ICON_NAMES[0]; const basicTags = BASIC_TAGS;"],
				"exports": [
					{
						"name": "BADGE_BORDER_RADII",
						"kind": "component",
						"summary": "Runtime list of badge border-radius values."
					},
					{
						"name": "BASIC_TAGS",
						"kind": "constant"
					},
					{
						"name": "ICON_NAMES",
						"kind": "constant"
					},
					{
						"name": "OVERLAY_ROLES",
						"kind": "component"
					},
					{
						"name": "TABLE_CELL_PADDING_FIELDS",
						"kind": "constant"
					},
					{
						"name": "TABLE_KEY_FIELDS",
						"kind": "constant"
					}
				]
			}
		]
	}
];

/** Description of the split API manifest for AI consumers. */
export const API_DESCRIPTION = 'Complete public runtime export catalog for @hxbl/data, @hxbl/components and @hxbl/page grouped by usage scenario, with rules and examples. Every runtime export from the three package barrels is listed exactly once.';

/** Instructions for reading and applying the API catalog. */
export const API_HOW_TO_USE = 'Read the package section and the group whose when matches your task before calling any export. Each group lists its summary, when, rules and examples, and every exported runtime value appears exactly once under exports with its kind (function, class, hook, component, constructor or constant) and optional JSDoc summary. In page trees use the DSL constructors documented in vocabulary.json nodes; use @hxbl/components exports for host React code or React content in rc(...); use @hxbl/data exports for reactive models and path utilities. Do not call per-node render/validate helpers when validatePage or renderPage/renderRoot covers the task.';
