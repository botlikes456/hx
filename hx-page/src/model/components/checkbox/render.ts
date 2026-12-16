import {HxCheckbox, HxWithCheckCheckbox} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {hasWithLabel, withCheckProps, withLabelComponent, withLabelProps} from '../utils';
import type {CheckboxNode} from './types';

const HxWithLabelCheckbox = withLabelComponent(HxCheckbox);
const HxWithLabelCheckedCheckbox = withLabelComponent(HxWithCheckCheckbox);

export const renderCheckbox: PageContentNodeRenderer<CheckboxNode> = (node): ReactElement => {
	const {text, ...rest} = node;
	const withCheck = node.$check != null;
	let component: typeof HxCheckbox | typeof HxWithCheckCheckbox = withCheck ? HxWithCheckCheckbox : HxCheckbox;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedCheckbox : HxWithLabelCheckbox;
	}
	return createElement(component as typeof HxCheckbox, {
		...HxPageRuntime.buildReactProps(rest),
		...withLabelProps(node),
		...withCheckProps(node),
		...(text == null ? {} : {text: HxPageRuntime.renderContent(text)})
	});
};
