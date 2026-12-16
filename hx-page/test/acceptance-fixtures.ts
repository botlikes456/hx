import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {
	actions,
	alert,
	badge,
	basic,
	box,
	button,
	buttonBar,
	callout,
	checkbox,
	rc,
	date,
	datetime,
	dialog,
	drawer,
	flex,
	grid,
	hxc,
	icon,
	input,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	overlay,
	pagination,
	panel,
	radio,
	select,
	separator,
	table,
	tabs,
	textarea,
	toast,
	time,
	upload
} from '../src';

export interface NodeFixture {
	readonly type: string;
	readonly minimal: () => object;
	readonly full: () => object;
}

const createModel = () => ERO.reactive({
	name: 'Ada',
	email: 'ada@example.com',
	user: {name: 'Ada', email: 'ada@example.com'},
	notes: 'Notes',
	price: 1234.5,
	date: '2026/01/15 10:30:00',
	selected: 'a',
	tags: ['a'],
	checked: true,
	locked: false,
	visible: true,
	files: [],
	items: [
		{id: 1, name: 'Alpha', age: 30},
		{id: 2, name: 'Beta', age: 25}
	],
	paging: {
		pageNumber: 1,
		pageSize: 10,
		totalPages: 1,
		totalItems: 2
	}
});

const noop = () => (void 0);
const asyncNoop = async () => (void 0);

const domFull = () => ({
	$attrs: {'data-testid': 'node', className: 'node'},
	$style: {minHeight: '10px'},
	$events: {onClick: noop},
	$tooltip: {content: 'Tip', position: 'top' as const, zIndex: 1, showDelay: 10, hideDelay: 10}
});

const labelFull = () => ({
	$label: 'Label',
	$labelTooltip: {
		content: 'Help',
		icon: 'required' as const,
		position: 'top' as const,
		zIndex: 1,
		showDelay: 10,
		hideDelay: 10
	},
	$labelBox: {
		$attrs: {'data-label-box': ''},
		$style: {minHeight: '1px'},
		$events: {onClick: noop}
	}
});

const checkDomFull = () => ({
	$attrs: {'data-check-box': ''},
	$style: {minHeight: '1px'},
	$events: {onClick: noop}
});

const checkFull = () => ({
	$check: {on: 'name', scopes: ['save'], handle: noop},
	alwaysKeepMessageDOM: true,
	$checkBox: checkDomFull(),
	$checkMsg: {
		$attrs: {'data-check-msg': ''},
		$style: {minHeight: '1px'},
		$events: {onClick: noop}
	}
});

const commonVisual = () => ({
	minWidth: 'sm' as const,
	width: 'sm' as const,
	maxWidth: 'sm' as const,
	minHeight: 'sm' as const,
	height: 'sm' as const,
	maxHeight: 'sm' as const,
	paddingX: 'sm' as const,
	paddingY: 'sm' as const,
	paddingT: 'sm' as const,
	paddingB: 'sm' as const,
	marginX: 'sm' as const,
	marginY: 'sm' as const,
	marginT: 'sm' as const,
	marginR: 'sm' as const,
	marginB: 'sm' as const,
	marginL: 'sm' as const,
	border: true,
	borderRadius: 'sm' as const,
	flexGrow: 1,
	flexAlignSelf: 'center' as const,
	gridRow: 1,
	gridRowSpan: 2,
	gridColumn: 1,
	gridColumnSpan: 2,
	gridJustifySelf: 'center' as const,
	gridAlignSelf: 'center' as const
});

const changeFull = () => ({on: 'name', handle: noop});

const stdFull = (model: ReturnType<typeof createModel>, field = 'user') => ({
	...commonVisual(),
	$visible: true,
	$change: changeFull(),
	$model: model,
	$field: field,
	...domFull()
});

const editFull = (model: ReturnType<typeof createModel>, field = 'user') => ({
	...commonVisual(),
	$visible: true,
	$change: changeFull(),
	$disabled: false,
	$model: model,
	$field: field,
	...domFull()
});

