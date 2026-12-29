import {afterEach, describe, expect, it} from 'vitest';
import {configHxPageAiGuidance, configHxPageValidation, flex, input, page, validatePage} from '../src';
import {NODES} from '../ai/vocabulary';
import {NODE_FIELD_NAMES} from '../src/runtime/node-fields';
import {ERO} from '@hxbl/data';

afterEach(() => {
	configHxPageValidation({enabled: undefined, strict: undefined});
	configHxPageAiGuidance({enabled: false});
});

const validate = (node: unknown) => {
	return validatePage(node).result();
};

describe('strict unknown-field validation', () => {
	it('rejects an unknown top-level field and names valid fields with a suggestion', () => {
		const node = flex.vertical([{...flex.vertical([{ $nodeType: '$hx-button', text: 'Save' }]), bogusField: true} as never]);
		const result = validate(node);
		expect(result.valid).toBe(false);
		const message = result.errors.map((error) => error.message).join('\n');
		expect(message).toContain('bogusField');
		expect(message).toContain('is not a valid field');
		expect(message).toContain('Valid fields:');
		expect(message).toContain('gapY');
	});

	it('suggests the closest known field for a misspelled field', () => {
		const node = {...flex.vertical([{ $nodeType: '$hx-button', text: 'Save' }]), gapYY: 'md'} as never;
		const result = validate(node);
		expect(result.valid).toBe(false);
		const message = result.errors.map((error) => error.message).join('\n');
		expect(message).toContain('gapYY');
		expect(message).toContain('Did you mean "gapY"');
	});

	it('reports the unknown field at its nested path', () => {
		const node = {...flex.vertical([{ $nodeType: '$hx-button', text: 'Save' }]), $children: [{...flex.vertical([{ $nodeType: '$hx-button', text: 'Save' }]), nope: 1}]} as never;
		const result = validate(node);
		expect(result.valid).toBe(false);
		expect(result.errors.some((error) => error.path.includes('$hx-flex') && error.message.includes('nope'))).toBe(true);
	});

	it('accepts every field named in the AI vocabulary for a node', () => {
		for (const spec of NODES) {
			const names = NODE_FIELD_NAMES[spec.type];
			if (names == null) {
				// rc is an escape hatch: its props are free-form
				continue;
			}
			for (const field of spec.fields) {
				expect(names, `${spec.type}.${field.name}`).toContain(field.name);
			}
		}
	});

	it('can disable strict validation through configHxPageValidation', () => {
		const node = {...flex.vertical([{ $nodeType: '$hx-button', text: 'Save' }]), bogusField: true} as never;
		expect(validate(node).valid).toBe(false);
		configHxPageValidation({strict: false});
		expect(validate(node).valid).toBe(true);
		configHxPageValidation({strict: true});
		expect(validate(node).valid).toBe(false);
		configHxPageValidation({strict: undefined});
		expect(validate(node).valid).toBe(false);
	});

	it('does not report $nodeType as an unknown field', () => {
		const node = flex.vertical([{ $nodeType: '$hx-button', text: 'Save' }]);
		expect(validate(node).valid).toBe(true);
	});

	it('reports unknown fields in a validating input node with a useful path', () => {
		const model = ERO.reactive({name: ''});
		const node = page.flex.vertical([{...input({$model: model, $field: 'name'}), typeTypo: true} as never]);
		const result = validate(node);
		expect(result.valid).toBe(false);
		expect(result.errors.some((error) => error.message.includes('typeTypo'))).toBe(true);
	});
});
