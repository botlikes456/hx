import {HxSeparator} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {SeparatorNode} from './types';

export const renderSeparator: PageContentNodeRenderer<SeparatorNode> = (node): ReactElement => {
	return createElement(HxSeparator, HxPageRuntime.buildReactProps(node));
};
