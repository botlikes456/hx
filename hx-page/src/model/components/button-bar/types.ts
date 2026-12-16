import type {HxButtonBarProps, HxObject, OmittedFlexHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContentNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

export type ButtonBarContent = PageContentOrReactNode | readonly PageContentOrReactNode[];

/** Button-bar props with page content groups and the compact variant marker. */
export type ButtonBarProps =
	& StripDataAttrs<Omit<HxButtonBarProps<object>, 'tooltip' | 'leading' | 'tailing' | '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly leading?: ButtonBarContent;
	readonly tailing?: ButtonBarContent;
	/** Written by buttonBar.compact; renders HxCompactButtonBar. */
	readonly compact?: boolean;
};

/** Everything accepted by a button-bar constructor. */
export interface ButtonBarOptions
	extends ButtonBarProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedFlexHTMLProps> {
}

/** Button-bar element. */
export interface ButtonBarNode extends ButtonBarOptions, PageContentNode {
	readonly $nodeType: '$hx-button-bar';
}

/** Creates a button bar or its compact variant. */
export interface ButtonBarFactory {
	(options?: ButtonBarOptions): ButtonBarNode;
	readonly compact: (options?: ButtonBarOptions) => ButtonBarNode;
}
