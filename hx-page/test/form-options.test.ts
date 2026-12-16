import {act, cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {ERO} from '@hxbl/data';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {
	datetime,
	time,
	icon,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderRoot,
	date,
	select,
	upload,
	validatePage
} from '../src';

afterEach(cleanup);

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha selected')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const findOptionRoot = (text: string, attr: string): HTMLElement => {
	const labelElement = screen.getByText(text);
	const root = labelElement.closest(`div[${attr}]`) as HTMLElement | null;
	if (root != null) {
		return root;
	}
	return labelElement.closest(`[${attr}]`) as HTMLElement;
};

describe('m-checkbox node', () => {
	it('renders page option labels, layout attrs, maxChecked and toggles the model', async () => {
		const model = ERO.reactive({tags: ['a'], kind: 'x'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 2,
				gapX: 'sm',
				gapY: 'xs',
				maxChecked: 2,
				$attrs: {'data-testid': 'm-checkbox'},
				$label: 'Tags',
				$labelTooltip: {content: 'Choose tags', icon: 'info'},
				$check: {handle: () => (void 0)},
				alwaysKeepMessageDOM: true,
				$checkBox: {$attrs: {'data-testid': 'm-checkbox-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'm-checkbox-check-msg'}}
			})
		])));
		const root = screen.getByTestId('m-checkbox');
		expect(root.hasAttribute('data-hx-m-checkbox')).toBe(true);
		expect(root.getAttribute('data-hx-m-checkbox-direction')).toBe('dir-x');
		expect(root.getAttribute('data-hx-m-checkbox-lanes')).toBe('2');
		expect(root.getAttribute('data-hx-cell-gap-x')).toBe('sm');
		expect(root.getAttribute('data-hx-cell-gap-y')).toBe('xs');
		await waitFor(() => expect(screen.getByText('Alpha')).toBeTruthy());
		const betaRoot = findOptionRoot('Beta', 'data-hx-checkbox');
		fireEvent.click(betaRoot.querySelector('[role="checkbox"]') as HTMLElement);
		expect(model.tags).toEqual(['a', 'b']);
		// maxChecked=2 reached: Gamma is disabled
		const gammaRoot = findOptionRoot('Gamma', 'data-hx-checkbox');
		expect(gammaRoot.hasAttribute('data-hx-disabled')).toBe(true);
		fireEvent.click(gammaRoot.querySelector('[role="checkbox"]') as HTMLElement);
		expect(model.tags).toEqual(['a', 'b']);
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('m-checkbox-check-box').hasAttribute('data-hx-with-check-box')).toBe(true);
		expect(screen.getByTestId('m-checkbox-check-msg')).toBeTruthy();
		// dir-y ignores lanes
		cleanup();
		const secondModel = ERO.reactive({tags: [] as string[]});
		const second = render(renderRoot(page.flex.vertical({$model: secondModel}, [
			mCheckbox({$field: 'tags', options: options(), direction: 'dir-y', lanes: 2})
		])));
		const root2 = second.container.querySelector('[data-hx-m-checkbox]') as HTMLElement;
		expect(root2.getAttribute('data-hx-m-checkbox-direction')).toBe('dir-y');
		expect(root2.hasAttribute('data-hx-m-checkbox-lanes')).toBe(false);
	});

	it('supports toModel/fromModel, async options, optionsDependsOn and keys', async () => {
		const model = ERO.reactive({csv: 'a', kind: 'x', picked: ['a']});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			mCheckbox({
				$field: 'csv',
				options: options,
				fromModel: (value) => (typeof value === 'string' && value ? value.split(',') : []),
				toModel: (value) => (Array.isArray(value) ? value.join(',') : (void 0)),
				$attrs: {'data-testid': 'csv-checkbox'}
			}),
			mCheckbox({
				$field: 'picked',
				optionsDependsOn: ['kind'],
				onOptionsChange: 'clear',
				options: async (m) => {
					await Promise.resolve();
					return (m as {kind?: string}).kind === 'x'
						? [{value: 'a', label: 'First'}]
						: [{value: 'b', label: 'Second'}];
				},
				$attrs: {'data-testid': 'dynamic-checkbox'}
			}),
			mCheckbox({
				$field: 'picked',
				options: () => new Promise(() => (void 0)),
				optionsOnLoadKey: label('Loading options'),
				$attrs: {'data-testid': 'loading-checkbox'}
			}),
			mCheckbox({
				$field: 'picked',
				options: [],
				noOptionsKey: label('No options'),
				$attrs: {'data-testid': 'empty-checkbox'}
			})
		])));
		const csvRoot = screen.getByTestId('csv-checkbox');
		await waitFor(() => expect(csvRoot.textContent).toContain('Alpha'));
		const betaRoot = findOptionRoot('Beta', 'data-hx-checkbox');
		fireEvent.click(betaRoot.querySelector('[role="checkbox"]') as HTMLElement);
		expect(model.csv).toBe('a,b');
		const dynamicRoot = screen.getByTestId('dynamic-checkbox');
		await waitFor(() => expect(dynamicRoot.textContent).toContain('First'));
		expect(screen.getByTestId('loading-checkbox').textContent).toContain('Loading options');
		await waitFor(() => expect(screen.getByTestId('empty-checkbox').textContent).toContain('No options'));
		act(() => {
			model.kind = 'y';
		});
		await waitFor(() => expect(dynamicRoot.textContent).toContain('Second'));
		await waitFor(() => expect(model.picked == null).toBe(true));
		void container;
	});
});

