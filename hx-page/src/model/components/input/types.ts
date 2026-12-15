import type {HTMLAttributes, InputHTMLAttributes} from 'react';
import type {HxExtInputInnerProps, OmittedInputHTMLProps} from '@hxbl/components';
import type {
	PageContentOrReactNode,
	PageContentNode,
	PageContentNodeAttrs,
	PageContentNodeEvents,
	PageContentNodeStdProps,
	PageContentNodeStyle
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** DOM groups of the `HxInputBox` wrapper div, written through `$box`. */
export interface InputBoxProps {
	/** Pass-through DOM attributes of the wrapper div, including `data-*`. */
	readonly attrs?: PageContentNodeAttrs<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object>;
	/** Inline CSS of the wrapper div. */
	readonly style?: PageContentNodeStyle;
	/** Event handlers of the wrapper div, using the Hx `(event, model, context)` signature. */
	readonly events?: PageContentNodeEvents<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object>;
}

/**
 * Input component props: the inner `HxInput` props plus the wrapper-level
 * members of `HxInputBox`. The value comes from the model binding, so there
 * is no value prop; the component's `type` prop is written by the constructor
 * (`input` / `input.pwd`), so it is lifted to the node, and the raw element
 * `style` and event handlers live in the node's `$style` / `$events` groups.
 */
export type InputProps = StripDataAttrs<Omit<HxExtInputInnerProps<object>, 'type' | 'tooltip'>> & {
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

/** Callable input constructor with the password variant. */
export interface InputConstructors extends InputFactory {
	readonly pwd: InputFactory;
}
