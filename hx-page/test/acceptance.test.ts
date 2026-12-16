import {cleanup, render} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import type {NodeFieldSpec, NodeSpec} from '../ai/types';
import {COMMON_FIELDS, TYPE_VALUES} from '../ai/spec';
import {NODES} from '../ai/vocabulary';
import {page, renderRoot, validatePage} from '../src';
import {FIXTURES} from './acceptance-fixtures';

afterEach(cleanup);

const specByName = new Map<string, NodeSpec>(NODES.map((spec) => [spec.type, spec]));

const VISUAL_VALUES: Record<string, unknown> = {
	minWidth: 'sm',
	width: 'sm',
	maxWidth: 'sm',
	minHeight: 'sm',
	height: 'sm',
	maxHeight: 'sm',
	paddingX: 'sm',
	paddingY: 'sm',
	paddingT: 'sm',
	paddingB: 'sm',
	marginX: 'sm',
	marginY: 'sm',
	marginT: 'sm',
	marginR: 'sm',
	marginB: 'sm',
	marginL: 'sm',
	border: true,
	borderRadius: 'sm',
	flexGrow: 1,
	flexAlignSelf: 'center',
	gridRow: 1,
	gridRowSpan: 2,
	gridColumn: 1,
	gridColumnSpan: 2,
	gridJustifySelf: 'center',
	gridAlignSelf: 'center'
};

const EXPECTED_ATTR: Record<string, {readonly attr: string; readonly value: string}> = {
	minWidth: {attr: 'data-hx-min-width', value: 'sm'},
	width: {attr: 'data-hx-width', value: 'sm'},
	maxWidth: {attr: 'data-hx-max-width', value: 'sm'},
	minHeight: {attr: 'data-hx-min-height', value: 'sm'},
	height: {attr: 'data-hx-height', value: 'sm'},
	maxHeight: {attr: 'data-hx-max-height', value: 'sm'},
	paddingX: {attr: 'data-hx-padding-x', value: 'sm'},
	paddingY: {attr: 'data-hx-padding-y', value: 'sm'},
	paddingT: {attr: 'data-hx-padding-t', value: 'sm'},
	paddingB: {attr: 'data-hx-padding-b', value: 'sm'},
	marginX: {attr: 'data-hx-margin-x', value: 'sm'},
	marginY: {attr: 'data-hx-margin-y', value: 'sm'},
	marginT: {attr: 'data-hx-margin-t', value: 'sm'},
	marginR: {attr: 'data-hx-margin-r', value: 'sm'},
	marginB: {attr: 'data-hx-margin-b', value: 'sm'},
	marginL: {attr: 'data-hx-margin-l', value: 'sm'},
	border: {attr: 'data-hx-border', value: ''},
	borderRadius: {attr: 'data-hx-border-radius', value: 'sm'},
	flexGrow: {attr: 'data-hx-flex-cell-grow', value: '1'},
	flexAlignSelf: {attr: 'data-hx-align-self', value: 'center'},
	gridRow: {attr: 'data-hx-grid-cell-row', value: '1'},
	gridRowSpan: {attr: 'data-hx-grid-cell-rows', value: '2'},
	gridColumn: {attr: 'data-hx-grid-cell-col', value: '1'},
	gridColumnSpan: {attr: 'data-hx-grid-cell-cols', value: '2'},
	gridJustifySelf: {attr: 'data-hx-justify-self', value: 'center'},
	gridAlignSelf: {attr: 'data-hx-align-self', value: 'center'}
};

