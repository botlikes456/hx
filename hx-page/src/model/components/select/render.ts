import {HxSelect, HxWithCheckSelect} from '@hxbl/components';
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
import type {SelectNode} from './types';

const HxWithLabelSelect = withLabelComponent(HxSelect);
const HxWithLabelCheckedSelect = withLabelComponent(HxWithCheckSelect);

export const renderSelect: PageContentNodeRenderer<SelectNode> = (node): ReactElement => {
	const withCheck = node.$check != null;
	let component: typeof HxSelect | typeof HxWithCheckSelect = withCheck ? HxWithCheckSelect : HxSelect;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedSelect : HxWithLabelSelect;
	}
	return createElement(component as typeof HxSelect, {
		...HxPageRuntime.buildReactProps(node),
		...withLabelProps(node),
		...withCheckProps(node),
		options: renderSelectOptions(node.options),
		...renderContentFields(node, ['downIcon', 'placeholderKey', 'filterPlaceholderKey', 'optionsOnLoadKey', 'noOptionsKey'])
	});
};
