import type {HxCalloutKind, HxCalloutProps, HxOmittedAttributes} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContentNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Callout component props; kind and message accept page content and tooltip is lifted. */
export type CalloutProps = StripDataAttrs<Omit<HxCalloutProps<object>, 'kind' | 'message' | 'tooltip'>>;

/** Everything accepted by a callout constructor. */
export interface CalloutOptions
	extends CalloutProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, HxOmittedAttributes> {
	/** Preset look, or a custom icon page node / React node. */
	readonly kind: HxCalloutKind | Exclude<PageContentOrReactNode, string>;
	/** Content shown next to the icon. */
	readonly message: PageContentOrReactNode;
}

/** Callout element. */
export interface CalloutNode extends CalloutOptions, PageContentNode {
	readonly $nodeType: '$hx-callout';
}

/** Options of a preset-kind callout factory: the kind is supplied by the method name. */
export type CalloutKindOptions = Omit<CalloutOptions, 'kind'>;

/** Creates a callout node with one preset kind. */
export type CalloutKindFactory = (options: CalloutKindOptions) => CalloutNode;

/** Creates a callout node, or a preset-kind callout via callout.<kind>({message, ...}). */
export interface CalloutFactory {
	(options: CalloutOptions): CalloutNode;

	readonly info: CalloutKindFactory;
	readonly success: CalloutKindFactory;
	readonly question: CalloutKindFactory;
	readonly warn: CalloutKindFactory;
	readonly error: CalloutKindFactory;
}
