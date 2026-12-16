import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {STD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('contentPaddingX', 'HxTabsPaddingX', 'Horizontal padding of the tab body content container.'),
		field('contentPaddingT', 'HxTabsPaddingT', 'Top padding of the tab body content container.'),
		field('contentPaddingB', 'HxTabsPaddingB', 'Bottom padding of the tab body content container.'),
		field('contentContainerType', 'HxTabBodyContainerType', 'Layout container of tab bodies: grid, flex or block.', {default: 'grid', defaultConfig: 'configHxTabs.containerType'}),
		requiredField('content', '{mark?, header?, body?, defaultActive?, $visible?, $disabled?}[]', 'Non-empty array of tab descriptors; header/body accept page content and support per-tab $visible/$disabled reactive props.'),
		field('restoreScroll', 'boolean', 'Whether to restore scroll position when a tab is reactivated.', {default: true, defaultConfig: 'configHxTabs.restoreScroll'})
	],
	common: STD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
