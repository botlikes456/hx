import type {HxExtSelectProps, HxObject, OmittedSelectHTMLProps} from '@hxbl/components';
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

/** Select props with page option labels, content keys and wrapper groups. */
export type SelectProps =
	& StripDataAttrs<Omit<HxExtSelectProps<object>,
		| 'tooltip' | 'options' | 'downIcon'
		| 'placeholderKey' | 'filterPlaceholderKey' | 'optionsOnLoadKey' | 'noOptionsKey'
		| '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly options: PageSelectOptions;
	readonly downIcon?: PageContentOrReactNode;
	readonly placeholderKey?: PageContentOrReactNode;
	readonly filterPlaceholderKey?: PageContentOrReactNode;
	readonly optionsOnLoadKey?: PageContentOrReactNode;
	readonly noOptionsKey?: PageContentOrReactNode;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by a select constructor. */
export interface SelectOptions
	extends SelectProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedSelectHTMLProps> {
}

/** Select element. */
export interface SelectNode extends SelectOptions, PageContentNode {
	readonly $nodeType: '$hx-select';
}

/** Creates a select node. */
export interface SelectFactory {
	(options: SelectOptions): SelectNode;
}
