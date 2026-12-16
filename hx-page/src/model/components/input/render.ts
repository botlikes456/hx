import {HxInput, HxWithCheckInput, HxWithLabel} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {InputNode} from './types';

const HxWithLabelInput = HxWithLabel(HxInput) as unknown as typeof HxWithCheckInput;
const HxWithLabelCheckedInput = HxWithLabel(HxWithCheckInput) as unknown as typeof HxWithCheckInput;

export const renderInput: PageContentNodeRenderer<InputNode> = (node): ReactElement => {
	const {
		type, placeholder, prefix, suffix, $box,
		$check, alwaysKeepMessageDOM, $checkBox, $checkMsg,
		$label, $labelTooltip, $labelBox,
		...props
	} = node;
	const withLabel = !HxPageRuntime.isAbsent($label) || !HxPageRuntime.isAbsent($labelTooltip);
	let component: typeof HxWithCheckInput;
	if ($check == null) {
		component = withLabel ? HxWithLabelInput : HxInput;
	} else {
		component = withLabel ? HxWithLabelCheckedInput : HxWithCheckInput;
	}
	return createElement(component, {
		...HxPageRuntime.buildReactProps(props),
		...HxPageRuntime.buildWithLabelProps({$label, $labelTooltip, $labelBox}),
		...($check == null ? {} : {
			$check,
			...(alwaysKeepMessageDOM == null ? {} : {alwaysKeepMessageDOM}),
			...($checkBox == null ? {} : {$domCheckBox: HxPageRuntime.buildDomGroup($checkBox)}),
			...($checkMsg == null ? {} : {$domCheckMsg: HxPageRuntime.buildDomGroup($checkMsg)})
		}),
		...(placeholder == null ? {} : {placeholder: HxPageRuntime.renderContent(placeholder)}),
		...(prefix == null ? {} : {prefix: prefix.map(child => HxPageRuntime.renderContent(child))}),
		...(suffix == null ? {} : {suffix: suffix.map(child => HxPageRuntime.renderContent(child))}),
		...($box == null ? {} : {$domInputBox: HxPageRuntime.buildDomGroup($box)}),
		...(type == null ? {} : {type})
	});
};
