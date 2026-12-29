import {HxRoot, type HxTooltipProps, type HxWithLabelTooltipProps} from '@hxbl/components';
import {
	createElement,
	type FC,
	type HTMLAttributes,
	isValidElement,
	type ReactElement,
	type ReactNode,
	useEffect,
	useState
} from 'react';
import {NODE_FIELD_NAMES} from './node-fields';
import {
	type PageAuthorization,
	type PageContainerNode,
	type PageContentNode,
	type PageContentNodeRenderer,
	type PageContentNodeRuntime,
	type PageContentNodeStdProps,
	type PageContentNodeTooltip,
	type PageContentNodeType,
	type PageContentNodeValidationContext,
	type PageContentNodeValidationError,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidationResult,
	type PageContentNodeValidator,
	type PageContentNodeWithLabelProps,
	type PageContentNodeWithLabelTooltip,
	type PageContentOrReactNode,
	type PageInitOptions,
	type PageParameters,
	type PageProps
} from './types';

export interface HxPageAiGuidanceSettings {
	/** `true` enables the AI guidance message and error hints, `false` disables both; omit/undefined restores the environment default. */
	readonly enabled?: boolean;
}

export interface HxPageValidationSettings {
	/** `true` enables page validation, `false` skips validation in validatePage/renderPage/renderRoot; omit/undefined restores the environment default. */
	readonly enabled?: boolean;
	/** `true` reports unknown fields as validation errors, `false` ignores them; omit/undefined restores the environment default (enabled outside production). */
	readonly strict?: boolean;
}

export class PageContentNodeValidationErrorsImpl implements PageContentNodeValidationErrors {
	private errors: Array<PageContentNodeValidationError> = [];

	error(path: string, message: string) {
		this.errors.push({path, message});
	}

	/**
	 * @returns `valid` tells whether the validation passed; `errors` is empty
	 *          when `valid` is true.
	 */
	result(): PageContentNodeValidationResult {
		return {
			valid: this.errors.length === 0,
			errors: this.errors
		};
	}
}

const PageWithHxRoot: FC<PageProps> = (props: PageProps) => {
	return createElement(HxRoot, (void 0), createElement(PageWithoutHxRoot, props));
};

interface PageWithoutHxRootState {
	status: 'ready' | 'error-auth' | 'error-params-get' | 'error-model-fetch' | 'success';
	/** the given page util it changed */
	originPage: PageContentNode;
	/** the render page base on the given page, maybe same, or maybe property $model changed */
	renderPage: PageContentNode;
	/** present only when status is 'error-*' */
	error?: unknown;
}

const PageWithoutHxRoot: FC<PageProps> = (props: PageProps) => {
	const {
		page,
		options: {ReadyPage, ErrorPage, authorize, params: getParams, model: fetchModel} = {}
	} = props;

	const [state, setState] = useState<PageWithoutHxRootState>({status: 'ready', originPage: page, renderPage: page});
	useEffect(() => {
		if (state.status !== 'ready' && state.originPage !== page) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setState({status: 'ready', originPage: page, renderPage: page});
		}
	}, [state.status, state.originPage, page, authorize, getParams, fetchModel]);
	useEffect(() => {
		if (state.status !== 'ready') {
			return;
		}

		if (authorize == null && fetchModel == null) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setState({status: 'success', originPage: page, renderPage: page});
		} else {
			const init = async () => {
				let auth: PageAuthorization | undefined = (void 0);
				if (authorize != null) {
					try {
						auth = await authorize();
					} catch (e: unknown) {
						setState({status: 'error-auth', originPage: page, renderPage: page, error: e});
						return;
					}
				}
				let params: PageParameters | undefined = (void 0);
				if (getParams != null) {
					try {
						params = getParams();
					} catch (e) {
						setState({status: 'error-params-get', originPage: page, renderPage: page, error: e});
						return;
					}
				}
				if (fetchModel != null) {
					try {
						const model = await fetchModel(params, auth);
						// attach to page
						// @ts-expect-error ignore check
						setState({status: 'success', originPage: page, renderPage: {...page, $model: model}});
					} catch (e) {
						setState({status: 'error-model-fetch', originPage: page, renderPage: page, error: e});
						return;
					}
				} else {
					setState({status: 'success', originPage: page, renderPage: page});
				}
			};
			init().catch((e: unknown) => console.error(e));
		}
	}, [state.status, page, authorize, getParams, fetchModel]);

	switch (state.status) {
		case 'error-auth':
		case 'error-params-get':
		case 'error-model-fetch': {
			if (ErrorPage != null) {
				return createElement(ErrorPage, {
					page: state.renderPage,
					error: state.error!,
					reload: () => {
						setState({status: 'ready', originPage: page, renderPage: page});
					}
				});
			} else {
				return (void 0);
			}
		}
		case 'success': {
			return HxPageRuntime.renderNode(state.renderPage);
		}
		case 'ready':
		default: {
			if (ReadyPage != null) {
				return createElement(ReadyPage, {page: state.renderPage});
			} else {
				return (void 0);
			}
		}
	}
};

