import type {NodeSpec} from '../../types';

const BUTTON_VARIANT_VALUES = ['solid', 'outline', 'ghost', 'link'] as const;
const BUTTON_COLOR_VALUES = ['primary', 'success', 'warn', 'danger', 'info', 'waive'] as const;

export const buttonSpec: NodeSpec = {
	type: '$hx-button',
	description: 'Button element.',
	fields: [
		{name: 'text', required: true, type: 'string | PageContentNode', description: 'Button label or a nested page node.'},
		{
			name: 'variant',
			required: false,
			type: 'HxButtonVariant',
			values: BUTTON_VARIANT_VALUES,
			description: 'Visual style; defaults to solid.'
		},
		{
			name: 'color',
			required: false,
			type: 'HxColor',
			values: BUTTON_COLOR_VALUES,
			description: 'Design-system color.'
		},
		{name: '$disabled', required: false, type: 'boolean', description: 'Whether the button is disabled.'},
		{name: 'onClick', required: false, type: '(event, model, context) => void', description: 'Click handler.'}
	]
};
