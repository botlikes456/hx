import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const calloutSpec: NodeSpec = {
	type: '$hx-callout',
	description: 'Callout banner with a preset or custom icon and message.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['callout', 'callout.info', 'callout.success', 'callout.question', 'callout.warn', 'callout.error'],
		call: 'callout({kind, message, ...options}) or callout.<kind>({message, ...options}) — message is required; the base form also requires kind (custom icon or explicit kind), while callout.info/success/question/warn/error supply the preset kind.',
		notes: 'Preset kinds pick the matching icon and color and can be built with callout.info(...), callout.success(...), callout.question(...), callout.warn(...) or callout.error(...); a page node or React element as kind in callout({kind, message}) is rendered as the custom icon. Layout and spacing follow HxFlex. message is rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. Layout: defaults padding 20px X/T/B, borderRadius 8px, border false; outer vertical flex with 5% color background layer; content row align start gapX 16px with 22px icon; message is a 32px HxLabel.',
		examples: [
			'callout.info({message: \'Profile saved\'})',
			'callout.warn({message: \'This action cannot be undone\', border: true, borderRadius: \'md\'})',
			'callout({kind: icon(\'info\'), message: \'Custom icon\', paddingX: \'md\', gapX: \'sm\', $attrs: {\'data-testid\': \'notice\'}})'
		]
	}
};

registerNodeSpec(calloutSpec);
