import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

const fields = markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']);

export const datetimeSpec: NodeSpec = {
	type: '$hx-datetime',
	description: 'Date-time picker with a formatted input, calendar/time popup and reactive model binding; displayFormat defaults to "@d/ymd :hns".',
	fields,
	element: FIELDS.base,
	authoring: {
		factories: ['datetime'],
		call: 'datetime({$model?, $field, displayFormat?, ...options}) — $field is required; displayFormat defaults to "@d/ymd :hns".',
		notes: 'If displayFormat/availableParts do not cover a full date or a valid time sequence, the picker degrades to HxFormatInput. Supports calendar locale/weekend options, clearable/placeholder, $check and $label. placeholderKey and footer/quick-pick keys (startOfDayKey, noonOfDayKey, endOfDayKey, todayKey, clearKey, confirmKey) are HxLabel/HxButton text rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. Layout/behavior: input height 32px; popup width is not tied to trigger (sameWidthAtMinimum false); panel padding 8px Y / 12px X; calendar days grid 7 columns with 48px by 32px day cells, months 3 columns, years 5 columns (25 per page); valueSyncMode default keeps drafts until day/OK, immediate writes each edit; range 0001-01-01 to 9999-12-31; incomplete date display formats fall back to HxFormatInput.',
		examples: [
			'datetime({$model: form, $field: \'createdAt\'})',
			'datetime({$model: form, $field: \'startAt\', displayFormat: \'@d/ymd :hns\', valueFormat: \'y/m/dTh:n:s\', clearable: true, $label: \'Start at\'})',
			'datetime({$model: form, $field: \'meetingAt\', $label: \'Meeting time\', $check: {handle: (_e, m) => m.meetingAt ? undefined : \'Required\'}})'
		]
	}
};

export const dateSpec: NodeSpec = {
	type: '$hx-date',
	description: 'Date picker with a formatted input, calendar popup and reactive model binding; displayFormat defaults to "@d/ymd".',
	fields,
	element: FIELDS.base,
	authoring: {
		factories: ['date'],
		call: 'date({$model?, $field, displayFormat?, ...options}) — $field is required; displayFormat defaults to "@d/ymd".',
		notes: 'Same picker component as datetime with a date-only default display format; same 32px input and independent-width popup layout. Supports calendar locale/weekend options, clearable/placeholder, $check and $label.',
		examples: [
			'date({$model: form, $field: \'dueDate\'})',
			'date({$model: form, $field: \'birthday\', displayFormat: \'YYYY-MM-DD\', valueFormat: \'y/m/d\', clearable: true, firstDayOfWeek: \'mon\'})',
			'date({$model: form, $field: \'startDate\', $label: \'Start date\', $check: {handle: (_e, m) => m.startDate ? undefined : \'Required\'}})'
		]
	}
};

export const timeSpec: NodeSpec = {
	type: '$hx-time',
	description: 'Time picker with a formatted input, time popup and reactive model binding; displayFormat defaults to "@d:hns".',
	fields,
	element: FIELDS.base,
	authoring: {
		factories: ['time'],
		call: 'time({$model?, $field, displayFormat?, ...options}) — $field is required; displayFormat defaults to "@d:hns".',
		notes: 'Same picker component as datetime with a time-only default display format; same 32px input and independent-width popup layout. Supports clearable/placeholder, $check and $label.',
		examples: [
			'time({$model: form, $field: \'startTime\'})',
			'time({$model: form, $field: \'reminder\', valueFormat: \'h:n:s\', placeholderKey: \'Pick time\', clearable: true})',
			'time({$model: form, $field: \'shiftStart\', $label: \'Shift starts\', $check: {handle: (_e, m) => m.shiftStart ? undefined : \'Required\'}})'
		]
	}
};

registerNodeSpec(datetimeSpec);
registerNodeSpec(dateSpec);
registerNodeSpec(timeSpec);
