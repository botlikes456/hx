import {HxPageRuntime} from '@hxbl/page';
import {renderPageHeader} from './render';
import type {PageHeaderFactory, PageHeaderNode, PageHeaderOptions} from './types';
import {validatePageHeader} from './validate';

export const pageHeader: PageHeaderFactory = (options: PageHeaderOptions): PageHeaderNode => {
	return HxPageRuntime.buildContentNode<PageHeaderNode>('$hx-page-header', options);
};

HxPageRuntime.register('$hx-page-header', renderPageHeader, validatePageHeader);
