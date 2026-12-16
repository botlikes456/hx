import {HxLabel, HxWithLabel} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {LabelNode} from './types';

const HxWithLabelLabel = HxWithLabel(HxLabel) as unknown as typeof HxLabel;

export const renderLabel: PageContentNodeRenderer<LabelNode> = (node): ReactElement => {
	const {text, $label, $labelTooltip, $labelBox, ...props} = node;
	const content = text == null ? (void 0) : HxPageRuntime.renderContent(text);
	const withLabel = !HxPageRuntime.isAbsent($label) || !HxPageRuntime.isAbsent($labelTooltip);
	return createElement(withLabel ? HxWithLabelLabel : HxLabel, {
		...HxPageRuntime.buildReactProps(props),
		...HxPageRuntime.buildWithLabelProps({$label, $labelTooltip, $labelBox}),
		...(content == null ? {} : {text: content})
	});
};
