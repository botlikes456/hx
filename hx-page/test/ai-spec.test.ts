import {describe, expect, it} from 'vitest';
import {FIELDS as buttonFields} from '../ai/components/button/fields';
import {FIELDS as flexFields} from '../ai/components/flex/fields';
import {FIELDS as gridFields} from '../ai/components/grid/fields';
import {FIELDS as inputFields} from '../ai/components/input/fields';
import {FIELDS as labelFields} from '../ai/components/label/fields';
import {FIELDS as boxFields} from '../ai/components/box/fields';
import {FIELDS as separatorFields} from '../ai/components/separator/fields';
import {FIELDS as badgeFields} from '../ai/components/badge/fields';
import {FIELDS as calloutFields} from '../ai/components/callout/fields';
import {FIELDS as basicFields} from '../ai/components/basic/fields';
import {FIELDS as iconFields} from '../ai/components/icon/fields';
import {FIELDS as formatInputFields} from '../ai/components/format-input/fields';
import {FIELDS as textareaFields} from '../ai/components/textarea/fields';
import {FIELDS as checkboxFields} from '../ai/components/checkbox/fields';
import {FIELDS as radioFields} from '../ai/components/radio/fields';
import {FIELDS as mCheckboxFields} from '../ai/components/m-checkbox/fields';
import {FIELDS as mRadioFields} from '../ai/components/m-radio/fields';
import {FIELDS as selectFields} from '../ai/components/select/fields';
import {FIELDS as mSelectFields} from '../ai/components/m-select/fields';
import {FIELDS as optionsLabelFields} from '../ai/components/options-label/fields';
import {FIELDS as datetimeFields} from '../ai/components/datetime/fields';
import {FIELDS as uploadFields} from '../ai/components/upload/fields';
import {FIELDS as actionsFields} from '../ai/components/actions/fields';
import {FIELDS as buttonBarFields} from '../ai/components/button-bar/fields';
import {FIELDS as paginationFields} from '../ai/components/pagination/fields';
import {FIELDS as panelFields} from '../ai/components/panel/fields';
import {FIELDS as tabsFields} from '../ai/components/tabs/fields';
import {FIELDS as tableFields} from '../ai/components/table/fields';
import {FIELDS as overlayFields} from '../ai/components/overlay/fields';
import {FIELDS as dialogFields} from '../ai/components/dialog/fields';
import {FIELDS as drawerFields} from '../ai/components/drawer/fields';
import {FIELDS as alertFields} from '../ai/components/alert/fields';
import {FIELDS as toastFields} from '../ai/components/toast/fields';
import {FIELDS as hxcFields} from '../ai/components/hxc/fields';
import {
	CHILDREN_FIELD,
	DOM_GROUP_FIELDS,
	TOOLTIP_FIELD,
	TYPE_VALUES,
	WITH_CHECK_FIELDS,
	WITH_LABEL_FIELDS
} from '../ai/spec';
import type {NodeFields, NodeSpec} from '../ai/types';
import {buildAiAssets, NODES} from '../ai/vocabulary';
import {ERO} from '@hxbl/data';
import {createSourceFile, ScriptKind, ScriptTarget} from 'typescript';
import * as pageDsl from '../src';
import {validatePage} from '../src';

const NODE_FIELD_TABLES: Record<string, NodeFields> = {
	'$hx-flex': flexFields,
	'$hx-grid': gridFields,
	'$hx-box': boxFields,
	'$hx-separator': separatorFields,
	'$hx-badge': badgeFields,
	'$hx-callout': calloutFields,
	'$hx-basic': basicFields,
	'$hx-icon': iconFields,
	'$hx-button': buttonFields,
	'$hx-label': labelFields,
	'$hx-input': inputFields,
	'$hx-format-input': formatInputFields,
	'$hx-textarea': textareaFields,
	'$hx-checkbox': checkboxFields,
	'$hx-radio': radioFields,
	'$hx-m-checkbox': mCheckboxFields,
	'$hx-m-radio': mRadioFields,
	'$hx-select': selectFields,
	'$hx-m-select': mSelectFields,
	'$hx-options-label': optionsLabelFields,
	'$hx-datetime': datetimeFields,
	'$hx-date': datetimeFields,
	'$hx-time': datetimeFields,
	'$hx-upload': uploadFields,
	'$hx-actions': actionsFields,
	'$hx-button-bar': buttonBarFields,
	'$hx-pagination': paginationFields,
	'$hx-panel': panelFields,
	'$hx-tabs': tabsFields,
	'$hx-table': tableFields,
	'$hx-overlay': overlayFields,
	'$hx-dialog': dialogFields,
	'$hx-drawer': drawerFields,
	'$hx-alert': alertFields,
	'$hx-toast': toastFields,
	'hxc': hxcFields
};

