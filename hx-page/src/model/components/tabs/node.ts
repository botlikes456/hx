import {HxPageRuntime} from '../../../runtime';
import {renderTabs} from './render';
import type {TabsFactory, TabsNode, TabsOptions} from './types';
import {validateTabs} from './validate';

/** Create a tabs component. */
export const tabs: TabsFactory = (options: TabsOptions): TabsNode => {
	return HxPageRuntime.buildContentNode<TabsNode>('$hx-tabs', options);
};

HxPageRuntime.register('$hx-tabs', renderTabs, validateTabs);
