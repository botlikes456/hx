import type {
	CheckProps,
	HxDataAttrFunc,
	HxDataAttrValue,
	HxTooltipProps,
	HxWithLabelTooltipProps,
	HxWrappedReactEvents
} from '@hxbl/components';
import type {CSSProperties, FC, HTMLAttributes, ReactElement, ReactNode} from 'react';

export type PageContentNodeType = string;

export interface PageContentNode {
	/** `$`-prefixed so the discriminator can never collide with a component prop or a DOM attribute. */
	readonly $nodeType: PageContentNodeType;
}

/**
 * Page content: a nested page node or any React node. The tree stays
 * declarative through page nodes; raw React nodes are accepted where a
 * component renders content, so code authoring never has to wrap one-off
 * elements in the `component` escape hatch.
 */
export type PageContentOrReactNode = PageContentNode | ReactNode;

export interface PageContainerNode extends PageContentNode {
	readonly $children?: readonly PageContentOrReactNode[];
}

/** Event handler prop names on a DOM element. */
export type PageNodeDomEventName = `on${string}`;

/** Event handler names of an element type. */
export type PageNodeDomEventNames<EA> = Extract<keyof EA, PageNodeDomEventName>;

/** Attribute names of an element type, without style, children and event handlers. */
export type PageNodeAttrName<EA, O extends string> = Exclude<keyof EA, 'style' | 'children' | PageNodeDomEventName | O>;

/**
 * Pass-through DOM attributes of a page node: ordinary HTML attributes plus
 * reactive `data-*` values. `style` and event handlers have their own groups.
 * An object may also carry `emptyValued`, a list of attribute names set to the
 * empty string, so flag attributes and valued attributes can be mixed in one
 * object. An array of attribute names is shorthand when every attribute is
 * set to the empty string (the DOM form of boolean/flag attributes).
 *
 * `EA` is the element's attribute interface (for example `ButtonHTMLAttributes`),
 * and `O` lists the attributes owned by the component (for example `title` on a
 * panel), so they are not offered here a second time.
 */
export type PageContentNodeAttrs<E extends HTMLElement, EA extends HTMLAttributes<E>, T extends object, O extends string = never> =
	| (
	& { [K in PageNodeAttrName<EA, O>]?: EA[K] }
	& { [key in `data-${string}`]?: HxDataAttrValue | HxDataAttrFunc<T> }
	& { readonly emptyValued?: ReadonlyArray<string> }
	)
	| ReadonlyArray<string>;

/** Inline CSS of a page node. */
export type PageContentNodeStyle = CSSProperties;

/** Event handlers of a page node, using the Hx `(event, model, context)` signature. */
export type PageContentNodeEvents<E extends HTMLElement, EA extends HTMLAttributes<E>, T extends object> =
	HxWrappedReactEvents<Pick<EA, PageNodeDomEventNames<EA>>, T>;

/** DOM groups of a rendered element (a page node or a wrapper element): `$attrs`, `$style` and `$events`. */
export interface PageContentNodeDOMProps<E extends HTMLElement, EA extends HTMLAttributes<E>, T extends object = object, O extends string = never> {
	/** Pass-through DOM attributes of the element, including `data-*`; `emptyValued` lists attributes written as empty strings, and an array of names is shorthand when every attribute is empty. */
	readonly $attrs?: PageContentNodeAttrs<E, EA, T, O>;
	/** Inline CSS of the element. */
	readonly $style?: PageContentNodeStyle;
	/** Event handlers of the element, using the Hx `(event, model, context)` signature. */
	readonly $events?: PageContentNodeEvents<E, EA, T>;
}

/**
 * With-check props of a pre-built HxWithCheck wrapper: the rule `$check`, the
 * message flag and the DOM groups of the wrapper div (`$checkBox`, component
 * prop `$domCheckBox`) and message element (`$checkMsg`, component prop
 * `$domCheckMsg`).
 */
export interface PageContentNodeWithCheckProps<T extends object = object> extends CheckProps<T> {
	/** Always render the message element even when there is no error, to prevent layout shift. */
	readonly alwaysKeepMessageDOM?: boolean;
	/** DOM groups of the validation wrapper div; maps to the component's `$domCheckBox`. */
	readonly $checkBox?: PageContentNodeDOMProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, T>;
	/** DOM groups of the validation message element; maps to the component's `$domCheckMsg`. */
	readonly $checkMsg?: PageContentNodeDOMProps<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>, T>;
}