const CONTAINER_FIELD_TYPES = new Set([
	'$hx-flex', '$hx-grid', '$hx-box', '$hx-basic', '$hx-panel',
	'$hx-overlay', '$hx-dialog', '$hx-drawer', 'hxc'
]);
const NO_TOOLTIP_TYPES = new Set(['$hx-basic', '$hx-icon']);
const NO_DOM_GROUP_TYPES = new Set(['$hx-icon']);
const CHECK_FIELD_TYPES = new Set([
	'$hx-input', '$hx-format-input', '$hx-textarea', '$hx-checkbox', '$hx-radio',
	'$hx-m-checkbox', '$hx-m-radio', '$hx-select', '$hx-m-select',
	'$hx-datetime', '$hx-date', '$hx-time', '$hx-upload', '$hx-table'
]);
const LABEL_FIELD_TYPES = new Set([
	'$hx-label', '$hx-input', '$hx-badge', '$hx-format-input', '$hx-textarea',
	'$hx-checkbox', '$hx-radio', '$hx-m-checkbox', '$hx-m-radio', '$hx-select',
	'$hx-m-select', '$hx-options-label', '$hx-datetime', '$hx-date', '$hx-time', '$hx-upload', '$hx-table'
]);

const expectedFieldsFor = (type: string, table: NodeFields): string[] => {
	const checkFields = type === '$hx-upload'
		? WITH_CHECK_FIELDS.filter((entry) => entry.name !== '$checkBox')
		: CHECK_FIELD_TYPES.has(type) ? WITH_CHECK_FIELDS : [];
	const labelFields = LABEL_FIELD_TYPES.has(type) ? WITH_LABEL_FIELDS : [];
	return [
		...table.custom.map((entry) => entry.name),
		...table.common,
		...(NO_DOM_GROUP_TYPES.has(type) ? [] : DOM_GROUP_FIELDS.map((entry) => entry.name)),
		...(NO_TOOLTIP_TYPES.has(type) ? [] : [TOOLTIP_FIELD.name]),
		...checkFields.map((entry) => entry.name),
		...labelFields.map((entry) => entry.name),
		...(CONTAINER_FIELD_TYPES.has(type) ? [CHILDREN_FIELD.name] : [])
	].sort();
};

const specByName = new Map(NODES.map((spec) => [spec.type, spec]));
const assets = buildAiAssets('0.0.0');
const vocabulary = assets.vocabulary;
const patterns = assets.patterns.patterns;
const topics = assets.reference.topics;
const pageExamples = assets.page_examples.examples;
const api = assets.api;

