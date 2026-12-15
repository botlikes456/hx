import {HxRoot} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {
	type PageContainerNode,
	type PageContentNode,
	type PageContentNodeRenderer,
	type PageContentNodeRuntime,
	type PageContentNodeType,
	type PageContentNodeValidationError,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidationResult,
	type PageContentNodeValidator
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
	static isPageNode(value: unknown): value is PageContentNode {
		return HxPageRuntime.isObject(value) && '$nodeType' in value;
	}

	/** Whether the value is a plain options object: an object that is not a page node. */
	static isNodeOptions<T>(value: unknown): value is T {
		return HxPageRuntime.isObject(value) && !HxPageRuntime.isPageNode(value);
	}

	static register<Node extends PageContentNode>(type: PageContentNodeType, render: PageContentNodeRenderer<Node>, validate: PageContentNodeValidator<Node>): void {
		HxPageRuntime.REGISTRY.set(type, {type, render, validate});
	}

	static validateChildren(children: unknown, path: string, errors: PageContentNodeValidationErrors): void {
		if (!Array.isArray(children)) {
			errors.error(path, 'Children must be an array.');
			return;
		}
		children.forEach((child, index) => HxPageRuntime.validateNode(child, `${path}[${index}]`, errors));
	}

	static validateChildrenOfContainer(node: PageContainerNode, path: string, errors: PageContentNodeValidationErrors): void {
		const children = node.children;
		// validate children when absent
		if (!HxPageRuntime.isAbsent(children)) {
			HxPageRuntime.validateChildren(children, path, errors);
		}
	}

	static validateNode(node: unknown, path: string, errors: PageContentNodeValidationErrors): void {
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
		registration.validate(node as unknown as PageContentNode, nodePath, errors);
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

	static renderChildren(children: readonly PageContentNode[]): ReactElement[] {
		return children.map(child => HxPageRuntime.renderNode(child));
	}

	static renderNode(node: PageContentNode): ReactElement {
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
		return createElement(HxRoot, {children: HxPageRuntime.renderNode(node)});
	};

	static renderPage = (node: PageContentNode): ReactElement => {
		const {valid, errors} = HxPageRuntime.validatePage(node).result();
		if (!valid) {
			throw new Error(`Invalid page:\n${errors.map((error) => `- ${error.path}: ${error.message}`).join('\n')}`);
		}
		return HxPageRuntime.renderNode(node);
	};
}

export const validatePage = HxPageRuntime.validatePage;
export const renderPage = HxPageRuntime.renderPage;
export const renderRoot = HxPageRuntime.renderRoot;
