import type {DisabledPropValue, HxExtTabsProps, OmittedTabsHTMLProps, VisiblePropValue} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContentNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** One tab descriptor with page content header and body. */
export interface PageTab {
	readonly mark?: string;
	readonly header?: PageContentOrReactNode;
	readonly body?: PageContentOrReactNode;
	readonly defaultActive?: boolean;
	readonly $visible?: VisiblePropValue<object>;
	readonly $disabled?: DisabledPropValue<object>;
}

export type PageTabsContent = readonly [PageTab, ...PageTab[]];

/** Tabs props with page content tabs and page-level content padding. */
export type TabsProps = StripDataAttrs<Omit<HxExtTabsProps<object>, 'tooltip' | 'content'>> & {
	readonly content: PageTabsContent;
};

/** Everything accepted by a tabs constructor. */
export interface TabsOptions
	extends TabsProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedTabsHTMLProps> {
}

/** Tabs element. */
export interface TabsNode extends TabsOptions, PageContentNode {
	readonly $nodeType: '$hx-tabs';
}

/** Creates a tabs node. */
export interface TabsFactory {
	(options: TabsOptions): TabsNode;
}
