import type {
	HxButtonProps,
	HxCommonProps,
	HxComponentMightHaveDataSingleFieldProps,
	HxHtmlElementProps,
	HxLabelProps,
	HxOmittedAttributes,
	HxOmittedDataAttributes,
	HxStdProps
} from '@hxbl/components';
import type {
	ButtonNode,
	LabelNode,
	PageContentNode,
	PageContentNodeStdProps,
	PageContentOrReactNode
} from '@hxbl/page';
import type {HTMLAttributes, ReactElement, ReactNode, Ref} from 'react';
import type {StripDataAttrs} from '../utils/types';

export type ExcludedPageHeaderDataAttrNames = HxOmittedDataAttributes | 'data-hx-page-header';

export type OmittedPageHeaderHTMLProps = HxOmittedAttributes | 'children' | 'title';

export interface HxPageHeaderExtProps<T extends object = object>
	extends HxStdProps<T>,
		HxCommonProps<ExcludedPageHeaderDataAttrNames, T>,
		HxComponentMightHaveDataSingleFieldProps<T> {
	breadcrumb?: readonly HxLabelProps<T>[];
	title: ReactNode;
	description?: ReactNode;
	actions?: readonly HxButtonProps<T>[];
}

export interface HxPageHeaderProps<T extends object = object>
	extends HxPageHeaderExtProps<T>,
		HxHtmlElementProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, OmittedPageHeaderHTMLProps, T> {
}

export type HxPageHeaderType = <T extends object>(
	props: HxPageHeaderProps<T> & {ref?: Ref<HTMLDivElement>}
) => ReactElement | null;

export type PageHeaderProps = StripDataAttrs<
	Omit<
		HxPageHeaderExtProps<object>,
		'breadcrumb' | 'title' | 'description' | 'actions' | 'tooltip' | 'children'
	>
>;

export interface PageHeaderOptions
	extends PageHeaderProps,
		PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedPageHeaderHTMLProps> {
	readonly breadcrumb?: readonly LabelNode[];
	readonly title: PageContentOrReactNode;
	readonly description?: PageContentOrReactNode;
	readonly actions?: readonly ButtonNode[];
}

export interface PageHeaderNode extends PageHeaderOptions, PageContentNode {
	readonly $nodeType: '$hx-page-header';
}

export interface PageHeaderFactory {
	(options: PageHeaderOptions): PageHeaderNode;
}
