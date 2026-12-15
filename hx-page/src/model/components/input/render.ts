import {HxInput, HxWithCheckInput} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {InputNode} from './types';

export const renderInput: PageContentNodeRenderer<InputNode> = (node): ReactElement => {
	const {
		type, placeholder, prefix, suffix, $box,
		$check, alwaysKeepMessageDOM, $checkBox, $checkMsg,
		...props
	} = node;
	const component = ($check == null ? HxInput : HxWithCheckInput) as typeof HxWithCheckInput;
	return createElement(component, {
		...HxPageRuntime.buildReactProps(props),
		...($check == null ? {} : {
			$check,
			...(alwaysKeepMessageDOM == null ? {} : {alwaysKeepMessageDOM}),
			...($checkBox == null ? {} : {$domCheckBox: HxPageRuntime.buildDomGroup($checkBox)}),
			...($checkMsg == null ? {} : {$domCheckMsg: HxPageRuntime.buildDomGroup($checkMsg)})
		}),
		...(placeholder == null ? {} : {placeholder: HxPageRuntime.renderNode(placeholder)}),
		...(prefix == null ? {} : {prefix: prefix.map(child => HxPageRuntime.renderNode(child))}),
		...(suffix == null ? {} : {suffix: suffix.map(child => HxPageRuntime.renderNode(child))}),
		...($box == null ? {} : {$domInputBox: HxPageRuntime.buildDomGroup($box)}),
		...(type == null ? {} : {type})
	});
};
