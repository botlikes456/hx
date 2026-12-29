import type {PageContentNodeValidator} from '../../../runtime';
import {validateDomGroups, validateNumberProps} from '../utils';
import {ICON_NAMES, type IconNode} from './types';

const ICON_NAME_SET = new Set<string>(ICON_NAMES);

export const validateIcon: PageContentNodeValidator<IconNode> = (node, path, errors): void => {
	if (typeof node.name !== 'string' || !ICON_NAME_SET.has(node.name)) {
		errors.error(path, `Property[name] must be one of ${ICON_NAMES.join(', ')}.`);
	}
	validateNumberProps(node, ['marginT', 'marginR', 'marginB', 'marginL'], path, errors);
	validateDomGroups(node, path, errors);
};
