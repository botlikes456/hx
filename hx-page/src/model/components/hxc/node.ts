import type {ElementType} from 'react';
import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderHxc} from './render';
import type {HxcFactory, HxcNode, HxcOptions} from './types';
import {validateHxc} from './validate';

const SHARED_FIELD_NAMES = new Set<string>([
	'$model', '$field', '$visible', '$change', '$disabled', '$readonly',
	'$attrs', '$style', '$events', '$tooltip',
	'minWidth', 'width', 'maxWidth', 'minHeight', 'height', 'maxHeight',
	'paddingX', 'paddingY', 'paddingT', 'paddingB',
	'marginX', 'marginY', 'marginT', 'marginR', 'marginB', 'marginL',
	'border', 'borderRadius',
	'flexGrow', 'flexAlignSelf', 'gridRow', 'gridRowSpan', 'gridColumn', 'gridColumnSpan', 'gridJustifySelf', 'gridAlignSelf'
]);

/** Create an HX component node; shared props are node fields and the rest stay in `props`. */
export const hxc: HxcFactory = (
	component: ElementType,
	options?: HxcOptions,
	$children?: readonly PageContentOrReactNode[]
): HxcNode => {
	const shared: Record<string, unknown> = {};
	const props: Record<string, unknown> = {};
	Object.entries(options ?? {}).forEach(([key, value]) => {
		if (SHARED_FIELD_NAMES.has(key)) {
			shared[key] = value;
		} else {
			props[key] = value;
		}
	});
	return HxPageRuntime.buildContentNode<HxcNode>('hxc', shared, {
		component,
		...(Object.keys(props).length === 0 ? {} : {props})
	}, $children);
};

HxPageRuntime.register('hxc', renderHxc, validateHxc);
