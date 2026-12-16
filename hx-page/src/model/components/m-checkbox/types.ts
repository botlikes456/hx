import type {HxExtMCheckboxProps, HxObject, OmittedMCheckboxHTMLProps} from '@hxbl/components';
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

/** Multi-option checkbox props with page option labels, optional model and wrapper groups. */
export type MCheckboxProps =
	& StripDataAttrs<Omit<HxExtMCheckboxProps<object>, 'tooltip' | 'options' | 'optionsOnLoadKey' | 'noOptionsKey' | '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly options: PageSelectOptions;
	readonly optionsOnLoadKey?: PageContentOrReactNode;
	readonly noOptionsKey?: PageContentOrReactNode;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by an m-checkbox constructor. */
export interface MCheckboxOptions
	extends MCheckboxProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedMCheckboxHTMLProps> {
}

/** Multi-option checkbox element. */
export interface MCheckboxNode extends MCheckboxOptions, PageContentNode {
	readonly $nodeType: '$hx-m-checkbox';
}

/** Creates an m-checkbox node. */
export interface MCheckboxFactory {
	(options: MCheckboxOptions): MCheckboxNode;
}