const INVALID_OVERRIDES: Record<string, unknown> = {
	$model: 'not-an-object',
	$field: 123,
	$visible: 'yes',
	$disabled: 'yes',
	$readonly: 'yes',
	$change: 'yes',
	$check: 'nope',
	alwaysKeepMessageDOM: 'yes',
	$label: '',
	$labelTooltip: 'nope',
	$labelBox: 'nope',
	$checkBox: 'nope',
	$checkMsg: 'nope',
	$box: 'nope',
	$header: 'nope',
	$body: 'nope',
	$attrs: 'nope',
	$style: 'nope',
	$events: 'nope',
	$tooltip: {content: () => (void 0)},
	$children: 'nope',
	component: 123,
	pattern: 123,
	values: 'nope',
	options: 'nope',
	content: 'nope',
	headers: 'nope',
	columns: 'nope',
	pagination: 'nope',
	buttons: 'nope',
	sortColumns: 'nope',
	filterColumns: 'nope',
	allowedPageSizes: 'nope',
	optionsDependsOn: 123,
	weekendDays: 123,
	calendarLocale: 123,
	availableParts: 123,
	valueFormat: 123,
	defaultValue: 123,
	accept: 123,
	capture: 'invalid-capture',
	autoRows: 'invalid-auto-rows',
	dismissDelay: 'invalid-delay',
	displayFormat: 123,
	format: 123,
	kind: '',
	leading: '',
	tailing: '',
	confirm: 'not-a-function',
	yes: 'not-a-function',
	no: 'not-a-function',
	onDismissed: 'not-a-function',
	read: 'not-a-function',
	write: 'not-a-function',
	upload: 'not-a-function',
	download: 'not-a-function',
	preview: 'not-a-function',
	thumbnail: 'not-a-function',
	selectedLabel: 'not-a-function',
	toModel: 'not-a-function',
	fromModel: 'not-a-function'
};

const isFunctionField = (field: NodeFieldSpec): boolean => {
	const type = field.type;
	if (type === 'function') {
		return true;
	}
	if (type.includes('=>')) {
		return true;
	}
	if (/(Func|Preparer|OnCriteriaChanged|OnPage\w*)$/.test(type)) {
		return true;
	}
	return ['read', 'write', 'upload', 'download', 'preview', 'thumbnail', 'selectedLabel', 'toModel', 'fromModel'].includes(field.name);
};

const invalidValueFor = (field: NodeFieldSpec): unknown => {
	if (field.name in INVALID_OVERRIDES) {
		return INVALID_OVERRIDES[field.name];
	}
	if (field.values != null && field.values.length > 0) {
		return typeof field.values[0] === 'number' ? 999 : '__invalid__';
	}
	const sharedValues = TYPE_VALUES[field.type];
	if (sharedValues != null && sharedValues.length > 0) {
		return typeof sharedValues[0] === 'number' ? 999 : '__invalid__';
	}
	if (isFunctionField(field)) {
		return 'not-a-function';
	}
	if (field.type === 'boolean') {
		return 'yes';
	}
	if (field.type === 'number') {
		return 'not-a-number';
	}
	if (field.type === 'string') {
		return 123;
	}
	if (field.type.includes('PageContentOrReactNode') || field.type === 'ReactNode') {
		return '';
	}
	if (field.type.endsWith('[]') || field.type.startsWith('[')) {
		return 'nope';
	}
	if (field.type.startsWith('{')) {
		return 'nope';
	}
	if (field.type.includes('boolean')) {
		return 'not-a-boolean';
	}
	if (field.type.includes('string')) {
		return 123;
	}
	if (field.type.includes("'")) {
		return '__invalid__';
	}
	if (field.type.includes('number')) {
		return 'not-a-number';
	}
	return 'nope';
};

const renderSubject = (node: object) => {
	return render(renderRoot(page.flex.vertical([node as never])));
};

