import {HxPageRuntime} from '../../../runtime';
import {renderCallout} from './render';
import type {CalloutFactory, CalloutKindFactory, CalloutKindOptions, CalloutNode, CalloutOptions} from './types';
import {validateCallout} from './validate';

const createCallout = (options: CalloutOptions): CalloutNode => {
	return HxPageRuntime.buildContentNode<CalloutNode>('$hx-callout', options);
};

const kindFactory = (kind: 'info' | 'success' | 'question' | 'warn' | 'error'): CalloutKindFactory => {
	return (options: CalloutKindOptions): CalloutNode => createCallout({...options, kind});
};

/** Create a callout; `callout.<kind>({message, ...})` supplies the preset kind. */
export const callout: CalloutFactory = Object.assign(createCallout, {
	info: kindFactory('info'),
	success: kindFactory('success'),
	question: kindFactory('question'),
	warn: kindFactory('warn'),
	error: kindFactory('error')
});

HxPageRuntime.register('$hx-callout', renderCallout, validateCallout);
