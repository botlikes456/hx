import type {PageContainerNode} from '../../../runtime';
import type {OverlayBaseProps, OverlayChildren, OverlayDOMProps} from '../overlay';

export type HxDrawerPos = 'top' | 'right' | 'bottom' | 'left';

export type DrawerProps = OverlayBaseProps & {
	readonly position?: HxDrawerPos;
};

export type DrawerOptions = DrawerProps & OverlayDOMProps;

export type DrawerNode = DrawerOptions & PageContainerNode & {
	readonly $nodeType: '$hx-drawer';
};

/** Options of a named drawer handle factory; the id is written by the factory name. */
export type DrawerNamedOptions = Omit<DrawerOptions, 'id'>;

/** Named drawer constructor: the method name is the handle string. */
export type DrawerNamedFactory = (options?: DrawerNamedOptions, $children?: OverlayChildren) => DrawerNode;

/** Creates a drawer node or a named handle via `drawer.<handle>(...)`. */
export type DrawerFactory =
	& ((options: DrawerOptions, $children?: OverlayChildren) => DrawerNode)
	& Record<string, DrawerNamedFactory>;