describe('ai spec coverage', () => {
	it('covers every field table entry, shared prop and DOM group exactly once', () => {
		expect(Object.keys(NODE_FIELD_TABLES).sort()).toEqual(NODES.filter((spec) => spec.type !== 'rc').map((spec) => spec.type).sort());
		for (const [type, table] of Object.entries(NODE_FIELD_TABLES)) {
			const spec = specByName.get(type);
			expect(spec, `missing spec for ${type}`).toBeDefined();
			const expected = expectedFieldsFor(type, table);
			const actual = spec?.fields.map((field) => field.name).sort() ?? [];
			expect(actual, type).toEqual(expected);
		}
	});

	it('has no duplicate field names and no empty descriptions', () => {
		for (const spec of NODES) {
			const names = spec.fields.map((field) => field.name);
			expect(new Set(names).size).toBe(names.length);
			for (const field of spec.fields) {
				expect(field.description.length, `${spec.type}.${field.name}`).toBeGreaterThan(0);
			}
		}
	});

	it('describes the button text as the required constructor argument', () => {
		const spec = specByName.get('$hx-button') as NodeSpec;
		const text = spec.fields.find((field) => field.name === 'text');
		expect(text?.required).toBe(true);
		expect(text?.type).toBe('PageContentOrReactNode');
	});

	it('describes the label text as an optional constructor argument', () => {
		const spec = specByName.get('$hx-label') as NodeSpec;
		const text = spec.fields.find((field) => field.name === 'text');
		expect(text?.required).toBeUndefined();
		expect(text?.optional).toBe(true);
		expect(text?.type).toBe('PageContentOrReactNode');
	});

	it('marks optional fields and their defaults', () => {
		const grid = specByName.get('$hx-grid') as NodeSpec;
		const columns = grid.fields.find((field) => field.name === 'columns');
		expect(columns?.optional).toBe(true);
		expect(columns?.default).toBe(12);
		expect(columns?.defaultConfig).toBe('configHxGrid.columns');

		const flex = specByName.get('$hx-flex') as NodeSpec;
		const direction = flex.fields.find((field) => field.name === 'direction');
		expect(direction?.default).toBe('dir-x');
		expect(direction?.defaultConfig).toBe('configHxFlex.direction');

		const input = specByName.get('$hx-input') as NodeSpec;
		const selectAll = input.fields.find((field) => field.name === 'selectAll');
		expect(selectAll?.optional).toBe(true);
		expect(selectAll?.default).toBe(true);
		expect(selectAll?.defaultConfig).toBe('configHxInput.selectAll');

		const button = specByName.get('$hx-button') as NodeSpec;
		const color = button.fields.find((field) => field.name === 'color');
		expect(color?.default).toBe('primary');
		expect(color?.defaultConfig).toBe('configHxButton.color');
	});

	it('requires required and optional to be mutually exclusive', () => {
		for (const spec of NODES) {
			for (const field of spec.fields) {
				if (field.required) {
					expect(field.optional, `${spec.type}.${field.name}`).toBeUndefined();
				} else {
					expect(field.required, `${spec.type}.${field.name}`).toBeUndefined();
					expect(field.optional, `${spec.type}.${field.name}`).toBe(true);
				}
			}
		}
	});

	it('describes the input without a text field but with placeholder', () => {
		const spec = specByName.get('$hx-input') as NodeSpec;
		expect(spec.fields.find((field) => field.name === 'text')).toBeUndefined();
		const placeholder = spec.fields.find((field) => field.name === 'placeholder');
		expect(placeholder?.type).toBe('PageContentOrReactNode');
		expect(placeholder?.description.length).toBeGreaterThan(0);
		const readonly = spec.fields.find((field) => field.name === '$readonly');
		expect(readonly?.description.length).toBeGreaterThan(0);
	});

	it('exposes the with-label fields on label and input only', () => {
		const names = WITH_LABEL_FIELDS.map((field) => field.name);
		for (const type of ['$hx-input', '$hx-label']) {
			const spec = specByName.get(type) as NodeSpec;
			for (const name of names) {
				expect(spec.fields.find((field) => field.name === name), `${type}.${name}`).toBeDefined();
			}
		}
		for (const type of ['$hx-button', '$hx-flex', '$hx-grid']) {
			const spec = specByName.get(type) as NodeSpec;
			for (const name of names) {
				expect(spec.fields.find((field) => field.name === name), `${type}.${name}`).toBeUndefined();
			}
		}
	});

	it('allows input $model to be inherited while keeping $field required', () => {
		const spec = specByName.get('$hx-input') as NodeSpec;
		const model = spec.fields.find((field) => field.name === '$model');
		const field = spec.fields.find((field) => field.name === '$field');
		expect(model?.required).toBeUndefined();
		expect(model?.optional).toBe(true);
		expect(model?.description).toContain('propagate');
		expect(field?.required).toBe(true);
	});

	it('documents how each node is authored', () => {
		for (const spec of NODES) {
			expect(spec.authoring?.factories.length, spec.type).toBeGreaterThan(0);
			expect(spec.authoring?.call.length, spec.type).toBeGreaterThan(0);
			// every node carries examples ordered from a minimal call to a fully loaded one
			expect(spec.authoring?.examples.length, spec.type).toBeGreaterThanOrEqual(2);
			for (const entry of spec.authoring?.examples ?? []) {
				expect(entry.length, spec.type).toBeGreaterThan(0);
			}
		}
	});

	it('lists the page wrappers and links them from the node authoring', () => {
		const wrapNames = vocabulary.wrap_nodes.map((wrap) => wrap.name);
		expect(wrapNames).toEqual(['page.flex', 'page.grid']);
		for (const wrap of vocabulary.wrap_nodes) {
			expect(wrap.factories.length).toBeGreaterThan(0);
			for (const factory of wrap.factories) {
				expect(factory.startsWith('page.'), factory).toBe(true);
			}
		}
		for (const spec of NODES) {
			const wraps = spec.authoring?.wraps;
			if (wraps == null) {
				continue;
			}
			expect(wrapNames, `${spec.type} -> ${wraps}`).toContain(wraps);
			// a wrapped node must not list the page.* factories itself
			for (const factory of spec.authoring?.factories ?? []) {
				expect(factory.startsWith('page.'), `${spec.type}: ${factory}`).toBe(false);
			}
		}
	});

	it('resolves shared type values through the registry, not per field', () => {
		for (const name of ['HxColor', 'HxDirection', 'HxGap', 'HxGridColumns', 'HxSize', 'HxPadding', 'HxButtonVariant']) {
			expect(TYPE_VALUES[name]?.length, name).toBeGreaterThan(0);
		}
		const flex = specByName.get('$hx-flex') as NodeSpec;
		const gapX = flex.fields.find((field) => field.name === 'gapX');
		expect(gapX?.type).toBe('HxGap');
		expect(gapX?.values).toBeUndefined();
	});

	it('references an element base with per-element attrs and events', () => {
		for (const [type, table] of Object.entries(NODE_FIELD_TABLES)) {
			const spec = specByName.get(type) as NodeSpec;
			expect(spec.element).toBe(table.base);
			const base = vocabulary.bases[table.base];
			expect(base, table.base).toBeDefined();
			expect(base.attrs.length).toBeGreaterThan(0);
			if (spec.fields.some((field) => field.name === '$events')) {
				expect(base.events).toContain('onClick');
			}
		}
		for (const spec of NODES) {
			if (spec.element == null) {
				continue;
			}
			expect(vocabulary.bases[spec.element], `${spec.type} -> ${spec.element}`).toBeDefined();
		}
	});

	it('gives each element its own attribute set', () => {
		const button = vocabulary.bases['ButtonHTMLAttributes<HTMLButtonElement>'];
		const div = vocabulary.bases['HTMLAttributes<HTMLDivElement>'];
		expect(button).toBeDefined();
		expect(div).toBeDefined();
		// disabled / type / value are omitted on button ($disabled replaces them)
		expect(button.attrs).not.toContain('disabled');
		expect(button.attrs).not.toContain('type');
		expect(button.attrs).not.toContain('href');
		expect(div.attrs).not.toContain('disabled');
		// button-specific form attrs exist only there; className survives on both
		expect(button.attrs).toContain('form');
		expect(div.attrs).not.toContain('form');
		expect(button.attrs).toContain('className');
		expect(div.attrs).toContain('className');
		expect(div.events).toContain('onClick');
	});

	it('assembles the vocabulary from the specs', () => {
		expect(vocabulary.nodes.length).toBe(NODES.length);
		for (const expected of NODES) {
			const node = vocabulary.nodes.find((candidate) => candidate.type === expected.type);
			expect(node, `missing vocabulary node ${expected.type}`).toBeDefined();
			expect(node?.fields).toBeDefined();
			const resolveType = (field: Record<string, unknown>): Record<string, unknown> => {
				const type = field.type;
				if (typeof type === 'string' && type in vocabulary.field_types) {
					return {...field, type: vocabulary.field_types[type]};
				}
				return field;
			};
			const resolved = (node?.fields ?? []).map((entry) => {
				const {ref, ...raw} = entry as unknown as {readonly ref?: string; readonly [key: string]: unknown};
				if ('type' in raw && 'description' in raw) {
					return resolveType(raw);
				}
				const key = ref ?? entry.name;
				const base = vocabulary.shared_fields[key];
				expect(base, `missing shared base for ${entry.name} (${key})`).toBeDefined();
				return resolveType({...(base as unknown as Record<string, unknown>), ...raw});
			});
			const toMap = (fields: readonly {readonly name: string}[]): Record<string, unknown> => Object.fromEntries(fields.map((field) => [field.name, field]));
			expect(toMap(resolved), expected.type).toEqual(toMap(expected.fields));
		}
		for (const [name, field] of Object.entries(vocabulary.shared_fields)) {
			expect('name' in field, `shared field ${name} must not repeat its name`).toBe(false);
			expect('required' in field || 'optional' in field, `shared field ${name} must not repeat cardinality`).toBe(false);
		}
		expect(vocabulary.types).toBe(TYPE_VALUES);
		expect(vocabulary.example).toContain('page.flex.vertical');
	});

	it('documents native capability usage patterns', () => {
		expect(patterns.length).toBeGreaterThanOrEqual(10);
		const knownNodes = new Set(NODES.map((spec) => spec.type));
		const knownWraps = new Set(vocabulary.wrap_nodes.map((wrap) => wrap.name));
		const names = patterns.map((pattern) => pattern.name);
		const nameSet = new Set(names);
		for (const pattern of patterns) {
			expect(pattern.name.length, 'pattern name').toBeGreaterThan(0);
			expect(pattern.when.length, pattern.name).toBeGreaterThan(0);
			expect(pattern.how.length, pattern.name).toBeGreaterThan(0);
			expect(pattern.example.length, pattern.name).toBeGreaterThan(0);
			expect(pattern.tags.length, `${pattern.name}: tags`).toBeGreaterThan(0);
			expect(new Set(pattern.tags).size, `${pattern.name}: duplicate tags`).toBe(pattern.tags.length);
			for (const tag of pattern.tags) {
				expect(tag.length, `${pattern.name}: tag`).toBeGreaterThan(0);
			}
			expect(pattern.related.length, `${pattern.name}: related`).toBeGreaterThan(0);
			for (const related of pattern.related) {
				expect(nameSet.has(related), `${pattern.name}: related ${related}`).toBe(true);
				expect(related, `${pattern.name}: self related`).not.toBe(pattern.name);
				const other = patterns.find((candidate) => candidate.name === related);
				expect(other?.related.includes(pattern.name), `${pattern.name} <-> ${related}: related must be symmetric`).toBe(true);
			}
			expect(pattern.nodes.length, pattern.name).toBeGreaterThan(0);
			for (const node of pattern.nodes) {
				expect(knownNodes.has(node) || knownWraps.has(node) || node === 'rc', `${pattern.name}: ${node}`).toBe(true);
			}
		}
		expect(names).toContain('native-check-validation-and-label-wrapper');
		expect(names).toContain('overlay-templates-and-context');
		expect(names).toContain('data-table-with-criteria');
		expect(names).toContain('static-page-files-and-separated-functions');
		expect(vocabulary.guide).toContain('patterns.json');
		expect(vocabulary.guide).toContain('static-page-files-and-separated-functions');
		expect(vocabulary.guide).toContain('dialog.edit');
		expect(vocabulary.guide).toContain('context.overlay.show');
		const overlayPattern = patterns.find((pattern) => pattern.name === 'overlay-templates-and-context');
		expect(overlayPattern?.how).toContain('dialog.edit');
		expect(overlayPattern?.how).toContain('context.overlay.show');
		expect(overlayPattern?.example).toContain('dialog.edit');
		expect(overlayPattern?.example).toContain('context.overlay.show');
	});

	it('meets the vocabulary acceptance standard', () => {
		const topicNames = topics.map((topic) => topic.name);
		for (const topic of ['tokens', 'containers', 'components', 'data-model', 'styling', 'i18n', 'styling-hooks', 'field-semantics', 'native-capabilities', 'type-shapes']) {
			expect(topicNames, topic).toContain(topic);
		}
		const names = patterns.map((pattern) => pattern.name);
		for (const pattern of [
			'content-slots-and-react-nodes',
			'table-inline-add-and-bulk-removal',
			'layout-spacing-and-extension',
			'grid-rows-columns-and-cell-placement',
			'host-settings-and-extension-apis',
			'spec-or-chat-to-page-delivery-workflow'
		]) {
			expect(names, pattern).toContain(pattern);
		}
		// The JSON must be self-contained: no external docs/source references in the guide or description.
		expect(vocabulary.guide).not.toContain('hx-docs');
		expect(vocabulary.description).not.toContain('hx-docs');
		expect(vocabulary.guide).toContain('self-contained');
		for (const phrase of ['paddingY', '--hx-padding-x-this', 'data-hx-margin-t', 'gridColumnSpan', '1..16', 'api.json', 'spec-or-chat-to-page-delivery-workflow']) {
			expect(vocabulary.guide, phrase).toContain(phrase);
		}
		// Native capabilities and type shapes must carry concrete rules, not empty placeholders.
		const hostGroup = api.packages.find((pkg) => pkg.name === '@hxbl/components')?.groups.find((group) => group.name === 'root-providers-and-contexts');
		expect(hostGroup?.exports.length, 'HxRoot docs group').toBeGreaterThan(0);
		expect(hostGroup?.rules.some((rule) => rule.includes('HxRoot')), 'HxRoot docs').toBe(true);
		const typeShapes = topics.find((topic) => topic.name === 'type-shapes');
		expect(typeShapes?.entries.length, 'type-shapes entries').toBeGreaterThanOrEqual(5);
		expect(typeShapes?.entries.some((entry) => entry.name === 'table-cells-and-criteria' && (entry.rules?.length ?? 0) > 0), 'table shapes').toBe(true);
	});

	it('explains how to read the manifest', () => {
		expect(vocabulary.guide).toContain('"bases"');
		expect(vocabulary.guide).toContain('"types"');
		expect(vocabulary.guide).toContain('$children');
		expect(vocabulary.guide).toContain('omit the field');
		expect(vocabulary.guide).toContain('cannot carry values');
		expect(vocabulary.guide).toContain('emptyValued');
		expect(vocabulary.guide).toContain('avoid className');
		expect(vocabulary.guide).toContain('data-hx-model-path');
		expect(vocabulary.guide).toContain('audience-and-background-calibration');
		expect(vocabulary.guide).toContain('page-examples.json');
		expect(vocabulary.guide).toContain('visual-verification-loop');
	});

	it('classifies every pattern and parses every example', () => {
		const allowedPairs: Record<string, readonly string[]> = {
			'page-dsl': ['dsl'],
			runtime: ['typescript'],
			workflow: ['typescript', 'questions']
		};
		const parse = (source: string, name: string): string[] => {
			const file = createSourceFile(name, source, ScriptTarget.Latest, true, ScriptKind.TS) as unknown as {
				parseDiagnostics?: ReadonlyArray<{messageText?: unknown}>;
			};
			return (file.parseDiagnostics ?? []).map((diagnostic) => String(diagnostic.messageText));
		};
		for (const pattern of patterns) {
			expect(pattern.kind, pattern.name).toBeDefined();
			expect(pattern.exampleFormat, pattern.name).toBeDefined();
			expect(allowedPairs[pattern.kind], `${pattern.name}: ${pattern.kind}`).toContain(pattern.exampleFormat);
			const source = pattern.exampleFormat === 'dsl'
				? `const __example = (${pattern.example});`
				: pattern.example;
			expect(parse(source, `${pattern.name}.ts`), pattern.name).toEqual([]);
			if (pattern.exampleFormat === 'dsl') {
				expect(pattern.kind, pattern.name).toBe('page-dsl');
			}
		}
		expect(patterns.filter((pattern) => pattern.kind === 'workflow').length).toBeGreaterThanOrEqual(3);
		expect(patterns.some((pattern) => pattern.exampleFormat === 'questions')).toBe(true);
	});


	it('ships self-describing split assets without duplicated content', () => {
		for (const asset of [assets.vocabulary, assets.patterns, assets.reference, assets.page_examples, assets.api]) {
			expect(asset.version).toBe('0.0.0');
			expect(asset.description.length, 'asset description').toBeGreaterThan(20);
			expect(asset.how_to_use.length, 'asset how_to_use').toBeGreaterThan(20);
		}
		expect(Object.keys(vocabulary)).not.toContain('patterns');
		expect(Object.keys(vocabulary)).not.toContain('reference');
		expect(Object.keys(vocabulary)).not.toContain('page_examples');
		expect(vocabulary.files.patterns.file).toBe('patterns.json');
		expect(vocabulary.files.patterns.count).toBe(patterns.length);
		expect(vocabulary.files.reference.file).toBe('reference.json');
		expect(vocabulary.files.reference.count).toBe(topics.length);
		expect(vocabulary.files.page_examples.file).toBe('page-examples.json');
		expect(vocabulary.files.page_examples.count).toBe(pageExamples.length);
		expect(vocabulary.files.api.file).toBe('api.json');
		expect(vocabulary.files.api.count).toBe(api.packages.reduce((total, pkg) => total + pkg.groups.reduce((sum, group) => sum + group.exports.length, 0), 0));
		const tableNames = (patternNames: readonly string[]): void => {
			expect(new Set(patternNames).size, 'duplicate pattern names').toBe(patternNames.length);
		};
		tableNames(patterns.map((pattern) => pattern.name));
		expect(new Set(topics.map((topic) => topic.name)).size, 'duplicate reference topics').toBe(topics.length);
		for (const topic of topics) {
			expect(new Set(topic.entries.map((entry) => entry.name)).size, `duplicate entries in ${topic.name}`).toBe(topic.entries.length);
		}
		expect(new Set(NODES.map((spec) => spec.type)).size, 'duplicate node types').toBe(NODES.length);
		expect(new Set(pageExamples.map((example) => example.name)).size, 'duplicate page examples').toBe(pageExamples.length);
		const seen = new Map<string, string>();
		const duplicates: string[] = [];
		const walk = (value: unknown, path: string): void => {
			if (typeof value === 'string') {
				if (value.length < 40) {
					return;
				}
				const previous = seen.get(value);
				if (previous != null) {
					duplicates.push(`${previous} === ${path}`);
				} else {
					seen.set(value, path);
				}
				return;
			}
			if (Array.isArray(value)) {
				value.forEach((item, index) => walk(item, `${path}[${index}]`));
				return;
			}
			if (value != null && typeof value === 'object') {
				for (const [key, item] of Object.entries(value)) {
					if (key === 'related') {
						continue;
					}
					walk(item, `${path}.${key}`);
				}
			}
		};
		walk(assets.vocabulary, 'vocabulary');
		walk(assets.patterns, 'patterns');
		walk(assets.reference, 'reference');
		walk(assets.page_examples, 'page-examples');
		walk(assets.api, 'api');
		expect(duplicates, 'duplicate long strings across AI JSON assets').toEqual([]);
	});

	it('ships complete page examples whose DSL validates as a page', () => {
		expect(pageExamples.length).toBeGreaterThanOrEqual(4);
		const pageTypes = new Set(pageExamples.map((example) => example.design.page.pageType));
		for (const expectedType of ['list', 'detail', 'form', 'dashboard']) {
			expect(pageTypes, expectedType).toContain(expectedType);
		}
		const scope: Record<string, unknown> = {
			...pageDsl,
			ERO,
			orderModel: ERO.reactive({orders: [], filter: {status: '', customer: ''}, paging: {pageNumber: 1, pageSize: 20, totalPages: 1, totalItems: 0}, draft: {customer: '', status: 'pending'}}),
			customerModel: ERO.reactive({name: '', tier: '', renewalDate: '', notes: '', status: 'active'}),
			newOrderModel: ERO.reactive({customer: {name: '', email: '', region: '', tier: ''}, delivery: {date: '', address: ''}, notes: ''}),
			opsModel: ERO.reactive({metrics: {openOrders: 0, pendingApprovals: 0, overdueTasks: 0, completedToday: 0}, approvals: [], approvalPaging: {pageNumber: 1, pageSize: 10, totalPages: 1, totalItems: 0}, activity: {latest: ''}})
		};
		const evaluate = (dsl: string): unknown => {
			const factory = new Function('scope', `with (scope) { return (${dsl}); }`) as (scope: Record<string, unknown>) => unknown;
			return factory(scope);
		};
		for (const example of pageExamples) {
			expect(example.name.length, 'example name').toBeGreaterThan(0);
			expect(example.title.length, example.name).toBeGreaterThan(0);
			expect(example.summary.length, example.name).toBeGreaterThan(0);
			expect(example.dsl.length, example.name).toBeGreaterThan(0);
			expect(example.design.page.title.length, example.name).toBeGreaterThan(0);
			expect(example.design.page.breadcrumbs.length, example.name).toBeGreaterThan(0);
			expect(example.design.layout.columns, example.name).toBeGreaterThanOrEqual(3);
			expect(example.design.layout.panels.length, example.name).toBeGreaterThan(0);
			expect(example.design.model, example.name).toBeDefined();
			const node = evaluate(example.dsl);
			const {valid, errors} = validatePage(node).result();
			expect(valid, `${example.name}: ${JSON.stringify(errors.slice(0, 5))}`).toBe(true);
			expect(errors, example.name).toEqual([]);
		}
	});
});
