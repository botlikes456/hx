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
		{
			name: 'attrs',
			required: false,
			type: 'Record<string, unknown>',
			description: 'Pass-through DOM attributes, including data-* values; kept apart from component props.'
		},
		{
			name: 'style',
			required: false,
			type: 'CSSProperties',
			description: 'Inline CSS; kept apart from props and attributes.'
		},
		{
			name: 'events',
			required: false,
			type: 'Record<onXxx, HxSyntheticEventHandler>',
			description: 'DOM event handlers with the (event, model, context) signature; kept apart from props.'
		},
		{
			name: 'tooltip',
			required: false,
			type: 'string | PageContentNode | {content: string | PageContentNode, position?, showDelay?, hideDelay?}',
			description: 'Tooltip content and placement; content may be a page node. Kept apart from props.'
		}
	]
};