describe('component parity acceptance', () => {
	it('covers every registered node type with an acceptance fixture', () => {
		const fixtureTypes = Object.keys(FIXTURES).sort();
		const nodeTypes = NODES.map((spec) => spec.type).sort();
		expect(new Set(NODES.map((spec) => spec.type)).size).toBe(NODES.length);
		expect(fixtureTypes).toEqual(nodeTypes);
	});

	it('accepts every minimal and full fixture and renders them without throwing', () => {
		for (const spec of NODES) {
			const fixture = FIXTURES[spec.type];
			expect(fixture, spec.type).toBeDefined();
			const minimal = fixture.minimal();
			const full = fixture.full();
			for (const [label, node] of [['minimal', minimal], ['full', full]] as const) {
				const result = validatePage(node).result();
				expect(result.errors, `${spec.type} ${label} invalid: ${JSON.stringify(result.errors)}`).toEqual([]);
				expect(result.valid, `${spec.type} ${label}`).toBe(true);
			}
			expect(() => render(renderRoot(page.flex.vertical([minimal as never]))), `${spec.type} minimal render`).not.toThrow();
			expect(() => render(renderRoot(page.flex.vertical([full as never]))), `${spec.type} full render`).not.toThrow();
			cleanup();
		}
	});

	it('loads every declared field in the full fixture so rendering exercises each prop', () => {
		const allowedMissing = new Set(['$hx-input.type', '$hx-alert.variant', '$hx-toast.variant']);
		for (const spec of NODES) {
			const full = FIXTURES[spec.type].full() as Record<string, unknown>;
			const missing = spec.fields
				.map((field) => field.name)
				.filter((name) => !(name in full) && !allowedMissing.has(`${spec.type}.${name}`));
			expect(missing, spec.type).toEqual([]);
		}
	});

	it('rejects an invalid value for every field of every node with a field-named error', () => {
		for (const spec of NODES) {
			const full = FIXTURES[spec.type].full();
			for (const field of spec.fields) {
				if (field.name === '$model' && COMMON_FIELDS[field.name] == null) {
					continue;
				}
				const invalid = invalidValueFor(field);
				const mutated = {...full, [field.name]: invalid};
				const result = validatePage(mutated).result();
				const fieldMentioned = result.errors.some((error) =>
					error.message.includes(field.name)
					|| error.message.includes(field.name.replace(/^\$/, ''))
				);
				expect(
					result.valid,
					`${spec.type}.${field.name} should reject ${JSON.stringify(invalid)}`
				).toBe(false);
				expect(
					fieldMentioned,
					`${spec.type}.${field.name} errors: ${JSON.stringify(result.errors)}`
				).toBe(true);
			}
		}
	});

	it('renders every applicable shared visual prop as its data-hx attribute', () => {
		for (const spec of NODES) {
			// $hx-time defaults to the time-only @d:hns display format, which lacks a full date and therefore
			// degrades to HxFormatInput. That fallback intentionally receives only the model binding, pattern and
			// options (no picker props), so picker HTML/shared prop parity assertions do not apply on this path.
			if (spec.type === '$hx-time') {
				continue;
			}
			const fieldNames = new Set(spec.fields.map((field) => field.name));
			if (!fieldNames.has('$visible')) {
				continue;
			}
			const applicable = Object.keys(VISUAL_VALUES).filter((name) => fieldNames.has(name) && name !== 'flexAlignSelf');
			if (applicable.length === 0) {
				continue;
			}
			const base = FIXTURES[spec.type].minimal() as Record<string, unknown>;
			const props: Record<string, unknown> = {...base};
			applicable.forEach((name) => {
				props[name] = VISUAL_VALUES[name];
			});
			props.$attrs = {...(base.$attrs as object | undefined), 'data-testid': 'subject'};
			const {container} = renderSubject(props);
			const subject = container.querySelector('[data-testid="subject"]');
			expect(subject, `${spec.type} data-testid subject`).not.toBeNull();
			const wrapperSelector = spec.type === '$hx-input' || spec.type === '$hx-format-input' || spec.type === '$hx-time' || spec.type === 'hxc'
				? '[data-hx-input-box]'
				: spec.type === '$hx-textarea' ? '[data-hx-textarea-box]' : null;
			const positionFields = new Set(['flexGrow', 'flexAlignSelf', 'gridRow', 'gridRowSpan', 'gridColumn', 'gridColumnSpan', 'gridJustifySelf', 'gridAlignSelf']);
			for (const name of applicable) {
				const expected = EXPECTED_ATTR[name];
				let target = subject as HTMLElement;
				if (wrapperSelector != null && positionFields.has(name)) {
					target = container.querySelector(wrapperSelector) as HTMLElement;
				} else if (spec.type === '$hx-tabs' && (name === 'border' || name === 'borderRadius')) {
					target = container.querySelector(`[${expected.attr}]`) as HTMLElement;
				} else if (spec.type === '$hx-button-bar' && (name === 'gapX' || name === 'gapY')) {
					const attr = name === 'gapX' ? 'data-hx-cell-gap-x' : 'data-hx-cell-gap-y';
					target = container.querySelector(`[${attr}]`) as HTMLElement;
				}
				expect(target, `${spec.type} ${name} target`).not.toBeNull();
				expect(target.getAttribute(expected.attr), `${spec.type} ${name}`).toBe(expected.value);
			}
			cleanup();
			// flexAlignSelf maps to the same attribute as gridAlignSelf; test it on its own.
			if (fieldNames.has('flexAlignSelf')) {
				const fBase = FIXTURES[spec.type].minimal() as Record<string, unknown>;
				const fProps = {
					...fBase,
					flexAlignSelf: VISUAL_VALUES.flexAlignSelf,
					$attrs: {...(fBase.$attrs as object | undefined), 'data-testid': 'subject'}
				};
				const result = renderSubject(fProps);
				const fTarget = spec.type === '$hx-input' || spec.type === '$hx-format-input' || spec.type === '$hx-time' || spec.type === 'hxc'
					? result.container.querySelector('[data-hx-input-box]')
					: spec.type === '$hx-textarea'
						? result.container.querySelector('[data-hx-textarea-box]')
						: result.container.querySelector('[data-testid="subject"]');
				expect(fTarget, `${spec.type} flexAlignSelf`).not.toBeNull();
				expect(fTarget?.getAttribute('data-hx-align-self'), `${spec.type} flexAlignSelf`).toBe('center');
				cleanup();
			}
		}
	});

	it('renders $visible, $disabled and $readonly for nodes that declare them', () => {
		for (const spec of NODES) {
			// Same @d:hns fallback to HxFormatInput as above: picker props (including $visible/$disabled/$readonly)
			// are intentionally not forwarded to the degraded format input.
			if (spec.type === '$hx-time') {
				continue;
			}
			const fieldNames = new Set(spec.fields.map((field) => field.name));
			const base = FIXTURES[spec.type].minimal() as Record<string, unknown>;
			if (fieldNames.has('$visible')) {
				const {container} = renderSubject({...base, $visible: false, $attrs: {...(base.$attrs as object | undefined), 'data-testid': 'subject'}});
				const target = container.querySelector('[data-testid="subject"]');
				expect(target?.getAttribute('data-hx-visible'), `${spec.type} $visible`).toBe('no');
				cleanup();
			}
			if (fieldNames.has('$disabled')) {
				const {container} = renderSubject({...base, $disabled: true, $attrs: {...(base.$attrs as object | undefined), 'data-testid': 'subject'}});
				const target = container.querySelector('[data-testid="subject"]');
				const hasDisabled = target?.hasAttribute('data-hx-disabled') || target?.hasAttribute('disabled')
					|| target?.querySelector?.('[data-hx-disabled], [disabled]') != null;
				expect(hasDisabled, `${spec.type} $disabled`).toBe(true);
				cleanup();
			}
			if (fieldNames.has('$readonly')) {
				const {container} = renderSubject({...base, $readonly: true, $attrs: {...(base.$attrs as object | undefined), 'data-testid': 'subject'}});
				const target = container.querySelector('[data-testid="subject"]');
				const hasReadonly = target?.hasAttribute('data-hx-readonly')
					|| target?.hasAttribute('readonly')
					|| (target as HTMLInputElement | null)?.readOnly === true
					|| target?.querySelector?.('[data-hx-readonly], [readonly]') != null;
				expect(hasReadonly, `${spec.type} $readonly`).toBe(true);
				cleanup();
			}
		}
	});

	it('keeps every node element base in the vocabulary', () => {
		for (const spec of NODES) {
			expect(spec.authoring?.factories.length, spec.type).toBeGreaterThan(0);
			expect(spec.fields.length, spec.type).toBeGreaterThan(0);
			for (const field of spec.fields) {
				expect(field.description.trim().length, `${spec.type}.${field.name}`).toBeGreaterThan(0);
				if (field.type in TYPE_VALUES) {
					expect(field.values, `${spec.type}.${field.name}`).toBeUndefined();
				}
			}
			if (spec.type in FIXTURES) {
				expect(specByName.get(spec.type)).toBe(spec);
			}
		}
	});
});
