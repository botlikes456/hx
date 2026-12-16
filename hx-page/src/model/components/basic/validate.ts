import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateDomGroups} from '../utils';
import {BASIC_TAGS, type BasicNode} from './types';

const BASIC_TAG_SET = new Set<string>(BASIC_TAGS);

export const validateBasic: PageContentNodeValidator<BasicNode> = (node, path, errors, context): void => {
	if (typeof node.tag !== 'string' || !BASIC_TAG_SET.has(node.tag)) {
		errors.error(path, `Property[tag] must be one of ${BASIC_TAGS.join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.$model) && !HxPageRuntime.isObject(node.$model)) {
		errors.error(path, 'Property[$model] must be an object.');
	}
	if (node.tag === 'fragment' && HxPageRuntime.isAbsent(node.$model) && context?.hasModel !== true) {
		errors.error(path, 'Property[$model] is required.');
	}
	validateDomGroups(node, path, errors);
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, childContext);
};
