// AI vocabulary fields of the $hx-label node; hand-maintained, keep in sync with the Hx component props.
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	'custom': [
		{
			'name': 'color',
			'type': 'HxColor',
			'optional': true,
			'description': 'Text color theme'
		},
		{
			'name': 'opaque',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether to use opaque (solid) background for the label'
		},
		{
			'name': 'clickable',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether the element is clickable'
		},
		{
			'name': 'hoverable',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether the element is hoverable'
		},
		{
			'name': 'hovered',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether to force the hover state, independent of the pointer'
		},
		{
			'name': 'active',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether the element is active'
		},
		{
			'name': 'valueUseI18N',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether to run i18n translation on the value bound through $model/$field; only meaningful when the field is model-bound.',
			'default': false,
			'defaultConfig': 'configHxLabel.valueUseI18N'
		},
		{
			'name': 'text',
			'optional': true,
			'type': 'PageContentOrReactNode',
			'description': 'Label text, a nested page node or a React node; the optional first constructor argument, ignored when $model and $field are both specified.'
		},
		{
			'name': 'format',
			'type': 'HxFormats',
			'optional': true,
			'description': 'Format type to apply to the value. Overrides i18n translation when specified.'
		},
		{
			'name': 'paddingX',
			'type': 'HxLabelPaddingX',
			'optional': true,
			'description': 'Horizontal padding size; \'text-indent\' aligns the padding with the text indent scale'
		},
		{
			'name': 'indent',
			'type': 'boolean',
			'optional': true,
			'description': 'Whether to indent the content inline on both sides'
		}
	],
	'common': [
		'$visible',
		'$change',
		'$disabled',
		'height',
		'width',
		'minWidth',
		'maxWidth',
		'minHeight',
		'maxHeight',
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
	'base': 'HTMLAttributes<HTMLSpanElement>'
};
