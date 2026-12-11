import type {ReactElement} from 'react';

export type PageContentNodeType = string;

export interface PageContentNode {
	readonly type: PageContentNodeType;
}

export interface PageContainerNode extends PageContentNode {
	readonly children?: readonly PageContentNode[];
}

/** Uniform renderer signature used by the node registry. */
export type PageContentNodeRenderer<Node extends PageContentNode> = (node: Node) => ReactElement;

export interface PageContentNodeValidationError {
	readonly path: string;
	readonly message: string;
}

export interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly PageContentNodeValidationError[];
}

export interface PageContentNodeValidationErrors {
	error(path: string, message: string): void;

	/**
	 * @returns `valid` tells whether the validation passed; `errors` is empty
	 *          when `valid` is true.
	 */
	result(): PageContentNodeValidationResult;
}

/**
 *
 * Uniform validator signature used by the node registry.
 * Push error to given {@link errors} if any.
 */
export type PageContentNodeValidator<Node extends PageContentNode> = (node: Node, path: string, errors: PageContentNodeValidationErrors) => void;

export interface PageContentNodeRuntime<Node extends PageContentNode> {
	readonly type: PageContentNodeType;
	readonly render: PageContentNodeRenderer<Node>;
	readonly validate: PageContentNodeValidator<Node>;
}