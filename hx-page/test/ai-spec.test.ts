import {describe, expect, it} from 'vitest';
import {GENERATED_FIELDS as buttonFields} from '../ai/spec/button.ts';
import {CHILDREN_FIELD, DOM_GROUP_FIELDS} from '../ai/spec/common.ts';
import {GENERATED_FIELDS as flexFields} from '../ai/spec/flex.ts';
import {GENERATED_FIELDS as gridFields} from '../ai/spec/grid.ts';
import {GENERATED_TYPES} from '../ai/spec/types.ts';
import type {GeneratedNodeFields, NodeSpec} from '../ai/types.ts';
import {NODES, buildVocabulary} from '../ai/vocabulary.ts';

const GENERATED_NODE_FIELDS: Record<string, GeneratedNodeFields> = {
	'$hx-flex': flexFields,
	'$hx-grid': gridFields,
	'$hx-button': buttonFields
};

const specByName = new Map(NODES.map((spec) => [spec.type, spec]));
const vocabulary = buildVocabulary('0.0.0');

describe('ai spec coverage', () => {
	it('covers every generated field, shared prop and DOM group exactly once', () => {
		const containerTypes = ['$hx-flex', '$hx-grid'];
		for (const [type, generated] of Object.entries(GENERATED_NODE_FIELDS)) {
			const spec = specByName.get(type);
			expect(spec, `missing spec for ${type}`).toBeDefined();
			const expected = [
				...generated.custom.map((field) => field.name),
				...generated.common,
				...DOM_GROUP_FIELDS.map((field) => field.name),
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
		expect(text?.type).toBe('string | PageContentNode');
	});

	it('documents how each node is authored', () => {
		for (const spec of NODES) {
			expect(spec.authoring?.factories.length, spec.type).toBeGreaterThan(0);
			expect(spec.authoring?.call.length, spec.type).toBeGreaterThan(0);
		}
	});

	it('resolves shared type values through the registry, not per field', () => {
		for (const name of ['HxColor', 'HxDirection', 'HxGap', 'HxGridColumns', 'HxSize', 'HxPadding', 'HxButtonVariant']) {
			expect(GENERATED_TYPES[name]?.length, name).toBeGreaterThan(0);
		}
		const flex = specByName.get('$hx-flex') as NodeSpec;
		const gapX = flex.fields.find((field) => field.name === 'gapX');
		expect(gapX?.type).toBe('HxGap');
		expect(gapX?.values).toBeUndefined();
	});

	it('references a generated element base with per-element attrs and events', () => {
		for (const [type, generated] of Object.entries(GENERATED_NODE_FIELDS)) {
			const spec = specByName.get(type) as NodeSpec;
			expect(spec.element).toBe(generated.base);
			const base = vocabulary.bases[generated.base];
			expect(base, generated.base).toBeDefined();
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
		expect(vocabulary.types).toBe(GENERATED_TYPES);
		expect(vocabulary.example).toContain('page.flex.vertical');
	});

	it('explains how to read the manifest', () => {
		expect(vocabulary.guide).toContain('"bases"');
		expect(vocabulary.guide).toContain('"types"');
		expect(vocabulary.guide).toContain('children');
	});
});
