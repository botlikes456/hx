import type {HxToastProps} from '@hxbl/components';
import type {PageContentOrReactNode} from '../../../runtime';
import type {OverlayBaseProps, OverlayDOMProps} from '../overlay';

export type ToastVariant = 'info' | 'success' | 'question' | 'warn' | 'error';
export type ToastPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export type ToastProps = Omit<OverlayBaseProps, 'width' | 'maxHeight' | 'hideOnClickBackdrop' | 'hideOnEscape' | 'tabTrap' | 'autoGrabFocus'>;

export type ToastOptions = ToastProps & OverlayDOMProps & {
	readonly position?: ToastPosition;
	readonly message: PageContentOrReactNode;
	readonly type?: PageContentOrReactNode;
	readonly leadingFooter?: PageContentOrReactNode;
	readonly tailingFooter?: PageContentOrReactNode;
	readonly dismissDelay?: boolean | number;
	readonly onDismissed?: HxToastProps['onDismissed'];
};

export type ToastNode = ToastOptions & {
	readonly $nodeType: '$hx-toast';
	readonly variant?: ToastVariant;
};

/** Options of a named base toast handle factory; the id is written by the factory name. */
export type ToastNamedOptions = Omit<ToastOptions, 'id'>;

/** Base-only fields that presets do not render and therefore do not accept. */
type ToastBaseOnlyField = 'type' | 'leadingFooter' | 'tailingFooter';

/** Options of a preset toast factory; `id` is required and base-only fields are omitted. */
export type ToastPresetOptions = Omit<ToastOptions, ToastBaseOnlyField>;

/** Options of a named preset toast handle factory; the id is written by the method name. */
export type ToastPresetNamedOptions = Omit<ToastPresetOptions, 'id'>;

export type ToastNamedFactory = (options: ToastNamedOptions) => ToastNode;

export type ToastPresetNamedFactory = (options: ToastPresetNamedOptions) => ToastNode;

/**
 * Preset toast factory: call directly with an explicit id, or use a named
 * handle method such as `toast.info.infoToast({...})` (or alias
 * `const infoToast = toast.info; infoToast.xxx({...})`) where the method name
 * supplies the id.
 */
export type ToastPresetFactory =
	& ((options: ToastPresetOptions) => ToastNode)
	& Record<string, ToastPresetNamedFactory>;

/** Creates a toast node, a named base toast via `toast.<handle>(...)`, or a preset toast via `toast.<preset>.<handle>(...)`. */
export type ToastFactory =
	& ((options: ToastOptions) => ToastNode)
	& {
	readonly info: ToastPresetFactory;
	readonly success: ToastPresetFactory;
	readonly question: ToastPresetFactory;
	readonly warn: ToastPresetFactory;
	readonly error: ToastPresetFactory;
}
	& Record<string, ToastNamedFactory>;
