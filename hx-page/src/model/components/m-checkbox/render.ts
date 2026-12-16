import {HxMCheckbox, HxWithCheckMCheckbox} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {
	hasWithLabel,
	renderContentFields,
	renderSelectOptions,
	withCheckProps,
	withLabelComponent,
	withLabelProps
} from '../utils';
import type {MCheckboxNode} from './types';

const HxWithLabelMCheckbox = withLabelComponent(HxMCheckbox);
const HxWithLabelCheckedMCheckbox = withLabelComponent(HxWithCheckMCheckbox);

export const renderMCheckbox: PageContentNodeRenderer<MCheckboxNode> = (node): ReactElement => {
	const withCheck = node.$check != null;
	let component: typeof HxMCheckbox | typeof HxWithCheckMCheckbox = withCheck ? HxWithCheckMCheckbox : HxMCheckbox;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedMCheckbox : HxWithLabelMCheckbox;
	}
	return createElement(component as typeof HxMCheckbox, {
		...HxPageRuntime.buildReactProps(node),
		...withLabelProps(node),
		...withCheckProps(node),
		options: renderSelectOptions(node.options),
		...renderContentFields(node, ['optionsOnLoadKey', 'noOptionsKey'])
	});
};
