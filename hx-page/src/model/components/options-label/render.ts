import {HxOptionsLabel} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {
	hasWithLabel,
	renderContentFields,
	renderSelectOptions,
	withLabelComponent,
	withLabelProps
} from '../utils';
import type {OptionsLabelNode} from './types';

const HxWithLabelOptionsLabel = withLabelComponent(HxOptionsLabel);

export const renderOptionsLabel: PageContentNodeRenderer<OptionsLabelNode> = (node): ReactElement => {
	const component = hasWithLabel(node) ? HxWithLabelOptionsLabel : HxOptionsLabel;
	return createElement(component as typeof HxOptionsLabel, {
		...HxPageRuntime.buildReactProps(node),
		...withLabelProps(node),
		options: renderSelectOptions(node.options),
		...renderContentFields(node, ['optionsOnLoadKey', 'noOptionsKey', 'optionNotFoundKey'])
	});
};
