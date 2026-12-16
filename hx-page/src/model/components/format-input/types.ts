import type {
	HxExtInputInnerProps,
	HxFormatInputDateTimeOptions,
	HxFormatInputDateTimeParsedPattern,
	HxFormatInputDateTimePattern,
	HxFormatInputIntegerParsedPattern,
	HxFormatInputIntegerPattern,
	HxFormatInputNumberParsedPattern,
	HxFormatInputNumberPattern,
	HxObject,
	OmittedInputHTMLProps
} from '@hxbl/components';
import type {HTMLAttributes, InputHTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeDOMProps,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

export type FormatInputNumberPattern = HxFormatInputNumberPattern | HxFormatInputNumberParsedPattern;
export type FormatInputIntegerPattern = HxFormatInputIntegerPattern | HxFormatInputIntegerParsedPattern;
export type FormatInputDateTimePattern = HxFormatInputDateTimePattern | HxFormatInputDateTimeParsedPattern;
export type FormatInputPattern = FormatInputNumberPattern | FormatInputIntegerPattern | FormatInputDateTimePattern;

/** DOM groups of the input box wrapper div, written through `$box`. */
export type FormatInputBoxProps = PageContentNodeDOMProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>>;

/** Common format input props shared by every pattern kind. */
export type FormatInputProps =
	& StripDataAttrs<Omit<HxExtInputInnerProps<object>, 'type' | 'tooltip' | '$model'>>
	& {
	/** Reactive model; may be omitted when an ancestor container provides it. */
	readonly $model?: HxObject<object>;
	/** Placeholder shown while empty; strings keep the "~key" i18n semantics. */
	readonly placeholder?: PageContentOrReactNode;
	/** Content shown before the input inside the box. */
	readonly prefix?: ReadonlyArray<PageContentOrReactNode>;
	/** Content shown after the input inside the box. */
	readonly suffix?: ReadonlyArray<PageContentOrReactNode>;
	/** DOM groups of the wrapper div; maps to the component's `$domInputBox`. */
	readonly $box?: FormatInputBoxProps;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by a format-input constructor except the pattern and pattern-specific fields. */
export interface FormatInputOptions
	extends FormatInputProps, PageContentNodeStdProps<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>, object, OmittedInputHTMLProps> {
}

/** Options of input.number and input.integer. */
export type FormatInputNumberOptions = FormatInputOptions;
export type FormatInputIntegerOptions = FormatInputOptions;

/** Options of input.datetime; datetime patterns add their own options. */
export interface FormatInputDateTimeOptions extends FormatInputOptions, HxFormatInputDateTimeOptions {
}

/** Format input element. */
export interface FormatInputNode extends FormatInputOptions, PageContentNode {
	readonly $nodeType: '$hx-format-input';
	readonly pattern: FormatInputPattern;
	readonly valueFormat?: HxFormatInputDateTimeOptions['valueFormat'];
	readonly defaultValue?: HxFormatInputDateTimeOptions['defaultValue'];
	readonly charPlaceholderOnEmpty?: boolean;
}

/** Creates format input nodes by pattern kind: input.number / input.integer / input.datetime. */
export interface FormatInputFactory {
	readonly number: (pattern: FormatInputNumberPattern, options: FormatInputNumberOptions) => FormatInputNode;
	readonly integer: (pattern: FormatInputIntegerPattern, options: FormatInputIntegerOptions) => FormatInputNode;
	readonly datetime: (pattern: FormatInputDateTimePattern, options: FormatInputDateTimeOptions) => FormatInputNode;
}