describe('m-radio node', () => {
	it('renders options, selects values, layout attrs and wrappers', async () => {
		const model = ERO.reactive({selected: 'a'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			mRadio({
				$field: 'selected',
				options: options(),
				direction: 'dir-x',
				lanes: 2,
				gapX: 'sm',
				gapY: 'xs',
				$attrs: {'data-testid': 'm-radio'},
				$label: 'Choice',
				$check: {handle: () => (void 0)},
				alwaysKeepMessageDOM: true,
				$checkMsg: {$attrs: {'data-testid': 'm-radio-check-msg'}}
			})
		])));
		const root = screen.getByTestId('m-radio');
		expect(root.hasAttribute('data-hx-m-radio')).toBe(true);
		expect(root.getAttribute('data-hx-m-radio-direction')).toBe('dir-x');
		expect(root.getAttribute('data-hx-m-radio-lanes')).toBe('2');
		expect(root.getAttribute('data-hx-cell-gap-x')).toBe('sm');
		expect(root.getAttribute('data-hx-cell-gap-y')).toBe('xs');
		await waitFor(() => expect(screen.getByText('Beta')).toBeTruthy());
		const betaRoot = findOptionRoot('Beta', 'data-hx-radio');
		fireEvent.click(betaRoot.querySelector('[role="radio"]') as HTMLElement);
		expect(model.selected).toBe('b');
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('m-radio-check-msg')).toBeTruthy();
	});

	it('shows loading and empty option keys', async () => {
		const model = ERO.reactive({selected: 'a'});
		render(renderRoot(page.flex.vertical({$model: model}, [
			mRadio({$field: 'selected', options: () => new Promise(() => (void 0)), optionsOnLoadKey: label('Radio loading')}),
			mRadio({$field: 'selected', options: [], noOptionsKey: label('Radio empty')})
		])));
		expect(screen.getByText('Radio loading')).toBeTruthy();
		await waitFor(() => expect(screen.getByText('Radio empty')).toBeTruthy());
	});
});

