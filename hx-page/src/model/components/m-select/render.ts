import {HxMSelect, HxWithCheckMSelect} from '@hxbl/components';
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
import type {MSelectNode} from './types';

const HxWithLabelMSelect = withLabelComponent(HxMSelect);
const HxWithLabelCheckedMSelect = withLabelComponent(HxWithCheckMSelect);

export const renderMSelect: PageContentNodeRenderer<MSelectNode> = (node): ReactElement => {
	const withCheck = node.$check != null;
	let component: typeof HxMSelect | typeof HxWithCheckMSelect = withCheck ? HxWithCheckMSelect : HxMSelect;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedMSelect : HxWithLabelMSelect;
	}
	return createElement(component as typeof HxMSelect, {
		...HxPageRuntime.buildReactProps(node),
		...withLabelProps(node),
		...withCheckProps(node),
		options: renderSelectOptions(node.options),
		...renderContentFields(node, ['downIcon', 'placeholderKey', 'filterPlaceholderKey', 'optionsOnLoadKey', 'noOptionsKey'])
	});
};
