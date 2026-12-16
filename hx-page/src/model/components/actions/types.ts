import type {HxExtActionsProps, HxObject, OmittedActionsHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContentNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

export type PageActionGroup = readonly PageContentOrReactNode[];
export type PageActionGroups = readonly (PageContentOrReactNode | PageActionGroup)[];
export type PageActionsContent = PageContentOrReactNode | PageActionGroups;

/** Actions props with page content leading/tailing actions and optional model. */
export type ActionsProps =
	& StripDataAttrs<Omit<HxExtActionsProps<object>, 'tooltip' | 'leading' | 'tailing' | '$model'>>
	& {
	readonly $model?: HxObject<object>;
	/** Leading trigger content; string, page node/React node or action group(s). */
	readonly leading?: PageActionsContent;
	/** Tailing popup content; required action, action group or action groups. */
	readonly tailing: PageActionsContent;
};

/** Everything accepted by an actions constructor. */
export interface ActionsOptions
	extends ActionsProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedActionsHTMLProps> {
}

/** Actions element. */
export interface ActionsNode extends ActionsOptions, PageContentNode {
	readonly $nodeType: '$hx-actions';
}

/** Creates an actions dropdown node. */
export interface ActionsFactory {
	(options: ActionsOptions): ActionsNode;
}
