import {
	HxDateTimePicker,
	HxFormatDefaultDatePattern,
	HxFormatDefaultDateTimePattern,
	HxFormatDefaultTimePattern,
	HxWithCheckDateTimePicker
} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {
	hasWithLabel,
	renderContentFields,
	withCheckProps,
	withLabelComponent,
	withLabelProps
} from '../utils';
import type {DateTimeLikeNode} from './types';

const HxWithLabelDateTimePicker = withLabelComponent(HxDateTimePicker);
const HxWithLabelCheckedDateTimePicker = withLabelComponent(HxWithCheckDateTimePicker);

const DEFAULT_DISPLAY_FORMATS: Record<DateTimeLikeNode['$nodeType'], string> = {
	'$hx-datetime': HxFormatDefaultDateTimePattern,
	'$hx-date': HxFormatDefaultDatePattern,
	'$hx-time': HxFormatDefaultTimePattern
};

export const renderDateTime: PageContentNodeRenderer<DateTimeLikeNode> = (node): ReactElement => {
	const withCheck = node.$check != null;
	let component: typeof HxDateTimePicker | typeof HxWithCheckDateTimePicker = withCheck ? HxWithCheckDateTimePicker : HxDateTimePicker;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedDateTimePicker : HxWithLabelDateTimePicker;
	}
	const {displayFormat, ...rest} = node;
	return createElement(component as typeof HxDateTimePicker, {
		...HxPageRuntime.buildReactProps(rest),
		displayFormat: displayFormat ?? DEFAULT_DISPLAY_FORMATS[node.$nodeType],
		...withLabelProps(node),
		...withCheckProps(node),
		...renderContentFields(node, [
			'placeholderKey', 'calendarIcon', 'startOfDayKey', 'noonOfDayKey', 'endOfDayKey', 'todayKey', 'clearKey', 'confirmKey'
		])
	});
};
