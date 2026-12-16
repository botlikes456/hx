import type {HxExtCheckboxProps, HxObject, OmittedCheckboxHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Checkbox props with page content text, optional model and wrapper groups. */
export type CheckboxProps =
	& StripDataAttrs<Omit<HxExtCheckboxProps<object>, 'tooltip' | 'text' | '$model'>>
	& {
	/** Reactive model; may be omitted when an ancestor container provides it. */
	readonly $model?: HxObject<object>;
	/** Checkbox label text or page content; the constructor's optional first argument. */
	readonly text?: PageContentOrReactNode;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by a checkbox constructor. */
export interface CheckboxOptions
	extends CheckboxProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedCheckboxHTMLProps> {
}

/** Checkbox element. */
export interface CheckboxNode extends CheckboxOptions, PageContentNode {
	readonly $nodeType: '$hx-checkbox';
}

/** Creates a checkbox node. */
export interface CheckboxFactory {
	(first?: PageContentOrReactNode | CheckboxOptions, options?: CheckboxOptions): CheckboxNode;
}
