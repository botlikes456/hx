import type {HxExtInputInnerProps, HxObject, OmittedInputHTMLProps} from '@hxbl/components';
import type {HTMLAttributes, InputHTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeDOMProps,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {FormatInputFactory} from '../format-input';
import type {StripDataAttrs} from '../types';

/** DOM groups of the `HxInputBox` wrapper div, written through `$box`. */
export type InputBoxProps = PageContentNodeDOMProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>>;

/**
 * Input component props: the inner `HxInput` props plus the wrapper-level
 * members of `HxInputBox`. The value comes from the model binding, so there
 * is no value prop; the component's `type` prop is written by the constructor
 * (`input` / `input.pwd`), so it is lifted to the node, and the raw element
 * `style` and event handlers live in the node's `$style` / `$events` groups.
 */
export type InputProps =
	& StripDataAttrs<Omit<HxExtInputInnerProps<object>, 'type' | 'tooltip' | '$model'>>
	& {
	/** Reactive model; may be omitted when an ancestor flex/grid container provides it. */
	readonly $model?: HxObject<object>;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps
	& {
	/** Text shown while the input is empty; strings keep the "~key" i18n semantics. */
	readonly placeholder?: PageContentOrReactNode;
	/** Content shown before the input inside the box. */
	readonly prefix?: ReadonlyArray<PageContentOrReactNode>;
	/** Content shown after the input inside the box. */
	readonly suffix?: ReadonlyArray<PageContentOrReactNode>;
	/** DOM groups of the wrapper div; maps to the component's `$domInputBox`. */
	readonly $box?: InputBoxProps;
};

/** Everything accepted by an input constructor. */
export interface InputOptions
	extends InputProps, PageContentNodeStdProps<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>, object, OmittedInputHTMLProps> {
}

/** Input element. */
export interface InputNode extends InputOptions, PageContentNode {
	readonly $nodeType: '$hx-input';
	/** Written by input.pwd; the bare input constructor leaves it to HxInput, which renders a text input. */
	readonly type?: 'text' | 'password';
}

/** Creates an input node. */
export interface InputFactory {
	(options: InputOptions): InputNode;
}

/** Callable input constructor with text, password and format variants. */
export interface InputConstructors extends InputFactory, FormatInputFactory {
	readonly text: InputFactory;
	readonly pwd: InputFactory;
}
