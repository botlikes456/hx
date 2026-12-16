import type {HxObject} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContainerNode, PageContentNodeDOMProps, PageContentOrReactNode} from '../../../runtime';

export const BASIC_TAGS = [
	'main', 'header', 'footer', 'nav', 'aside', 'section', 'article', 'blockquote',
	'div', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'pre', 'code',
	'ul', 'ol', 'li', 'dl', 'dd', 'dt', 'fragment'
] as const;

export type BasicTag = typeof BASIC_TAGS[number];

/** Options of a basic semantic element; only DOM groups and the optional model are accepted. */
export interface BasicOptions extends PageContentNodeDOMProps<HTMLElement, HTMLAttributes<HTMLElement>, object> {
	/** Reactive model passed through to page node children. */
	readonly $model?: HxObject<object>;
}

/** Basic semantic element node. */
export interface BasicNode extends BasicOptions, PageContainerNode {
	readonly $nodeType: '$hx-basic';
	/** Tag or fragment variant, written by the factory. */
	readonly tag: BasicTag;
}

/** Creates a basic semantic element node. */
export interface BasicFactory {
	(tag: BasicTag, options?: BasicOptions, $children?: readonly PageContentOrReactNode[]): BasicNode;
	(tag: BasicTag, $children: readonly PageContentOrReactNode[]): BasicNode;
}
