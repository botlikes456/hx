import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateNumberProps} from '../utils';
import {ICON_NAMES, type IconNode} from './types';

const ICON_NAME_SET = new Set<string>(ICON_NAMES);

export const validateIcon: PageContentNodeValidator<IconNode> = (node, path, errors): void => {
	if (typeof node.name !== 'string' || !ICON_NAME_SET.has(node.name)) {
		errors.error(path, `Property[name] must be one of ${ICON_NAMES.join(', ')}.`);
	}
	validateNumberProps(node, ['marginT', 'marginR', 'marginB', 'marginL'], path, errors);
	if (!HxPageRuntime.isAbsent(node.$style) && !HxPageRuntime.isObject(node.$style)) {
		errors.error(path, 'Property[$style] must be an object.');
	}
	if (!HxPageRuntime.isAbsent(node.$attrs)) {
		if (Array.isArray(node.$attrs)) {
			node.$attrs.forEach((key, index) => {
				if (typeof key !== 'string' || !key.startsWith('data-hx-')) {
					errors.error(path, `Property[$attrs[${index}]] must be a data-hx-* attribute.`);
				}
			});
		} else if (!HxPageRuntime.isObject(node.$attrs)) {
			errors.error(path, 'Property[$attrs] must be an object or an array of attribute names.');
		} else {
			Object.keys(node.$attrs).forEach((key) => {
				if (key !== 'emptyValued' && !key.startsWith('data-hx-')) {
					errors.error(path, `Property[$attrs.${key}] must be a data-hx-* attribute.`);
				}
			});
			if (!HxPageRuntime.isAbsent(node.$attrs.emptyValued)) {
				if (!Array.isArray(node.$attrs.emptyValued)) {
					errors.error(path, 'Property[$attrs.emptyValued] must be an array of data-hx-* attributes.');
				} else {
					node.$attrs.emptyValued.forEach((key, index) => {
						if (typeof key !== 'string' || !key.startsWith('data-hx-')) {
							errors.error(path, `Property[$attrs.emptyValued[${index}]] must be a data-hx-* attribute.`);
						}
					});
				}
			}
		}
	}
};
