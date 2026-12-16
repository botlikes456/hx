import {HxTextarea, HxWithCheckTextarea} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {
	hasWithLabel,
	mergeDomGroupsToDomProps,
	withCheckProps,
	withLabelComponent,
	withLabelProps
} from '../utils';
import type {TextareaNode} from './types';

const HxWithLabelTextarea = withLabelComponent(HxTextarea);
const HxWithLabelCheckedTextarea = withLabelComponent(HxWithCheckTextarea);

export const renderTextarea: PageContentNodeRenderer<TextareaNode> = (node): ReactElement => {
	const {placeholder, $box, ...rest} = node;
	const withCheck = node.$check != null;
	let component: typeof HxTextarea | typeof HxWithCheckTextarea = withCheck ? HxWithCheckTextarea : HxTextarea;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedTextarea : HxWithLabelTextarea;
	}
	const checkProps = withCheckProps(node);
	if (withCheck) {
		const boxProps = mergeDomGroupsToDomProps($box, node.$checkBox);
		if (Object.keys(boxProps).length > 0) {
			checkProps.$domCheckBox = boxProps;
		}
	}
	return createElement(component as typeof HxTextarea, {
		...HxPageRuntime.buildReactProps(rest),
		...withLabelProps(node),
		...checkProps,
		...($box == null || withCheck ? {} : {$domBox: HxPageRuntime.buildDomGroup($box)}),
		...(placeholder == null ? {} : {placeholder: HxPageRuntime.renderContent(placeholder)})
	});
};
