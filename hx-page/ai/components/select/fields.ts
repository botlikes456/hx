import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';

export const SELECT_OPTION_COMMON_FIELDS = [
	field('optionsDependsOn', 'string | string[]', 'Model path(s) whose changes reload the options source.'),
	field('onOptionsChange', '\'none\' | \'clear\' | ((options) => HxSelectOption | undefined)', 'What happens to the bound value when options change (first load excluded).', {default: 'clear', defaultConfig: 'configHxSelect.onOptionsChange'}),
	field('clearable', 'boolean', 'Whether the selected value can be cleared.'),
	field('filter', 'boolean', 'Whether the popup options can be filtered.'),
	field('sort', 'boolean', 'Whether options are sorted alphabetically.'),
	field('selectedLabel', '(option: HxSelectOption) => ReactNode', 'Custom renderer for the selected option label.'),
	field('placeholder', 'boolean', 'Whether to show placeholder text when no option is selected.', {default: true, defaultConfig: 'configHxSelect.placeholder'}),
	field('downIcon', 'PageContentOrReactNode', 'Custom dropdown icon content.'),
	field('showSelectedOnPopupOpen', 'boolean', 'Whether to scroll to and highlight the selected option when the popup opens.', {default: true, defaultConfig: 'configHxSelect.showSelectedOnPopupOpen'}),
	field('filterWhenOptionExceed', 'number', 'Show the filter input when the option count exceeds this threshold.', {default: 8, defaultConfig: 'configHxSelect.filterWhenOptionExceed'}),
	field('minPopupWidth', 'number', 'Minimum popup width in pixels.'),
	field('maxPopupHeight', 'number', 'Maximum popup height in pixels before scrolling.', {default: 258, defaultConfig: 'configHxSelect.maxPopupHeight'}),
	field('zIndex', 'number', 'Z-index of the popup layer.'),
	field('gapToEdge', 'number', 'Minimum gap in pixels between the popup and the viewport edge.'),
	field('sameWidthAtMinimum', 'boolean', 'Whether the popup is at least as wide as the trigger.', {default: true, defaultConfig: 'configHxSelect.sameWidthAtMinimum'}),
	field('enterToOpenPopup', 'boolean', 'Whether pressing Enter opens the popup.', {default: false, defaultConfig: 'configHxSelect.enterToOpenPopup'}),
	field('spaceToOpenPopup', 'boolean', 'Whether pressing Space opens the popup.', {default: true, defaultConfig: 'configHxSelect.spaceToOpenPopup'}),
	field('popupPosition', 'HxPopupPosition', 'Popup placement: top or bottom.', {values: ['top', 'bottom']}),
	field('popupAlignTo', 'HxPopupAlignTo', 'Popup alignment relative to the trigger: left or right.', {values: ['left', 'right']}),
	field('placeholderKey', 'PageContentOrReactNode', 'Placeholder content shown when no option is selected.', {default: '~HxCommon.SelectPlaceholder', defaultConfig: 'configHxSelect.placeholderKey'}),
	field('filterPlaceholderKey', 'PageContentOrReactNode', 'Placeholder content of the filter input.', {default: '~HxCommon.SelectFilterPlaceholder', defaultConfig: 'configHxSelect.filterPlaceholderKey'}),
	field('optionsOnLoadKey', 'PageContentOrReactNode', 'Text shown while options are loading.', {default: '~HxCommon.SelectOptionsOnLoad', defaultConfig: 'configHxSelect.optionsOnLoadKey'}),
	field('noOptionsKey', 'PageContentOrReactNode', 'Text shown when options are empty.', {default: '~HxCommon.SelectNoOptions', defaultConfig: 'configHxSelect.noOptionsKey'})
];

export const FIELDS: NodeFields = {
	custom: [
		requiredField('options', 'PageSelectOptions', 'Option source: static option objects with page content labels or a sync/async provider function.'),
		...SELECT_OPTION_COMMON_FIELDS
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
