import {HxFormatInput, type HxFormatInputDateTimeParsedPattern, HxWithCheckFormatInput} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {hasWithLabel, withCheckProps, withLabelComponent, withLabelProps} from '../utils';
import type {FormatInputNode, FormatInputPattern} from './types';

const HxWithLabelFormatInput = withLabelComponent(HxFormatInput);
const HxWithLabelCheckedFormatInput = withLabelComponent(HxWithCheckFormatInput);

const patternKind = (pattern: FormatInputPattern): 'number' | 'integer' | 'datetime' | undefined => {
	if (typeof pattern === 'string') {
		if (pattern.startsWith('@n')) {
			return 'number';
		}
		if (pattern.startsWith('@i')) {
			return 'integer';
		}
		if (pattern.startsWith('@d')) {
			return 'datetime';
		}
		return (void 0);
	}
	return pattern.type as HxFormatInputDateTimeParsedPattern['type'];
};

export const renderFormatInput: PageContentNodeRenderer<FormatInputNode> = (node): ReactElement => {
	const {
		placeholder,
		prefix,
		suffix,
		$box,
		pattern,
		valueFormat,
		defaultValue,
		charPlaceholderOnEmpty,
		...props
	} = node;
	const withCheck = node.$check != null;
	let component: typeof HxFormatInput | typeof HxWithCheckFormatInput = withCheck ? HxWithCheckFormatInput : HxFormatInput;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedFormatInput : HxWithLabelFormatInput;
	}
	const datetimeOptions = patternKind(pattern) === 'datetime'
		? {
			...(valueFormat == null ? {} : {valueFormat}),
			...(defaultValue == null ? {} : {defaultValue}),
			...(charPlaceholderOnEmpty == null ? {} : {charPlaceholderOnEmpty})
		}
		: undefined;
	return createElement(component as typeof HxFormatInput, {
		...HxPageRuntime.buildReactProps(props),
		...withLabelProps(node),
		...withCheckProps(node),
		pattern,
		...(datetimeOptions == null || Object.keys(datetimeOptions).length === 0 ? {} : {options: datetimeOptions}),
		...($box == null ? {} : {$domInputBox: HxPageRuntime.buildDomGroup($box)}),
		...(placeholder == null ? {} : {placeholder: HxPageRuntime.renderContent(placeholder)}),
		...(prefix == null ? {} : {prefix: prefix.map((entry) => HxPageRuntime.renderContent(entry))}),
		...(suffix == null ? {} : {suffix: suffix.map((entry) => HxPageRuntime.renderContent(entry))})
	});
};
