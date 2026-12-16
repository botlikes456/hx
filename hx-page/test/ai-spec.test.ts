import {describe, expect, it} from 'vitest';
import {FIELDS as buttonFields} from '../ai/components/button/fields';
import {FIELDS as flexFields} from '../ai/components/flex/fields';
import {FIELDS as gridFields} from '../ai/components/grid/fields';
import {FIELDS as inputFields} from '../ai/components/input/fields';
import {FIELDS as labelFields} from '../ai/components/label/fields';
import {
	CHILDREN_FIELD,
	DOM_GROUP_FIELDS,
	TOOLTIP_FIELD,
	TYPE_VALUES,
	WITH_CHECK_FIELDS,
	WITH_LABEL_FIELDS
} from '../ai/spec';
import type {NodeFields, NodeSpec} from '../ai/types';
import {buildVocabulary, NODES} from '../ai/vocabulary';

const NODE_FIELD_TABLES: Record<string, NodeFields> = {
	'$hx-flex': flexFields,
	'$hx-grid': gridFields,
	'$hx-button': buttonFields,
	'$hx-label': labelFields,
	'$hx-input': inputFields
};

const specByName = new Map(NODES.map((spec) => [spec.type, spec]));
const vocabulary = buildVocabulary('0.0.0');

describe('ai spec coverage', () => {
	it('covers every field table entry, shared prop and DOM group exactly once', () => {
		const containerTypes = ['$hx-flex', '$hx-grid'];
		for (const [type, table] of Object.entries(NODE_FIELD_TABLES)) {
			const spec = specByName.get(type);
			expect(spec, `missing spec for ${type}`).toBeDefined();
			const expected = [
				...table.custom.map((field) => field.name),
				...table.common,
				...DOM_GROUP_FIELDS.map((field) => field.name),
				TOOLTIP_FIELD.name,
				...(type === '$hx-input' ? WITH_CHECK_FIELDS.map((field) => field.name) : []),
				...((type === '$hx-input' || type === '$hx-label') ? WITH_LABEL_FIELDS.map((field) => field.name) : []),
				...(containerTypes.includes(type) ? [CHILDREN_FIELD.name] : [])
			].sort();
			const actual = spec?.fields.map((field) => field.name).sort() ?? [];
			expect(actual).toEqual(expected);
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
			expect(base.events).toContain('onClick');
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
		expect(vocabulary.nodes).toEqual(NODES);
		expect(vocabulary.types).toBe(TYPE_VALUES);
		expect(vocabulary.example).toContain('page.flex.vertical');
	});

	it('explains how to read the manifest', () => {
		expect(vocabulary.guide).toContain('"bases"');
		expect(vocabulary.guide).toContain('"types"');
		expect(vocabulary.guide).toContain('$children');
	});
});
