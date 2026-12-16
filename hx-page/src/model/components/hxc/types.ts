import type {HxCommonProps, HxEditProps, HxObject, ReadonlyProps} from '@hxbl/components';
import type {ElementType, HTMLAttributes} from 'react';
import type {PageContainerNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Shared HX props supported by the generic hxc node. */
export type HxcSharedProps =
	& Pick<HxEditProps<object>, '$visible' | '$change' | '$disabled'>
	& Pick<ReadonlyProps<object>, '$readonly'>
	& StripDataAttrs<Omit<HxCommonProps<never, object>, 'tooltip'>>
	& PageContentNodeStdProps<HTMLElement, HTMLAttributes<HTMLElement>, object>
	& {
	readonly $model?: HxObject<object>;
	readonly $field?: string;
};

/** Options accepted by hxc: shared page fields plus arbitrary HX component props. */
export type HxcOptions = HxcSharedProps & Readonly<Record<string, unknown>>;

/** Generic HX component page node; component-specific props live in `props`. */
export type HxcNode = HxcSharedProps & PageContainerNode & {
	readonly $nodeType: 'hxc';
	readonly component: ElementType;
	readonly props?: Readonly<Record<string, unknown>>;
};

/** Creates an HX component node; shared fields are split from component-specific props. */
export type HxcFactory = (
	component: ElementType,
	options?: HxcOptions,
	$children?: readonly PageContentOrReactNode[]
) => HxcNode;
