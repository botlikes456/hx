import type {HxDirection} from '@hxbl/components';
import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderFlex} from './render';
import type {FlexConstructors, FlexFactory, FlexNode, FlexOptions} from './types';
import {validateFlex} from './validate';

const isChildren = (value: FlexOptions | readonly PageContentNode[]): value is readonly PageContentNode[] => {
	return Array.isArray(value);
};

const createFlex = (direction?: HxDirection): FlexFactory => {
	const build = (options: FlexOptions, children: readonly PageContentNode[]): FlexNode => {
		const {attrs, style, events, ...props} = options;
		return {
			$nodeType: '$hx-flex',
			...(direction == null ? {} : {direction}),
			...props,
			...(attrs ? {attrs} : {}),
			...(style ? {style} : {}),
			...(events ? {events} : {}),
			...(children.length === 0 ? {} : {children})
		};
	};
	return (first: FlexOptions | readonly PageContentNode[], second?: readonly PageContentNode[]): FlexNode => {
		if (isChildren(first)) {
			return build({}, first);
		}
		return build(first, second ?? []);
	};
};

/** Create a nested flex group; `flex.horizontal` and `flex.vertical` fix the direction. */
export const flex: FlexConstructors = Object.assign(createFlex(), {
	horizontal: createFlex('dir-x'),
	vertical: createFlex('dir-y')
});

HxPageRuntime.register('$hx-flex', renderFlex, validateFlex);
