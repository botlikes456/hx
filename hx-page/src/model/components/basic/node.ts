import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderBasic} from './render';
import type {BasicFactory, BasicNode, BasicOptions, BasicTag} from './types';
import {validateBasic} from './validate';

const createBasic = (
	tag: BasicTag,
	second?: BasicOptions | readonly PageContentOrReactNode[],
	third?: readonly PageContentOrReactNode[]
): BasicNode => {
	if (Array.isArray(second)) {
		return HxPageRuntime.buildContentNode<BasicNode>('$hx-basic', {}, {tag}, second);
	}
	return HxPageRuntime.buildContentNode<BasicNode>('$hx-basic', second ?? {}, {tag}, third ?? []);
};

/** Create a basic semantic element such as `div`, `section` or `fragment`. */
export const basic: BasicFactory = createBasic as BasicFactory;

HxPageRuntime.register('$hx-basic', renderBasic, validateBasic);
