import type {HxExtLabelProps, OmittedLabelHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Label component props; text is the constructor argument. */
export type LabelProps = StripDataAttrs<Omit<HxExtLabelProps<object>, 'text' | 'tooltip'>>;

/** Everything accepted by a label constructor. */
export interface LabelOptions
	extends LabelProps, PageContentNodeStdProps<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>, object, OmittedLabelHTMLProps>, PageContentNodeWithLabelProps {
}

/** Label element. */
export interface LabelNode extends LabelOptions, PageContentNode {
	readonly $nodeType: '$hx-label';
	/** Label text or a nested page node; omitted when bound to the model with $model/$field. */
	readonly text?: PageContentOrReactNode;
}

/** Creates a label node; the text may be omitted when it is bound to the model. */
export interface LabelFactory {
	(first?: PageContentOrReactNode | LabelOptions, options?: LabelOptions): LabelNode;
}
