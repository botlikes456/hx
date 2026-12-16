import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';

export const OVERLAY_DISPLAY_FIELDS = [
	field('width', 'HxSize', 'Overlay content width size token.'),
	field('maxHeight', 'HxSize', 'Overlay content maximum height size token.'),
	field('autoGrabFocus', 'boolean', 'Whether opening the overlay automatically grabs focus.'),
	field('zIndex', 'number', 'Stack order of the overlay portal; defaults to the configured overlay z-index.'),
	field('hideOnClickBackdrop', 'boolean', 'Whether clicking the backdrop hides the overlay.'),
	field('hideOnEscape', 'boolean', 'Whether pressing Escape hides the overlay.'),
	field('tabTrap', 'boolean', 'Whether keyboard focus is trapped inside the overlay.')
];

export const FIELDS: NodeFields = {
	custom: [
		requiredField('id', 'string', 'Unique overlay template id used with context.overlay.show(id, model). Direct constructors require id; named handle shorthand overlay.<handle>(...) fixes id to the method name.'),
		requiredField('role', 'HxOverlayRole', 'Overlay role controlling markup and positioning.'),
		...OVERLAY_DISPLAY_FIELDS
	],
	common: ['$model'],
	base: 'HTMLAttributes<HTMLDivElement>'
};
