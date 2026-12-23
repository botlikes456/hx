// AI vocabulary fields of the $hx-button node; hand-maintained, keep in sync with the Hx component props.
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	custom: [
		{
			name: 'color',
			type: 'HxColor',
			optional: true,
			description: 'Button color theme from design system palette',
			default: 'primary',
			defaultConfig: 'configHxButton.color'
		},
		{
			name: 'variant',
			type: 'HxButtonVariant',
			optional: true,
			description: 'Button visual style variant',
			default: 'solid',
			defaultConfig: 'configHxButton.variant'
		},
		{
			name: 'uppercase',
			type: 'boolean',
			optional: true,
			description: 'Apply uppercase text transform. Ignored when $field is specified.',
			default: true,
			defaultConfig: 'configHxButton.uppercase'
		},
		{
			name: 'valueUseI18N',
			type: 'boolean',
			optional: true,
			description: 'Whether button text bound through $model/$field is translated as an i18n key; only meaningful when the field is model-bound.',
			default: false,
			defaultConfig: 'configHxButton.valueUseI18N'
		},
		{
			name: 'text',
			required: true,
			type: 'PageContentOrReactNode',
			description: 'Button label, a nested page node or a React node; the required first constructor argument. Ignored when $field is specified.'
		}
	],
	common: [
		'$visible',
		'$change',
		'$disabled',
		'minWidth',
		'width',
		'maxWidth',
		'minHeight',
		'height',
		'maxHeight',
		'paddingX',
		'paddingY',
		'paddingT',
		'paddingB',
		'marginX',
		'marginY',
		'marginT',
		'marginR',
		'marginB',
		'marginL',
		'border',
		'borderRadius',
		'flexGrow',
		'flexAlignSelf',
		'gridRow',
		'gridRowSpan',
		'gridColumn',
		'gridColumnSpan',
		'gridJustifySelf',
		'gridAlignSelf',
		'$model',
		'$field'
	],
	base: 'ButtonHTMLAttributes<HTMLButtonElement>'
};
