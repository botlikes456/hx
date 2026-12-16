import {HxMRadio, HxWithCheckMRadio} from '@hxbl/components';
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
import type {MRadioNode} from './types';

const HxWithLabelMRadio = withLabelComponent(HxMRadio);
const HxWithLabelCheckedMRadio = withLabelComponent(HxWithCheckMRadio);

export const renderMRadio: PageContentNodeRenderer<MRadioNode> = (node): ReactElement => {
	const withCheck = node.$check != null;
	let component: typeof HxMRadio | typeof HxWithCheckMRadio = withCheck ? HxWithCheckMRadio : HxMRadio;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedMRadio : HxWithLabelMRadio;
	}
	return createElement(component as typeof HxMRadio, {
		...HxPageRuntime.buildReactProps(node),
		...withLabelProps(node),
		...withCheckProps(node),
		options: renderSelectOptions(node.options),
		...renderContentFields(node, ['optionsOnLoadKey', 'noOptionsKey'])
	});
};
