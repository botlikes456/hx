// AI vocabulary fields of the $hx-button node; hand-maintained, keep in sync with the Hx component props.
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	'custom': [
		{
			'name': 'color',
			'type': 'HxColor',
			'optional': true,
			'description': 'Button color theme from design system palette',
			'default': 'primary',
			'defaultConfig': 'configHxButton.color'
		},
		{
			'name': 'variant',
			'type': 'HxButtonVariant',
			'optional': true,
			'description': 'Button visual style variant',
			'default': 'solid',
			'defaultConfig': 'configHxButton.variant'
		},
		{
			'name': 'uppercase',
			'type': 'boolean',
			'optional': true,
			'description': 'Apply uppercase text transform. Ignored when $field is specified.',
			'default': true,
			'defaultConfig': 'configHxButton.uppercase'
		},
		{
			'name': 'valueUseI18N',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether to run i18n translation on the value bound through $model/$field; only meaningful when the field is model-bound.',
			'default': false,
			'defaultConfig': 'configHxButton.valueUseI18N'
		},
		{
			'name': 'text',
			'required': true,
			'type': 'PageContentOrReactNode',
			'description': 'Button label, a nested page node or a React node; the required first constructor argument. Ignored when $field is specified.'
		}
	],
	'common': [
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
		'fGrow',
		'fAlignSelf',
		'gRow',
		'gRows',
		'gCol',
		'gCols',
		'gJustifySelf',
		'gAlignSelf',
		'$model',
		'$field'
	],
	'base': 'ButtonHTMLAttributes<HTMLButtonElement>'
};
