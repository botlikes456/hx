import {HxPageRuntime} from '../../../runtime';
import {renderFormatInput} from './render';
import type {
	FormatInputDateTimeOptions,
	FormatInputDateTimePattern,
	FormatInputFactory,
	FormatInputIntegerOptions,
	FormatInputIntegerPattern,
	FormatInputNode,
	FormatInputNumberOptions,
	FormatInputNumberPattern,
	FormatInputOptions,
	FormatInputPattern
} from './types';
import {validateFormatInput} from './validate';

const createFormatInput = (pattern: FormatInputPattern, options: FormatInputOptions): FormatInputNode => {
	return HxPageRuntime.buildContentNode<FormatInputNode>('$hx-format-input', {...options, pattern});
};

/** Format input constructors spread onto input: input.number / input.integer / input.datetime(pattern, options). */
export const inputFormat: FormatInputFactory = {
	number: (pattern: FormatInputNumberPattern, options: FormatInputNumberOptions): FormatInputNode => {
		return createFormatInput(pattern, options);
	},
	integer: (pattern: FormatInputIntegerPattern, options: FormatInputIntegerOptions): FormatInputNode => {
		return createFormatInput(pattern, options);
	},
	datetime: (pattern: FormatInputDateTimePattern, options: FormatInputDateTimeOptions): FormatInputNode => {
		return createFormatInput(pattern, options);
	}
};

HxPageRuntime.register('$hx-format-input', renderFormatInput, validateFormatInput);
