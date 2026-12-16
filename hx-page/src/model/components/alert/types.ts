import type {HxOkAlertProps, HxQuestionAlertProps} from '@hxbl/components';
import type {PageContentOrReactNode} from '../../../runtime';
import type {OverlayBaseProps, OverlayDOMProps} from '../overlay';

export type AlertVariant = 'info' | 'success' | 'warn' | 'error' | 'question';

export type AlertProps = Omit<OverlayBaseProps, 'maxHeight' | 'hideOnClickBackdrop' | 'hideOnEscape'>;

export type AlertOptions = AlertProps & OverlayDOMProps & {
	readonly message: PageContentOrReactNode;
	readonly kind?: PageContentOrReactNode;
	readonly leadingFooter?: PageContentOrReactNode;
	readonly tailingFooter?: PageContentOrReactNode;
	readonly confirm?: HxOkAlertProps['confirm'];
	readonly yes?: HxQuestionAlertProps['yes'];
	readonly no?: HxQuestionAlertProps['no'];
};

export type AlertNode =
	& Omit<AlertOptions, 'confirm' | 'yes' | 'no'>
	& {
	readonly $nodeType: '$hx-alert';
	readonly variant?: AlertVariant;
	readonly confirm?: HxOkAlertProps['confirm'];
	readonly yes?: HxQuestionAlertProps['yes'];
	readonly no?: HxQuestionAlertProps['no'];
};

/** Options of a named base alert handle factory; the id is written by the factory name. */
export type AlertNamedOptions = Omit<AlertOptions, 'id'>;

/** Base-only fields that presets do not render and therefore do not accept. */
type AlertBaseOnlyField = 'kind' | 'leadingFooter' | 'tailingFooter';

/** Options of a preset alert factory; `id` is required and base-only fields are omitted. */
export type AlertPresetOptions = Omit<AlertOptions, AlertBaseOnlyField>;

/** Options of a named preset alert handle factory; the id is written by the method name. */
export type AlertPresetNamedOptions = Omit<AlertPresetOptions, 'id'>;

export type AlertNamedFactory = (options: AlertNamedOptions) => AlertNode;

export type AlertPresetNamedFactory = (options: AlertPresetNamedOptions) => AlertNode;

/**
 * Preset alert factory: call directly with an explicit id, or use a named
 * handle method such as `alert.question.deleteConfirm({...})` (or alias
 * `const confirm = alert.question; confirm.deleteConfirm({...})`) where the
 * method name supplies the id.
 */
export type AlertPresetFactory =
	& ((options: AlertPresetOptions) => AlertNode)
	& Record<string, AlertPresetNamedFactory>;

/** Creates an alert node, a named base alert via `alert.<handle>(...)`, or a preset alert via `alert.<preset>.<handle>(...)`. */
export type AlertFactory =
	& ((options: AlertOptions) => AlertNode)
	& {
	readonly info: AlertPresetFactory;
	readonly success: AlertPresetFactory;
	readonly warn: AlertPresetFactory;
	readonly error: AlertPresetFactory;
	readonly question: AlertPresetFactory;
}
	& Record<string, AlertNamedFactory>;
