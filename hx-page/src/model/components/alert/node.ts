import {HxPageRuntime} from '../../../runtime';
import {renderAlert} from './render';
import type {
	AlertFactory,
	AlertNamedOptions,
	AlertNode,
	AlertOptions,
	AlertPresetFactory,
	AlertPresetNamedOptions,
	AlertPresetOptions,
	AlertVariant
} from './types';
import {validateAlert} from './validate';

const buildAlert = (
	options: AlertNamedOptions & { readonly id: string },
	variant?: AlertVariant
): AlertNode => {
	return HxPageRuntime.buildContentNode<AlertNode>(
		'$hx-alert',
		options,
		variant == null ? (void 0) : {variant}
	);
};

const createAlert = (options: AlertOptions): AlertNode => buildAlert(options);

const createPresetAlert = (variant: AlertVariant): AlertPresetFactory => {
	const preset = (options: AlertPresetOptions): AlertNode => buildAlert(options, variant);
	return new Proxy(preset, {
		get(target, property, receiver) {
			if (typeof property === 'string' && property !== 'then' && !(property in target)) {
				return (options: AlertPresetNamedOptions): AlertNode => buildAlert({...options, id: property}, variant);
			}
			return Reflect.get(target, property, receiver);
		}
	}) as AlertPresetFactory;
};

const createNamedAlert = (handle: string) => {
	return (options: AlertNamedOptions): AlertNode => buildAlert({...options, id: handle});
};

const PRESET_ALERTS: Record<AlertVariant, AlertPresetFactory> = {
	info: createPresetAlert('info'),
	success: createPresetAlert('success'),
	warn: createPresetAlert('warn'),
	error: createPresetAlert('error'),
	question: createPresetAlert('question')
};

/** Create an alert overlay; `alert.<handle>(options)` fixes the handle id to the property name, and alert.info/success/warn/error/question create presets (direct calls require id; nested methods like alert.info.infoAlert(...) use the method name as id). */
export const alert: AlertFactory = new Proxy(createAlert, {
	get(target, property, receiver) {
		if (typeof property === 'string' && property !== 'then' && !(property in target)) {
			if (property in PRESET_ALERTS) {
				return PRESET_ALERTS[property as AlertVariant];
			}
			return createNamedAlert(property);
		}
		return Reflect.get(target, property, receiver);
	}
}) as AlertFactory;

HxPageRuntime.register('$hx-alert', renderAlert, validateAlert);
