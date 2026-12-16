import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import React from 'react';
import {
	box,
	date,
	datetime,
	flex,
	grid,
	icon,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '../src';

const meta: Meta = {
	title: 'Page/Form Options and Pickers',
	parameters: {layout: 'padded'}
};

export default meta;
type Story = StoryObj<typeof meta>;

const staticOptions = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: label('Beta'), selectedLabel: label('Beta (selected)')},
	{value: 'c', label: 'Gamma'}
];

export const ChoiceGroups: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			tags: ['a'],
			tiers: 'b',
			region: 'apac',
			roleTags: [] as string[],
			plan: 'pro'
		}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Multi-option checkbox and radio groups with static and async option sources', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			grid.c12({gapX: 'md', gapY: 'md'}, [
				mCheckbox({
					$field: 'tags',
					options: staticOptions(),
					direction: 'dir-x',
					lanes: 2,
					gapX: 'sm',
					gapY: 'xs',
					maxChecked: 2,
					gridColumnSpan: 6,
					$label: 'Tags (max 2)',
					$labelTooltip: {content: 'Select up to two tags', icon: 'info'},
					$check: {handle: (_event, m) => ((m as {tags?: string[]}).tags?.length ? (void 0) : 'Select at least one tag')},
					alwaysKeepMessageDOM: true
				}),
				mRadio({
					$field: 'tiers',
					options: staticOptions(),
					direction: 'dir-x',
					gapX: 'sm',
					gridColumnSpan: 6,
					$label: 'Tier',
					$check: {handle: (_event, m) => ((m as {tiers?: string}).tiers ? (void 0) : 'Choose a tier')},
					alwaysKeepMessageDOM: true
				}),
				mCheckbox({
					$field: 'roleTags',
					options: async (m) => {
						await Promise.resolve();
						return (m as {region?: string}).region === 'apac'
							? [{value: 'apac-ops', label: 'APAC Operations'}, {value: 'apac-sales', label: 'APAC Sales'}]
							: [{value: 'emea-ops', label: 'EMEA Operations'}];
					},
					optionsDependsOn: ['region'],
					onOptionsChange: 'clear',
					optionsOnLoadKey: label('Loading roles...'),
					noOptionsKey: label('No roles available'),
					gridColumnSpan: 6,
					$label: 'Regional roles',
					$check: {handle: () => (void 0)},
					alwaysKeepMessageDOM: true
				}),
				mRadio({
					$field: 'plan',
					options: [
						{value: 'basic', label: 'Basic'},
						{value: 'pro', label: 'Pro'},
						{value: 'enterprise', label: 'Enterprise'}
					],
					direction: 'dir-x',
					lanes: 3,
					gridColumnSpan: 6,
					$label: 'Plan',
					enterToSwitchValue: true,
					spaceToSwitchValue: true
				})
			]),
			label('Current selection summary', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				label('Tags:'),
				label({$field: 'tags'}),
				label('Roles:'),
				label({$field: 'roleTags'}),
				label('Plan:'),
				label({$field: 'plan'})
			])
		]));
	}
};

export const SelectsAndOptionLabels: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			selected: 'a',
			multiple: ['a'],
			csv: 'a',
			category: 'fruits',
			dependent: '',
			summary: 'a'
		}));
		const fruitOptions = staticOptions();
		const veggieOptions = [
			{value: 'd', label: label('Daikon')},
			{value: 'e', label: label('Eggplant')}
		];
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Single and multi selects with content options, filtering, sorting, clearing and model transforms', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			grid.c12({gapX: 'md', gapY: 'md'}, [
				select({
					$field: 'selected',
					options: fruitOptions,
					clearable: true,
					filter: true,
					sort: true,
					selectedLabel: (option) => option.selectedLabel ?? option.label,
					downIcon: icon('caret-down'),
					placeholderKey: label('Choose a fruit'),
					filterPlaceholderKey: label('Filter fruits'),
					optionsOnLoadKey: label('Loading fruits...'),
					noOptionsKey: label('No fruits'),
					popupPosition: 'bottom',
					popupAlignTo: 'left',
					gridColumnSpan: 6,
					$label: 'Fruit',
					$labelTooltip: {content: 'Filter and choose one', icon: 'question'},
					$check: {handle: (_event, m) => ((m as {selected?: string}).selected ? (void 0) : 'Required')},
					alwaysKeepMessageDOM: true
				}),
				mSelect({
					$field: 'multiple',
					options: fruitOptions,
					compact: false,
					clearable: true,
					filter: true,
					sort: true,
					minPopupWidth: 180,
					maxPopupHeight: 240,
					sameWidthAtMinimum: true,
					enterToOpenPopup: true,
					spaceToOpenPopup: true,
					gridColumnSpan: 6,
					$label: 'Fruits',
					$check: {handle: (_event, m) => ((m as {multiple?: string[]}).multiple?.length ? (void 0) : 'Choose at least one')},
					alwaysKeepMessageDOM: true
				}),
				mSelect({
					$field: 'csv',
					options: fruitOptions,
					compact: true,
					clearable: true,
					fromModel: (value) => (typeof value === 'string' && value ? value.split(',') : []),
					toModel: (value) => (Array.isArray(value) ? value.join(',') : (void 0)),
					gridColumnSpan: 6,
					$label: 'CSV-backed multi select'
				}),
				select({
					$field: 'dependent',
					optionsDependsOn: ['category'],
					onOptionsChange: 'clear',
					options: (m) => ((m as {category?: string}).category === 'fruits' ? fruitOptions : veggieOptions),
					gridColumnSpan: 6,
					$label: 'Dependent select',
					placeholderKey: label('Select produce')
				})
			]),
			label('Options label states', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
				optionsLabel({
					$field: 'summary',
					options: fruitOptions,
					$label: 'Selected fruit',
					$labelTooltip: {content: 'Displays the option label', icon: 'info'}
				}),
				optionsLabel({$field: 'multiple', options: fruitOptions, $label: 'Selected fruits'}),
				optionsLabel({$field: 'dependent', options: fruitOptions, optionNotFoundKey: label('No fruit selected'), $label: 'Missing option'})
			])
		]));
	}
};

