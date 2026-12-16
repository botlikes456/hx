import {field} from '../../field';
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	custom: [
		field('tag', 'HxBasicTag', 'Semantic element tag or "fragment", written by the basic(tag, ...) constructor.')
	],
	common: ['$model'],
	base: 'HTMLAttributes<HTMLElement>'
};