describe('select node', () => {
	it('opens the popup, selects an option, filters, sorts, clears and renders custom content', async () => {
		const model = ERO.reactive<{selected?: string | null}>({selected: 'a'});
		const onSelect = vi.fn();
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			select({
				$field: 'selected',
				options: [{value: 'a', label: 'Alpha'}, {value: 'b', label: 'Beta'}, {value: 'c', label: 'Gamma'}],
				clearable: true,
				filter: true,
				sort: true,
				selectedLabel: (option) => `Selected: ${typeof option.label === 'string' ? option.label : ''}`,
				placeholder: true,
				placeholderKey: label('Pick one'),
				filterPlaceholderKey: label('Type to filter'),
				$label: 'Choice',
				$labelTooltip: {content: 'Pick', icon: 'question'},
				$check: {handle: () => (void 0)},
				alwaysKeepMessageDOM: true,
				$checkBox: {$attrs: {'data-testid': 'select-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'select-check-msg'}},
				$attrs: {'data-testid': 'select'},
				$events: {onClick: onSelect}
			})
		])));
		const selectRoot = screen.getByTestId('select');
		await waitFor(() => expect(container.querySelector('[data-hx-select]')?.textContent).toContain('Selected: Alpha'));
		fireEvent.click(container.querySelector('[data-hx-select]') as HTMLElement);
		await waitFor(() => expect(document.querySelectorAll('[data-hx-select-option]').length).toBe(3));
		expect(document.querySelector('input[data-hx-select-input]')).not.toBeNull();
		const optionLabels = [...document.querySelectorAll('[data-hx-select-option]')].map((el) => el.textContent);
		expect(optionLabels).toEqual(['Alpha', 'Beta', 'Gamma']);
		const beta = screen.getByText('Beta');
		fireEvent.click(beta);
		await waitFor(() => expect(model.selected).toBe('b'));
		await waitFor(() => expect(selectRoot.textContent).toContain('Selected: Beta'));
		const clear = container.querySelector('[data-hx-select-icon="clear"]') as HTMLElement;
		fireEvent.click(clear);
		expect(model.selected == null).toBe(true);
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('select-check-box').hasAttribute('data-hx-with-check-box')).toBe(true);
		expect(screen.getByTestId('select-check-msg')).toBeTruthy();
		expect(onSelect).toBeDefined();
	});

	it('shows placeholder, loading and empty keys and rejects invalid options', async () => {
		const model = ERO.reactive<{selected?: string | null}>({selected: null});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			select({$field: 'selected', options: [], placeholderKey: label('Choose'), noOptionsKey: label('Empty')}),
			select({$field: 'selected', options: () => new Promise(() => (void 0)), optionsOnLoadKey: label('Loading')})
		])));
		const selects = [...container.querySelectorAll('[data-hx-select]')] as HTMLElement[];
		await waitFor(() => expect(selects[0].textContent).toContain('Choose'));
		expect(selects[1].textContent).toContain('Loading');
		fireEvent.click(selects[0]);
		await waitFor(() => expect(document.querySelector('[data-hx-select-options]')?.textContent).toContain('Empty'));
		const bad = validatePage({$nodeType: '$hx-select', $model: {}, $field: 'a', options: 'nope'}).result();
		expect(bad.valid).toBe(false);
	});
});

describe('m-select node', () => {
	it('adds and removes selected options, supports compact and model transforms', async () => {
		const model = ERO.reactive<{values?: string[]; csv: string}>({values: ['a'], csv: 'a'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			mSelect({
				$field: 'values',
				options: options(),
				clearable: true,
				$label: 'Multi',
				$check: {handle: () => (void 0)},
				alwaysKeepMessageDOM: true,
				$checkMsg: {$attrs: {'data-testid': 'm-select-check-msg'}}
			}),
			mSelect({
				$field: 'csv',
				options: options(),
				compact: true,
				fromModel: (value) => (typeof value === 'string' && value ? value.split(',') : []),
				toModel: (value) => (Array.isArray(value) ? value.join(',') : (void 0))
			})
		])));
		const selects = [...container.querySelectorAll('[data-hx-m-select]')] as HTMLElement[];
		await waitFor(() => expect(selects[0].textContent).toContain('Alpha'));
		fireEvent.click(selects[0]);
		await waitFor(() => expect(document.querySelectorAll('[data-hx-m-select-option]').length).toBe(3));
		const beta = [...document.querySelectorAll<HTMLElement>('[data-hx-m-select-option]')].find((el) => el.textContent === 'Beta') as HTMLElement;
		fireEvent.click(beta);
		expect(model.values).toEqual(['a', 'b']);
		// remove Alpha through its per-label clear icon
		const labelClear = selects[0].querySelector('[data-hx-m-select-icon="clear"]') as HTMLElement;
		fireEvent.click(labelClear);
		expect(model.values).toEqual(['b']);
		fireEvent.click(selects[1]);
		await waitFor(() => expect(document.querySelectorAll('[data-hx-m-select-option]').length).toBe(3));
		const gamma = [...document.querySelectorAll<HTMLElement>('[data-hx-m-select-option]')].find((el) => el.textContent === 'Gamma') as HTMLElement;
		fireEvent.click(gamma);
		expect(model.csv).toBe('a,c');
		expect(selects[1].querySelector('[data-hx-m-select-input-options-compact]')).not.toBeNull();
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('m-select-check-msg')).toBeTruthy();
	});
});

