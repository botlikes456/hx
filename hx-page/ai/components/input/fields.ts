// AI vocabulary fields of the $hx-input node; hand-maintained, keep in sync with the Hx component props.
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	custom: [
		{
			name: 'selectAll',
			type: 'boolean',
			optional: true,
			description: 'select all text on focus',
			default: true,
			defaultConfig: 'configHxInput.selectAll'
		},
		{
			name: 'emitChangeOnBlur',
			type: 'boolean',
			optional: true,
			description: 'When true, updates the model value only when input loses focus or Enter key is pressed. When false, updates model after emitChangeDelay milliseconds of inactivity.',
			default: false,
			defaultConfig: 'configHxInput.emitChangeOnBlur'
		},
		{
			name: 'emitChangeDelay',
			type: 'number',
			optional: true,
			description: 'Delay in milliseconds before committing value to model when emitChangeOnBlur is false. Negative values will be clamped to 0.',
			default: 150,
			defaultConfig: 'configHxInput.emitChangeDelay'
		},
		{
			name: 'toModel',
			type: '(value: string | null | undefined, context: HxContext) => any',
			optional: true,
			description: 'try to convert given display value to model value'
		},
		{
			name: 'fromModel',
			type: '(value: any, context: HxContext) => string | null | undefined',
			optional: true,
			description: 'convert given model value to display value'
		},
		{
			name: 'placeholder',
			optional: true,
			type: 'PageContentOrReactNode',
			description: 'Text shown while the input is empty; strings keep the "~key" i18n semantics, page nodes and React nodes render.'
		},
		{
			name: 'prefix',
			optional: true,
			type: 'PageContentOrReactNode[]',
			description: 'Content shown before the input inside the box; strings pass through, page nodes and React nodes render. For embedded HxLabel text adornments set data-hx-label-input-embed and data-hx-label-input-prefix in the label $attrs; icon adornments use data-hx-label-input-embed and data-hx-label-svg-icon (no prefix marker). See the scenario-specific-style-hooks pattern and styling-hooks reference topic.'
		},
		{
			name: 'suffix',
			optional: true,
			type: 'PageContentOrReactNode[]',
			description: 'Content shown after the input inside the box; strings pass through, page nodes and React nodes render. For embedded HxLabel text adornments set data-hx-label-input-embed and data-hx-label-input-suffix in the label $attrs; icon adornments use data-hx-label-input-embed and data-hx-label-svg-icon (no suffix marker). See the scenario-specific-style-hooks pattern and styling-hooks reference topic.'
		},
		{
			name: '$box',
			optional: true,
			type: '{$attrs?, $style?, $events?}',
			description: 'DOM groups of the HxInputBox wrapper div: pass-through attributes, inline CSS and event handlers, applied through the component $domInputBox.'
		},
		{
			name: 'type',
			optional: true,
			type: '"text" | "password"',
			values: [
				'text',
				'password'
			],
			default: 'text',
			description: 'Input kind; written by the input.text/input.pwd constructors, never by hand. The bare input factory leaves it to HxInput, which renders a text input.'
		}
	],
	common: [
		'$field',
		'$model',
		'$visible',
		'$change',
		'$disabled',
		'$readonly',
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
		'gridAlignSelf'
	],
	base: 'InputHTMLAttributes<HTMLInputElement>'
};
