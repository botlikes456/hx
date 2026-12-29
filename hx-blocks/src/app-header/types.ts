import type {
	HxCommonProps,
	HxComponentMightHaveDataSingleFieldProps,
	HxHtmlElementProps,
	HxOmittedAttributes,
	HxOmittedDataAttributes,
	HxStdProps,
	HxSyntheticEventHandler
} from '@hxbl/components';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentOrReactNode
} from '@hxbl/page';
import type {HTMLAttributes, MouseEvent, ReactElement, ReactNode, Ref} from 'react';
import type {StripDataAttrs} from '../utils/types';

export type ExcludedAppHeaderDataAttrNames =
	| HxOmittedDataAttributes
	| 'data-hx-app-header'
	| 'data-hx-app-header-sticky';

export type OmittedAppHeaderHTMLProps = HxOmittedAttributes | 'children' | 'content';

export interface HxAppHeaderExtProps<T extends object = object>
	extends HxStdProps<T>,
		HxCommonProps<ExcludedAppHeaderDataAttrNames, T>,
		HxComponentMightHaveDataSingleFieldProps<T> {
	brandIcon?: ReactNode;
	brandText?: ReactNode;
	home?: HxSyntheticEventHandler<MouseEvent<HTMLSpanElement>, T>;
	content?: ReactNode;
	signout?: HxSyntheticEventHandler<MouseEvent<HTMLButtonElement>, T>;
	sticky?: boolean;
	zIndex?: number;
}

export interface HxAppHeaderProps<T extends object = object>
	extends HxAppHeaderExtProps<T>,
		HxHtmlElementProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, OmittedAppHeaderHTMLProps, T> {
}

export type HxAppHeaderType = <T extends object>(
	props: HxAppHeaderProps<T> & {ref?: Ref<HTMLDivElement>}
) => ReactElement | null;

export type AppHeaderProps = StripDataAttrs<
	Omit<
		HxAppHeaderExtProps<object>,
		'brandIcon' | 'brandText' | 'home' | 'content' | 'signout' | 'sticky' | 'zIndex' | 'tooltip' | 'children'
	>
>;

export interface AppHeaderOptions
	extends AppHeaderProps,
		PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedAppHeaderHTMLProps> {
	readonly brandIcon?: PageContentOrReactNode;
	readonly brandText?: PageContentOrReactNode;
	readonly home?: HxSyntheticEventHandler<MouseEvent<HTMLSpanElement>, object>;
	readonly content?: PageContentOrReactNode | readonly PageContentOrReactNode[];
	readonly signout?: HxSyntheticEventHandler<MouseEvent<HTMLButtonElement>, object>;
	readonly sticky?: boolean;
	readonly zIndex?: number;
}

export interface AppHeaderNode extends AppHeaderOptions, PageContentNode {
	readonly $nodeType: '$hx-app-header';
}

export interface AppHeaderFactory {
	(options?: AppHeaderOptions): AppHeaderNode;
}
