import type {ButtonHTMLAttributes} from 'react';
import type {HxExtButtonProps, OmittedButtonHTMLProps} from '@hxbl/components';
import type {
	PageContentNode,
	PageContentNodeStdProps, PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Button component props; text is the constructor argument. */
export type ButtonProps = StripDataAttrs<Omit<HxExtButtonProps<object>, 'text' | 'tooltip'>>;

/** Everything accepted after the button text. */
export interface ButtonOptions
	extends ButtonProps, PageContentNodeStdProps<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>, object, OmittedButtonHTMLProps> {
}

/** Button element. */
export interface ButtonNode extends ButtonOptions, PageContentNode {
	readonly $nodeType: '$hx-button';
	/** Label text or a nested page node. */
	readonly text: PageContentOrReactNode;
}

/** Creates a button node. */
export interface ButtonFactory {
	(text: PageContentOrReactNode, options?: ButtonOptions): ButtonNode;
}