describe('options-label node', () => {
	it('renders found, not-found, array, empty, loading and label wrapper states', async () => {
		const model = ERO.reactive({selected: 'a', missing: 'z', many: ['a', 'b']});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			optionsLabel({
				$field: 'selected',
				options: options(),
				$label: 'Current',
				$labelTooltip: {content: 'Display', icon: 'info'},
				$attrs: {'data-testid': 'options-label'}
			}),
			optionsLabel({$field: 'missing', options: options(), optionNotFoundKey: label('Unknown')}),
			optionsLabel({$field: 'many', options: options()}),
			optionsLabel({$field: 'selected', options: [], noOptionsKey: label('No choices')}),
			optionsLabel({$field: 'selected', options: () => new Promise(() => (void 0)), optionsOnLoadKey: label('Loading choices')})
		])));
		const root = screen.getByTestId('options-label');
		await waitFor(() => expect(root.textContent).toBe('Alpha selected'));
		expect(root.getAttribute('data-hx-options-label-state')).toBe('option-found');
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		await waitFor(() => expect(screen.getByText('Unknown')).toBeTruthy());
		const optionLabels = [...container.querySelectorAll('[data-hx-options-label]')] as HTMLElement[];
		await waitFor(() => expect(optionLabels[2].textContent).toBe('Alpha selected,Beta'));
		await waitFor(() => expect(screen.getByText('No choices')).toBeTruthy());
		expect(screen.getByText('Loading choices')).toBeTruthy();
	});
});

describe('datetime/date/time nodes', () => {
	it('renders formatted values, opens the calendar, selects and clears values', async () => {
		const model = ERO.reactive<{when?: string | null}>({when: '2024-02-03T10:20:30'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			datetime({
				$field: 'when',
				displayFormat: '@d/ymd :hns',
				valueFormat: 'y-m-dTh:n:s',
				clearable: true,
				valueSyncMode: 'immediate',
				placeholder: true,
				placeholderKey: label('Pick date'),
				calendarIcon: icon('calendar'),
				startOfDayKey: label('Start'),
				noonOfDayKey: label('Noon'),
				endOfDayKey: label('End'),
				todayKey: label('Now'),
				clearKey: label('Clear'),
				confirmKey: label('Confirm'),
				firstDayOfWeek: 'mon',
				weekendDays: ['sat', 'sun'],
				enterToOpenPopup: true,
				$label: 'When',
				$labelTooltip: {content: 'Date', icon: 'question'},
				$check: {handle: () => (void 0)},
				alwaysKeepMessageDOM: true,
				$checkMsg: {$attrs: {'data-testid': 'dtp-check-msg'}},
				$attrs: {'data-testid': 'dtp'}
			})
		])));
		const picker = screen.getByTestId('dtp');
		expect(picker.textContent).toContain('2024/02/03');
		expect(picker.getAttribute('data-hx-dtp')).toBe('');
		fireEvent.click(picker);
		await waitFor(() => expect(document.querySelector('[data-hx-dtp-panel]')).not.toBeNull());
		const day = [...document.querySelectorAll<HTMLElement>('[data-hx-dtp-panel-day-gregory][data-hx-dtp-panel-this-month]')]
			.find((el) => el.textContent === '15') as HTMLElement;
		fireEvent.click(day);
		expect(model.when).toBe('2024-02-15T10:20:30');
		await waitFor(() => expect(picker.textContent).toContain('2024/02/15'));
		const clear = container.querySelector('[data-hx-dtp-icon="clear"]') as HTMLElement;
		fireEvent.click(clear);
		expect(model.when == null).toBe(true);
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('dtp-check-msg')).toBeTruthy();
	});

	it('renders date and time with their default display formats and matching value formats', () => {
		// The date/time picker resolves model values with its datetime value format unless valueFormat is
		// explicit, so date-only and time-only models pass their matching formats while still exercising
		// the date node's default @d/ymd display and the time node's @d:hns fallback to HxFormatInput.
		const model = ERO.reactive<{day?: string; clock?: string}>({day: '2024-02-03', clock: '10:20:30'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			date({$field: 'day', valueFormat: 'y-m-d'}),
			time({$field: 'clock', valueFormat: 'h:n:s'})
		])));
		const picker = container.querySelector('[data-hx-dtp]') as HTMLElement;
		expect(picker.textContent).toContain('2024/02/03');
		const formatInput = container.querySelector('[data-hx-format-input]') as HTMLInputElement;
		expect(formatInput.value).toBe('10:20:30');
	});

	it('supports confirm sync mode, placeholder content and degradation to format input', async () => {
		const model = ERO.reactive<{when?: string | null}>({when: '2024-02-03T10:20:30'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			datetime({
				$field: 'when',
				displayFormat: '@d/ymd :hns',
				valueFormat: 'y-m-dTh:n:s',
				placeholderKey: label('Pick date'),
				confirmKey: label('Confirm')
			}),
			time({$field: 'when', valueFormat: 'h:n:s'})
		])));
		const picker = container.querySelector('[data-hx-dtp]') as HTMLElement;
		fireEvent.click(picker);
		await waitFor(() => expect(document.querySelector('[data-hx-dtp-panel]')).not.toBeNull());
		const day = [...document.querySelectorAll<HTMLElement>('[data-hx-dtp-panel-day-gregory][data-hx-dtp-panel-this-month]')]
			.find((el) => el.textContent === '15') as HTMLElement;
		fireEvent.click(day);
		expect(model.when).toBe('2024-02-03T10:20:30');
		fireEvent.click(document.querySelector('[data-hx-dtp-panel-btn="confirm"]') as HTMLElement);
		expect(model.when).toBe('2024-02-15T10:20:30');
		expect(container.querySelector('[data-hx-format-input]')).not.toBeNull();
	});
});

