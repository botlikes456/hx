import type {HxExtMSelectProps, HxObject, OmittedMSelectHTMLProps} from '@hxbl/components';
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

/** Multi-select props with page option labels, content keys and wrapper groups. */
export type MSelectProps =
	& StripDataAttrs<Omit<HxExtMSelectProps<object>,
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

/** Everything accepted by an m-select constructor. */
export interface MSelectOptions
	extends MSelectProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedMSelectHTMLProps> {
}

/** Multi-select element. */
export interface MSelectNode extends MSelectOptions, PageContentNode {
	readonly $nodeType: '$hx-m-select';
}

/** Creates an m-select node. */
export interface MSelectFactory {
	(options: MSelectOptions): MSelectNode;
}
