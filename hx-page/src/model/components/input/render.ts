import {HxInput} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {InputNode} from './types';

export const renderInput: PageContentNodeRenderer<InputNode> = (node): ReactElement => {
	const {type, $box, placeholder, prefix, suffix, ...props} = node;
	return createElement(HxInput, {
		...HxPageRuntime.buildReactProps(props),
		...(placeholder == null ? {} : {placeholder: HxPageRuntime.renderNode(placeholder)}),
		...(prefix == null ? {} : {prefix: prefix.map(child => HxPageRuntime.renderNode(child))}),
		...(suffix == null ? {} : {suffix: suffix.map(child => HxPageRuntime.renderNode(child))}),
		...($box == null ? {} : {
			$domInputBox: {
				...$box.attrs,
				...($box.style == null ? {} : {style: $box.style}),
				...($box.events ?? {})
			}
		}),
		...(type == null ? {} : {type})
	});
};
