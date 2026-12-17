import {HxPageRuntime} from '../../../runtime';
import {renderIcon} from './render';
import type {IconFactory, IconName, IconNode, IconOptions} from './types';
import {validateIcon} from './validate';

/** Create an icon node. */
export const icon: IconFactory = (name: IconName, options: IconOptions = {}): IconNode => {
	return HxPageRuntime.buildContentNode<IconNode>('$hx-icon', options, {name});
};

HxPageRuntime.register('$hx-icon', renderIcon, validateIcon);
