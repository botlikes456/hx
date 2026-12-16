import {HxPageRuntime} from '../../../runtime';
import {renderActions} from './render';
import type {ActionsFactory, ActionsNode, ActionsOptions} from './types';
import {validateActions} from './validate';

/** Create an actions' dropdown. */
export const actions: ActionsFactory = (options: ActionsOptions): ActionsNode => {
	return HxPageRuntime.buildContentNode<ActionsNode>('$hx-actions', options);
};

HxPageRuntime.register('$hx-actions', renderActions, validateActions);
