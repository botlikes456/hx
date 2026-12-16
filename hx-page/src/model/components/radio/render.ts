import {HxRadio, HxWithCheckRadio} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {hasWithLabel, withCheckProps, withLabelComponent, withLabelProps} from '../utils';
import type {RadioNode} from './types';

const HxWithLabelRadio = withLabelComponent(HxRadio);
const HxWithLabelCheckedRadio = withLabelComponent(HxWithCheckRadio);

export const renderRadio: PageContentNodeRenderer<RadioNode> = (node): ReactElement => {
	const {text, ...rest} = node;
	const withCheck = node.$check != null;
	let component: typeof HxRadio | typeof HxWithCheckRadio = withCheck ? HxWithCheckRadio : HxRadio;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedRadio : HxWithLabelRadio;
	}
	return createElement(component as typeof HxRadio, {
		...HxPageRuntime.buildReactProps(rest),
		...withLabelProps(node),
		...withCheckProps(node),
		...(text == null ? {} : {text: HxPageRuntime.renderContent(text)})
	});
};
