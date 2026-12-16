import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('id', 'string', 'Unique overlay template id used with context.overlay.show(id, model). Direct calls require id; named base toast.<handle>(...) and preset toast.<preset>.<handle>(...) fix id to the method name.'),
		field('zIndex', 'number', 'Stack order of the overlay portal.'),
		field('position', 'HxToastPosition', 'Toast corner: top-left, top-right, bottom-left or bottom-right.', {default: 'top-right', defaultConfig: 'configHxOverlay.toastPosition'}),
		field('variant', 'HxToastVariant', 'Preset written by toast.info / toast.success / toast.question / toast.warn / toast.error (via toast.<preset>.<handle>(...)).'),
		field('type', 'HxCalloutKind | PageContentOrReactNode', 'Toast type determining icon/color or a custom icon node; required on the base toast factory and omitted for preset factories.'),
		requiredField('message', 'PageContentOrReactNode', 'Toast message content.'),
		field('leadingFooter', 'PageContentOrReactNode', 'Buttons rendered on the leading side of the toast footer (base factory only).'),
		field('tailingFooter', 'PageContentOrReactNode', 'Buttons rendered on the tailing side of the toast footer (base factory only).'),
		field('dismissDelay', 'boolean | number', 'Auto dismiss: true for the configured delay, false to require manual dismissal, or milliseconds (minimum 2000). Preset error toast defaults to false.'),
		field('onDismissed', 'function', 'Callback fired at most once when the toast is dismissed by button or delay.')
	],
	common: ['$model'],
	base: 'HTMLAttributes<HTMLDivElement>'
};
