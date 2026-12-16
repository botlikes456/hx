import type {HxExtRadioProps, HxObject, OmittedRadioHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Radio props with page content text, optional model and wrapper groups. */
export type RadioProps =
	& StripDataAttrs<Omit<HxExtRadioProps<object>, 'tooltip' | 'text' | '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly text?: PageContentOrReactNode;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by a radio constructor. */
export interface RadioOptions
	extends RadioProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedRadioHTMLProps> {
}

/** Radio element. */
export interface RadioNode extends RadioOptions, PageContentNode {
	readonly $nodeType: '$hx-radio';
}

/** Creates a radio node. */
export interface RadioFactory {
	(first?: PageContentOrReactNode | RadioOptions, options?: RadioOptions): RadioNode;
}
