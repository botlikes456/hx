import type {HxOverlayProps, HxOverlayRole, HxObject, HxSize} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContainerNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** DOM groups shared by every overlay node. */
export type OverlayDOMProps = PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object>;

/** Children accepted by overlay templates that render page content. */
export type OverlayChildren = readonly PageContentOrReactNode[];

/** Overlay template props shared by overlay, dialog, drawer, alert and toast. */
export type OverlayBaseProps =
	& StripDataAttrs<Omit<HxOverlayProps, 'tooltip' | 'children' | 'role'>>
	& {
	readonly width?: HxSize;
	readonly maxHeight?: HxSize;
	readonly autoGrabFocus?: boolean;
	readonly $model?: HxObject<object>;
};

/** Overlay template props; the role is required on the base overlay node. */
export type OverlayProps = OverlayBaseProps & {
	readonly role: HxOverlayRole;
};

/** Everything accepted by a base overlay constructor. */
export type OverlayOptions = OverlayProps & OverlayDOMProps;

/** Base overlay template element. */
export type OverlayNode = OverlayOptions & PageContainerNode & {
	readonly $nodeType: '$hx-overlay';
};

/** Options of a named overlay handle factory; the id is written by the factory name. */
export type OverlayNamedOptions = Omit<OverlayOptions, 'id'>;

/** Named overlay constructor: the method name is the handle string. */
export type OverlayNamedFactory = (options: OverlayNamedOptions, $children?: OverlayChildren) => OverlayNode;

/** Creates a base overlay template node or a named handle via `overlay.<handle>(...)`. */
export type OverlayFactory =
	& ((options: OverlayOptions, $children?: OverlayChildren) => OverlayNode)
	& Record<string, OverlayNamedFactory>;
