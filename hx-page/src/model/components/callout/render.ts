import {HxCallout} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {CalloutNode} from './types';

export const renderCallout: PageContentNodeRenderer<CalloutNode> = (node): ReactElement => {
	const {kind, message, ...props} = node;
	return createElement(HxCallout, {
		...HxPageRuntime.buildReactProps(props),
		kind: HxPageRuntime.renderContent(kind),
		message: HxPageRuntime.renderContent(message)
	});
};