export const DateTimes: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			createdAt: '2026-01-15T10:30:00',
			dueDate: '2026-02-03',
			reminder: ''
		}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Datetime, date and time pickers with display/value formats, calendar locale, weekend days and sync modes', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			grid.c12({gapX: 'md', gapY: 'md'}, [
				datetime({
					$field: 'createdAt',
					valueFormat: 'y-m-dTh:n:s',
					clearable: true,
					valueSyncMode: 'immediate',
					firstDayOfWeek: 'mon',
					weekendDays: ['sat', 'sun'],
					placeholderKey: label('Choose date and time'),
					calendarIcon: icon('calendar'),
					startOfDayKey: label('Start of day'),
					noonOfDayKey: label('Noon'),
					endOfDayKey: label('End of day'),
					todayKey: label('Now'),
					clearKey: label('Clear'),
					confirmKey: label('Confirm'),
					popupPosition: 'bottom',
					popupAlignTo: 'left',
					gridColumnSpan: 4,
					$label: 'Created at',
					$labelTooltip: {content: 'Immediate sync mode', icon: 'info'},
					$check: {handle: (_event, m) => ((m as {createdAt?: string}).createdAt ? (void 0) : 'Required')},
					alwaysKeepMessageDOM: true
				}),
				date({
					$field: 'dueDate',
					displayFormat: 'YYYY-MM-DD',
					valueFormat: 'y-m-d',
					clearable: true,
					placeholderKey: label('Pick a due date'),
					enterToOpenPopup: true,
					gridColumnSpan: 4,
					$label: 'Due date'
				}),
				datetime({
					$field: 'reminder',
					valueFormat: 'y-m-dTh:n:s',
					defaultValue: 'y2026m1d1h9n0s0',
					valueSyncMode: 'default',
					zIndex: 1500,
					gapToEdge: 8,
					gridColumnSpan: 4,
					$label: 'Reminder',
					$labelTooltip: {content: 'Confirm to save', icon: 'question'}
				})
			]),
			label('Degraded format input (time only)', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			time({
				$field: 'createdAt',
				valueFormat: 'h:n:s',
				$label: 'Time only'
			})
		]));
	}
};

const uploadFiles = async (files: Array<File>) => files.map((file) => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);
const previewFile = async () => (void 0);
const thumbnailFile = async () => (void 0);

export const Uploads: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			documents: [] as Array<{name: string}>,
			photos: [] as Array<{name: string}>,
			dropped: [] as Array<{name: string}>
		}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Upload button, gallery and drag-and-drop variants with validation and keys', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			grid.c12({gapX: 'md', gapY: 'md'}, [
				box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 4}, [
					upload({
						$field: 'documents',
						variant: 'solid',
						color: 'primary',
						maxFileCount: 3,
						maxFileSize: 5 * 1024 * 1024,
						accept: ['.pdf', '.txt'],
						upload: uploadFiles,
						download: downloadFile,
						read: (_m, _f, value) => (Array.isArray(value) ? value : []),
						buttonUploadKey: label('Upload documents'),
						$label: 'Documents',
						$labelTooltip: {content: 'PDF or TXT up to 5MB', icon: 'info'},
						$check: {handle: (_event, m) => ((m as {documents?: unknown[]}).documents?.length ? (void 0) : 'Upload at least one document')},
						alwaysKeepMessageDOM: true
					})
				]),
				box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 4}, [
					upload({
						$field: 'photos',
						variant: 'gallery',
						color: 'success',
						maxFileCount: 6,
						accept: 'image/*',
						upload: uploadFiles,
						download: downloadFile,
						preview: previewFile,
						thumbnail: thumbnailFile,
						galleryUploadKey: label('Add photos'),
						$label: 'Gallery photos',
						$disabled: false
					})
				]),
				box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 4}, [
					upload({
						$field: 'dropped',
						variant: 'dnd',
						color: 'info',
						capture: 'environment',
						upload: uploadFiles,
						download: downloadFile,
						dndUploadKey: label('Drop files here'),
						dndDescKey: label('or click to browse'),
						$label: 'Drag and drop',
						$check: {handle: () => (void 0)},
						alwaysKeepMessageDOM: true
					})
				])
			]),
			label('Upload model files are stored as arrays of {name, size, mimeType}; use read/write to adapt other shapes.', {paddingX: 'sm', border: true, borderRadius: 'sm'})
		]));
	}
};
