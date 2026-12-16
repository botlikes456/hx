import {HxRoot, type HxTooltipProps, type HxWithLabelTooltipProps} from '@hxbl/components';
import {createElement, type HTMLAttributes, isValidElement, type ReactElement, type ReactNode} from 'react';
import {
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
	type PageContentOrReactNode
} from './types';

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

export class HxPageRuntime {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	private static readonly REGISTRY = new Map<PageContentNodeType, PageContentNodeRuntime<any>>();

	// noinspection JSUnusedLocalSymbols
	private constructor() {
	}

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
			...(moreOptions ?? {}),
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
			return {content: HxPageRuntime.renderNode(tooltip)};
		} else if (HxPageRuntime.isReactNode(tooltip)) {
			return {content: HxPageRuntime.renderNode(tooltip)};
		} else {
			return {...tooltip, content: HxPageRuntime.renderNode(tooltip.content)};
		}
	};

	/** Convert a page label tooltip into the value HxWithLabel consumes. */
	static renderWithLabelTooltip(tooltip: PageContentNodeWithLabelTooltip): HxWithLabelTooltipProps {
		const {content, icon, ...rest} = tooltip;
		const rendered: HxWithLabelTooltipProps = {
			...rest,
			content: HxPageRuntime.renderNode(content)
		};
		if (icon === 'required' || icon === 'info' || icon === 'question') {
			rendered.icon = icon;
		} else if (!HxPageRuntime.isAbsent(icon)) {
			rendered.icon = HxPageRuntime.renderNode(icon);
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
			...($label == null ? {} : {$label: HxPageRuntime.renderNode($label)}),
			...($labelTooltip == null ? {} : {$labelTooltip: HxPageRuntime.renderWithLabelTooltip($labelTooltip)}),
			...($labelBox == null ? {} : {$domLabelBox: HxPageRuntime.buildDomGroup($labelBox)})
		};
	}

	/** Validate a page tooltip without throwing. */
	static validateTooltip(tooltip: unknown, path: string, errors: PageContentNodeValidationErrors): void {
		if (HxPageRuntime.isAbsent(tooltip) || typeof tooltip === 'string') {
			return;
		}
		if (HxPageRuntime.isContentNode(tooltip)) {
			HxPageRuntime.validateNode(tooltip, `${path} > $tooltip`, errors);
			return;
		}
		if (HxPageRuntime.isReactNode(tooltip)) {
			return;
		}
		if (!HxPageRuntime.isObject(tooltip)) {
			errors.error(path, 'Property[$tooltip] must be a string, a page node, a React node or an object.');
			return;
		}
		const content = tooltip.content;
		if (HxPageRuntime.isAbsent(content)) {
			errors.error(path, 'Property[$tooltip.content] is required.');
			return;
		}
		if (HxPageRuntime.isContentNode(content)) {
			HxPageRuntime.validateNode(content, `${path} > $tooltip`, errors);
			return;
		}
		if (!HxPageRuntime.isReactNode(content)) {
			errors.error(path, 'Property[$tooltip.content] must be a page node or a React node.');
		}
	};

	/** Flatten a page DOM-groups object into component DOM props: attrs, style and events. */
	static buildDomGroup<G extends {
		readonly $attrs?: object;
		readonly $style?: object;
		readonly $events?: object
	}>(groups: G): Record<string, unknown> {
		return {
			...(groups.$attrs ?? {}),
			...(groups.$style == null ? {} : {style: groups.$style}),
			...(groups.$events ?? {})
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
		if (!HxPageRuntime.isAbsent(value.$attrs) && !HxPageRuntime.isObject(value.$attrs)) {
			errors.error(path, `Property[${property}.$attrs] must be an object.`);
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
	static buildReactProps<P>(options: object): P {
		const {
			$attrs, $style, $events, $tooltip, ...props
		} = options as PageContentNodeStdProps<HTMLElement, HTMLAttributes<HTMLElement>>;

		return {
			...props,
			...$attrs,
			...$events,
			...($style == null ? {} : {style: $style}),
			...($tooltip == null ? {} : {tooltip: HxPageRuntime.renderTooltip($tooltip)})
		} as P;
	}

	/** One content value: a non-empty string, a page node or a React element. */
	static validateContentValue(
		value: unknown,
		property: string,
		path: string,
		errors: PageContentNodeValidationErrors,
		context?: PageContentNodeValidationContext
	): void {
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
		// validate node
		registration.validate(node as unknown as PageContentNode, nodePath, errors, context);
	}

	/**
	 * Validate a page tree produced by the constructors or written as plain data.
	 * Returns every problem found instead of throwing, so callers can report them
	 * in one pass — useful when an AI generated the tree.
	 */
	static validatePage(node: unknown): PageContentNodeValidationErrors {
		const errors = new PageContentNodeValidationErrorsImpl();
		HxPageRuntime.validateNode(node, '', errors);
		return errors;
	};

	static renderChildren(children: readonly PageContentOrReactNode[]): ReactNode[] {
		return children.map(child => HxPageRuntime.renderNode(child));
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
	 * Render a page tree into a React element. The root must be a `$hx-flex` or
	 * `$hx-grid` node. The tree is validated first, and the result is wrapped in
	 * {@link HxRoot}, so the page can be mounted without additional provider setup.
	 */
	static renderRoot = (node: PageContentNode): ReactElement => {
		const {valid, errors} = HxPageRuntime.validatePage(node).result();
		if (!valid) {
			throw new Error(`Invalid page:\n${errors.map((error) => `- ${error.path}: ${error.message}`).join('\n')}`);
		}
		// the root passed validation, so rendering it yields an element
		return createElement(HxRoot, {children: HxPageRuntime.renderNode(node) as ReactElement});
	};

	static renderPage = (node: PageContentNode): ReactElement => {
		const {valid, errors} = HxPageRuntime.validatePage(node).result();
		if (!valid) {
			throw new Error(`Invalid page:\n${errors.map((error) => `- ${error.path}: ${error.message}`).join('\n')}`);
		}
		return HxPageRuntime.renderNode(node) as ReactElement;
	};
}

export const validatePage = HxPageRuntime.validatePage;
export const renderPage = HxPageRuntime.renderPage;
export const renderRoot = HxPageRuntime.renderRoot;
