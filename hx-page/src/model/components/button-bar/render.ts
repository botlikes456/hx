import {HxButtonBar, HxCompactButtonBar} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {ButtonBarNode} from './types';

export const renderButtonBar: PageContentNodeRenderer<ButtonBarNode> = (node): ReactElement => {
	const {compact, leading, tailing, ...props} = node;
	const component = compact === true ? HxCompactButtonBar : HxButtonBar;
	return createElement(component as typeof HxButtonBar, {
		...HxPageRuntime.buildReactProps(props),
		...(leading == null ? {} : {leading: HxPageRuntime.renderContent(leading)}),
		...(tailing == null ? {} : {tailing: HxPageRuntime.renderContent(tailing)})
	});
};