describe('upload node', () => {
	const uploadOne = async (files: Array<File>) => files.map((file) => ({
		details: {name: file.name, size: file.size, mimeType: file.type},
		upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
	}));
	const download = async () => (void 0);

	it('renders button, dnd and gallery variants with keys and uploads a file', async () => {
		const model = ERO.reactive<{files: Array<{name: string}>}>({files: []});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			upload({
				$field: 'files',
				upload: uploadOne,
				download,
				buttonUploadKey: label('Upload file'),
				dndUploadKey: label('Drop files'),
				galleryUploadKey: label('Add photos'),
				$label: 'Attachments',
				$check: {handle: (_event, m) => ((m as {files?: Array<unknown>}).files?.length ? (void 0) : 'Upload a file')},
				alwaysKeepMessageDOM: true,
				$checkMsg: {$attrs: {'data-testid': 'upload-check-msg'}},
				$attrs: {'data-testid': 'upload'}
			})
		])));
		const root = screen.getByTestId('upload');
		expect(root.hasAttribute('data-hx-upload')).toBe(true);
		expect(root.getAttribute('data-hx-upload-variant')).toBe('button');
		expect(screen.getByText('Upload file')).toBeTruthy();
		const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
		fireEvent.change(fileInput, {target: {files: [new File(['x'], 'new.txt', {type: 'text/plain'})]}});
		await waitFor(() => expect(model.files).toHaveLength(1));
		expect(model.files[0].name).toBe('new.txt');
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('upload-check-msg')).toBeTruthy();
		// upload error is surfaced through the native upload error label
		cleanup();
		const model2 = ERO.reactive<{files: Array<{name: string}>}>({files: [{name: 'existing.txt'}]});
		const second = render(renderRoot(page.flex.vertical({$model: model2}, [
			upload({
				$field: 'files',
				upload: uploadOne,
				download,
				maxFileCount: 2,
				variant: 'dnd',
				dndUploadKey: label('Drop files')
			})
		])));
		const root2 = second.container.querySelector('[data-hx-upload]') as HTMLElement;
		expect(root2.getAttribute('data-hx-upload-variant')).toBe('dnd');
		expect(screen.getByText('Drop files')).toBeTruthy();
		const input2 = second.container.querySelector('input[type="file"]') as HTMLInputElement;
		fireEvent.change(input2, {target: {files: [new File(['a'], 'a.txt'), new File(['b'], 'b.txt')]}});
		await waitFor(() => expect(second.container.querySelector('[data-hx-upload-error-msg]')).not.toBeNull());
		expect(model2.files).toHaveLength(1);
		cleanup();
		const third = render(renderRoot(page.flex.vertical([
			upload({$model: ERO.reactive({files: []}), $field: 'files', upload: uploadOne, download, variant: 'gallery', galleryUploadKey: label('Add photos'), accept: 'image/*'})
		])));
		expect((third.container.querySelector('[data-hx-upload]') as HTMLElement).getAttribute('data-hx-upload-variant')).toBe('gallery');
		expect(screen.getByText('Add photos')).toBeTruthy();
	});

	it('rejects the unsupported $checkBox option', () => {
		const result = validatePage(upload({
			$model: ERO.reactive({files: []}),
			$field: 'files',
			upload: uploadOne,
			download,
			$checkBox: {$attrs: {'data-testid': 'not-supported'}}
		} as never)).result();
		expect(result.valid).toBe(false);
		expect(result.errors.map((error) => error.message)).toContain('Property[$checkBox] is not supported by upload nodes.');
	});
});
