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
		notes: 'displayFormat controls display/popup parts; valueFormat controls model parsing/writing and must match the model string. Current valueFormat default is HxDateTimePickerDefaults.valueFormat || HxRootDefaults.datetimeValueFormat (y/m/dTh:n:s), not dateValueFormat/timeValueFormat by kind; pass explicit valueFormat for date-only/time-only model shapes to avoid placeholder/blank values. If displayFormat/availableParts do not cover a full date or a valid time sequence, the picker degrades to HxFormatInput (time-only @d:hns always degrades); that fallback receives only $model/$field/pattern/options (explicit valueFormat/defaultValue) and does not forward picker rest props such as $attrs/$style/$visible/$disabled/layout/calendarIcon. Supports calendarLocale/weekend options (gregory/default Gregorian; ja-JP Japanese, zh-TW Minguo, th Buddhist, zh-CN Chinese, he-IL Hebrew, fa-IR Persian, hi-IN Saka, ar-EG Coptic, am-ET/ti-ET Ethiopic, ko-KR Korean fallback Gregorian, and Islamic locale groups; enable the corresponding Date*Utils provider first or the picker falls back to Gregorian), clearable/placeholder, $check and $label. placeholderKey and footer/quick-pick keys (startOfDayKey, noonOfDayKey, endOfDayKey, todayKey, clearKey, confirmKey) are HxLabel/HxButton text rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. Layout/behavior: input height 32px; popup width is not tied to trigger (sameWidthAtMinimum false); panel padding 8px Y / 12px X; calendar days grid 7 columns with 48px by 32px day cells, months 3 columns, years 5 columns (25 per page); valueSyncMode default keeps drafts until day/OK, immediate writes each edit; range 0001-01-01 to 9999-12-31; incomplete date display formats fall back to HxFormatInput.',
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
		notes: 'Same picker component as datetime with a date-only default display format (@d/ymd, full ymd so the calendar popup renders); same 32px input and independent-width popup layout. The default model valueFormat is still y/m/dTh:n:s unless valueFormat is passed, so date-only model values like 2024-02-03 need explicit valueFormat (e.g. y-m-d or y/m/d). Supports calendarLocale/weekend options (gregory/default Gregorian; ja-JP Japanese, zh-TW Minguo, th Buddhist, zh-CN Chinese, he-IL Hebrew, fa-IR Persian, hi-IN Saka, ar-EG Coptic, am-ET/ti-ET Ethiopic, ko-KR Korean fallback Gregorian, and Islamic locale groups; enable the corresponding Date*Utils provider first or the picker falls back to Gregorian), clearable/placeholder, $check and $label.',
		examples: [
			'date({$model: form, $field: \'dueDate\'})',
			'date({$model: form, $field: \'birthday\', displayFormat: \'YYYY-MM-DD\', valueFormat: \'y/m/d\', clearable: true, firstDayOfWeek: \'mon\'})',
			'date({$model: form, $field: \'startDate\', $label: \'Start date\', $check: {handle: (_e, m) => m.startDate ? undefined : \'Required\'}})'
		]
	}
};

export const timeSpec: NodeSpec = {
	type: '$hx-time',
	description: 'Time input/picker with a formatted input and reactive model binding; displayFormat defaults to "@d:hns" (time-only formats degrade to HxFormatInput).',
	fields,
	element: FIELDS.base,
	authoring: {
		factories: ['time'],
		call: 'time({$model?, $field, displayFormat?, ...options}) — $field is required; displayFormat defaults to "@d:hns".',
		notes: 'Same component as datetime with a time-only default display format (@d:hns). Because @d:hns lacks a full ymd date, it always degrades to HxFormatInput (no calendar/time popup); pass explicit valueFormat h:n:s to match a time-only model value, and note the degraded fallback does not forward picker rest props ($attrs/$style/$visible/$disabled/layout/calendarIcon).',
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
