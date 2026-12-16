import type {HxExtOptionsLabelProps, HxObject, OmittedOptionsLabelHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';
import type {PageSelectOptions} from '../types';

/** Options-label props with page content option labels and keys. */
export type OptionsLabelProps =
	& StripDataAttrs<Omit<HxExtOptionsLabelProps<object>, 'tooltip' | 'options' | 'optionsOnLoadKey' | 'noOptionsKey' | 'optionNotFoundKey' | '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly options: PageSelectOptions;
	readonly optionsOnLoadKey?: PageContentOrReactNode;
	readonly noOptionsKey?: PageContentOrReactNode;
	readonly optionNotFoundKey?: PageContentOrReactNode;
}
	& PageContentNodeWithLabelProps;

/** Everything accepted by an options-label constructor. */
export interface OptionsLabelOptions
	extends OptionsLabelProps, PageContentNodeStdProps<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>, object, OmittedOptionsLabelHTMLProps> {
}

/** Options-label element. */
export interface OptionsLabelNode extends OptionsLabelOptions, PageContentNode {
	readonly $nodeType: '$hx-options-label';
}

/** Creates an options-label node. */
export interface OptionsLabelFactory {
	(options: OptionsLabelOptions): OptionsLabelNode;
}