const readonlyFull = (model: ReturnType<typeof createModel>, field = 'user') => ({
	...editFull(model, field),
	$readonly: false
});

const optionList = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha selected')},
	{value: 'b', label: 'Beta'}
];

const uploadFunc = async (files: Array<File>) => files.map((file) => {
	return {
		details: {name: file.name, size: file.size, mimeType: file.type},
		upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
	};
});

const rowModel = () => createModel();

export const FIXTURES: Record<string, NodeFixture> = {
	'$hx-flex': {
		type: '$hx-flex',
		minimal: () => flex.vertical([button('A')]),
		full: () => {
			const model = createModel();
			return flex.vertical({...stdFull(model), gapX: 'sm', gapY: 'sm', alignItems: 'center', justifyContent: 'center', alignContent: 'center', wrap: true}, [button('B')]);
		}
	},
	'$hx-grid': {
		type: '$hx-grid',
		minimal: () => grid.c12([button('A')]),
		full: () => {
			const model = createModel();
			return grid.c12({...stdFull(model), justifyItems: 'center', justifyContent: 'center', alignItems: 'center', alignContent: 'center', gapX: 'sm', gapY: 'sm'}, [button('B')]);
		}
	},
	'$hx-box': {
		type: '$hx-box',
		minimal: () => box([label('A')]),
		full: () => {
			const model = createModel();
			return box(stdFull(model), [label('B')]);
		}
	},
	'$hx-separator': {
		type: '$hx-separator',
		minimal: () => separator(),
		full: () => {
			const model = createModel();
			return separator({...commonVisual(), direction: 'dir-x', color: 'primary', size: 'sm', $visible: true, $change: changeFull(), $model: model, ...domFull()});
		}
	},
	'$hx-badge': {
		type: '$hx-badge',
		minimal: () => badge('Tag'),
		full: () => {
			const model = createModel();
			return badge('Tag', {
				...commonVisual(),
				color: 'success',
				variant: 'outline',
				size: 'std',
				borderRadius: 'round',
				paddingX: 'text-indent',
				clickable: true,
				hoverable: true,
				hovered: true,
				active: true,
				valueUseI18N: true,
				format: 'nf0',
				indent: true,
				$visible: true,
				$change: changeFull(),
				$disabled: false,
				$model: model,
				$field: 'name',
				...labelFull(),
				...domFull()
			});
		}
	},
	'$hx-callout': {
		type: '$hx-callout',
		minimal: () => callout({kind: 'info', message: 'Message'}),
		full: () => {
			const model = createModel();
			return callout({
				kind: icon('info'),
				message: label('Message'),
				justifyContent: 'start',
				alignItems: 'center',
				alignContent: 'stretch',
				gapX: 'sm',
				gapY: 'sm',
				...stdFull(model)
			});
		}
	},
	'$hx-basic': {
		type: '$hx-basic',
		minimal: () => basic('section', [label('Content')]),
		full: () => {
			const model = createModel();
			return basic('section', {
				$model: model,
				$attrs: {'data-testid': 'node', className: 'node'},
				$style: {minHeight: '10px'},
				$events: {onClick: noop}
			}, [label('Content')]);
		}
	},
	'$hx-icon': {
		type: '$hx-icon',
		minimal: () => icon('info'),
		full: () => icon('info', {
			marginT: 1,
			marginR: 2,
			marginB: 3,
			marginL: 4,
			$style: {minHeight: '10px'},
			$attrs: {'data-hx-test-id': 'node', 'data-hx-size': 15}
		})
	},
	'$hx-button': {
		type: '$hx-button',
		minimal: () => button('Save'),
		full: () => {
			const model = createModel();
			return button('Save', {
				color: 'primary',
				variant: 'outline',
				uppercase: false,
				valueUseI18N: true,
				$visible: true,
				$change: changeFull(),
				$disabled: false,
				$model: model,
				$field: 'name',
				...commonVisual(),
				...domFull()
			});
		}
	},
	'$hx-label': {
		type: '$hx-label',
		minimal: () => label('Name'),
		full: () => {
			const model = createModel();
			return label('Name', {
				color: 'primary',
				opaque: true,
				clickable: true,
				hoverable: true,
				hovered: true,
				active: true,
				valueUseI18N: true,
				format: 'df',
				indent: true,
				$visible: true,
				$change: changeFull(),
				$disabled: false,
				$model: model,
				$field: 'name',
				...commonVisual(),
				...labelFull(),
				...domFull()
			});
		}
	},
	'$hx-input': {
		type: '$hx-input',
		minimal: () => input({$model: createModel(), $field: 'name'}),
		full: () => {
			const model = createModel();
			return input({
				...readonlyFull(model),
				$model: model,
				$field: 'name',
				selectAll: true,
				emitChangeOnBlur: false,
				emitChangeDelay: 0,
				toModel: (value) => value,
				fromModel: (value) => `${value ?? ''}`,
				placeholder: label('Type a name'),
				prefix: [icon('info')],
				suffix: [label('suffix')],
				$box: {
					$attrs: {'data-input-box': ''},
					$style: {minHeight: '1px'},
					$events: {onClick: noop}
				},
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-format-input': {
		type: '$hx-format-input',
		minimal: () => input.number('@ngf2', {$model: createModel(), $field: 'price'}),
		full: () => {
			const model = createModel();
			return input.datetime('@d/ymd :hns', {
				...readonlyFull(model),
				$model: model,
				$field: 'date',
				valueFormat: 'y/m/dTh:n:s',
				defaultValue: 'y2026m1d1h0n0s0',
				charPlaceholderOnEmpty: true,
				selectAll: true,
				emitChangeOnBlur: false,
				emitChangeDelay: 0,
				toModel: (value) => value,
				fromModel: (value) => `${value ?? ''}`,
				placeholder: label('Date'),
				prefix: [icon('calendar')],
				suffix: [label('suffix')],
				$box: {
					$attrs: {'data-input-box': ''},
					$style: {minHeight: '1px'},
					$events: {onClick: noop}
				},
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-textarea': {
		type: '$hx-textarea',
		minimal: () => textarea({$model: createModel(), $field: 'notes'}),
		full: () => {
			const model = createModel();
			return textarea({
				...readonlyFull(model),
				$model: model,
				$field: 'notes',
				selectAll: true,
				resize: 'both',
				placeholder: label('Notes'),
				rows: 4,
				autoRows: 6,
				charLimit: 200,
				emitChangeOnBlur: false,
				emitChangeDelay: 0,
				$box: {
					$attrs: {'data-textarea-box': ''},
					$style: {minHeight: '1px'},
					$events: {onClick: noop}
				},
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-checkbox': {
		type: '$hx-checkbox',
		minimal: () => checkbox('Agree', {$model: createModel(), $field: 'checked'}),
		full: () => {
			const model = createModel();
			return checkbox('Agree', {
				...editFull(model),
				$model: model,
				$field: 'checked',
				values: [true, false, (value: unknown) => value === true],
				enterToSwitchValue: true,
				spaceToSwitchValue: false,
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-radio': {
		type: '$hx-radio',
		minimal: () => radio('Alpha', {$model: createModel(), $field: 'selected'}),
		full: () => {
			const model = createModel();
			return radio('Alpha', {
				...editFull(model),
				$model: model,
				$field: 'selected',
				allowUnchecked: true,
				values: ['a', 'b', (value: unknown) => value === 'a'],
				enterToSwitchValue: true,
				spaceToSwitchValue: false,
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-m-checkbox': {
		type: '$hx-m-checkbox',
		minimal: () => mCheckbox({$model: createModel(), $field: 'tags', options: optionList()}),
		full: () => {
			const model = createModel();
			return mCheckbox({
				...editFull(model),
				$model: model,
				$field: 'tags',
				options: optionList(),
				optionsDependsOn: ['name'],
				onOptionsChange: 'clear',
				toModel: (value) => value,
				fromModel: (value) => (Array.isArray(value) ? value : []),
				maxChecked: 3,
				direction: 'dir-x',
				lanes: 2,
				gapX: 'sm',
				gapY: 'sm',
				enterToSwitchValue: true,
				spaceToSwitchValue: false,
				optionsOnLoadKey: label('Loading'),
				noOptionsKey: label('None'),
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-m-radio': {
		type: '$hx-m-radio',
		minimal: () => mRadio({$model: createModel(), $field: 'selected', options: optionList()}),
		full: () => {
			const model = createModel();
			return mRadio({
				...editFull(model),
				$model: model,
				$field: 'selected',
				options: optionList(),
				optionsDependsOn: ['name'],
				onOptionsChange: 'none',
				direction: 'dir-x',
				lanes: 2,
				gapX: 'sm',
				gapY: 'sm',
				enterToSwitchValue: true,
				spaceToSwitchValue: false,
				optionsOnLoadKey: label('Loading'),
				noOptionsKey: label('None'),
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-select': {
		type: '$hx-select',
		minimal: () => select({$model: createModel(), $field: 'selected', options: optionList()}),
		full: () => {
			const model = createModel();
			return select({
				...editFull(model),
				$model: model,
				$field: 'selected',
				options: optionList(),
				optionsDependsOn: ['name'],
				onOptionsChange: 'clear',
				clearable: true,
				filter: true,
				sort: true,
				selectedLabel: (option) => option.label,
				placeholder: true,
				downIcon: icon('caret-down'),
				showSelectedOnPopupOpen: true,
				filterWhenOptionExceed: 8,
				minPopupWidth: 120,
				maxPopupHeight: 200,
				zIndex: 50,
				gapToEdge: 4,
				sameWidthAtMinimum: true,
				enterToOpenPopup: true,
				spaceToOpenPopup: true,
				popupPosition: 'bottom',
				popupAlignTo: 'left',
				placeholderKey: label('Pick'),
				filterPlaceholderKey: label('Filter'),
				optionsOnLoadKey: label('Loading'),
				noOptionsKey: label('None'),
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-m-select': {
		type: '$hx-m-select',
		minimal: () => mSelect({$model: createModel(), $field: 'tags', options: optionList()}),
		full: () => {
			const model = createModel();
			return mSelect({
				...editFull(model),
				$model: model,
				$field: 'tags',
				options: optionList(),
				optionsDependsOn: ['name'],
				onOptionsChange: 'clear',
				toModel: (value) => value,
				fromModel: (value) => (Array.isArray(value) ? value : []),
				compact: true,
				clearable: true,
				filter: true,
				sort: true,
				selectedLabel: (option) => option.label,
				placeholder: true,
				downIcon: icon('caret-down'),
				showSelectedOnPopupOpen: true,
				filterWhenOptionExceed: 8,
				minPopupWidth: 120,
				maxPopupHeight: 200,
				zIndex: 50,
				gapToEdge: 4,
				sameWidthAtMinimum: true,
				enterToOpenPopup: true,
				spaceToOpenPopup: true,
				popupPosition: 'bottom',
				popupAlignTo: 'left',
				placeholderKey: label('Pick'),
				filterPlaceholderKey: label('Filter'),
				optionsOnLoadKey: label('Loading'),
				noOptionsKey: label('None'),
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-options-label': {
		type: '$hx-options-label',
		minimal: () => optionsLabel({$model: createModel(), $field: 'selected', options: optionList()}),
		full: () => {
			const model = createModel();
			return optionsLabel({
				...editFull(model),
				$model: model,
				$field: 'selected',
				options: optionList(),
				optionsDependsOn: ['name'],
				onOptionsChange: 'clear',
				optionsOnLoadKey: label('Loading'),
				noOptionsKey: label('None'),
				optionNotFoundKey: label('Not found'),
				...labelFull()
			});
		}
	},
	'$hx-datetime': {
		type: '$hx-datetime',
		minimal: () => datetime({$model: createModel(), $field: 'date'}),
		full: () => {
			const model = createModel();
			return datetime({
				...editFull(model),
				$model: model,
				$field: 'date',
				displayFormat: '@d/ymd :hns',
				availableParts: 'ymd hns',
				defaultValue: 'y2026m1d1h0n0s0',
				valueFormat: 'y/m/dTh:n:s',
				firstDayOfWeek: 'mon',
				weekendDays: ['sat', 'sun'],
				calendarLocale: 'en',
				enterToOpenPopup: true,
				spaceToOpenPopup: true,
				popupPosition: 'bottom',
				popupAlignTo: 'left',
				clearable: true,
				placeholder: true,
				placeholderKey: label('Pick date'),
				calendarIcon: icon('calendar'),
				zIndex: 50,
				gapToEdge: 4,
				startOfDayKey: label('Start'),
				noonOfDayKey: label('Noon'),
				endOfDayKey: label('End'),
				todayKey: label('Today'),
				clearKey: label('Clear'),
				confirmKey: label('OK'),
				valueSyncMode: 'immediate',
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-date': {
		type: '$hx-date',
		minimal: () => date({$model: createModel(), $field: 'date'}),
		full: () => {
			const model = createModel();
			return date({
				...editFull(model),
				$model: model,
				$field: 'date',
				displayFormat: '@d/ymd',
				availableParts: 'ymd',
				defaultValue: 'y2026m1d1',
				valueFormat: 'y/m/d',
				firstDayOfWeek: 'mon',
				weekendDays: ['sat', 'sun'],
				calendarLocale: 'en',
				enterToOpenPopup: true,
				spaceToOpenPopup: true,
				popupPosition: 'bottom',
				popupAlignTo: 'left',
				clearable: true,
				placeholder: true,
				placeholderKey: label('Pick date'),
				calendarIcon: icon('calendar'),
				zIndex: 50,
				gapToEdge: 4,
				startOfDayKey: label('Start'),
				noonOfDayKey: label('Noon'),
				endOfDayKey: label('End'),
				todayKey: label('Today'),
				clearKey: label('Clear'),
				confirmKey: label('OK'),
				valueSyncMode: 'immediate',
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-time': {
		type: '$hx-time',
		minimal: () => time({$model: createModel(), $field: 'date'}),
		full: () => {
			const model = createModel();
			return time({
				...editFull(model),
				$model: model,
				$field: 'date',
				displayFormat: '@d:hns',
				availableParts: 'hns',
				defaultValue: 'h0n0s0',
				valueFormat: 'h:n:s',
				firstDayOfWeek: 'mon',
				weekendDays: ['sat', 'sun'],
				calendarLocale: 'en',
				enterToOpenPopup: true,
				spaceToOpenPopup: true,
				popupPosition: 'bottom',
				popupAlignTo: 'left',
				clearable: true,
				placeholder: true,
				placeholderKey: label('Pick time'),
				calendarIcon: icon('clock'),
				zIndex: 50,
				gapToEdge: 4,
				startOfDayKey: label('Start'),
				noonOfDayKey: label('Noon'),
				endOfDayKey: label('End'),
				todayKey: label('Now'),
				clearKey: label('Clear'),
				confirmKey: label('OK'),
				valueSyncMode: 'immediate',
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-upload': {
		type: '$hx-upload',
		minimal: () => upload({
			$model: createModel(),
			$field: 'files',
			upload: uploadFunc,
			download: asyncNoop
		}),
		full: () => {
			const model = createModel();
			const check = checkFull();
			delete (check as Record<string, unknown>).$checkBox;
			return upload({
				...editFull(model),
				$model: model,
				$field: 'files',
				color: 'primary',
				variant: 'gallery',
				maxFileCount: 5,
				maxFileSize: 1024 * 1024,
				accept: ['image/*'],
				capture: 'user',
				read: (_m, _f, value) => (Array.isArray(value) ? value : []),
				write: noop,
				upload: uploadFunc,
				download: asyncNoop,
				preview: async () => (void 0),
				thumbnail: async () => (void 0),
				buttonUploadKey: label('Upload'),
				galleryUploadKey: label('Add'),
				dndUploadKey: label('Drop'),
				dndDescKey: label('or click'),
				...check,
				...labelFull()
			});
		}
	},
	'$hx-actions': {
		type: '$hx-actions',
		minimal: () => actions({tailing: button('Edit')}),
		full: () => {
			const model = createModel();
			return actions({
				color: 'primary',
				variant: 'solid',
				leading: label('Actions'),
				tailing: [button('Edit'), button('Delete')],
				popupPosition: 'bottom',
				popupAlignTo: 'left',
				zIndex: 50,
				gapToEdge: 4,
				justifyContent: 'start',
				alignItems: 'center',
				alignContent: 'stretch',
				gapX: 'sm',
				gapY: 'sm',
				$visible: true,
				$change: changeFull(),
				$disabled: false,
				$model: model,
				...commonVisual(),
				...domFull()
			});
		}
	},
	'$hx-button-bar': {
		type: '$hx-button-bar',
		minimal: () => buttonBar({leading: button('Back')}),
		full: () => {
			const model = createModel();
			return buttonBar({
				direction: 'dir-x',
				wrap: false,
				alignItems: 'center',
				alignContent: 'stretch',
				gapX: 'sm',
				gapY: 'sm',
				leading: [button('Back')],
				tailing: [button('Save')],
				compact: false,
				...stdFull(model)
			});
		}
	},
	'$hx-pagination': {
		type: '$hx-pagination',
		minimal: () => pagination({$model: createModel()}),
		full: () => {
			const model = createModel();
			return pagination({
				$model: model,
				$field: 'paging',
				allowedPageSizes: [10, 20],
				showPageSize: true,
				read: (_m, value) => (value as {pageNumber: number; pageSize: number; totalPages: number}),
				write: noop,
				onPageNumberChange: asyncNoop,
				onPageSizeChange: asyncNoop,
				onPageChanged: asyncNoop,
				loading: 'end',
				ofTotalPagesKey: label('/'),
				perPageKey: label('/ page'),
				totalItemsKey1: label('Total'),
				totalItemsKey2: label('items'),
				totalCommaKey: label(','),
				alignContent: 'center',
				gapX: 'sm',
				gapY: 'sm',
				$visible: true,
				$change: changeFull(),
				...commonVisual(),
				...domFull()
			});
		}
	},
	'$hx-panel': {
		type: '$hx-panel',
		minimal: () => panel({title: 'Title'}, [label('Content')]),
		full: () => {
			const model = createModel();
			return panel({
				collapsible: true,
				defaultCollapsed: false,
				title: label('Title'),
				headerJustifyContent: 'space-between',
				headerAlignItems: 'start',
				headerAlignContent: 'start',
				headerGapX: 'xs',
				headerGapY: 'xs',
				headerPaddingX: 'sm',
				headerPaddingT: 'xs',
				headerPaddingB: 'xs',
				$header: {
					$attrs: {'data-panel-header': ''},
					$style: {minHeight: '1px'},
					$events: {onClick: noop}
				},
				bodyColumns: 12,
				bodyJustifyItems: 'normal',
				bodyJustifyContent: 'normal',
				bodyAlignItems: 'normal',
				bodyAlignContent: 'normal',
				bodyGapX: 'sm',
				bodyGapY: 'sm',
				bodyPaddingX: 'sm',
				bodyPaddingT: 'xs',
				bodyPaddingB: 'xs',
				$body: {
					$attrs: {'data-panel-body': ''},
					$style: {minHeight: '1px'},
					$events: {onClick: noop}
				},
				restoreScroll: true,
				...stdFull(model)
			}, [input({$field: 'name'})]);
		}
	},
	'$hx-tabs': {
		type: '$hx-tabs',
		minimal: () => tabs({
			content: [{mark: 'a', header: 'A', body: label('A')}]
		}),
		full: () => {
			const model = createModel();
			return tabs({
				contentPaddingX: 'sm',
				contentPaddingT: 'sm',
				contentPaddingB: 'sm',
				contentContainerType: 'flex',
				content: [
					{mark: 'a', header: label('A'), body: label('Body A'), defaultActive: true, $visible: true, $disabled: false},
					{mark: 'b', header: 'B', body: input({$field: 'name'})}
				],
				restoreScroll: true,
				...stdFull(model)
			});
		}
	},
	'$hx-table': {
		type: '$hx-table',
		minimal: () => table({
			$model: createModel(),
			$field: 'items',
			headers: [{title: 'Name'}],
			columns: [{content: label({$field: 'name'})}]
		}),
		full: () => {
			const model = rowModel();
			return table({
				...stdFull(model, 'items'),
				$model: model,
				$field: 'items',
				columnGridLines: true,
				rowGridLines: true,
				stripeRow: true,
				scrollHeight: 300,
				headers: [
					{title: label('ID'), width: 60, minWidth: 40, maxWidth: 80, indent: 'sm', row: 1, col: 1, rows: 1, cols: 1},
					{title: 'Name', row: 1, col: 2}
				],
				columns: [
					{content: label({$field: 'id'}), indent: 'sm', row: 1, col: 1, rows: 1, cols: 1},
					{content: label({$field: 'name'}), row: 1, col: 2}
				],
				fixedStartColumns: 1,
				fixedEndColumns: 1,
				rowIndex: true,
				rowIndexMinWidth: 40,
				rowIndexMaxWidth: 48,
				nestedRow: true,
				nestedRowOperatorWidth: 32,
				nestedRowHover: true,
				nestedRowIndependentHover: true,
				pagination: {
					$field: 'paging',
					allowedPageSizes: [10, 20],
					showPageSize: true,
					keepPageNumberWhenSizeChange: true,
					loading: 'end',
					ofTotalPagesKey: label('/'),
					perPageKey: label('/ page'),
					totalItemsKey1: label('Total'),
					totalItemsKey2: label('items'),
					totalCommaKey: label(',')
				},
				buttons: {
					addInlineRow: false,
					removeSelectedRows: true,
					removeRenderedRows: false,
					removeAllRows: false,
					custom: label('Custom'),
					addInlineRowKey: label('Add'),
					removeSelectedRowsKey: label('Remove selected'),
					removeRenderedRowsKey: label('Remove rendered'),
					removeAllRowsKey: label('Remove all')
				},
				acrossPagesRemoveQueue: true,
				footerLayout: 'page-end',
				sortColumns: [{key: 'name', text: label('Name'), defaultMethod: 'asc'}],
				filterColumns: [
					{key: 'name', text: label('Name'), type: 'words', defaultMethod: 'match', defaultValue: 'Alpha'},
					{key: 'status', text: 'Status', type: 'select', options: optionList(), defaultMethod: 'match', defaultValue: 'a'}
				],
				fuzzyFilter: 'change',
				onCriteriaChanged: asyncNoop,
				renderPrepare: (() => model.items ?? []) as never,
				renderAsForm: false,
				ignoreHeaders: false,
				sortPopupZIndex: 60,
				sortPopupGapToEdge: 4,
				filterPopupZIndex: 60,
				filterPopupGapToEdge: 4,
				noDataKey: label('No data'),
				fuzzyPlaceholderKey: label('Search'),
				noSortColumnKey: label('No sort'),
				addToSortKey: label('Add sort'),
				noMoreSortColumnKey: label('No more sort'),
				sortPopupConfirmKey: label('Apply'),
				sortPopupCancelKey: label('Discard'),
				sortPopupClearKey: label('Clear'),
				filterMatchKey: label('Match'),
				filterNotMatchKey: label('Not match'),
				filterBetweenKey: label('Between'),
				filterNotBetweenKey: label('Not between'),
				noFilterColumnKey: label('No filter'),
				filterMatchPlaceholderKey: label('Value'),
				addToFilterKey: label('Add filter'),
				noMoreFilterColumnKey: label('No more filter'),
				filterPopupConfirmKey: label('Apply'),
				filterPopupCancelKey: label('Discard'),
				filterPopupClearKey: label('Clear'),
				clearCriteriaKey: label('Clear all'),
				...checkFull(),
				...labelFull()
			});
		}
	},
	'$hx-overlay': {
		type: '$hx-overlay',
		minimal: () => overlay({id: 'ov', role: 'dialog'}, [label('Content')]),
		full: () => {
			const model = createModel();
			return overlay({
				id: 'ov',
				role: 'dialog',
				width: 'md',
				maxHeight: 'lg',
				autoGrabFocus: true,
				zIndex: 1100,
				hideOnClickBackdrop: true,
				hideOnEscape: true,
				tabTrap: true,
				$model: model,
				...domFull()
			}, [label('Content')]);
		}
	},
	'$hx-dialog': {
		type: '$hx-dialog',
		minimal: () => dialog({id: 'dlg'}, [label('Content')]),
		full: () => {
			const model = createModel();
			return dialog({
				id: 'dlg',
				width: 'md',
				maxHeight: 'lg',
				autoGrabFocus: true,
				zIndex: 1100,
				hideOnClickBackdrop: true,
				hideOnEscape: true,
				tabTrap: true,
				$model: model,
				...domFull()
			}, [label('Content')]);
		}
	},
	'$hx-drawer': {
		type: '$hx-drawer',
		minimal: () => drawer({id: 'drw'}, [label('Content')]),
		full: () => {
			const model = createModel();
			return drawer({
				id: 'drw',
				position: 'right',
				width: 'md',
				maxHeight: 'lg',
				autoGrabFocus: true,
				zIndex: 1100,
				hideOnClickBackdrop: true,
				hideOnEscape: true,
				tabTrap: true,
				$model: model,
				...domFull()
			}, [label('Content')]);
		}
	},
	'$hx-alert': {
		type: '$hx-alert',
		minimal: () => alert({id: 'alt', kind: 'info', message: 'Message'}),
		full: () => {
			const model = createModel();
			return alert({
				id: 'alt',
				width: 'md',
				autoGrabFocus: true,
				zIndex: 1100,
				tabTrap: true,
				kind: icon('info'),
				message: label('Message'),
				leadingFooter: button('Left'),
				tailingFooter: button('Right'),
				confirm: noop,
				yes: noop,
				no: noop,
				$model: model,
				...domFull()
			});
		}
	},
	'$hx-toast': {
		type: '$hx-toast',
		minimal: () => toast({id: 'tst', type: 'info', message: 'Message'}),
		full: () => {
			const model = createModel();
			return toast({
				id: 'tst',
				zIndex: 1100,
				position: 'bottom-right',
				type: icon('info'),
				message: label('Message'),
				leadingFooter: button('Left'),
				tailingFooter: button('Right'),
				dismissDelay: 3000,
				onDismissed: noop,
				$model: model,
				...domFull()
			});
		}
	},
	'rc': {
		type: 'rc',
		minimal: () => rc('div', {className: 'wrapper'}, [label('Content')]),
		full: () => rc('section', {className: 'wrapper', 'data-testid': 'component-node'}, [label('Content')])
	},
	'hxc': {
		type: 'hxc',
		minimal: () => hxc(HxInput, {$model: createModel(), $field: 'name'}),
		full: () => {
			const model = createModel();
			const node = hxc(HxInput, {
				...readonlyFull(model, 'name'),
				$model: model,
				$field: 'name',
				selectAll: true,
				emitChangeOnBlur: false
			});
			return {...node, $children: []};
		}
	}
};
