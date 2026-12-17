import {HxPageRuntime} from '../../../runtime';
import {renderToast} from './render';
import type {
	ToastFactory,
	ToastNamedOptions,
	ToastNode,
	ToastOptions,
	ToastPresetFactory,
	ToastPresetNamedOptions,
	ToastPresetOptions,
	ToastVariant
} from './types';
import {validateToast} from './validate';

const buildToast = (
	options: ToastNamedOptions & { readonly id: string },
	variant?: ToastVariant
): ToastNode => {
	return HxPageRuntime.buildContentNode<ToastNode>(
		'$hx-toast',
		options,
		variant == null ? (void 0) : {variant}
	);
};

const createToast = (options: ToastOptions): ToastNode => buildToast(options);

const createPresetToast = (variant: ToastVariant): ToastPresetFactory => {
	const preset = (options: ToastPresetOptions): ToastNode => buildToast(options, variant);
	return new Proxy(preset, {
		get(target, property, receiver) {
			if (typeof property === 'string' && property !== 'then' && !(property in target)) {
				return (options: ToastPresetNamedOptions): ToastNode => buildToast({...options, id: property}, variant);
			}
			return Reflect.get(target, property, receiver);
		}
	}) as ToastPresetFactory;
};

const createNamedToast = (handle: string) => {
	return (options: ToastNamedOptions): ToastNode => buildToast({...options, id: handle});
};

const PRESET_TOASTS: Record<ToastVariant, ToastPresetFactory> = {
	info: createPresetToast('info'),
	success: createPresetToast('success'),
	question: createPresetToast('question'),
	warn: createPresetToast('warn'),
	error: createPresetToast('error')
};

/** Create a toast overlay; `toast.<handle>(options)` fixes the handle id to the property name, and toast.info/success/question/warn/error create presets (direct calls require id; nested methods like toast.info.infoToast(...) use the method name as id). */
export const toast: ToastFactory = new Proxy(createToast, {
	get(target, property, receiver) {
		if (typeof property === 'string' && property !== 'then' && !(property in target)) {
			if (property in PRESET_TOASTS) {
				return PRESET_TOASTS[property as ToastVariant];
			}
			return createNamedToast(property);
		}
		return Reflect.get(target, property, receiver);
	}
}) as ToastFactory;

HxPageRuntime.register('$hx-toast', renderToast, validateToast);
