import type {HxExtMRadioProps, HxObject, OmittedMRadioHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';
import type {PageSelectOptions} from '../types';

/** Multi-option radio props with page option labels, optional model and wrapper groups. */
export type MRadioProps =
	& StripDataAttrs<Omit<HxExtMRadioProps<object>, 'tooltip' | 'options' | 'optionsOnLoadKey' | 'noOptionsKey' | '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly options: PageSelectOptions;
	readonly optionsOnLoadKey?: PageContentOrReactNode;
	readonly noOptionsKey?: PageContentOrReactNode;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by an m-radio constructor. */
export interface MRadioOptions
	extends MRadioProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedMRadioHTMLProps> {
}

/** Multi-option radio element. */
export interface MRadioNode extends MRadioOptions, PageContentNode {
	readonly $nodeType: '$hx-m-radio';
}

/** Creates an m-radio node. */
export interface MRadioFactory {
	(options: MRadioOptions): MRadioNode;
}
