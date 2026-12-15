import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderLabel} from './render';
import type {LabelFactory, LabelNode, LabelOptions} from './types';
import {validateLabel} from './validate';

/** Create a label; the text may be omitted when it is bound to the model. */
export const label: LabelFactory = (first?: PageContentNode | string | LabelOptions, options: LabelOptions = {}): LabelNode => {
	const [text, props] = HxPageRuntime.isNodeOptions<LabelOptions>(first) ? [(void 0), first] : [first, options];
	const {attrs, style, events, ...rest} = props;
	return {
		$nodeType: '$hx-label',
		...(text == null ? {} : {text}),
		...rest,
		...(attrs ? {attrs} : {}),
		...(style ? {style} : {}),
		...(events ? {events} : {})
	};
};

HxPageRuntime.register('$hx-label', renderLabel, validateLabel);