/**
 * With-label props of the `HxWithLabel` wrapper: the label row above the
 * component, its tooltip and the DOM groups of the wrapper div (`$labelBox`,
 * component prop `$domLabelBox`).
 */
export interface PageContentNodeWithLabelProps<T extends object = object> {
	/** Label rendered above the component through `HxLabel`; with `$label` or `$labelTooltip` the node renders through `HxWithLabel`. */
	readonly $label?: PageContentOrReactNode;
	/** Tooltip shown on the label icon; `content` and `icon` accept page content. */
	readonly $labelTooltip?: PageContentNodeWithLabelTooltip;
	/** DOM groups of the label wrapper div; maps to the component's `$domLabelBox`. */
	readonly $labelBox?: PageContentNodeDOMProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, T>;
}

/** Icon of the label tooltip: one of the built-in presets or page content. */
export type PageContentNodeWithLabelIcon = 'required' | 'info' | 'question' | PageContentOrReactNode;

/**
 * Label tooltip configuration: the shared with-label tooltip options with
 * page content and page icon, so the tree stays serializable.
 */
export type PageContentNodeWithLabelTooltip =
	& Readonly<Omit<HxWithLabelTooltipProps, 'content' | 'icon'>>
	& {
	readonly content: PageContentOrReactNode;
	readonly icon?: PageContentNodeWithLabelIcon;
};

/** Tooltip content: text or a nested page node. */
export type PageContentNodeTooltipContent = PageContentOrReactNode;

/**
 * Tooltip configuration. Content is expressed as page data instead of
 * `ReactNode`, so the tree stays serializable; the renderer turns a page node
 * into an element before it reaches the tooltip context.
 */
export type PageContentNodeTooltip =
	| PageContentNodeTooltipContent
	| (Readonly<Omit<HxTooltipProps, 'content'>> & { readonly content: PageContentNodeTooltipContent });

/**
 * Optional groups shared by component page nodes: pass-through attributes,
 * inline CSS, event handlers and the tooltip. Component options extend this
 * instead of repeating the fields.
 *
 * `EA` is the element's attribute interface and `O` lists the attributes the
 * component owns, so they are not offered a second time.
 */
export interface PageContentNodeStdProps<E extends HTMLElement, EA extends HTMLAttributes<E>, T extends object = object, O extends string = never> extends PageContentNodeDOMProps<E, EA, T, O> {
	/** Tooltip content and placement. */
	readonly $tooltip?: PageContentNodeTooltip;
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
 * Validation context inherited from ancestor nodes, e.g. whether an ancestor
 * container provides a `$model` to its descendants.
 */
export interface PageContentNodeValidationContext {
	/** Whether an ancestor container provides a `$model` that children inherit. */
	readonly hasModel?: boolean;
}

/**
 *
 * Uniform validator signature used by the node registry.
 * Push error to given {@link errors} if any.
 */
export type PageContentNodeValidator<Node extends PageContentNode> = (
	node: Node,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
) => void;

export interface PageContentNodeRuntime<Node extends PageContentNode> {
	readonly type: PageContentNodeType;
	readonly render: PageContentNodeRenderer<Node>;
	readonly validate: PageContentNodeValidator<Node>;
}

/** authorization, whatever it carried, stands for current signed in account */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PageAuthorization {
}

/** authorize to get authorization */
export type PageAuthorize = <A extends PageAuthorization>() => Promise<A>;

/** page parameters, whatever it carried, pass to model fetch */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PageParameters {
}

/** to get page parameters */
export type PageParametersGet = () => PageParameters;

export type PageModelFetch = <M extends object>(params?: PageParameters, auth?: PageAuthorization) => Promise<M>;

export interface PageProps {
	page: PageContentNode;
	options?: Omit<PageInitOptions, 'Page'>;
}

export interface ReadyPageProps {
	page: PageContentNode;
}

export interface ErrorPageProps {
	page: PageContentNode;
	error: unknown;
	reload: () => void;
}

export interface PageInitOptions {
	readonly Page?: FC<PageProps>;
	readonly ReadyPage?: FC<ReadyPageProps>;
	readonly ErrorPage?: FC<ErrorPageProps>;
	readonly authorize?: PageAuthorize;
	readonly params?: PageParametersGet;
	readonly model?: PageModelFetch;
}
