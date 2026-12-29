import {HxPageRuntime} from '@hxbl/page';
import {renderAppHeader} from './render';
import type {AppHeaderFactory, AppHeaderNode, AppHeaderOptions} from './types';
import {validateAppHeader} from './validate';

export const appHeader: AppHeaderFactory = (options: AppHeaderOptions = {}): AppHeaderNode => {
	return HxPageRuntime.buildContentNode<AppHeaderNode>('$hx-app-header', options);
};

HxPageRuntime.register('$hx-app-header', renderAppHeader, validateAppHeader);
