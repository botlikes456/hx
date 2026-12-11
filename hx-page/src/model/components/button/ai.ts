import type {NodeSpec} from '../../types';

const BUTTON_VARIANT_VALUES = ['solid', 'outline', 'ghost', 'link'] as const;
const BUTTON_COLOR_VALUES = ['primary', 'success', 'warn', 'danger', 'info', 'waive'] as const;

export const buttonSpec: NodeSpec = {
	type: '$hx-button',
	description: 'Button element.',
	fields: [
		{name: 'text', required: true, type: 'string', description: 'Button label.'},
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
		{name: 'disabled', required: false, type: 'boolean', description: 'Whether the button is disabled.'},
		{name: 'onPress', required: false, type: '() => void', description: 'Click handler.'}
	]
};
