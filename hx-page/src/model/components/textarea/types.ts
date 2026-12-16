import type {HxExtTextareaInnerProps, HxObject, OmittedTextareaHTMLProps} from '@hxbl/components';
import type {HTMLAttributes, TextareaHTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeDOMProps,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** DOM groups of the textarea wrapper div, written through `$box`. */
export type TextareaBoxProps = PageContentNodeDOMProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>>;

/** Textarea component props with the page content placeholder, wrapper groups and optional model. */
export type TextareaProps =
	& StripDataAttrs<Omit<HxExtTextareaInnerProps<object>, 'tooltip' | '$domBox' | 'placeholder' | '$model'>>
	& {
	/** Reactive model; may be omitted when an ancestor container provides it. */
	readonly $model?: HxObject<object>;
	/** Placeholder shown while empty; strings keep the "~key" i18n semantics. */
	readonly placeholder?: PageContentOrReactNode;
	/** DOM groups of the textarea wrapper div; maps to the component's `$domBox` / `$domCheckBox`. */
	readonly $box?: TextareaBoxProps;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by a textarea constructor. */
export interface TextareaOptions
	extends TextareaProps, PageContentNodeStdProps<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>, object, OmittedTextareaHTMLProps> {
}

/** Textarea element. */
export interface TextareaNode extends TextareaOptions, PageContentNode {
	readonly $nodeType: '$hx-textarea';
}

/** Creates a textarea node. */
export interface TextareaFactory {
	(options: TextareaOptions): TextareaNode;
}