export class HxPageRuntime {
	private static readonly AI_VOCABULARY_HINT = 'AI guidance: @hxbl/page is in use — read @hxbl/page/ai/bootstrap.md first (compact hard rules and workflow), then @hxbl/page/ai/vocabulary.json or the per-node files under @hxbl/page/ai/nodes/ before writing, reviewing or fixing pages. Also read @hxbl/page/AGENTS.md. Other files: patterns.json (with patterns/index.json), reference.json, page-examples.json, api.json (with api/index.json), schema.json (JSON Schema for page trees). Run validatePage(tree).result() (strict unknown-field validation is on in development) or the CLI (hx-page-ai validate <file.json>) before delivering a page.';
	private static aiGuidanceOverride: boolean | undefined = (void 0);
	private static validationOverride: boolean | undefined = (void 0);
	private static strictValidationOverride: boolean | undefined = (void 0);
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	private static readonly REGISTRY = new Map<PageContentNodeType, PageContentNodeRuntime<any>>();

	// noinspection JSUnusedLocalSymbols
	private constructor() {
	}

	private static isProductionEnvironment(): boolean {
		if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production') {
			return true;
		}
		const meta = import.meta as unknown as { env?: { PROD?: boolean; MODE?: string } };
		return meta.env?.PROD === true || meta.env?.MODE === 'production';
	};

	/** Override the runtime AI guidance switch. By default, it is enabled outside production and disabled when NODE_ENV is production. */
	static configHxPageAiGuidance(settings: HxPageAiGuidanceSettings): void {
		HxPageRuntime.aiGuidanceOverride = settings.enabled;
	};

	/** Override page validation and strict unknown-field checking. Both are enabled outside production and skipped/relaxed in production by default. */
	static configHxPageValidation(settings: HxPageValidationSettings): void {
		if ('enabled' in settings) {
			HxPageRuntime.validationOverride = settings.enabled;
		}
		if ('strict' in settings) {
			HxPageRuntime.strictValidationOverride = settings.strict;
		}
	};

	static isAiGuidanceEnabled(): boolean {
		return HxPageRuntime.aiGuidanceOverride ?? !HxPageRuntime.isProductionEnvironment();
	};

	static isValidationEnabled(): boolean {
		return HxPageRuntime.validationOverride ?? !HxPageRuntime.isProductionEnvironment();
	};

	static isStrictValidationEnabled(): boolean {
		return HxPageRuntime.strictValidationOverride ?? !HxPageRuntime.isProductionEnvironment();
	};

	/** Emit the AI vocabulary guidance on each validation/render, regardless of validation outcome, unless disabled. */
	static notifyAiGuidance(): void {
		if (!HxPageRuntime.isAiGuidanceEnabled()) {
			return;
		}
		console.info(`[hx-page] ${HxPageRuntime.AI_VOCABULARY_HINT}`);
	};

	static isAbsent(value: unknown): value is undefined {
		return value === (void 0);
	}

	static isObject(value: unknown): value is Record<string, unknown> {
		return typeof value === 'object' && value !== null && !Array.isArray(value);
	}

	/** Whether the value is a page node: an object carrying the `$nodeType` discriminator. */
	static isContentNode(value: unknown): value is PageContentNode {
		return HxPageRuntime.isObject(value) && '$nodeType' in value;
	}

	/**
	 * Whether the value is a React node: a renderable primitive, a React element
	 * or portal, or an array of React nodes.
	 */
	static isReactNode(value: unknown): value is ReactNode {
		if (value == null || typeof value === 'boolean' || typeof value === 'string' || typeof value === 'number' || typeof value === 'bigint') {
			return true;
		}
		if (isValidElement(value)) {
			return true;
		}
		if (Array.isArray(value)) {
			return value.every((item) => HxPageRuntime.isReactNode(item));
		}
		if (typeof value === 'object' && '$$typeof' in value) {
			return (value as { $$typeof?: unknown }).$$typeof === Symbol.for('react.portal');
		}
		return false;
	}

	/** Whether the value is a plain options object: an object that is not a page node or a React node. */
	static isNodeOptions<T>(value: unknown): value is T {
		return HxPageRuntime.isObject(value) && !HxPageRuntime.isContentNode(value) && !HxPageRuntime.isReactNode(value);
	}

	/**
	 * Whether the value is a list of page content, as accepted for `$children`.
	 * Container-level only: the elements are not checked here — element
	 * validation happens in {@link HxPageRuntime.validateChildren}.
	 */
	static isChildrenNodes(value: unknown): value is readonly PageContentOrReactNode[] {
		return Array.isArray(value);
	}

	static register<Node extends PageContentNode>(type: PageContentNodeType, render: PageContentNodeRenderer<Node>, validate: PageContentNodeValidator<Node>): void {
		HxPageRuntime.REGISTRY.set(type, {type, render, validate});
	}

	/**
	 * Build a node from constructor options: the factory-driven fields come
	 * first, the remaining component props follow, and the `$attrs` / `$style`
	 * / `$events` groups are kept apart; `$children` is written last.
	 */
	static buildContentNode<Node extends PageContentNode>(
		type: PageContentNodeType,
		options: object,
		moreOptions?: Readonly<Record<string, unknown>>,
		$children?: readonly PageContentOrReactNode[]
	): Node {
		const {
			$attrs, $style, $events, $tooltip, ...props
		} = options as PageContentNodeStdProps<HTMLElement, HTMLAttributes<HTMLElement>>;
		const node: Record<string, unknown> = {
			$nodeType: type,
			...moreOptions,
			...props,
			...($attrs ? {$attrs} : {}),
			...($style ? {$style} : {}),
			...($events ? {$events} : {}),
			...($tooltip == null ? {} : {$tooltip})
		};
		if ($children != null && $children.length > 0) {
			node.$children = $children;
		}
		return node as unknown as Node;
	}

	/** Convert a page tooltip into the value a hx component consumes. */
	static renderTooltip(tooltip: PageContentNodeTooltip | undefined): ReactNode | HxTooltipProps {
		if (tooltip == null || typeof tooltip === 'string') {
			return tooltip;
		}
		if (HxPageRuntime.isContentNode(tooltip)) {
			return {content: HxPageRuntime.renderContent(tooltip)};
		} else if (HxPageRuntime.isReactNode(tooltip)) {
			return {content: HxPageRuntime.renderContent(tooltip)};
		} else {
			return {...tooltip, content: HxPageRuntime.renderContent(tooltip.content)};
		}
	};

	/** Convert a page label tooltip into the value HxWithLabel consumes. */
	static renderWithLabelTooltip(tooltip: PageContentNodeWithLabelTooltip): HxWithLabelTooltipProps {
		const {content, icon, ...rest} = tooltip;
		const rendered: HxWithLabelTooltipProps = {
			...rest,
			content: HxPageRuntime.renderContent(content)
		};
		if (icon === 'required' || icon === 'info' || icon === 'question') {
			rendered.icon = icon;
		} else if (!HxPageRuntime.isAbsent(icon)) {
			rendered.icon = HxPageRuntime.renderContent(icon);
		}
		return rendered;
	}

	/**
	 * Build the HxWithLabel props from the page fields. Returns an empty object
	 * when neither `$label` nor `$labelTooltip` is set, so the node renders the
	 * plain component and drops `$labelBox`.
	 */
	static buildWithLabelProps(node: PageContentNodeWithLabelProps): Record<string, unknown> {
		const {$label, $labelTooltip, $labelBox} = node;
		if (HxPageRuntime.isAbsent($label) && HxPageRuntime.isAbsent($labelTooltip)) {
			return {};
		}
		return {
			...($label == null ? {} : {$label: HxPageRuntime.renderContent($label)}),
			...($labelTooltip == null ? {} : {$labelTooltip: HxPageRuntime.renderWithLabelTooltip($labelTooltip)}),
			...($labelBox == null ? {} : {$domLabelBox: HxPageRuntime.buildDomGroup($labelBox)})
		};
	}

	/** Validate a page tooltip without throwing. */
	static validateTooltip(tooltip: unknown, path: string, errors: PageContentNodeValidationErrors, context?: PageContentNodeValidationContext): void {
		if (HxPageRuntime.isAbsent(tooltip) || typeof tooltip === 'string') {
			return;
		}
		if (HxPageRuntime.isContentNode(tooltip)) {
			HxPageRuntime.validateNode(tooltip, `${path} > $tooltip`, errors, context);
			return;
		}
		if (HxPageRuntime.isReactNode(tooltip)) {
			return;
		}
		if (!HxPageRuntime.isObject(tooltip)) {
			errors.error(path, 'Property[$tooltip] must be a string, a page node, a React node or an object.');
			return;
		}
		const TOOLTIP_POSITIONS = new Set([
			'top', 'top-left', 'top-right',
			'bottom', 'bottom-left', 'bottom-right',
			'left', 'left-top', 'left-bottom',
			'right', 'right-top', 'right-bottom'
		]);
		const TOOLTIP_KEYS = new Set(['content', 'position', 'zIndex', 'showDelay', 'hideDelay']);
		Object.keys(tooltip).forEach((key) => {
			if (!TOOLTIP_KEYS.has(key)) {
				errors.error(path, `Property[$tooltip.${key}] is not allowed; valid properties are content, position, zIndex, showDelay and hideDelay.`);
			}
		});
		const content = tooltip.content;
		if (HxPageRuntime.isAbsent(content)) {
			errors.error(path, 'Property[$tooltip.content] is required.');
		} else {
			const validateContent = (value: unknown, property: string): void => {
				if (Array.isArray(value)) {
					value.forEach((entry, index) => validateContent(entry, `${property}[${index}]`));
					return;
				}
				if (HxPageRuntime.isContentNode(value)) {
					HxPageRuntime.validateNode(value, `${path} > $tooltip`, errors, context);
				} else if (!HxPageRuntime.isReactNode(value)) {
					errors.error(path, `Property[${property}] must be a page node or a React node.`);
				}
			};
			validateContent(content, '$tooltip.content');
		}
		if (!HxPageRuntime.isAbsent(tooltip.position)
			&& !(typeof tooltip.position === 'string' && TOOLTIP_POSITIONS.has(tooltip.position))) {
			errors.error(path, `Property[$tooltip.position] must be one of ${[...TOOLTIP_POSITIONS].join(', ')}.`);
		}
		(['zIndex', 'showDelay', 'hideDelay'] as const).forEach((name) => {
			const value = tooltip[name];
			if (!HxPageRuntime.isAbsent(value) && (typeof value !== 'number' || Number.isNaN(value))) {
				errors.error(path, `Property[$tooltip.${name}] must be a number.`);
			}
		});
	};

	/**
	 * Resolve the `$attrs` group: an object (optionally carrying an
	 * `emptyValued` list of empty-string attribute names) or an array of
	 * attribute names (all empty-string values). Explicit valued entries take
	 * precedence over the same name listed in `emptyValued`.
	 */
	static resolveAttrs(attrs: unknown): Record<string, unknown> {
		if (Array.isArray(attrs)) {
			const result: Record<string, unknown> = {};
			attrs.forEach((name) => {
				if (typeof name === 'string' && name.trim().length > 0) {
					result[name] = '';
				}
			});
			return result;
		}
		if (!HxPageRuntime.isObject(attrs)) {
			return {};
		}
		const {emptyValued, ...rest} = attrs;
		const result: Record<string, unknown> = {...rest};
		if (Array.isArray(emptyValued)) {
			emptyValued.forEach((name) => {
				if (typeof name === 'string' && name.trim().length > 0
					&& !Object.prototype.hasOwnProperty.call(result, name)) {
					result[name] = '';
				}
			});
		}
		return result;
	}

	/**
	 * Resolve `$attrs` and normalize the values for direct DOM rendering:
	 * reactive functions are evaluated against the model and context, and
	 * `data-*` values follow the HX convention — `true` becomes an empty string,
	 * `false` / `null` / `undefined` omit the attribute and other values are
	 * stringified.
	 */
	static resolveDomAttrs(attrs: unknown, model?: unknown, context?: unknown): Record<string, unknown> {
		const result: Record<string, unknown> = {};
		Object.entries(HxPageRuntime.resolveAttrs(attrs)).forEach(([key, raw]) => {
			const value = typeof raw === 'function'
				? (raw as (model: unknown, context: unknown) => unknown)(model, context)
				: raw;
			if (key.startsWith('data-')) {
				if (value == null || value === false) {
					return;
				}
				if (value === true) {
					result[key] = '';
				} else if (typeof value === 'string' || typeof value === 'number' || typeof value === 'bigint') {
					result[key] = String(value);
				} else {
					result[key] = JSON.stringify(value);
				}
				return;
			}
			result[key] = value;
		});
		return result;
	}

	/** Flatten a page DOM-groups object into component DOM props: attrs, style and events. */
	static buildDomGroup<G extends {
		readonly $attrs?: object | ReadonlyArray<string>;
		readonly $style?: object;
		readonly $events?: object
	}>(groups: G): Record<string, unknown> {
		return {
			...HxPageRuntime.resolveAttrs(groups.$attrs),
			...(groups.$style == null ? {} : {style: groups.$style}),
			...groups.$events
		};
	}

	/**
	 * Validate a page DOM-groups object (`$attrs`, `$style`, `$events`).
	 * `property` is the page field name reported in error messages.
	 */
	static validateDomGroup(value: unknown, property: string, path: string, errors: PageContentNodeValidationErrors): void {
		if (HxPageRuntime.isAbsent(value)) {
			return;
		}
		if (!HxPageRuntime.isObject(value)) {
			errors.error(path, `Property[${property}] must be an object.`);
			return;
		}
		const attrs = value.$attrs;
		if (!HxPageRuntime.isAbsent(attrs) && !HxPageRuntime.isObject(attrs) && !Array.isArray(attrs)) {
			errors.error(path, `Property[${property}.$attrs] must be an object or an array of attribute names.`);
		} else if (Array.isArray(attrs)) {
			attrs.forEach((name: unknown, index: number) => {
				if (typeof name !== 'string' || name.trim().length === 0) {
					errors.error(path, `Property[${property}.$attrs[${index}]] must be a non-empty string.`);
				}
			});
		} else if (HxPageRuntime.isObject(attrs) && !HxPageRuntime.isAbsent(attrs.emptyValued)) {
			if (!Array.isArray(attrs.emptyValued)) {
				errors.error(path, `Property[${property}.$attrs.emptyValued] must be an array of attribute names.`);
			} else {
				attrs.emptyValued.forEach((name: unknown, index: number) => {
					if (typeof name !== 'string' || name.trim().length === 0) {
						errors.error(path, `Property[${property}.$attrs.emptyValued[${index}]] must be a non-empty string.`);
					}
				});
			}
		}
		if (!HxPageRuntime.isAbsent(value.$style) && !HxPageRuntime.isObject(value.$style)) {
			errors.error(path, `Property[${property}.$style] must be an object.`);
		}
		Object.keys(value).forEach((key) => {
			if (key !== '$attrs' && key !== '$style' && key !== '$events') {
				errors.error(path, `Property[${property}.${key}] is not allowed; valid properties are $attrs, $style and $events.`);
			}
		});
		const events = value.$events;
		if (HxPageRuntime.isAbsent(events)) {
			return;
		}
		if (!HxPageRuntime.isObject(events)) {
			errors.error(path, `Property[${property}.$events] must be an object.`);
			return;
		}
		Object.entries(events).forEach(([name, handler]) => {
			if (!/^on[A-Z]/.test(name) || typeof handler !== 'function') {
				errors.error(path, `Property[${property}.$events.${name}] must be an "onXxx" function.`);
			}
		});
	}

	/**
	 * Map a node's `$` groups onto the component prop names: `$attrs` and
	 * `$events` keep their shapes, `$style` becomes `style` and `$tooltip`
	 * becomes `tooltip` after the page content is rendered.
	 */
	static buildReactProps<P = Record<string, unknown>>(options: object): P {
		const {
			$nodeType: _nodeType, $attrs, $style, $events, $tooltip, ...props
		} = options as PageContentNodeStdProps<HTMLElement, HTMLAttributes<HTMLElement>> & { $nodeType?: unknown };
		void _nodeType;
		const ALLOWED_DOLLAR_PROPS = new Set(['$model', '$field', '$visible', '$change', '$disabled', '$readonly']);
		const CELL_PROPS_TO_HX: Record<string, string> = {
			flexGrow: 'fGrow',
			flexAlignSelf: 'fAlignSelf',
			gridRow: 'gRow',
			gridRowSpan: 'gRows',
			gridColumn: 'gCol',
			gridColumnSpan: 'gCols',
			gridJustifySelf: 'gJustifySelf',
			gridAlignSelf: 'gAlignSelf'
		};
		const componentProps = Object.keys(props).reduce((acc, key) => {
			if (!key.startsWith('$') || ALLOWED_DOLLAR_PROPS.has(key)) {
				(acc as Record<string, unknown>)[CELL_PROPS_TO_HX[key] ?? key] = (props as Record<string, unknown>)[key];
			}
			return acc;
		}, {} as Record<string, unknown>);

		return {
			...componentProps,
			...HxPageRuntime.resolveAttrs($attrs),
			...$events,
			...($style == null ? {} : {style: $style}),
			...($tooltip == null ? {} : {tooltip: HxPageRuntime.renderTooltip($tooltip)})
		} as P;
	}

	/** One content value: a non-empty string, a page node, a React element or an array of content values. */
	static validateContentValue(
		value: unknown,
		property: string,
		path: string,
		errors: PageContentNodeValidationErrors,
		context?: PageContentNodeValidationContext
	): void {
		if (Array.isArray(value)) {
			value.forEach((entry, index) => {
				HxPageRuntime.validateContentValue(entry, `${property}[${index}]`, path, errors, context);
			});
			return;
		}
		if (typeof value === 'string') {
			if (value.trim().length === 0) {
				errors.error(path, `Property[${property}] must be a non-empty string, a page node or a React element.`);
			}
			return;
		}
		if (typeof value === 'number' || isValidElement(value)) {
			return;
		}
		if (HxPageRuntime.isContentNode(value)) {
			HxPageRuntime.validateNode(value, path, errors, context);
			return;
		}
		errors.error(path, `Property[${property}] must be a non-empty string, a page node or a React element.`);
	}

	static validateChildren(children: unknown, path: string, errors: PageContentNodeValidationErrors, context?: PageContentNodeValidationContext): void {
		if (!Array.isArray(children)) {
			errors.error(path, 'Property[$children] must be an array.');
			return;
		}
		children.forEach((child, index) => {
			if (HxPageRuntime.isContentNode(child)) {
				HxPageRuntime.validateNode(child, `${path}[${index}]`, errors, context);
				return;
			}
			HxPageRuntime.validateContentValue(child, `$children[${index}]`, path, errors, context);
		});
	}

	static validateChildrenOfContainer(
		node: PageContainerNode,
		path: string,
		errors: PageContentNodeValidationErrors,
		context?: PageContentNodeValidationContext
	): void {
		const children = node.$children;
		// validate children when absent
		if (!HxPageRuntime.isAbsent(children)) {
			HxPageRuntime.validateChildren(children, path, errors, context);
		}
	}

	private static describeUnknownField(field: string, nodeType: string, allowed: readonly string[]): string {
		const lower = field.toLowerCase();
		let best: string | undefined = (void 0);
		let bestDistance = Number.POSITIVE_INFINITY;
		for (const name of allowed) {
			const candidate = name.toLowerCase();
			const rows = Array.from({length: lower.length + 1}, (_, index) => [index]);
			for (let j = 1; j <= candidate.length; j += 1) {
				rows[0][j] = j;
			}
			for (let i = 1; i <= lower.length; i += 1) {
				for (let j = 1; j <= candidate.length; j += 1) {
					const cost = lower[i - 1] === candidate[j - 1] ? 0 : 1;
					rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
				}
			}
			const distance = rows[lower.length][candidate.length];
			if (distance < bestDistance) {
				bestDistance = distance;
				best = name;
			}
		}
		const suggestion = best != null && bestDistance <= Math.max(2, Math.floor(field.length / 2))
			? ` Did you mean "${best}"?`
			: '';
		return `Property[${field}] is not a valid field of ${nodeType}. Valid fields: ${allowed.join(', ')}.${suggestion}`;
	}

	private static validateKnownFields(
		node: Record<string, unknown>,
		nodeType: string,
		path: string,
		errors: PageContentNodeValidationErrors
	): void {
		const allowed = NODE_FIELD_NAMES[nodeType];
		if (allowed == null) {
			return;
		}
		const allowedSet = new Set(allowed);
		for (const field of Object.keys(node)) {
			if (field === '$nodeType' || allowedSet.has(field)) {
				continue;
			}
			errors.error(path, HxPageRuntime.describeUnknownField(field, nodeType, allowed));
		}
	}

	static validateNode(node: unknown, path: string, errors: PageContentNodeValidationErrors, context?: PageContentNodeValidationContext): void {
		if (!HxPageRuntime.isObject(node)) {
			errors.error(path || 'root', 'Node must be an object.');
			return;
		}

		const nodeType = node.$nodeType;
		if (typeof nodeType !== 'string' || nodeType.length === 0) {
			errors.error(path || 'root', 'Node.$nodeType must be a non-empty string.');
			return;
		}

		const nodePath = path.length === 0 ? nodeType : `${path} > ${nodeType}`;

		const registration = HxPageRuntime.REGISTRY.get(nodeType);
		if (registration == null) {
			errors.error(nodePath, `Unknown node type "${nodeType}".`);
			return;
		}
		if (HxPageRuntime.isStrictValidationEnabled()) {
			HxPageRuntime.validateKnownFields(node, nodeType, nodePath, errors);
		}
		// validate node
		registration.validate(node as unknown as PageContentNode, nodePath, errors, context);
	}

	private static readonly OVERLAY_NODE_TYPES = new Set([
		'$hx-overlay', '$hx-dialog', '$hx-drawer', '$hx-alert', '$hx-toast'
	]);

	private static validateOverlayIds(node: unknown, errors: PageContentNodeValidationErrors): void {
		const seen = new Map<string, string>();
		const active = new Set<object>();
		// data fields never contain page nodes; skipping them avoids walking large model graphs
		const SKIPPED_KEYS = new Set(['$nodeType', '$model', '$attrs', '$style', '$events']);
		const walk = (value: unknown, path: string): void => {
			if (Array.isArray(value)) {
				value.forEach((entry, index) => walk(entry, `${path}[${index}]`));
				return;
			}
			if (!HxPageRuntime.isObject(value) || active.has(value)) {
				return;
			}
			// skip React elements; only page nodes and their plain content fields belong to the tree
			if ('$$typeof' in value) {
				return;
			}
			active.add(value);
			try {
				if (HxPageRuntime.isContentNode(value)) {
					const nodeType = value.$nodeType;
					const nodePath = path.length === 0 ? nodeType : `${path} > ${nodeType}`;
					const record = value as Record<string, unknown>;
					const id = record.id;
					if (HxPageRuntime.OVERLAY_NODE_TYPES.has(nodeType) && typeof id === 'string' && id.trim().length > 0) {
						const previous = seen.get(id);
						if (previous != null) {
							errors.error(nodePath, `Property[id] must be unique; duplicate overlay template id "${id}" (already declared at ${previous}).`);
						} else {
							seen.set(id, nodePath);
						}
					}
					Object.entries(record).forEach(([key, child]) => {
						if (!SKIPPED_KEYS.has(key)) {
							walk(child, `${nodePath}.${key}`);
						}
					});
					return;
				}
				Object.entries(value).forEach(([key, child]) => {
					if (!SKIPPED_KEYS.has(key)) {
						walk(child, path.length === 0 ? key : `${path}.${key}`);
					}
				});
			} finally {
				active.delete(value);
			}
		};
		walk(node, '');
	}

	/**
	 * Validate a page tree produced by the constructors or written as plain data.
	 * Returns every problem found instead of throwing, so callers can report them
	 * in one pass — useful when an AI generated the tree.
	 */
	static validatePage(node: unknown): PageContentNodeValidationErrors {
		HxPageRuntime.notifyAiGuidance();
		const errors = new PageContentNodeValidationErrorsImpl();
		if (!HxPageRuntime.isValidationEnabled()) {
			return errors;
		}
		HxPageRuntime.validateNode(node, '', errors);
		HxPageRuntime.validateOverlayIds(node, errors);
		return errors;
	};

	static renderChildren(children: readonly PageContentOrReactNode[]): ReactNode[] {
		return children.map(child => HxPageRuntime.renderContent(child));
	}

	/** Render a page node into a React element; any other React node passes through. */
	static renderNode(node: PageContentOrReactNode): ReactNode {
		if (!HxPageRuntime.isContentNode(node)) {
			return node;
		}
		const registration = HxPageRuntime.REGISTRY.get(node.$nodeType);
		if (registration == null) {
			throw new Error(`Unknown node type "${node.$nodeType}"`);
		}
		return registration.render(node);
	}

	/**
	 * Render page content that may be a single value or an array: page nodes are
	 * rendered through their registered renderer, arrays are mapped recursively.
	 */
	static renderContent(value: PageContentOrReactNode | readonly PageContentOrReactNode[] | undefined): ReactNode {
		if (value == null) {
			return value;
		}
		if (Array.isArray(value)) {
			return value.map((entry) => HxPageRuntime.renderContent(entry));
		}
		return HxPageRuntime.renderNode(value as PageContentOrReactNode);
	}

	/**
	 * Render a page tree into a React element. The root must be a `$hx-flex` or
	 * `$hx-grid` node. The tree is validated first, and the result is wrapped in
	 * {@link HxRoot}, so the page can be mounted without additional provider setup.
	 */
	static renderRoot(node: PageContentNode, initializer?: PageInitOptions): ReactElement {
		// the root passed validation, so rendering it yields an element
		const {valid, errors} = HxPageRuntime.validatePage(node).result();
		if (valid) {
			const {Page = PageWithHxRoot, ...rest} = (initializer ?? {}) as PageInitOptions;
			return createElement<PageProps>(Page, {page: node, options: rest});
		} else {
			return createElement('pre', {}, errors.map((error, index) => {
				return `${index + 1}. Path=${error.path}, Message=${error.message}`;
			}).join('\n'));
		}
	};

	static renderPage(node: PageContentNode, initializer?: PageInitOptions): ReactElement {
		const {valid, errors} = HxPageRuntime.validatePage(node).result();
		if (valid) {
			const {Page = PageWithoutHxRoot, ...rest} = (initializer ?? {}) as PageInitOptions;
			return createElement<PageProps>(Page, {page: node, options: rest});
		} else {
			return createElement('pre', {}, errors.map((error, index) => {
				return `${index + 1}. Path=${error.path}, Message=${error.message}`;
			}).join('\n'));
		}
	};
}

/** Override the runtime AI guidance switch. By-default it is enabled outside production and disabled when NODE_ENV is production. */
export const configHxPageAiGuidance: typeof HxPageRuntime['configHxPageAiGuidance'] = (settings) => {
	HxPageRuntime.configHxPageAiGuidance(settings);
};
/** Override page validation. By-default validation is enabled outside production and skipped when NODE_ENV is production. */
export const configHxPageValidation: typeof HxPageRuntime['configHxPageValidation'] = (settings) => {
	HxPageRuntime.configHxPageValidation(settings);
};

export const validatePage: typeof HxPageRuntime['validatePage'] = (node) => {
	return HxPageRuntime.validatePage(node);
};
export const renderPage: typeof HxPageRuntime['renderPage'] = (node, initializer?) => {
	return HxPageRuntime.renderPage(node, initializer);
};
export const renderRoot: typeof HxPageRuntime['renderRoot'] = (node, initializer?) => {
	return HxPageRuntime.renderRoot(node, initializer);
};
