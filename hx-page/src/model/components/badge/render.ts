import {HxBadge} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {hasWithLabel, withLabelComponent, withLabelProps} from '../utils';
import type {BadgeNode} from './types';

const HxWithLabelBadge = withLabelComponent(HxBadge);

export const renderBadge: PageContentNodeRenderer<BadgeNode> = (node): ReactElement => {
	const {text, ...props} = node;
	const content = text == null ? (void 0) : HxPageRuntime.renderContent(text);
	const component = hasWithLabel(node) ? HxWithLabelBadge : HxBadge;
	return createElement(component as typeof HxBadge, {
		...HxPageRuntime.buildReactProps(props),
		...withLabelProps(node),
		...(content == null ? {} : {text: content})
	});
};
