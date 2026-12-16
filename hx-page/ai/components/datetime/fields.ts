import {field} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('displayFormat', 'HxDateTimePickerDisplayFormat', 'Display format: Hx display pattern (@d...), dayjs format string, or a function returning ReactNode. Defaults by node kind: $hx-datetime "@d/ymd :hns", $hx-date "@d/ymd", $hx-time "@d:hns".'),
		field('availableParts', 'HxDateTimeRelatedFormat', 'Available date/time parts when displayFormat is a format string or function.'),
		field('defaultValue', 'HxDateTimeDefaultValuesInStr | HxDateTimeValue', 'Default parts used when the model value is missing and to complete partial values.'),
		field('valueFormat', 'HxDateTimeRelatedFormat', 'Model value format; defaults to HxDateTimePickerDefaults.valueFormat || HxRootDefaults.datetimeValueFormat (y/m/dTh:n:s), not dateValueFormat/timeValueFormat. Pass explicit valueFormat matching date-only/time-only model values.'),
		field('firstDayOfWeek', 'HxDateFirstDayOfWeek', 'First day of the week.', {default: 'default', defaultConfig: 'configHxDateTimePicker.firstDayOfWeek'}),
		field('weekendDays', 'HxDateWeekendDays', 'Weekend days used for highlighting.', {default: 'default', defaultConfig: 'configHxDateTimePicker.weekendDays'}),
		field('calendarLocale', '\'gregory\' | HxLanguageCode', 'Calendar locale; "gregory" forces the Gregorian calendar.'),
		field('enterToOpenPopup', 'boolean', 'Whether pressing Enter opens the popup.', {default: false, defaultConfig: 'configHxDateTimePicker.enterToOpenPopup'}),
		field('spaceToOpenPopup', 'boolean', 'Whether pressing Space opens the popup.', {default: true, defaultConfig: 'configHxDateTimePicker.spaceToOpenPopup'}),
		field('popupPosition', 'HxPopupPosition', 'Popup placement: top or bottom.', {values: ['top', 'bottom']}),
		field('popupAlignTo', 'HxPopupAlignTo', 'Popup alignment relative to the trigger: left or right.', {values: ['left', 'right']}),
		field('clearable', 'boolean', 'Whether the value can be cleared.', {default: false, defaultConfig: 'configHxDateTimePicker.clearable'}),
		field('placeholder', 'boolean', 'Whether to show placeholder text when empty.', {default: true, defaultConfig: 'configHxDateTimePicker.placeholder'}),
		field('placeholderKey', 'PageContentOrReactNode', 'Placeholder content when empty.', {default: '~HxCommon.DtpPlaceholder'}),
		field('calendarIcon', 'PageContentOrReactNode', 'Custom calendar icon content.'),
		field('zIndex', 'number', 'Z-index of the popup layer.'),
		field('gapToEdge', 'number', 'Minimum gap in pixels between the popup and the viewport edge.'),
		field('startOfDayKey', 'PageContentOrReactNode', 'Start-of-day button content.', {default: '~HxCommon.DtpStartOfDayButton'}),
		field('noonOfDayKey', 'PageContentOrReactNode', 'Noon-of-day button content.', {default: '~HxCommon.DtpNoonOfDayButton'}),
		field('endOfDayKey', 'PageContentOrReactNode', 'End-of-day button content.', {default: '~HxCommon.DtpEndOfDayButton'}),
		field('todayKey', 'PageContentOrReactNode', 'Now/Today button content.', {default: '~HxCommon.DtpTodayButton'}),
		field('clearKey', 'PageContentOrReactNode', 'Clear button content.', {default: '~HxCommon.ClearButton'}),
		field('confirmKey', 'PageContentOrReactNode', 'Confirm button content.', {default: '~HxCommon.OkButton'}),
		field('valueSyncMode', 'HxDateTimePickerValueSyncMode', 'Whether value changes sync to the model immediately or on confirm.', {default: 'default', defaultConfig: 'configHxDateTimePicker.valueSyncMode'})
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
