import type {PageContainerNode} from '../../../runtime';
import type {OverlayBaseProps, OverlayChildren, OverlayDOMProps} from '../overlay';

/** Dialog overlay props: shared overlay template props without a configurable role. */
export type DialogProps = OverlayBaseProps;

export type DialogOptions = DialogProps & OverlayDOMProps;

export type DialogNode = DialogOptions & PageContainerNode & {
	readonly $nodeType: '$hx-dialog';
};

/** Options of a named dialog handle factory; the id is written by the factory name. */
export type DialogNamedOptions = Omit<DialogOptions, 'id'>;

/** Named dialog constructor: the method name is the handle string. */
export type DialogNamedFactory = (options?: DialogNamedOptions, $children?: OverlayChildren) => DialogNode;

/** Creates a dialog node or a named handle via `dialog.<handle>(...)`. */
export type DialogFactory =
	& ((options: DialogOptions, $children?: OverlayChildren) => DialogNode)
	& Record<string, DialogNamedFactory>;
