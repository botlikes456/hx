import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('id', 'string', 'Unique overlay template id used with context.overlay.show(id, model). Direct calls require id; named base alert.<handle>(...) and preset alert.<preset>.<handle>(...) fix id to the method name.'),
		field('width', 'HxSize', 'Alert dialog width size token.'),
		field('autoGrabFocus', 'boolean', 'Whether opening the alert automatically grabs focus.'),
		field('zIndex', 'number', 'Stack order of the overlay portal.'),
		field('tabTrap', 'boolean', 'Whether keyboard focus is trapped inside the alert.'),
		field('variant', 'HxAlertVariant', 'Preset written by alert.info / alert.success / alert.warn / alert.error / alert.question.'),
		field('kind', 'HxCalloutKind | PageContentOrReactNode', 'Alert kind determining the preset icon/color, or a custom icon page node / React node. Required on the base alert factory; omitted for preset factories.'),
		requiredField('message', 'PageContentOrReactNode', 'Main alert message content.'),
		field('leadingFooter', 'PageContentOrReactNode', 'Buttons rendered on the leading side of the alert footer (base factory only).'),
		field('tailingFooter', 'PageContentOrReactNode', 'Buttons rendered on the tailing side of the alert footer (base factory only).'),
		field('confirm', 'function', 'OK button callback for alert.info / success / warn / error presets.'),
		field('yes', 'function', 'Yes/confirm callback, required for alert.question.'),
		field('no', 'function', 'No/cancel callback for alert.question.')
	],
	common: ['$model'],
	base: 'HTMLAttributes<HTMLDivElement>'
};
