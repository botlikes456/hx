import type {HxExtPanelProps, OmittedPanelHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContainerNode,
	PageContentNodeDOMProps,
	PageContentNodeStdProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

export type PanelHeaderDOMProps = PageContentNodeDOMProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>>;
export type PanelBodyDOMProps = PageContentNodeDOMProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>>;

/** Panel props with the $domHeader / $domBody groups lifted to $header / $body. */
export type PanelProps =
	& StripDataAttrs<Omit<HxExtPanelProps<object>, 'tooltip' | 'title' | '$domHeader' | '$domBody'>>
	& {
	/** Panel title, a nested page node or a React node. */
	readonly title?: PageContentOrReactNode;
	/** DOM groups of the panel header div; maps to `$domHeader`. */
	readonly $header?: PanelHeaderDOMProps;
	/** DOM groups of the panel body grid; maps to `$domBody`. */
	readonly $body?: PanelBodyDOMProps;
};

/** Everything accepted by a panel constructor. */
export interface PanelOptions
	extends PanelProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedPanelHTMLProps> {
}

/** Panel container with header and grid body. */
export interface PanelNode extends PanelOptions, PageContainerNode {
	readonly $nodeType: '$hx-panel';
}

/** Creates a panel node; parent options come first, children last. */
export interface PanelFactory {
	(): PanelNode;
	(options: PanelOptions): PanelNode;
	(options: PanelOptions, $children: readonly PageContentOrReactNode[]): PanelNode;
	($children: readonly PageContentOrReactNode[]): PanelNode;
}
