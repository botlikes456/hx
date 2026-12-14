import type {ButtonHTMLAttributes} from 'react';
import type {HxExtButtonProps, OmittedButtonHTMLProps} from '@hxbl/components';
import type {
	PageContentNode,
	PageContentNodeStdProps
} from '../../../runtime';

/** Component props, without text or the `data-*` values that belong to `attrs`. */
type StripDataAttrs<T> = {
	[K in keyof T as K extends `data-${string}` ? never : K]: T[K];
};

/** Button component props; text is the constructor argument. */
export type ButtonProps = StripDataAttrs<Omit<HxExtButtonProps<object>, 'text' | 'tooltip'>>;

/** Everything accepted after the button text. */
export interface ButtonOptions
	extends ButtonProps, PageContentNodeStdProps<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>, object, OmittedButtonHTMLProps> {
}

/** Button element. */
export interface ButtonNode extends ButtonOptions, PageContentNode {
	readonly type: '$hx-button';
	/** Label text or a nested page node. */
	readonly text: PageContentNode | string;
}
